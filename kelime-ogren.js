"use strict";

const learnBatchSize = 5;
let learnChapter, learnWords, learnById, learnState;

function shuffledWords(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

let filteredLearning = false;
const wordGroups = [
  { tag: "aktif", label: "Aktif" },
  { tag: "konu", label: "Konu" },
  { tag: "tani", label: "Tanıma" }
];
let learnGroup, learnKey, learnHref;

function knowsWord(word) {
  const state = wordProgress(word.id);
  if (state.mark === "known") return true;
  return state.mark !== "unknown" && !state.weak && (state.level || 0) >= 2;
}

function wordGroupStats(chapter, tag) {
  const words = chapter.words.filter(word => word.tag === tag);
  return { total: words.length, known: words.filter(knowsWord).length };
}

function wordPickerPath(chapter, group, unit) {
  return pathTo("kelime-ogren", { c: chapter, grup: group, unite: unit, alan: unit ? undefined : "kelime" });
}

function renderWordPicker(chapter, unit) {
  const picker = get("word-picker");
  const heading = document.querySelector("#word-learn h1");
  const selected = wordChapters[chapter - 1];
  heading.textContent = selected ? "Kapitel " + chapter + " · " + selected.title : "Kelime öğren";
  const section = el("div", undefined, "word-index-heading");
  section.append(el("h2", selected ? "Kelime kategorileri" : "Kapitel seç"), el("span", "Bilinen / toplam"));
  const collectionSize = get("word-collection-size");
  collectionSize.textContent = selected
    ? selected.words.length + " kelime"
    : wordChapters.length + " Kapitel · " + courseWords.length.toLocaleString("tr-TR") + " kelime";
  collectionSize.hidden = false;
  const grid = el("div", undefined, selected ? "word-group-list" : "word-chapter-list");
  if (selected) {
    for (const {tag, label} of wordGroups) {
      const {known, total} = wordGroupStats(selected, tag);
      const saved = readReview("learn.group." + (chapter - 1) + "." + tag);
      const row = total ? link("", wordPickerPath(chapter, tag, unit) + "&basla=1", "word-group-link") : el("div", undefined, "word-group-link");
      row.append(el("strong", label), el("span", known + " / " + total + " bilinen"));
      if (total) row.append(el("span", saved?.round?.queue.length ? "Devam et" : "Çalış", "word-group-action"));
      const entry = el("section", undefined, "word-group-entry");
      entry.setAttribute("aria-label", label);
      entry.append(row);
      if (total) {
        const browse = link("Kelime turu", pathTo("kelime-gez", {c:chapter, grup:tag, unite:unit}), "text-link");
        browse.setAttribute("aria-label", label + " kelime turu");
        entry.append(browse);
      }
      grid.append(entry);
    }
    const legacy = readReview("learn.v1." + (chapter - 1));
    if (legacy?.round?.queue.length) grid.append(link("Önceki karma tura devam et", wordPickerPath(chapter, "karma", unit), "text-link"));
  } else {
    for (const [index, item] of wordChapters.entries()) {
      const card = link("", wordPickerPath(index + 1), "word-chapter-link");
      const number = el("span", String(index + 1).padStart(2, "0"), "chapter-folio");
      number.prepend(el("span", "Kapitel ", "chapter-caption"));
      const title = el("strong", item.title, "chapter-title");
      title.lang = "de";
      const scores = el("span", undefined, "word-class-scores");
      for (const {tag, label} of wordGroups) {
        const {known, total} = wordGroupStats(item, tag);
        const score = el("span");
        const track = el("span", undefined, "word-meter");
        track.setAttribute("aria-hidden", "true");
        const fill = el("span");
        fill.style.width = (total ? known / total * 100 : 0) + "%";
        track.append(fill);
        score.append(el("small", label), el("b", known + " / " + total), track);
        scores.append(score);
      }
      card.append(number, title, scores);
      grid.append(card);
    }
  }
  picker.replaceChildren(section, grid);
}

function openWordLearning(filtered, q) {
  filteredLearning = filtered;
  const chapter = Number(q.get("c"));
  learnChapter = Number.isInteger(chapter) && wordChapters[chapter - 1] ? chapter - 1 : -1;
  learnGroup = wordGroups.find(group => group.tag === q.get("grup"));
  const unit = Number(q.get("unite")) === chapter && learnChapter >= 0 ? chapter : undefined;
  const legacyKey = "learn.v1." + learnChapter;
  const legacy = q.get("grup") === "karma" && readReview(legacyKey)?.round;
  const playing = filtered || (learnChapter >= 0 && (learnGroup || legacy));
  get("word-picker").hidden = !!playing;
  get("word-collection-size").hidden = !!playing;
  get("word-exercise").hidden = !playing;
  const tour = get("word-exercise-tour");
  tour.hidden = !playing || filtered || !learnGroup;
  if (!tour.hidden) {
    tour.href = "#" + pathTo("kelime-gez", {c:chapter, grup:learnGroup.tag, unite:unit});
    tour.textContent = learnGroup.label + " kelime turu";
  }
  if (!playing) {
    renderWordPicker(learnChapter + 1, unit);
    return;
  }
  learnKey = filtered ? "learn.filtered" : learnGroup ? "learn.group." + learnChapter + "." + learnGroup.tag : legacyKey;
  learnHref = filtered ? "#kelime-turu" : "#" + wordPickerPath(chapter, learnGroup?.tag || "karma", unit);
  learnWords = filtered ? courseWords : wordChapters[learnChapter].words.filter(w => !learnGroup || w.tag === learnGroup.tag);
  learnById = new Map(learnWords.map(word => [word.id, word]));
  learnState = readReview(learnKey) || { mastered: [], round: null };
  learnState.mastered = learnState.mastered.filter(id => learnById.has(id));
  if (learnState.round?.ids.some(id => !learnById.has(id))) learnState.round = null;
  document.querySelector("#word-learn h1").textContent = filtered ? "Seçili kelimeler" : "Kapitel " + chapter + " · " + (learnGroup?.label || "Karma tur");
  get("storage-note").hidden = storageAvailable;
  if (q.has("basla")) history.replaceState(null, "", learnHref);
  if (learnGroup && (!learnState.round || (q.has("basla") && !learnState.round.queue.length))) beginWordRound();
  else renderLearning();
}

function saveLearning() {
  saveReview(learnKey, learnState);
  const title = filteredLearning ? "Seçili kelimeler" : "Kapitel " + (learnChapter + 1) + " · " + (learnGroup?.label || "Karma tur");
  rememberWork(learnKey, title, learnHref, !!learnState.round?.queue.length);
}

function beginWordRound(ids) {
  if (!ids) {
    const fresh = learnWords.filter(word => !knowsWord(word));
    const pool = fresh.length ? fresh : learnWords;
    const active = shuffledWords(pool.filter(word => word.tag === "aktif"));
    const rest = shuffledWords(pool.filter(word => word.tag !== "aktif"));
    ids = active.concat(rest).slice(0, learnBatchSize).map(word => word.id);
  }
  learnState.round = {
    token: newAttempt(), ids, queue: ids.slice(), recognized: filteredLearning ? ids.slice() : [], completed: [], missed: [],
    feedback: null, choices: [], draft: ""
  };
  prepareWordQuestion();
  saveLearning();
  renderLearning(true);
}

function prepareWordQuestion() {
  const round = learnState.round;
  round.choices = [];
  round.feedback = null;
  round.draft = "";
  const word = learnById.get(round.queue[0]);
  if (!word || round.recognized.includes(word.id)) return;
  const senses = w => w.tr.toLocaleLowerCase("tr").split(/[,;/]/u).map(s => s.trim());
  const used = new Set(senses(word));
  for (const other of shuffledWords(learnWords)) {
    if (other.de === word.de || senses(other).some(s => used.has(s))) continue;
    round.choices.push(other.tr);
    senses(other).forEach(s => used.add(s));
    if (round.choices.length === 3) break;
  }
  round.choices = shuffledWords([word.tr, ...round.choices]);
}

function learnSpelling(text) {
  return normalized(text).replace(/…|\.{2,}/gu, " ").replace(/[,!?]/gu, " ").replace(/\.$/u, "").replace(/\s+/gu, " ").trim();
}

// A written cue is the Turkish meaning plus the displayed complement.
const answersByWordCue = new Map();
function wordCueKey(word) {
  return JSON.stringify([word.tr, word.cue || ""]);
}
for (const { words } of wordChapters) {
  for (const word of words) {
    const key = wordCueKey(word);
    if (!answersByWordCue.has(key)) answersByWordCue.set(key, new Set());
    const forms = answersByWordCue.get(key);
    for (const form of [word.de, ...(word.accept || [])]) forms.add(form);
  }
}

function wordAnswerForms(word) {
  // Keep the intended entry first when showing a solution for a shared cue.
  const primary = word.de.includes("/") && word.accept?.length ? word.accept[0] : word.de;
  return [...new Set([primary, ...answersByWordCue.get(wordCueKey(word))])];
}

function correctWordForm(word, value) {
  const answer = learnSpelling(value);
  return wordAnswerForms(word).some(form => learnSpelling(form) === answer);
}

function checkLearnAnswer(value, skipped = false) {
  const round = learnState.round;
  if (round.feedback || (!skipped && !value.trim())) return;
  const word = learnById.get(round.queue[0]);
  const written = round.recognized.includes(word.id);
  const correct = !skipped && (written ? correctWordForm(word, value) : value === word.tr);
  round.token ??= newAttempt();
  logWord(word.id, round.token, written, correct, skipped, value);
  round.feedback = { correct, value, written };
  if (!correct) {
    if (!round.missed.includes(word.id)) round.missed.push(word.id);
    learnState.mastered = learnState.mastered.filter(id => id !== word.id);
  } else if (written) {
    round.completed.push(word.id);
    if (!learnState.mastered.includes(word.id)) learnState.mastered.push(word.id);
  } else {
    round.recognized.push(word.id);
  }
  saveLearning();
  renderLearning();
  if (document.activeElement !== get("learn-answer")) {
    get("word-actions").querySelector("button").focus({preventScroll: true});
  }
}

function nextLearnQuestion() {
  const round = learnState.round;
  const id = round.queue.shift();
  if (!round.completed.includes(id)) {
    if (!round.feedback.correct) round.queue.splice(Math.min(2, round.queue.length), 0, id);
    else round.queue.push(id);
  }
  prepareWordQuestion();
  saveLearning();
  renderLearning(true);
}

function learnParagraph(parent, text, lang) {
  const p = document.createElement("p");
  p.textContent = text;
  if (lang) p.lang = lang;
  parent.append(p);
}

function renderWrittenAnswer(response, actions, round, result, label) {
  let input = get("learn-answer");
  if (!input) {
    input = document.createElement("input");
    input.id = "learn-answer";
    input.lang = "de";
    input.autocomplete = "off";
    input.autocapitalize = "none";
    input.spellcheck = false;
    input.enterKeyHint = "next";
    response.replaceChildren(input);
  }
  input.setAttribute("aria-label", label);
  input.setAttribute("aria-readonly", String(!!result));
  const value = result ? result.value : round.draft;
  if (input.value !== value) input.value = value;
  if (result) input.dataset.result = result.correct ? "correct" : "wrong";
  else delete input.dataset.result;

  const check = result ? null : exerciseButton("Kontrol et", () => checkLearnAnswer(input.value), true);
  if (check) {
    check.disabled = !input.value.trim();
    actions.append(check);
  }

  // Native readonly dismisses the software keyboard. Keep the submitted value
  // locked while the same focused input carries the learner to the next word.
  input.onbeforeinput = event => { if (round.feedback) event.preventDefault(); };
  input.oninput = () => {
    if (round.feedback) {
      input.value = round.feedback.value;
      return;
    }
    round.draft = input.value;
    check.disabled = !input.value.trim();
    saveLearning();
  };
  input.onkeydown = event => {
    if (event.key !== "Enter" || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    if (event.repeat) return;
    if (round.feedback) nextLearnQuestion();
    else checkLearnAnswer(input.value);
  };
}

function renderLearning(moveFocus = false) {
  const round = learnState.round;
  const response = get("word-response"), feedback = get("word-feedback"), actions = get("word-actions");
  const word = learnById.get(round?.queue[0]);
  const result = round?.feedback;
  const written = word && (result ? result.written : round.recognized.includes(word.id));
  if (!written) response.replaceChildren();
  feedback.replaceChildren();
  actions.replaceChildren();
  // Let a tap activate the button without taking focus away from the editor.
  actions.onpointerdown = event => {
    if (written && event.button === 0 && document.activeElement === get("learn-answer") && event.target.closest("button")) {
      event.preventDefault();
    }
  };
  response.className = "";
  const prompt = get("word-prompt"), instruction = get("word-instruction");
  const learned = learnWords.filter(knowsWord).length;
  const chapterScore = learned + " / " + learnWords.length + " kelime";
  get("word-progress").textContent = "Bilinen · " + chapterScore;
  prompt.lang = "tr";
  if (!round || !round.queue.length) {
    const remaining = learnWords.length - learned;
    prompt.textContent = round ? "Tur tamamlandı" : learnGroup?.label || "Kelime çalışması";
    if (!round) prompt.lang = "de";
    instruction.textContent = round ? round.completed.length + " kelimeyi Almanca yazdın." :
      "Önce kelimenin anlamını seç, sonra Almancasını yaz. Her turda en fazla beş kelime çalışırsın.";
    if (round) {
      const list = document.createElement("dl");
      for (const id of round.ids) {
        const word = learnById.get(id);
        const term = document.createElement("dt"), meaning = document.createElement("dd");
        term.lang = "de";
        term.textContent = word.de;
        meaning.textContent = word.tr;
        list.append(term, meaning);
      }
      response.append(list);
    }
    const label = !round ? "İlk turu başlat" : remaining ? "Sonraki kelimeler" : "Grubu pekiştir";
    if (filteredLearning) actions.append(exerciseButton(filteredWordReturnLabel(), () => { location.hash = readReview("learn.return") || "kelimelerim"; }, true));
    else if (learnGroup) actions.append(exerciseButton(label, () => beginWordRound(), true));
    else actions.append(link("Kelime grubu seç", wordPickerPath(learnChapter + 1), "button primary"));
    if (round?.missed.length) actions.append(exerciseButton("Zorlandıklarımı tekrarla (" + round.missed.length + ")", () => beginWordRound(round.missed.slice())));
  } else {
    get("word-progress").textContent = "Bu tur " + round.completed.length + " / " + round.ids.length + (filteredLearning ? " · Filtreli çalışma" : " · Bilinen " + chapterScore);
    prompt.lang = written ? "tr" : "de";
    prompt.textContent = written ? word.tr : [word.de, word.cue].filter(Boolean).join(" · ");
    const article = /^(der|die|das)\b/u.test(word.de);
    instruction.textContent = written ? (article ? "Almancasını artikeliyle yaz." : "Almancasını yaz.") : "Türkçe anlamını seç.";
    if (written && word.cue) instruction.textContent += " Kullanım: " + word.cue;
    if (written) {
      renderWrittenAnswer(response, actions, round, result, instruction.textContent);
    } else {
      response.className = "word-options";
      for (const option of round.choices) {
        const btn = exerciseButton(option, () => checkLearnAnswer(option));
        if (result) {
          btn.disabled = true;
          if (option === word.tr) btn.dataset.result = "correct";
          else if (option === result.value) btn.dataset.result = "wrong";
        }
        response.append(btn);
      }
    }
    if (result) {
      learnParagraph(feedback, (result.correct ? "Doğru. " : "Doğru cevap: ") + word.de + " — " + word.tr);
      if (word.pattern) learnParagraph(feedback, word.pattern, "de");
      if (word.example) learnParagraph(feedback, word.example, "de");
      if (!result.correct) learnParagraph(feedback, "Bu kelime bu turda yeniden gelecek.");
      actions.append(exerciseButton(round.queue.length === 1 && round.completed.includes(word.id) ? "Tur özetini gör" : "Devam et", nextLearnQuestion, true));
    } else actions.append(exerciseButton("Bilmiyorum", () => checkLearnAnswer("", true)));
  }
  if (moveFocus) {
    const target = get("learn-answer") || prompt;
    if (document.activeElement !== target) target.focus({preventScroll: true});
  }
}
