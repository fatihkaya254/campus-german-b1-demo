"use strict";

const levels = ["Çalışılmadı", "Tanıyorum", "Yazabiliyorum", "Kalıcı hatırladım"];
const newAttempt = () => crypto.randomUUID();
const wordProgress = id => readReview("word:" + id) || {};
const taskProgress = id => readReview("task:" + id) || {};
const courseGroupLabels = ["Kelime kullanımı", "Grammatik", "Redemittel", "Beceri"];

function effectiveWordDue(record) {
  return Math.min(record.due ?? Infinity, record.manualDue ?? Infinity);
}

function dailyActivity(update) {
  const key = "activity:" + studyDay();
  const day = readReview(key) || { words: {}, completed: {}, answers: {}, self: {} };
  update(day);
  saveReview(key, day);
}

function markWord(id, mark) {
  const record = wordProgress(id);
  if (mark === "unknown" && record.mark !== mark) record.manualDue = studyDay() + 1;
  if (mark !== "unknown") delete record.manualDue;
  record.mark = mark;
  saveReview("word:" + id, record);
}

function logWord(id, attempt, written, correct, helped = false, value = "") {
  const day = studyDay();
  const w = wordProgress(id);
  delete w.manualDue;
  if (attempt !== w.attempt) {
    w.attempt = attempt;
    w.missed = false;
    w.first = {};
    w.before = w.lastSeen ?? null;
  }
  const phase = written ? "write" : "recognize";
  const first = w.first[phase] === undefined;
  const clean = correct && !helped;
  if (first) {
    w.first[phase] = clean;
    if (written && !Object.hasOwn(w.first,"recognize") && Number.isInteger(w.before) && day-w.before>=7) {
      w.delayedCount = (w.delayedCount || 0) + 1;
      w.delayedCorrect = (w.delayedCorrect || 0) + Number(clean && !w.missed);
    }
  }
  if (!clean) {
    w.missed = true;
    w.weak = true;
    w.stage = -1;
    w.due = day + 1;
  } else if (written && first && !w.missed) {
    const delayed = !Object.hasOwn(w.first, "recognize") && Number.isInteger(w.before) && day - w.before >= 7;
    w.level = Math.max(w.level || 0, delayed ? 3 : 2);
    w.weak = false;
    if (w.scheduled !== day) {
      w.stage = Math.min((w.stage ?? -1) + 1, reviewIntervals.length - 1);
      w.due = day + reviewIntervals[w.stage];
      w.scheduled = day;
    }
  } else if (!written) w.level = Math.max(w.level || 0, 1);
  w.lastSeen = day;
  saveReview("word:" + id, w);
  dailyActivity(activity => {
    activity.words[id] = true;
    if (first) activity.answers[attempt + "/" + id + "/" + phase] = {
      correct: w.first[phase], helped, value, type: phase, id
    };
  });
}

function trackPart(task, i, correct, helped, attempt, value) {
  if (!task?.id) return;
  const t = taskProgress(task.id);
  if (attempt !== t.attempt) {
    t.attempt = attempt;
    t.answers = {};
    t.attemptSolved = {};
  }
  const clean = correct && !helped;
  const first = !Object.hasOwn(t.answers, i);
  t.first ??= {};
  if (first) {
    t.answers[i] = clean;
    if (!Object.hasOwn(t.first, i)) t.first[i] = clean;
    t.weakParts ??= {};
    t.weakParts[i] = !clean;
  }
  t.solved ??= {};
  t.attemptSolved ??= {};
  const previouslySolved = Object.hasOwn(t.attemptSolved, i);
  if (correct) { t.solved[i] = true; t.attemptSolved[i] = true; }
  const done = Object.keys(t.solved).length === task.fields.length;
  const newlyDone = (done && !t.done) || (!previouslySolved && correct && Object.keys(t.attemptSolved).length === task.fields.length);
  t.done = done;
  t.weak = Object.values(t.weakParts || {}).includes(true);
  saveReview("task:" + task.id, t);
  if (first || newlyDone) dailyActivity(activity => {
    if (task.wordId) activity.words[task.wordId] = true;
    if (first) activity.answers[attempt + "/" + task.id + "/" + i] = {
      correct: clean, helped: !!helped, value, type: "task", id: task.id, field: i
    };
    if (newlyDone) activity.completed[task.id] = true;
  });
}

function trackSelf(task, state) {
  if (!task.id) return;
  const record = taskProgress(task.id);
  state.attempt ??= newAttempt();
  const criteria = state.round === "done" ? [[state.goal, state.rating === "Ulaştım"]] :
    task.criteria.map((criterion, i) => [criterion, state.ticks.has(i)]);
  for (const [name,rating] of Object.entries(state.rubric || {})) criteria.push([name,rating === "yes"]);
  record.done = true;
  record.weak = criteria.some(([, met]) => !met);
  record.self = criteria;
  saveReview("task:" + task.id, record);
  dailyActivity(day => {
    day.completed[task.id] = true;
    day.self[state.attempt] = { task: task.id, criteria };
  });
}

