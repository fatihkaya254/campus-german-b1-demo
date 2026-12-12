"use strict";

const generalExamTitle = "Kapitel 1–10 · Genel deneme";
const generalExamKey = "general-exam.v1";
const generalExamBank = new Map();

for (const {chapter, grammar, phrases} of [...examEarly, ...examMiddle, ...examLate]) {
  for (const [source, line, reason, options] of grammar) {
    const match = line.match(/\[([^\]]+)\]/u);
    const id = "g" + chapter + "-" + courseId(line);
    generalExamBank.set(id, {id, chapter, source, prompt: line.replace(match[0], "___"),
      answers: match[1].split("|"), options, reason, kind: options ? "choice" : "write"});
  }
  for (const [key, prompt, options, correct, reason] of phrases) {
    const id = "r" + chapter + "-" + courseId(prompt);
    generalExamBank.set(id, {id, chapter, source: "Redemittel-" + chapter + "-karma-" + key,
      prompt, answers: [options[correct]], options, reason, kind: "phrase"});
  }
}

function newGeneralExam(previous = []) {
  const available = [...generalExamBank.values()].filter(q => !previous.includes(q.id));
  const selected = [];
  for (let chapter = 1; chapter <= 10; chapter++) {
    for (const kind of ["choice", "write", "phrase"]) {
      selected.push(shuffledWords(available.filter(q => q.chapter === chapter && q.kind === kind))[0]);
    }
  }
  const questions = shuffledWords(selected);
  return {order: questions.map(q => q.id), index: 0, answers: {}, grades: null,
    options: Object.fromEntries(questions.filter(q => q.options).map(q => [q.id, shuffledWords(q.options)]))};
}

function validGeneralExam(s) {
  if (!s || !Array.isArray(s.order) || s.order.length !== 30 || new Set(s.order).size !== 30 ||
      !Number.isInteger(s.index) || s.index < 0 || s.index >= 30 || !s.answers || !s.options) return false;
  const slots = new Set();
  for (const id of s.order) {
    const q = generalExamBank.get(id);
    if (!q) return false;
    slots.add(q.chapter + "/" + q.kind);
    const options = s.options[id];
    if (q.options && (!Array.isArray(options) || options.length !== q.options.length ||
        !q.options.every(option => options.includes(option)))) return false;
    if (s.answers[id] !== undefined && typeof s.answers[id] !== "string") return false;
  }
  return slots.size === 30 && (s.grades === null || Array.isArray(s.grades) && s.grades.length === 30 &&
    s.grades.every(grade => ["correct", "wrong", "empty"].includes(grade)));
}

function generalGrade(q, value = "") {
  if (!value.trim()) return "empty";
  return q.answers.some(a => exerciseAnswer(a) === exerciseAnswer(value)) ? "correct" : "wrong";
}

function examPracticeTarget(q) {
  const topic = studyTopic(q.source);
  return topic.contrast ? topic : primaryContrastFor(topic);
}

