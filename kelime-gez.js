"use strict";

function filteredWordReturnLabel() {
  return readReview("learn.return")?.startsWith("kelime-gez?") ? "Kelime turuna dön" : "Kelime listesine dön";
}

function showWordTour(root, q) {
  const number = Number(q.get("c"));
  const chapter = wordChapters[number - 1];
  if (!chapter) {
    root.append(link("Kelime alıştırmalarına dön", "moduller?alan=kelime", "text-link"));
    const list = section("Gezmek istediğin Kapitel’i seç");
    for (const [i, item] of wordChapters.entries()) {
      list.append(detailRow("Kapitel " + (i + 1) + " · " + item.title, item.words.length + " kelime", pathTo("kelime-gez", {c:i + 1})));
    }
    root.append(list);
    return;
  }
  const group = wordGroups.find(item => item.tag === q.get("grup"));
  const unit = Number(q.get("unite")) === number ? number : undefined;
  const words = group ? chapter.words.filter(w => w.tag === group.tag) : chapter.words;
  const picker = wordPickerPath(number, undefined, unit);
  root.append(link("Kelime gruplarına dön", picker, "text-link"));
  if (!words.length) return;
  const positionKey = "browse." + number + "." + (group?.tag || "all");
  const saved = readReview(positionKey);
  let index = Math.max(0, words.findIndex(w => w.id === saved));
  const reader = el("section", undefined, "tour-reader");
  const meta = el("div", undefined, "tour-meta");
  const count = el("span");
  meta.append(el("strong", "Kapitel " + number + " · " + chapter.title + (group ? " · " + group.label : "")), count);
  const card = el("article", undefined, "tour-card");
  card.setAttribute("aria-live", "polite");
  card.setAttribute("aria-atomic", "true");
  const marks = el("div", undefined, "tour-marks");
  const known = exerciseButton("Biliyorum", () => mark("known"));
  const unknown = exerciseButton("Bilmiyorum", () => mark("unknown"));
  marks.append(known, unknown);
  const nav = el("div", undefined, "tour-nav");
  const prev = exerciseButton("← Önceki", () => move(-1));
  const next = exerciseButton("Sonraki →", () => move(1));
  prev.dataset.tourKey = "ArrowLeft";
  next.dataset.tourKey = "ArrowRight";
  nav.append(prev, next);
  const actions = el("div", undefined, "tour-study");
  const practice = link(group ? "Grubu çalış" : "Grup seç ve çalış", group ? wordPickerPath(number, group.tag, unit) + "&basla=1" : picker, "button primary");
  const studyUnknown = exerciseButton("Bilmediklerimi çalış", () => startFilteredWords(unknownWords()));
  actions.append(practice, studyUnknown);
  reader.append(meta, card, marks, nav, actions);
  root.append(reader);

  function unknownWords() {
    return words.filter(w => wordProgress(w.id).mark === "unknown");
  }
  function updateMarks() {
    const word = words[index];
    known.setAttribute("aria-pressed", String(knowsWord(word)));
    unknown.setAttribute("aria-pressed", String(wordProgress(word.id).mark === "unknown"));
    const n = unknownWords().length;
    studyUnknown.textContent = "Bilmediklerimi çalış (" + n + ")";
    studyUnknown.disabled = !n;
  }
  function mark(value) {
    const word = words[index];
    markWord(word.id, wordProgress(word.id).mark === value ? "none" : value);
    updateMarks();
  }
  function draw() {
    const w = words[index];
    const term = el("h2", w.de);
    term.lang = "de";
    const text = el("div", undefined, "tour-words");
    text.append(term, el("p", w.tr, "tour-meaning"));
    if (w.example || w.pattern || w.cue) {
      const example = el("p", w.example || w.pattern || w.cue, "tour-example");
      example.lang = "de";
      text.append(example);
    }
    card.replaceChildren(text);
    const tile = tourImageIndex.get(w.id) ?? tourImageIndex.get(w.de);
    if (tile !== undefined) {
      const art = el("span", undefined, "tour-art");
      art.setAttribute("aria-hidden", "true");
      art.style.backgroundPosition = (-96 * (tile % 12)) + "px " + (-96 * Math.floor(tile / 12)) + "px";
      card.prepend(art);
    }
    count.textContent = (index + 1) + " / " + words.length;
    prev.disabled = index === 0;
    next.disabled = index === words.length - 1;
    updateMarks();
  }
  function move(delta) {
    const target = index + delta;
    if (target < 0 || target >= words.length) return;
    index = target;
    saveReview(positionKey, words[index].id);
    draw();
  }
  let start;
  card.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = {id:event.pointerId, x:event.clientX, y:event.clientY};
    card.setPointerCapture(event.pointerId);
  };
  card.onpointercancel = () => { start = null; };
  card.onpointerup = event => {
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1);
  };
  draw();
  const credit = el("small", undefined, "tour-credit");
  const source = el("a", "OpenMoji");
  source.href = "https://openmoji.org/";
  const license = el("a", "CC BY-SA 4.0");
  license.href = "https://creativecommons.org/licenses/by-sa/4.0/";
  credit.append("Çizimler ", source, " · ", license, " · Boyutlandırılmıştır.");
  reader.append(credit);
}

document.addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing || event.defaultPrevented) return;
  if (event.target.isContentEditable || event.target.closest?.("input, textarea, select, [role=slider]")) return;
  const button = document.querySelector('#panel:not([hidden]) .tour-nav [data-tour-key="' + event.key + '"]');
  if (button && !button.disabled) {
    event.preventDefault();
    button.click();
  }
});
