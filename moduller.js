"use strict";

const persons = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"];
const columns = [
  ["present", "Präsens"],
  ["past", "Präteritum"],
  ["perfect", "Perfekt"],
  ["subjunctive", "Konjunktiv II (Gegenwart)"]
];
const get = id => document.getElementById(id);
const select = get("verb");
const cells = [];
const drafts = new Map();
const modalVerbs = new Set(["können", "müssen", "dürfen", "sollen", "wollen", "mögen"]);
const statusLabels = { correct: "Doğru, kilitli", wrong: "Yanlış", empty: "Boş" };
let currentVerb;
let draft;

function newDraft() {
  return {
    values: Array(24).fill(""),
    statuses: Array(24).fill(""),
    helped: new Set(),
    checked: false,
    revealed: false
  };
}

function buildGrid() {
  for (const [row, person] of persons.entries()) {
    const tr = get("grid").insertRow();
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.lang = "de";
    heading.textContent = person;
    tr.append(heading);

    for (const [column, label] of columns) {
      const index = cells.length;
      const td = tr.insertCell();
      const mobileLabel = document.createElement("label");
      mobileLabel.className = "mobile-label";
      mobileLabel.htmlFor = "answer-" + index;
      mobileLabel.textContent = label;
      const input = document.createElement("input");
      input.id = mobileLabel.htmlFor;
      input.lang = "de";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("autocapitalize", "none");
      input.setAttribute("aria-label", person + " · " + label);
      const status = document.createElement("span");
      status.className = "cell-state";
      status.id = "status-" + index;
      const solution = document.createElement("span");
      solution.className = "solution";
      solution.id = "solution-" + index;
      input.setAttribute("aria-describedby", status.id + " " + solution.id);
      const field = document.createElement("div");
      field.className = "answer-field";
      field.append(input, status);
      td.append(mobileLabel, field, solution);
      input.addEventListener("input", () => {
        draft.values[index] = input.value;
        draft.statuses[index] = "";
        renderCell(cells[index], index);
        updateSummary();
      });
      cells.push({ row, column, td, input, status, solution });
    }
  }
}

function normalized(value) {
  return value.normalize("NFC").trim().replace(/\s+/gu, " ").toLocaleLowerCase("de");
}

function updateCount() {
  get("filled").textContent = draft.values.filter(value => value.trim()).length + " / 24";
}

function answers(cell) {
  return currentVerb[cell.column][cell.row].split("/");
}

function renderCell(cell, index) {
  const status = draft.statuses[index];
  const value = draft.values[index];
  const locked = status === "correct";
  const hint = draft.revealed && !locked ? answers(cell)[0] : "";
  cell.td.dataset.status = status;
  if (cell.input.value !== value) cell.input.value = value;
  cell.input.readOnly = locked;
  cell.input.tabIndex = locked ? -1 : 0;
  cell.input.setAttribute("aria-invalid", String(status === "wrong"));
  cell.status.textContent = statusLabels[status] || "";
  cell.input.placeholder = value.length ? "" : hint;
  cell.solution.textContent = hint ? "Doğrusu · " + hint : "";
  cell.solution.classList.toggle("visually-hidden", !value.length);
}

function updateSummary() {
  updateCount();
  const correct = draft.statuses.filter(status => status === "correct").length;
  const wrong = draft.statuses.filter(status => status === "wrong").length;
  const empty = draft.values.filter(value => !value.trim()).length;
  const pending = cells.length - correct - wrong - empty;
  const complete = correct === cells.length;
  const totals = [correct + " doğru", wrong + " yanlış", empty + " boş"];
  if (pending) totals.push(pending + " kontrol bekliyor");
  if (draft.checked) {
    const message = totals.join(" · ");
    if (get("result").textContent !== message) get("result").textContent = message;
  } else {
    get("result").textContent = "";
  }
  get("check").hidden = complete;
  get("check").textContent = draft.checked ? "Tekrar kontrol et" : "Tüm tabloyu kontrol et";
  get("again").hidden = !complete;
  get("reveal").hidden = complete;
}