function showGeneralExam(root) {
  root.replaceChildren();
  const saved = readReview(generalExamKey);
  const state = validGeneralExam(saved) ? saved : null;
  function start() {
    saveReview(generalExamKey, newGeneralExam(state?.order));
    rememberWork(generalExamKey, generalExamTitle, "#genel-deneme", true);
    refresh();
  }
  function refresh() {
    showGeneralExam(root);
    (root.querySelector("[data-focus]") || get("panel-title")).focus();
  }
  if (!state) {
    const intro = section("30 soru");
    intro.append(el("p", "Her Kapitel’den iki gramer sorusu ve bir konuşma durumu geliyor. Cevaplarını bitirmeden önce değiştirebilirsin. Sonucu turun sonunda göreceksin."),
      exerciseButton("Denemeye başla", start, true));
    root.append(intro);
    return;
  }
  if (state.grades) {
    renderGeneralResult(root, state, start);
    return;
  }
  const q = generalExamBank.get(state.order[state.index]);
  const sheet = el("article", undefined, "exercise-sheet exam-paper");
  const heading = el("h2", q.prompt);
  heading.lang = q.kind === "phrase" ? "tr" : "de";
  heading.tabIndex = -1;
  heading.dataset.focus = "";
  sheet.append(el("p", "Soru " + (state.index + 1) + " / 30", "exercise-meta"), heading);
  function answer(value) {
    state.answers[q.id] = value;
    saveReview(generalExamKey, state);
  }
  if (q.options) {
    const group = el("fieldset", undefined, "answer-choices");
    group.append(el("legend", "Bir cevap seç"));
    for (const option of state.options[q.id]) {
      const row = el("label", undefined, "answer-choice"), radio = el("input");
      radio.type = "radio";
      radio.name = "general-choice";
      radio.checked = state.answers[q.id] === option;
      radio.onchange = () => answer(option);
      const text = el("span", option);
      text.lang = "de";
      row.append(radio, text);
      group.append(row);
    }
    sheet.append(group);
  } else {
    const label = el("label", "Almanca cevabın"), input = el("input");
    input.lang = "de";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.value = state.answers[q.id] || "";
    input.oninput = () => answer(input.value);
    label.append(input);
    sheet.append(label);
  }

  function go(index) {
    state.index = index;
    saveReview(generalExamKey, state);
    refresh();
  }
  function finish() {
    state.grades = state.order.map(id => generalGrade(generalExamBank.get(id), state.answers[id]));
    saveReview(generalExamKey, state);
    rememberWork(generalExamKey, generalExamTitle, "#genel-deneme", false);
    refresh();
  }
  function confirmFinish() {
    const skipped = state.order.filter(id => !state.answers[id]?.trim());
    if (!skipped.length) return finish();
    const warning = section(skipped.length + " soruyu boş bıraktın");
    warning.append(el("p", "Şimdi bitirirsen bu sorular sonuçta boş görünecek."));
    const actions = el("div", undefined, "actions");
    const back = exerciseButton("İlk boş soruya dön", () => go(state.order.indexOf(skipped[0])), true);
    actions.append(back, exerciseButton("Bu şekilde bitir", finish));
    warning.append(actions);
    root.replaceChildren(warning);
    back.focus();
  }
  const nav = el("div", undefined, "actions");
  const prev = exerciseButton("Önceki", () => go(state.index - 1));
  prev.disabled = state.index === 0;
  nav.append(prev);
  if (state.index < state.order.length - 1) nav.append(exerciseButton("Sonraki", () => go(state.index + 1), true));
  nav.append(exerciseButton("Denemeyi bitir", confirmFinish, state.index === state.order.length - 1));
  sheet.append(nav);
  root.append(sheet);
}

function renderGeneralResult(root, state, start) {
  const rows = state.order.map((id, i) => ({q: generalExamBank.get(id), grade: state.grades[i]}));
  const missed = rows.filter(r => r.grade !== "correct");
  const count = (list, grade) => list.filter(r => r.grade === grade).length;
  function practice(q, label, cls) {
    return link(label, pathTo("konu-calismasi", {id: examPracticeTarget(q).id, deneme: 1}), cls);
  }
  const summary = section("Deneme sonucu");
  summary.firstChild.tabIndex = -1;
  summary.firstChild.dataset.focus = "";
  summary.append(el("p", (30 - missed.length) + " doğru · " + count(rows, "wrong") + " yanlış · " + count(rows, "empty") + " boş", "next-title"));
  const actions = el("div", undefined, "actions");
  if (missed.length) actions.append(practice(missed[0].q, "Eksiklerimi çalış", "button primary"));
  actions.append(exerciseButton("Yeni deneme başlat", start, !missed.length));
  summary.append(actions);
  root.append(summary);

  const breakdown = section("Beceri ve Kapitel sonuçları");
  const counts = el("dl", undefined, "exam-counts");
  function score(label, list) {
    counts.append(el("dt", label), el("dd", count(list, "correct") + " / " + list.length + " doğru"));
  }
  score("Grammatik", rows.filter(r => r.q.kind !== "phrase"));
  score("Redemittel", rows.filter(r => r.q.kind === "phrase"));
  for (let chapter = 1; chapter <= 10; chapter++) score("Kapitel " + chapter, rows.filter(r => r.q.chapter === chapter));
  breakdown.append(counts);
  root.append(breakdown);
  if (!missed.length) return;
  const corrections = section("Yanlış ve boş cevaplar");
  for (const {q, grade} of missed) {
    const details = el("details");
    const number = state.order.indexOf(q.id) + 1;
    details.append(el("summary", "Soru " + number + " · Kapitel " + q.chapter + " · " + (grade === "empty" ? "Boş" : "Yanlış")));
    const prompt = el("p", q.prompt);
    prompt.lang = q.kind === "phrase" ? "tr" : "de";
    const compare = el("dl", undefined, "exam-compare");
    for (const [label, value] of [["Cevabın", state.answers[q.id]?.trim() || "Boş"], ["Kabul edilen cevap", q.answers.join(" / ")]]) {
      const column = el("div"), response = el("dd", value);
      response.lang = value === "Boş" ? "tr" : "de";
      column.append(el("dt", label), response);
      compare.append(column);
    }
    details.append(prompt, compare, el("p", q.reason), practice(q, "Bu ayrımı çalış", "text-link"));
    corrections.append(details);
  }
  root.append(corrections);
}
