"use strict";

const legacyPrefix = "campus-b1.tekrar.v1.";
const storagePointer = "campus-b1.active-store";
let reviewStoragePrefix = legacyPrefix;
try { reviewStoragePrefix = localStorage.getItem(storagePointer) || legacyPrefix; } catch { /* Session memory remains available. */ }
const reviewMemory = new Map();
const reviewIntervals = [1, 3, 7, 14];
let storageAvailable = true;
let dailySession;

function studyDay(date = new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

function readReview(key) {
  if (storageAvailable) {
    try {
      const raw = localStorage.getItem(reviewStoragePrefix + key);
      if (raw !== null) reviewMemory.set(key, JSON.parse(raw));
      else reviewMemory.delete(key);
    } catch {
      storageAvailable = false;
    }
  }
  return reviewMemory.get(key);
}

function saveReview(key, value) {
  reviewMemory.set(key, value);
  if (storageAvailable) {
    try {
      localStorage.setItem(reviewStoragePrefix + key, JSON.stringify(value));
      window.queueExamSync?.();
    } catch {
      storageAvailable = false;
    }
  }
  get("storage-note").hidden = storageAvailable;
}

function exposeReviewAnswer(id) {
  if (!id) return;
  const record = readReview(id) || {};
  const day = studyDay();
  if (record.helpDay !== day) saveReview(id, { ...record, helpDay: day });
}

function recordReview(id, correct, helped = false) {
  if (!id) return;
  const old = readReview(id) || {};
  const day = studyDay();
  if (old.lastDay === day) return;
  const usedHelp = helped || old.helpDay === day;
  const success = correct && !usedHelp;
  const stage = success ? Math.min((old.stage ?? -1) + 1, reviewIntervals.length - 1) : -1;
  saveReview(id, {
    lastDay: day, due: day + (reviewIntervals[stage] || 1), stage,
    correct, usedHelp
  });
}

function verbReviewId(name, column, row) {
  return ["verb", name, column, persons[row]].join("/");
}

const verbContexts = {
  "verb/werden/past/ich": "Gestern ___ ich krank.",
  "verb/werden/past/wir": "Nach der Reise ___ wir müde.",
  "verb/sein/past/ich": "Letzte Woche ___ ich in Berlin.",
  "verb/haben/past/wir": "Am Sonntag ___ wir Besuch.",
  "verb/können/subjunctive/du": "___ du mir bitte helfen?"
};

function dailyCatalog() {
  const vocabulary = vocabularyTasks.flatMap(task => task.fields.map(part => ({
    prompt: task.prompt, detail: task.detail, hint: task.hint, fields: [part],
    nounWordId: task.topic === "Artikel ve çoğul" ? task.wordId : undefined
  })));
  const conjugations = [];
  // Offset each verb's first person and tense so a new batch practises several forms.
  for (let turn = 0; turn < persons.length * columns.length; turn++) {
    for (const [i, verb] of verbs.entries()) {
      const row = (Math.floor(turn / columns.length) + i) % persons.length;
      const [column, label] = columns[(turn + i + 1) % columns.length];
      if (!verb[column][row]) continue;
      const id = verbReviewId(verb.name, column, row);
      const part = field("Fiil biçimi", ...verb[column][row].split("/"));
      part.reviewId = id;
      const cue = verb.name + " · " + verbPersonLabel(verb, row) + " · " + label;
      const context = readReview(id)?.lastDay !== undefined && verbContexts[id];
      conjugations.push({ prompt: context || cue, detail: context ? cue : "", fields: [part] });
    }
  }
  const cards = [];
  for (let i = 0; i < Math.max(conjugations.length, vocabulary.length); i++) {
    if (i < conjugations.length) cards.push(conjugations[i]);
    if (i < vocabulary.length) cards.push(vocabulary[i]);
  }
  const lexical = courseWords.map(word => {
    const part = field("Almanca karşılığı", ...wordAnswerForms(word));
    part.reviewId = "lex/" + word.id;
    return { prompt: word.tr, promptLang: "tr", detail: word.cue || "İsimleri artikeliyle yaz.", lexId: word.id, fields: [part] };
  });
  const combined = [];
  for (let i = 0; i < Math.max(cards.length, lexical.length); i++) {
    if (cards[i]) combined.push(cards[i]);
    if (lexical[i]) combined.push(lexical[i]);
  }
  return combined;
}

// Keep only the next exercise per structure. Each profile carries this small record across devices.
const grammarTopicByTask = new Map();
function indexGrammarReviews() {
  const topics = [...grammarLeaves.values(), ...[...courseTopics.values()].filter(topic =>
    topic.group === "Grammatik" && (topic.chapter || topic.title === identityTitle || topic === kasusTopic) && !grammarFamilies.some(family => family.source === topic.id))];
  for (const topic of topics) {
    for (const task of [...topic.tasks, ...(topic.legacyTasks || [])]) grammarTopicByTask.set(task.id, topic);
  }
  const leavesByKey = new Map(grammarFamilies.flatMap(family =>
    family.leaves.map((leaf, index) => [leaf.key, family.topics[index]])));
  for (const task of [...grammarTasks, ...rewriteTasks]) {
    if (task.reviewLeaf) grammarTopicByTask.set(task.id, leavesByKey.get(task.reviewLeaf));
  }
  for (const [index, key] of mixedGrammarKeys.entries()) {
    const topic = key === identityTitle ? topics.find(t => t.title === identityTitle) : leavesByKey.get(key);
    if (topic) {
      const task = mixedExam[index];
      grammarTopicByTask.set(task.id, topic);
      task.hint = topic.rule || "Derselbe tek bir nesneye, gleich aynı özellikteki ayrı nesnelere gönderme yapar.";
      task.explanation = task.hint;
    }
  }
}

function scheduleGrammarReview(task, due = studyDay() + 1) {
  const topic = grammarTopicByTask.get(task.id);
  if (!topic) return;
  const key = "syntax:" + topic.id;
  const old = readReview(key);
  // A daily batch is fixed. Revisiting its old card must not replace a newer assignment.
  if (task.syntaxTopic && old?.target !== task.id) return;
  if (old?.source === task.id && old.due === due) return;
  if (!task.syntaxTopic && old && old.due <= studyDay() && old.target !== task.id) return;
  const next = topic.tasks.findIndex(t => t.id === task.id) + 1;
  const rotated = topic.tasks.slice(next).concat(topic.tasks.slice(0, next));
  const candidates = rotated.filter(t => t.fields && t.id !== task.id && t.prompt !== task.prompt);
  const target = candidates.find(t => {
    const record = taskProgress(t.id);
    return !record.done && !record.weak;
  }) || candidates[0];
  if (target) saveReview(key, {source: task.id, target: target.id, due});
}

function restoreWeakGrammarReviews() {
  // Earlier profiles recorded weak tasks without a date. Offer one on the first
  // available day. A saved null explicitly marks a completed follow-up.
  for (const [id, topic] of grammarTopicByTask) {
    if (readReview("syntax:" + topic.id) === undefined && taskProgress(id).weak) {
      scheduleGrammarReview(courseTasks.get(id), studyDay());
    }
  }
}

function dueGrammarReviews(day) {
  const items = [];
  for (const topic of new Set(grammarTopicByTask.values())) {
    const record = readReview("syntax:" + topic.id);
    if (record && Number.isInteger(record.due) && record.due <= day && courseTasks.has(record.target))
      items.push({id: "syntax/" + topic.id + "/" + record.target, due: record.due});
  }
  return items;
}

function dailyGrammarCard(id) {
  const [, topicId, taskId] = id.split("/");
  const topic = studyTopic(topicId);
  const task = topic?.tasks.find(t => t.id === taskId && t.fields) || topic?.legacyTasks?.find(t => t.id === taskId && t.fields);
  if (!task) return;
  return {...task, syntaxTopic: topicId, fields: task.fields.map(part => ({...part, reviewId: id}))};
}

function completeGrammarReview(card, state) {
  const key = "syntax:" + card.syntaxTopic;
  if (readReview(key)?.target !== card.id) return;
  const answers = taskProgress(card.id).answers || {};
  if (state.helped?.size || Object.values(answers).includes(false)) scheduleGrammarReview(card);
  else saveReview(key, null);
}

function dailyDueDate(id, record, nounId) {
  const date = id.startsWith("lex/") ? effectiveWordDue(record) : record?.due;
  if (Number.isInteger(date) || !nounId) return date;
  const word = wordProgress(nounId);
  return word.weak || word.mark === "unknown" ? effectiveWordDue(word) : undefined;
}

function openDaily() {
  const day = studyDay();
  if (!dailySession || dailySession.day !== day) {
    const catalog = dailyCatalog();
    const byId = new Map(catalog.map(task => [task.fields[0].reviewId, task]));
    let batch = readReview("batch");
    if (batch?.day !== day || !Array.isArray(batch.ids)) {
      const due = dueGrammarReviews(day), fresh = [];
      for (const id of byId.keys()) {
        const record = id.startsWith("lex/") ? wordProgress(id.slice(4)) : readReview(id);
        const date = dailyDueDate(id, record, byId.get(id).nounWordId);
        if (!Number.isInteger(date)) {
          if (record?.mark !== "known") fresh.push(id);
        } else if (date <= day) due.push({ id, due: date });
      }
      due.sort((a, b) => a.due - b.due);
      batch = { day, ids: [...due.map(item => item.id), ...fresh].slice(0, 10), completed: [] };
      saveReview("batch", batch);
    }
    for (const id of batch.ids.filter(id => id.startsWith("syntax/"))) {
      const card = dailyGrammarCard(id);
      if (card) byId.set(id, card);
    }
    const order = batch.ids.filter(id => byId.has(id)).map(id => byId.get(id));
    const set = makeSet(order, false);
    for (const task of order) {
      if (!batch.completed.includes(task.fields[0].reviewId)) continue;
      set.drafts.set(task, { values: task.fields.map(part => part.answers[0]), marks: task.fields.map(() => "correct"), ticks: new Set(), checked: true, reveal: false });
    }
    const first = order.findIndex(task => !set.drafts.has(task));
    set.index = first < 0 ? order.length : first;
    const saved = readReview("daily-draft");
    if (saved?.day === day) {
      for (const [id, state] of saved.states) {
        const task = byId.get(id);
        if (order.includes(task) && compatibleGrammarDraft(task, state)) set.drafts.set(task, { ...state, ticks:new Set(state.ticks), helped:new Set(state.helped) });
      }
      set.index = Math.min(saved.index, order.length);
    }
    dailySession = { day, set, catalog };
  }
  activeSet = dailySession.set;
  renderExercise();
  get("storage-note").hidden = storageAvailable;
}

function finishDailyCard(id) {
  const batch = readReview("batch");
  if (batch?.day === studyDay() && !batch.completed.includes(id)) {
    saveReview("batch", { ...batch, completed: [...batch.completed, id] });
  }
}