function render() {
  cells.forEach(renderCell);
  updateSummary();
  get("reveal").textContent = draft.revealed ? "Cevapları gizle" : "Cevapları göster";
  get("reveal").setAttribute("aria-pressed", String(draft.revealed));
}

function chooseVerb() {
  currentVerb = verbs[select.selectedIndex];
  if (!drafts.has(currentVerb.name)) {
    const saved = readReview("grid:" + currentVerb.name);
    drafts.set(currentVerb.name, saved ? { ...saved, helped: new Set(saved.helped) } : newDraft());
  }
  draft = drafts.get(currentVerb.name);
  get("verb-title").textContent = currentVerb.name;
  for (const button of get("verb-list").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.value === currentVerb.name));
  }
  get("meaning").textContent = currentVerb.meaning;
  get("modal-note").hidden = !modalVerbs.has(currentVerb.name);
  get("source").href = currentVerb.source;
  render();
}

get("check").addEventListener("click", () => {
  draft.statuses = cells.map((cell, index) => {
    const value = normalized(draft.values[index]);
    if (!value) return "empty";
    const correct = answers(cell).includes(value);
    if (draft.statuses[index] !== "correct") {
      const id = verbReviewId(currentVerb.name, cell.column, cell.row);
      draft.attempt ??= newAttempt();
      recordReview(id, correct, draft.helped.has(index));
      trackPart(courseTasks.get(id), 0, correct, draft.helped.has(index), draft.attempt, draft.values[index]);
    }
    return correct ? "correct" : "wrong";
  });
  draft.checked = true;
  render();
  const first = cells.find(cell => cell.td.dataset.status === "wrong") || cells.find(cell => !cell.input.readOnly);
  if (first) {
    first.input.focus();
    first.input.select();
  } else {
    get("again").focus();
  }
});

get("skip-verbs").addEventListener("click", () => {
  const available = cells.find(cell => !cell.input.readOnly);
  (available?.input || get("again")).focus();
});

get("again").addEventListener("click", () => {
  saveReview("grid:" + currentVerb.name, null);
  drafts.delete(currentVerb.name);
  chooseVerb();
  cells[0].input.focus();
});

get("reveal").addEventListener("click", () => {
  draft.revealed = !draft.revealed;
  if (draft.revealed) {
    cells.forEach((cell, index) => {
      if (draft.statuses[index] === "correct") return;
      draft.helped.add(index);
      exposeReviewAnswer(verbReviewId(currentVerb.name, cell.column, cell.row));
    });
  }
  render();
});

