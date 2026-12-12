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
  const delayed = Number.isInteger(old.lastDay) && day - old.lastDay >= 7;
  saveReview(id, {
    lastDay: day, due: day + (reviewIntervals[stage] || 1), stage,
    correct, usedHelp, delayedCount: (old.delayedCount || 0) + Number(delayed),
    delayedCorrect: (old.delayedCorrect || 0) + Number(delayed && success)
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
    prompt: task.prompt, detail: task.detail, hint: task.hint, fields: [part]
  })));
  const conjugations = [];
  // Offset each verb's first person and tense so a new batch practises several forms.
  for (let turn = 0; turn < persons.length * columns.length; turn++) {
    for (const [i, verb] of verbs.entries()) {
      const row = (Math.floor(turn / columns.length) + i) % persons.length;
      const [column, label] = columns[(turn + i + 1) % columns.length];
      const id = verbReviewId(verb.name, column, row);
      const part = field("Fiil biçimi", ...verb[column][row].split("/"));
      part.reviewId = id;
      const cue = verb.name + " · " + persons[row] + " · " + label;
      const context = readReview(id)?.lastDay !== undefined && verbContexts[id];
      conjugations.push({ prompt: context || cue, detail: context ? cue : "", fields: [part] });
    }
  }
  const cards = [];
  conjugations.forEach((card, i) => {
    cards.push(card);
    if (i < vocabulary.length) cards.push(vocabulary[i]);
  });
  const lexical = courseWords.map(word => {
    const part = field("Almanca karşılığı", word.de, ...(word.accept || []));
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

function openDaily() {
  const day = studyDay();
  if (!dailySession || dailySession.day !== day) {
    const catalog = dailyCatalog();
    const byId = new Map(catalog.map(task => [task.fields[0].reviewId, task]));
    let batch = readReview("batch");
    if (batch?.day !== day || !Array.isArray(batch.ids)) {
      const due = [], fresh = [];
      for (const id of byId.keys()) {
        const record = id.startsWith("lex/") ? wordProgress(id.slice(4)) : readReview(id);
        const date = id.startsWith("lex/") ? effectiveWordDue(record) : record?.due;
        if (!Number.isInteger(date)) {
          if (record?.mark !== "known") fresh.push(id);
        } else if (date <= day) due.push({ id, due: date });
      }
      due.sort((a, b) => a.due - b.due);
      batch = { day, ids: [...due.map(item => item.id), ...fresh].slice(0, 10), completed: [] };
      saveReview("batch", batch);
    }
    const order = batch.ids.filter(id => byId.has(id)).map(id => byId.get(id));
    const set = makeSet(order, false);
    for (const task of order) {
      if (!batch.completed.includes(task.fields[0].reviewId)) continue;
      set.drafts.set(task, { values: [task.fields[0].answers[0]], marks: ["correct"], checked: true, reveal: false });
    }
    const first = order.findIndex(task => !set.drafts.has(task));
    set.index = first < 0 ? order.length : first;
    const saved = readReview("daily-draft");
    if (saved?.day === day) {
      for (const [id, state] of saved.states) {
        const task = byId.get(id);
        if (order.includes(task)) set.drafts.set(task, { ...state, ticks:new Set(state.ticks), helped:new Set(state.helped) });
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

function showRetention() {
  let total = 0, correct = 0;
  for (const task of dailySession.catalog) {
    const record = task.lexId ? wordProgress(task.lexId) : readReview(task.fields[0].reviewId);
    total += record?.delayedCount || 0;
    correct += record?.delayedCorrect || 0;
  }
  get("task-feedback").textContent = total
    ? "En az 7 gün sonra, ilk denemede yardımsız doğru: " + correct + " / " + total + "."
    : "En az 7 gün arayla yaptığın ilk tekrar burada görünecek (0 / 0).";
}