function migrateLearning() {
  if (readReview("course-version") === 1) return;
  wordChapters.forEach((chapter, i) => {
    const state = readReview("learn.v1." + i);
    if (!state) return;
    for (const id of new Set([...(state.mastered || []), ...(state.round?.recognized || []), ...(state.round?.missed || [])])) {
      if (!wordsById.has(id)) continue;
      const written = state.mastered.includes(id);
      saveReview("word:" + id, { level: written ? 2 : state.round?.recognized.includes(id) ? 1 : 0,
        weak: !!state.round?.missed.includes(id) && !written, due: studyDay() + 1 });
    }
  });
  // Review records contain the latest outcome, not the historical first attempt.
  for (const [id, { task, i }] of reviewTargets) {
    const old = readReview(id);
    if (!Number.isInteger(old?.lastDay)) continue;
    const t = taskProgress(task.id);
    t.solved ??= {};
    t.weakParts ??= {};
    if (old.correct) t.solved[i] = true;
    t.weakParts[i] = !old.correct || old.usedHelp;
    t.weak = Object.values(t.weakParts).some(Boolean);
    t.done = Object.keys(t.solved).length === task.fields.length;
    saveReview("task:" + task.id, t);
  }
  saveReview("course-version", 1);
}

function rememberWork(key, label, href, pending) {
  const items = (readReview("resume") || []).filter(item => item.key !== key);
  if (pending) items.unshift({ key, label, href });
  saveReview("resume", items.slice(0, 30));
}

function packSet(set) {
  return { order: set.order.map(t => t.id), index: set.index,
    drafts: [...set.drafts].map(([task, s]) => [task.id, { ...s, ticks: [...s.ticks], helped: [...(s.helped || [])] }]) };
}

function unpackSet(raw, available) {
  if (!raw || !raw.order.length) return null;
  const allowed = new Set(available.map(t => t.id));
  if (raw.order.some(id => !allowed.has(id))) return null;
  const order = raw.order.map(id => courseTasks.get(id));
  const drafts = new Map(raw.drafts.map(([id, s]) => [courseTasks.get(id), { ...s, ticks: new Set(s.ticks), helped: new Set(s.helped) }]));
  return { order, drafts, index: Math.min(raw.index, order.length) };
}

function persistExercise() {
  if (get("exercises").hidden || !activeSet) return;
  if (activeModule.daily) {
    const day = studyDay();
    if (dailySession?.day !== day) return;
    const states = [...activeSet.drafts].map(([task, s]) => [task.fields[0].reviewId,
      { ...s, ticks: [...(s.ticks || [])], helped: [...(s.helped || [])] }]);
    saveReview("daily-draft", { day, index: activeSet.index, states });
    const pending = activeSet.index < activeSet.order.length && !activeSet.order.every(t => exerciseDone(t,activeSet.drafts.get(t)));
    rememberWork("daily", "Bugünkü tekrar", "#bugunku-tekrar", pending);
    return;
  }
  const key = currentSetKey();
  saveReview(key, packSet(activeSet));
  const session = moduleSessions.get(activeModule);
  saveReview("topic:" + activeModule.route, session.topic);
  const pending = activeSet.index < activeSet.order.length && !activeSet.order.every(t => exerciseDone(t, activeSet.drafts.get(t)));
  rememberWork(key, activeModule.title + " · " + session.topic, location.hash, pending);
}


const scopedSets = new Map();
function openScopedTopic(topic, difficult) {
  const route = pathTo("konu-calismasi",{id:topic.id, zor:difficult ? 1 : ""});
  const title = difficult ? topic.title + " · Tekrar" : topic.title;
  let module = scopedSets.get(route);
  if (module) {
    const set = moduleSessions.get(module)?.sets.get(title);
    if (set && set.index === set.order.length) {
      moduleSessions.delete(module);
      saveReview("set:" + route + "/" + title, null);
      module = null;
    }
  }
  if (!module) {
    let tasks = topic.tasks;
    const saved = readReview("set:" + route + "/" + title);
    if (saved && saved.index === saved.order.length) saveReview("set:" + route + "/" + title, null);
    if (difficult) {
      const prior = readReview("set:" + route + "/" + title);
      const pending = prior && prior.index < prior.order.length ? new Set(prior.order) : null;
      tasks = tasks.filter(t => pending ? pending.has(t.id) : taskProgress(t.id).weak);
    }
    if (!tasks.length) {
      location.replace("#" + pathTo("konu", {id:topic.id}));
      return;
    }
    module = {route, title, tasks, scoped:true};
    scopedSets.set(route,module);
  }
  openExerciseModule(route,module);
}

const teacherRubric = ["Özneye uygun fiil çekimi","Artikel ve edat kullanımı","Zamana uygun Präsens, Perfekt veya Präteritum","Amaca uygun Redemittel","Görüşü gerekçelendirme","Somut örnek verme"];
function addTeacherRubric(task, state, parent) {
  if (!task.spoken && !["E-posta","Kısa metin"].includes(task.topic) && task.moduleRoute !== "eposta-atolyesi") return;
  const block = el("details");
  block.append(el("summary", "Öğretmenin ölçütleriyle değerlendir"));
  const items = [...teacherRubric];
  if (task.topic === "E-posta" || task.moduleRoute === "eposta-atolyesi") items.push("Konjunktiv II ile kibar rica");
  state.rubric ??= {};
  for (const name of items) block.append(labeledSelect(name,[["","Değerlendirmedim"],["yes","Karşıladım"],["no","Çalışacağım"]],state.rubric[name] || "",value=>{
    if(value) state.rubric[name]=value; else delete state.rubric[name];
    if(state.assessed) trackSelf(task,state);
  }));
  parent.append(block);
}
