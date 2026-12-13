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

function basicVerbMode() {
  return get("verb-mode").value === "basic";
}

function visibleVerbCell(cell) {
  return Boolean(currentVerb[cell.column][cell.row]) &&
    (!basicVerbMode() || (cell.row === 2 && cell.column !== "subjunctive"));
}

function answers(cell) {
  return currentVerb[cell.column][cell.row].split("/");
}

function renderCell(cell, index) {
  const visible = visibleVerbCell(cell);
  cell.td.hidden = !visible;
  cell.input.disabled = !visible;
  if (!visible) return;
  const status = draft.statuses[index];
  const value = draft.values[index];
  const locked = status === "correct";
  const hint = draft.revealed && draft.helped.has(index) && !locked ? answers(cell)[0] : "";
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
  const visible = cells.map((cell, index) => ({cell, index})).filter(({cell}) => visibleVerbCell(cell));
  const correct = visible.filter(({index}) => draft.statuses[index] === "correct").length;
  const wrong = visible.filter(({index}) => draft.statuses[index] === "wrong").length;
  const empty = visible.filter(({index}) => !draft.values[index].trim()).length;
  const pending = visible.length - correct - wrong - empty;
  const complete = correct === visible.length;
  get("filled").textContent = (visible.length - empty) + " / " + visible.length;
  get("full-verb").hidden = !basicVerbMode();
  get("next-verb").hidden = !basicVerbMode();
  const totals = [correct + " doğru", wrong + " yanlış", empty + " boş"];
  if (pending) totals.push(pending + " kontrol bekliyor");
  if (draft.checked) {
    const message = totals.join(" · ");
    if (get("result").textContent !== message) get("result").textContent = message;
  } else {
    get("result").textContent = "";
  }
  get("check").hidden = complete;
  get("check").textContent = draft.checked ? "Tekrar kontrol et" : basicVerbMode() ? "Üç biçimi kontrol et" : "Tüm tabloyu kontrol et";
  get("again").hidden = !complete;
  get("reveal").hidden = complete;
}

function render() {
  for (const [row, tr] of [...get("grid").rows].entries()) {
    tr.hidden = !currentVerb.present[row] || (basicVerbMode() && row !== 2);
    tr.firstElementChild.textContent = verbPersonLabel(currentVerb, row);
  }
  get("grid").closest("table").tHead.rows[0].lastElementChild.hidden = basicVerbMode();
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
  filterVerbList();
  get("meaning").textContent = [currentVerb.meaning, currentVerb.pattern].filter(Boolean).join(" · ");
  get("verb-instruction").textContent = basicVerbMode()
    ? "Schreibe die drei Formen für er/sie/es. Nenne im Perfekt das Hilfsverb."
    : "Ergänze die Verbformen ohne Subjektpronomen. Schreibe im Perfekt das Hilfsverb mit. Verwende im Konjunktiv II die einfache Form.";
  get("modal-note").hidden = !modalVerbs.has(currentVerb.name);
  get("source").href = currentVerb.source;
  render();
}

