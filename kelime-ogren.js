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
function openWordLearning(filtered = false) {
  filteredLearning = filtered;
  const selector = get("word-chapter");
  if (!selector.options.length) {
    wordChapters.forEach((chapter, i) => selector.add(new Option("Kapitel " + (i + 1) + " · " + chapter.title, i)));
    selector.addEventListener("change", () => {
      saveReview("learn.chapter", Number(selector.value));
      history.replaceState(null, "", "#kelime-ogren?c=" + (Number(selector.value) + 1));
      openWordLearning();
    });
  }
  selector.closest(".exercise-tools").hidden = filtered;
  const last = readReview("learn.chapter");
  learnChapter = Number.isInteger(last) && wordChapters[last] ? last : 0;
  selector.value = String(learnChapter);
  learnWords = filtered ? courseWords : wordChapters[learnChapter].words;
  learnById = new Map(learnWords.map(word => [word.id, word]));
  learnState = readReview(filtered ? "learn.filtered" : "learn.v1." + learnChapter) || { mastered: [], round: null };
  learnState.mastered = learnState.mastered.filter(id => learnById.has(id));
  if (learnState.round?.ids.some(id => !learnById.has(id))) learnState.round = null;
  get("storage-note").hidden = storageAvailable;
  renderLearning();
}

function saveLearning() {
  const key = filteredLearning ? "learn.filtered" : "learn.v1." + learnChapter;
  saveReview(key, learnState);
  const href = filteredLearning ? "#kelime-turu" : "#kelime-ogren?c=" + (learnChapter + 1);
  rememberWork(key, filteredLearning ? "Seçili kelimeler" : "Kelime öğren · Kapitel " + (learnChapter + 1), href, !!learnState.round?.queue.length);
}

function beginWordRound(ids) {
  if (!ids) {
    const fresh = learnWords.filter(word => { const s = wordProgress(word.id); return s.mark !== "known" && (s.level || 0) < 2; });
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

function correctWordForm(word, value) {
  const answer = learnSpelling(value);
  // Accept an alternative entry when the chapter gives it the exact same cue.
  return learnWords.some(other => other.tr === word.tr && other.cue === word.cue &&
    [other.de, ...(other.accept || [])].some(form => learnSpelling(form) === answer));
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
  get("word-actions").querySelector("button").focus();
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

function renderLearning(moveFocus = false) {
  const round = learnState.round;
  const response = get("word-response"), feedback = get("word-feedback"), actions = get("word-actions");
  for (const node of [response, feedback, actions]) node.replaceChildren();
  response.className = "";
  const prompt = get("word-prompt"), instruction = get("word-instruction");
  const learned = learnWords.filter(w => (wordProgress(w.id).level || 0) >= 2).length;
  const chapterScore = learned + " / " + learnWords.length + " kelime";
  get("word-progress").textContent = chapterScore;
  prompt.lang = "tr";
  if (!round || !round.queue.length) {
    const remaining = learnWords.length - learned;
    prompt.textContent = round ? "Tur tamamlandı" : wordChapters[learnChapter].title;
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
    const label = !round ? "İlk turu başlat" : remaining ? "Sonraki kelimeler" : "Üniteyi pekiştir";
    if (filteredLearning) actions.append(exerciseButton("Kelime listesine dön", () => { location.hash = readReview("learn.return") || "kelimelerim"; }, true));
    else actions.append(exerciseButton(label, () => beginWordRound(), true));
    if (round?.missed.length) actions.append(exerciseButton("Zorlandıklarımı tekrarla (" + round.missed.length + ")", () => beginWordRound(round.missed.slice())));
  } else {
    const word = learnById.get(round.queue[0]);
    const result = round.feedback;
    const written = result ? result.written : round.recognized.includes(word.id);
    get("word-progress").textContent = "Bu tur " + round.completed.length + " / " + round.ids.length + (filteredLearning ? " · Filtreli çalışma" : " · Ünite " + chapterScore);
    prompt.lang = written ? "tr" : "de";
    prompt.textContent = written ? word.tr : [word.de, word.cue].filter(Boolean).join(" · ");
    const article = /^(der|die|das)\b/u.test(word.de);
    instruction.textContent = written ? (article ? "Almancasını artikeliyle yaz." : "Almancasını yaz.") : "Türkçe anlamını seç.";
    if (written && word.cue) instruction.textContent += " Kullanım: " + word.cue;
    if (written) {
      const input = document.createElement("input");
      input.id = "learn-answer";
      input.lang = "de";
      input.autocomplete = "off";
      input.autocapitalize = "none";
      input.spellcheck = false;
      input.setAttribute("aria-label", instruction.textContent);
      input.value = result ? result.value : round.draft;
      input.readOnly = !!result;
      response.append(input);
      if (result) input.dataset.result = result.correct ? "correct" : "wrong";
      else {
        const check = exerciseButton("Kontrol et", () => checkLearnAnswer(input.value), true);
        check.disabled = !input.value.trim();
        input.addEventListener("input", () => {
          round.draft = input.value;
          check.disabled = !input.value.trim();
          saveLearning();
        });
        input.addEventListener("keydown", event => {
          if (event.key === "Enter" && !event.isComposing) {
            event.preventDefault();
            check.click();
          }
        });
        actions.append(check);
      }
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
      if (word.example) learnParagraph(feedback, word.example, "de");
      if (!result.correct) learnParagraph(feedback, "Bu kelime bu turda yeniden gelecek.");
      actions.append(exerciseButton(round.queue.length === 1 && round.completed.includes(word.id) ? "Tur özetini gör" : "Devam et", nextLearnQuestion, true));
    } else actions.append(exerciseButton("Bilmiyorum", () => checkLearnAnswer("", true)));
  }
  if (moveFocus) (get("learn-answer") || prompt).focus();
}