function showRoute(moveFocus) {
  get("task-material").querySelector("audio")?.pause();
  const needsName = !pairInfo()?.name;
  get("name-screen").hidden = !needsName;
  get("course-nav").hidden = needsName;
  get("profile-link").hidden = needsName;
  if(!needsName){
    const name=pairInfo().name;
    get("profile-name").textContent=name;
    get("profile-initial").textContent=Array.from(name)[0].toLocaleUpperCase("tr");
    get("profile-link").setAttribute("aria-label","Profilim · "+name);
  }
  if (needsName) {
    for (const id of ["panel","home","word-learn","practice","exercises"]) get(id).hidden = true;
    document.title = "İsmin ne? · Campus German B1";
    return;
  }
  const [route = "", query = ""] = location.hash.slice(1).split("?");
  const q = new URLSearchParams(query);
  const isFiltered = route === "kelime-turu" && !!readReview("learn.filtered")?.round;
  const learning = route === "kelime-ogren" || isFiltered;
  const practice = route === "fiil-tablosu";
  const topic = studyTopic(q.get("id"));
  const scoped = route === "konu-calismasi" && topic;
  const exercise = Object.hasOwn(exerciseModules, route) || !!scoped;
  const modules = route === "moduller";
  const panel = !learning && !practice && !exercise && !modules;
  get("panel").hidden = !panel;
  get("home").hidden = !modules;
  get("word-learn").hidden = !learning;
  get("practice").hidden = !practice;
  get("exercises").hidden = !exercise;
  if (panel) renderPanel(route, q);
  if (modules) practiceMenu(q.get("alan"));
  if (learning) {
    const chapter = Number(q.get("c"));
    if (chapter >= 1 && chapter <= 10) saveReview("learn.chapter", chapter - 1);
    openWordLearning(isFiltered);
    if(!isFiltered && q.get("basla")==="1"){
      q.delete("basla");history.replaceState(null,"","#"+pathTo(route,Object.fromEntries(q)));
      if(!learnState.round?.queue.length)beginWordRound();
    }
  }
  if (practice && verbs.some(v => v.name === q.get("verb"))) {
    select.value = q.get("verb");
    chooseVerb();
  }
  if (scoped) openScopedTopic(topic, q.has("zor"));
  else if (exercise) openExerciseModule(route);
  const area=practiceAreas.find(g=>g.id===q.get("alan") && g.modules.some(([r])=>r===route));
  const sourceChapter=learning && Number(q.get("unite"));
  const fromUnit=sourceChapter>=1 && sourceChapter<=wordChapters.length;
  const parentRoute=fromUnit ? pathTo("kapiteller",{c:sourceChapter}) : scoped ? pathTo("konu",{id:topic.id,unite:q.get("unite")}) : isFiltered ? readReview("learn.return")||"kelimelerim" : pathTo("moduller",{alan:area?.id});
  const parentLabel=fromUnit ? "Ünite "+sourceChapter+" içeriğine dön" : scoped ? "Konuya dön" : isFiltered ? "Kelime listesine dön" : area ? area.title+" alıştırmalarına dön" : "Alıştırmalara dön";
  for(const back of document.querySelectorAll("#word-learn .back-link,#practice .back-link,#exercises .back-link")){
    back.href="#"+parentRoute;back.textContent=parentLabel;
  }
  const active=route==="yedek"?"yedek":fromUnit||scoped||isFiltered||["kapiteller","konular","konu","kelimelerim"].includes(route)?"kapiteller":modules||learning||practice||exercise?"moduller":"ozet";
  for (const a of document.querySelectorAll("#course-nav a,#profile-link")) {
    if (a.hash.slice(1) === active) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  }
  const title = document.querySelector(panel ? "#panel-title" : learning ? "#word-learn h1" : practice ? "#practice h1" : exercise ? "#exercise-title" : "#home h1");
  document.title = title.textContent + " · Campus German B1";
  if (moveFocus) {
    title.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

for (const verb of verbs) {
  select.add(new Option(verb.name, verb.name));
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.value = verb.name;
  button.textContent = verb.name;
  button.addEventListener("click", () => {
    select.value = verb.name;
    chooseVerb();
  });
  item.append(button);
  get("verb-list").append(item);
}
buildCourseCatalog();
buildGrammarIndex();
for (const [route, module] of Object.entries(exerciseModules)) module.route = route;
migrateLearning();
buildGrid();
chooseVerb();
select.addEventListener("change", chooseVerb);
window.addEventListener("hashchange", () => showRoute(true));
showRoute(false);

function saveGrid() {
  saveReview("grid:" + currentVerb.name, { ...draft, helped: [...draft.helped] });
  const pending = draft.values.some(v => v.trim()) && draft.statuses.some(s => s !== "correct");
  rememberWork("grid:" + currentVerb.name, currentVerb.name + " · Fiil tablosu", "#fiil-tablosu?verb=" + currentVerb.name, pending);
}
get("grid").addEventListener("input", saveGrid);
for (const id of ["again","check","reveal"]) get(id).addEventListener("click", saveGrid);
if (location.protocol === "https:" && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./cevrimdisi.js").catch(() => { /* Online use and file-based offline use remain available. */ });
}