get("check").addEventListener("click", () => {
  draft.statuses = cells.map((cell, index) => {
    if (!visibleVerbCell(cell)) return draft.statuses[index];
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
  const first = cells.find(cell => visibleVerbCell(cell) && cell.td.dataset.status === "wrong") || firstEditableCell();
  if (first) {
    first.input.focus();
    first.input.select();
  } else {
    get("again").focus();
  }
});

function firstEditableCell() {
  return cells.find(cell => visibleVerbCell(cell) && !cell.input.readOnly);
}

get("skip-verbs").addEventListener("click", () => {
  const available = firstEditableCell();
  (available?.input || get("again")).focus();
});

get("again").addEventListener("click", () => {
  for (const [index, cell] of cells.entries()) {
    if (!visibleVerbCell(cell)) continue;
    draft.values[index] = "";
    draft.statuses[index] = "";
    draft.helped.delete(index);
  }
  draft.checked = false;
  draft.revealed = false;
  draft.attempt = newAttempt();
  render();
  firstEditableCell()?.input.focus();
});

get("reveal").addEventListener("click", () => {
  draft.revealed = !draft.revealed;
  if (draft.revealed) {
    cells.forEach((cell, index) => {
      if (!visibleVerbCell(cell) || draft.statuses[index] === "correct") return;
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
  if (learning) openWordLearning(isFiltered, q);
  if (practice) {
    get("verb-mode").value = q.get("mode") === "basic" ? "basic" : "all";
    if (verbs.some(verb => verb.name === q.get("verb"))) select.value = q.get("verb");
    if (basicVerbMode() && !teacherVerbNames.includes(select.value)) select.value = teacherVerbNames[0];
    chooseVerb();
  }
  const related = scoped && primaryContrastFor(topic);
  const contrastLink = get("related-contrast");
  contrastLink.hidden = !related;
  if (related) {
    contrastLink.href = "#" + pathTo("konu-calismasi", { id: related.id, unite: q.get("unite") });
    contrastLink.textContent = "Karışık çalış · " + related.caption.de;
  }
  if (scoped) openScopedTopic(topic, q.has("zor"), topic.group === "Redemittel" && !topic.contrast && q.has("ipucusuz"));
  else if (exercise) openExerciseModule(route);
  const area=practiceAreas.find(g=>g.id===q.get("alan") && g.modules.some(([r])=>r===route));
  const sourceChapter=learning && Number(q.get("unite"));
  const fromUnit=sourceChapter>=1 && sourceChapter<=wordChapters.length;
  const parentRoute=fromUnit ? pathTo("kapiteller",{c:sourceChapter}) : scoped ? pathTo("konu",{id:topic.id,unite:q.get("unite")}) : isFiltered ? readReview("learn.return")||"kelimelerim" : pathTo("moduller",{alan:area?.id});
  const parentLabel=fromUnit ? "Ünite "+sourceChapter+" içeriğine dön" : scoped ? "Konuya dön" : isFiltered ? filteredWordReturnLabel() : area ? area.title+" alıştırmalarına dön" : "Alıştırmalara dön";
  for(const back of document.querySelectorAll("#word-learn .back-link,#practice .back-link,#exercises .back-link")){
    back.href="#"+parentRoute;back.textContent=parentLabel;
  }
  if (scoped && q.has("deneme")) {
    const back = document.querySelector("#exercises .back-link");
    back.href = "#genel-deneme";
    back.textContent = "Deneme sonucuna dön";
  }
  if (learning && !isFiltered && learnChapter >= 0) {
    const back = document.querySelector("#word-learn .back-link");
    if (!get("word-exercise").hidden) {
      back.href = "#" + wordPickerPath(learnChapter + 1, undefined, fromUnit ? sourceChapter : undefined);
      back.textContent = "Kelime gruplarına dön";
    } else if (!fromUnit) {
      back.href = "#" + wordPickerPath();
      back.textContent = "Tüm Kapitellere dön";
    }
  }
  const active=route==="yedek"?"yedek":fromUnit||scoped||isFiltered||["kapiteller","konular","konu","kelimelerim"].includes(route)?"kapiteller":modules||learning||practice||exercise||route==="kelime-gez"||route==="genel-deneme"?"moduller":"ozet";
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

function filterVerbList() {
  const query = normalized(get("verb-search").value);
  for (const option of select.options) {
    const listed = !basicVerbMode() || teacherVerbNames.includes(option.value);
    option.hidden = !listed;
    option.disabled = !listed;
  }
  for (const button of get("verb-list").querySelectorAll("button")) {
    const listed = !basicVerbMode() || teacherVerbNames.includes(button.value);
    button.parentElement.hidden = !listed || !normalized(button.value).includes(query);
    button.setAttribute("aria-pressed", String(button.value === select.value));
  }
}

function verbPath() {
  const q = new URLSearchParams(location.hash.split("?")[1]);
  q.set("verb", select.value);
  if (basicVerbMode()) q.set("mode", "basic");
  else q.delete("mode");
  return "#fiil-tablosu?" + q;
}

function changeVerb() {
  if (basicVerbMode() && !teacherVerbNames.includes(select.value)) select.value = teacherVerbNames[0];
  history.replaceState(null, "", verbPath());
  chooseVerb();
}

get("verb-mode").addEventListener("change", () => {
  draft.revealed = false;
  changeVerb();
});
get("full-verb").addEventListener("click", () => {
  get("verb-mode").value = "all";
  draft.revealed = false;
  changeVerb();
  firstEditableCell()?.input.focus();
});
get("next-verb").addEventListener("click", () => {
  const i = teacherVerbNames.indexOf(select.value);
  select.value = teacherVerbNames[(i + 1) % teacherVerbNames.length];
  changeVerb();
  firstEditableCell()?.input.focus();
});
get("verb-search").addEventListener("input", filterVerbList);

for (const verb of verbs) {
  select.add(new Option(verb.name, verb.name));
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.value = verb.name;
  button.textContent = verb.name;
  button.addEventListener("click", () => {
    select.value = verb.name;
    changeVerb();
  });
  item.append(button);
  get("verb-list").append(item);
}
buildCourseCatalog();
buildGrammarIndex();
indexGrammarReviews();
for (const [route, module] of Object.entries(exerciseModules)) module.route = route;
migrateLearning();
restoreWeakGrammarReviews();
buildGrid();
chooseVerb();
select.addEventListener("change", changeVerb);
window.addEventListener("hashchange", () => showRoute(true));
showRoute(false);

function saveGrid() {
  saveReview("grid:" + currentVerb.name, { ...draft, helped: [...draft.helped] });
  const visible = cells.map((cell, index) => ({cell, index})).filter(({cell}) => visibleVerbCell(cell));
  const pending = visible.some(({index}) => draft.values[index].trim()) && visible.some(({index}) => draft.statuses[index] !== "correct");
  rememberWork("grid:" + currentVerb.name, currentVerb.name + " · Fiil tablosu", verbPath(), pending);
}
get("grid").addEventListener("input", saveGrid);
for (const id of ["again","check","reveal"]) get(id).addEventListener("click", saveGrid);
if (location.protocol === "https:" && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./cevrimdisi.js").catch(() => { /* Online use and file-based offline use remain available. */ });
}
