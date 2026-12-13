"use strict";

const moduleSessions = new Map();
const mixedTopic = "Karışık tekrar";
let activeModule;
let activeSet;

function exerciseButton(text, handler, primary = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "button " + (primary ? "primary" : "secondary");
  button.textContent = text;
  button.addEventListener("click", handler);
  return button;
}

function makeSet(tasks, mixed) {
  const order = tasks.slice();
  if (mixed) {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  }
  return { order, index: 0, drafts: new Map() };
}

function currentSetKey() {
  return "set:" + activeModule.route + "/" + get("topic-filter").value;
}

function openExerciseModule(route, scoped) {
  activeModule = scoped || exerciseModules[route];
  const heading = get("exercise-title");
  if (activeModule.caption) heading.replaceChildren(grammarCaption(activeModule.caption));
  else heading.textContent = activeModule.title;
  get("topic-filter").closest(".exercise-tools").hidden = !!(activeModule.daily || activeModule.scoped || activeModule.singleTopic);
  if (activeModule.daily) {
    openDaily();
    return;
  }
  const topics = activeModule.scoped ? [activeModule.title] : [...new Set(activeModule.tasks.map(task => task.topic))];
  if (!moduleSessions.has(activeModule)) {
    const saved = readReview("topic:" + activeModule.route);
    moduleSessions.set(activeModule, { topic: topics.includes(saved) || (!activeModule.sequential && saved === mixedTopic) ? saved : topics[0], sets: new Map() });
  }
  const filter = get("topic-filter");
  if (!activeModule.sequential && !activeModule.scoped && !activeModule.singleTopic) topics.push(mixedTopic);
  filter.replaceChildren(...topics.map(topic => new Option(topic, topic)));
  filter.value = moduleSessions.get(activeModule).topic;
  chooseExerciseSet();
}

function chooseExerciseSet(restart = false) {
  const session = moduleSessions.get(activeModule);
  session.topic = get("topic-filter").value;
  const mixed = session.topic === mixedTopic;
  if (restart || !session.sets.has(session.topic)) {
    const tasks = mixed || activeModule.scoped ? activeModule.tasks : activeModule.tasks.filter(task => task.topic === session.topic);
    const restored = !restart && unpackSet(readReview(currentSetKey()), tasks);
    session.sets.set(session.topic, restored || makeSet(tasks, mixed || activeModule.shuffle));
  }
  activeSet = session.sets.get(session.topic);
  renderExercise();
}

function changeQuestion(index) {
  activeSet.index = index;
  renderExercise();
  get("task-prompt").focus();
}

function exerciseDraft(task) {
  if (!activeSet.drafts.has(task)) {
    const size = task.fields ? task.fields.length : 1;
    activeSet.drafts.set(task, {
      values: Array(size).fill(""), marks: Array(size).fill(""), checked: false,
      reveal: false, reviewed: false, assessed: false, ticks: new Set()
    });
  }
  return activeSet.drafts.get(task);
}

function exerciseDone(task, state) {
  if (!state) return false;
  return task.fields ? state.marks.every(mark => mark === "correct") : state.assessed;
}

function renderSetResult() {
  const { order, drafts } = activeSet;
  const unfinished = order.findIndex(task => !exerciseDone(task, drafts.get(task)));
  const count = order.filter(task => exerciseDone(task, drafts.get(task))).length;
  get("task-prompt").lang = "tr";
  get("task-prompt").textContent = "Set özeti";
  get("task-detail").textContent = count + " / " + order.length + " görev tamamlandı.";
  if (unfinished >= 0) get("task-actions").append(exerciseButton("Eksiklere dön", () => changeQuestion(unfinished), true));
  if (activeModule.daily) return;
  get("task-actions").append(exerciseButton("Seti yeniden çöz", () => {
    chooseExerciseSet(true);
    get("task-prompt").focus();
  }, unfinished < 0));
}

function renderExercise() {
  const { index, order } = activeSet;
  const summary = index === order.length;
  const task = order[index];
  get("task-material").querySelector("audio")?.pause();
  for (const id of ["task-material", "task-response", "task-feedback", "task-review", "task-actions"]) get(id).replaceChildren();
  get("task-prev").disabled = index === 0;
  get("task-next").disabled = false;
  get("task-next").hidden = summary;
  get("task-next").className = "button secondary";
  get("task-detail").lang = "tr";
  get("task-next").textContent = index === order.length - 1 ? "Set özetini gör" : "Sonraki →";
  get("task-number").textContent = summary ? "" : "Görev " + (index + 1) + " / " + order.length;
  get("task-context").textContent = task?.phaseLabel || (task?.chapter ? "Kapitel " + task.chapter : "");
  if (summary) {
    renderSetResult();
    return;
  }
  get("task-prompt").lang = task.promptLang || "de";
  get("task-prompt").textContent = task.prompt;
  get("task-detail").textContent = task.direction || task.detail || "";
  if (task.direction) get("task-detail").lang = "de";
  const state = exerciseDraft(task);
  if (activeModule.sequential) get("task-next").disabled = !exerciseDone(task, state);
  get("task-material").lang = "de";
  if (task.lesson) {
    const lesson = el("details", undefined, "grammar-lesson");
    lesson.lang = "tr";
    const example = el("p", task.lesson.example);
    example.lang = "de";
    lesson.append(el("summary", "Kural ve örnek"), el("p", task.lesson.rule), example);
    get("task-material").append(lesson);
  }
  if (task.passage) get("task-material").append(el("p", task.passage, "reading-passage"));
  if (task.mail) renderMail(task);
  if (task.clip && !renderListening(task, state)) return;
  if (state.round) renderTwoRounds(task, state);
  else if (task.fields) renderClosedTask(task, state);
  else renderOpenTask(task, state);
}

function exerciseAnswer(value) {
  return normalized(value).replace(/[.!?]+$/u, "").replace(/\s*,\s*/gu, ", ").trim();
}

function answerChoices(task, state, i, onEdit) {
  const part = task.fields[i];
  const group = el("fieldset", undefined, "answer-choices");
  group.append(el("legend", part.label));
  const saved = state.choiceOptions;
  if (!saved || saved.length !== task.options.length || !saved.every(option => task.options.includes(option))) {
    state.choiceOptions = task.options.slice();
    if (state.values[i] && !task.options.includes(state.values[i])) {
      state.values[i] = "";
      state.marks[i] = "";
    }
  }
  for (const option of state.choiceOptions) {
    const row = el("label", undefined, "answer-choice");
    const radio = el("input");
    radio.type = "radio";
    radio.name = "task-choice-" + i;
    radio.value = option;
    radio.checked = state.values[i] === option;
    radio.setAttribute("aria-describedby", "task-solution-" + i);
    radio.addEventListener("change", () => onEdit(i, option));
    const text = el("span", option);
    text.lang = "de";
    row.append(radio, text);
    group.append(row);
  }
  return group;
}

function renderClosedTask(task, state) {
  const inputs = [];
  const solutions = [];
  const gapMarkers = [];
  const response = get("task-response");
  response.className = "exercise-fields";
  if (task.fields.length > 1 && task.prompt.includes("___")) {
    const prompt = get("task-prompt");
    prompt.replaceChildren();
    task.prompt.split("___").forEach((part, i) => {
      if (i) {
        const marker = document.createElement("button");
        marker.type = "button";
        marker.className = "gap-marker";
        marker.textContent = i;
        marker.lang = "tr";
        marker.setAttribute("aria-label", i + ". boşluğa git");
        marker.addEventListener("click", () => focusField(inputs[i - 1]));
        gapMarkers.push(marker);
        prompt.append(marker);
      }
      prompt.append(part);
    });
  }
  function focusField(input) {
    const target = input.querySelector("input:checked") || input.querySelector("input") || input;
    target.focus();
  }
  let selectedGap = 0;
  function selectGap(i) {
    selectedGap = i;
    for (const [j, input] of inputs.entries()) input.setAttribute("aria-pressed", String(j === i));
  }
  function editField(i, value) {
    if (task.kasusSource) {
      state.checked = false;
      state.reveal = false;
    }
    state.values[i] = value;
    state.marks[i] = "";
    updateFeedback();
  }
  function updateFeedback() {
    const count = state.marks.filter(mark => mark === "correct").length;
    const complete = count === inputs.length;
    const feedback = get("task-feedback");
    const empty = state.values.filter(value => !value.trim()).length;
    const wrong = state.marks.includes("wrong");
    const parts = [];
    if (task.kasusSource && state.checked) {
      if (wrong) parts.push("Seçimin: " + state.values[0] + ".");
    } else if (state.checked) {
      parts.push(complete ? "Tümü doğru." : count + " / " + inputs.length + " alan doğru.");
      if (empty) parts.push(empty + " alan boş.");
      if (wrong) parts.push(task.hint || "İşaretli alanı düzeltip tekrar kontrol et.");
    }
    if (task.explanation && (complete || state.reveal || (task.kasusSource && state.checked)) && !parts.includes(task.explanation)) parts.push(task.explanation);
    const message = parts.join(" ");
    if (feedback.textContent !== message) feedback.textContent = message;
    if (task.partBank) response.querySelector(".connector-bank").disabled = complete;
    check.hidden = complete;
    if (task.kasusSource) {
      check.disabled = !!empty;
      const next = get("task-next");
      next.textContent = state.checked || state.reveal
        ? (activeSet.index === activeSet.order.length - 1 ? "Set özetini gör" : "Sonraki →")
        : (empty ? "Cevabı ve gerekçeyi gör" : "Kontrol et ve gerekçeyi gör");
    }
    retry.hidden = !complete || activeModule.daily || activeModule.sequential;
    if (activeModule.sequential) get("task-next").disabled = !complete;
    reveal.hidden = complete || (task.kasusSource && (state.reveal || state.checked));
    get("task-next").className = "button " + (complete ? "primary" : "secondary");
    check.textContent = state.checked ? "Tekrar kontrol et" : "Kontrol et";
    reveal.textContent = task.kasusSource ? "Cevabı ve gerekçeyi gör" : state.reveal ? "Cevapları gizle" : "Cevapları göster";
    if (task.kasusSource && !activeModule.sequential && !activeModule.daily) {
      // The forward button first checks or reveals, then advances after feedback.
      check.hidden = true;
      reveal.hidden = true;
      get("task-next").className = "button primary";
    }
    reveal.setAttribute("aria-pressed", String(state.reveal));
    for (const [i, input] of inputs.entries()) {
      const mark = state.marks[i];
      input.dataset.mark = mark;
      if (task.partBank && gapMarkers[i]) {
        gapMarkers[i].textContent = state.values[i] || String(i + 1);
        gapMarkers[i].setAttribute("aria-label", (i + 1) + ". boşluk · " + (state.values[i] || "Seç"));
      }
      const locked = mark === "correct";
      if (task.options || task.partBank) {
        input.disabled = locked;
      } else {
        input.readOnly = locked;
        input.tabIndex = locked ? -1 : 0;
      }
      input.setAttribute("aria-invalid", String(mark === "wrong"));
      const expected = task.fields[i].answers[0];
      const missingArticle = mark === "wrong" && expected.startsWith("die ") &&
        exerciseAnswer(expected.slice(4)) === exerciseAnswer(state.values[i]);
      solutions[i].textContent = state.reveal && !locked ? "Doğrusu · " + expected :
        missingArticle ? "Çoğulu artikeliyle yaz." : "";
    }
  }
  for (const [i, part] of task.fields.entries()) {
    const group = el("div", undefined, "exercise-field");
    let input;
    if (task.options) {
      input = answerChoices(task, state, i, editField);
    } else if (task.partBank) {
      input = exerciseButton(part.label + " · " + (state.values[i] || "Seç"), () => selectGap(i));
      input.addEventListener("focus", () => selectGap(i));
    } else {
      const label = el("label", part.label);
      input = el(task.multiline ? "textarea" : "input");
      if (task.multiline) input.rows = 2;
      input.id = "task-input-" + i;
      label.htmlFor = input.id;
      input.lang = "de";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.value = state.values[i];
      input.addEventListener("input", () => editField(i, input.value));
      input.addEventListener("keydown", event => {
        if (event.key === "Enter" && !task.multiline && !event.isComposing && !check.hidden) {
          event.preventDefault();
          check.click();
        }
      });
      group.append(label);
    }
    const answer = document.createElement("small");
    answer.id = "task-solution-" + i;
    input.setAttribute("aria-describedby", answer.id);
    inputs.push(input);
    solutions.push(answer);
    group.append(input, answer);
    response.append(group);
  }
  if (task.partBank) {
    const bank = el("fieldset", undefined, "connector-bank");
    bank.append(el("legend", "Önce birinci, sonra ikinci parçayı seç"));
    for (const part of task.partBank) {
      const choice = exerciseButton(part, () => {
        if (state.marks[selectedGap] === "correct") return;
        const i = selectedGap;
        inputs[i].textContent = task.fields[i].label + " · " + part;
        editField(i, part);
        if (!state.values[1 - i] || (i === 0 && state.marks[1] !== "correct")) selectGap(1 - i);
      });
      choice.lang = "de";
      bank.append(choice);
    }
    response.append(bank);
    selectGap(state.marks[0] === "correct" || (state.values[0] && !state.values[1]) ? 1 : 0);
  }
  const check = exerciseButton("Kontrol et", () => {
    if (activeModule.daily && dailySession.day !== studyDay()) {
      openDaily();
      return;
    }
    const hadListeningReview = state.listeningReviewed;
    state.checked = true;
    state.marks = task.fields.map((part, i) => {
      if (!state.values[i].trim()) return "empty";
      const normalize = task.lexId ? learnSpelling : task.clip ? listeningAnswer : exerciseAnswer;
      const correct = part.answers.some(answer => normalize(answer) === normalize(state.values[i]));
      if (state.marks[i] !== "correct") {
        state.attempt ??= activeModule.daily ? "daily-" + studyDay() + "-" + part.reviewId : newAttempt();
        const helped = state.helped?.has(i);
        if (task.lexId) logWord(task.lexId, state.attempt, true, correct, helped, state.values[i]);
        else {
          if (!task.syntaxTopic) recordReview(part.reviewId, correct, helped);
          const target = activeModule.daily && reviewTargets.get(part.reviewId);
          trackPart(target ? target.task : task, target ? target.i : i, correct, helped, state.attempt, state.values[i]);
        }
      }
      return correct ? "correct" : "wrong";
    });
    if (activeModule.daily && state.marks.every(mark => mark === "correct")) {
      if (task.syntaxTopic) completeGrammarReview(task, state);
      finishDailyCard(task.fields[0].reviewId);
    }
    if (task.clip && !task.options && !hadListeningReview && state.values.some(v => v.trim())) {
      state.listeningReviewed = true;
      get("task-material").querySelector("audio")?.pause();
      get("task-material").replaceChildren();
      renderListening(task, state);
    }
    updateFeedback();
    if (task.kasusSource) {
      if (!state.marks.every(mark => mark === "correct")) {
        state.helped ??= new Set();
        state.helped.add(0);
      }
      get("task-feedback").focus();
      return;
    }
    const first = inputs.find(input => input.dataset.mark === "wrong") || inputs.find(input => input.dataset.mark !== "correct");
    if (first) focusField(first);
    else get("task-next").focus();
  }, true);
  const retry = exerciseButton("Yeniden çöz", () => {
    activeSet.drafts.delete(task);
    renderExercise();
    get("task-response").querySelector("input, textarea").focus();
  });
  const reveal = exerciseButton("Cevapları göster", () => {
    if (activeModule.daily && dailySession.day !== studyDay()) {
      openDaily();
      return;
    }
    state.reveal = !state.reveal;
    if (state.reveal) {
      state.helped ??= new Set();
      task.fields.forEach((part, i) => {
        if (state.marks[i] === "correct") return;
        state.helped.add(i);
        if (task.lexId) {
          state.attempt ??= "daily-" + studyDay() + "-" + part.reviewId;
          logWord(task.lexId, state.attempt, true, false, true);
        } else {
          if (!task.syntaxTopic) exposeReviewAnswer(part.reviewId);
          scheduleGrammarReview(task);
        }
      });
    }
    updateFeedback();
  });
  if (task.kasusSource) {
    check.dataset.kasusAction = "check";
    reveal.dataset.kasusAction = "reveal";
  }
  get("task-actions").append(check, reveal, retry);
  updateFeedback();
}

function renderOpenTask(task, state) {
  const response = get("task-response");
  response.className = "open-response";
  const review = get("task-review");
  const compare = exerciseButton(task.spoken ? "Sesli yanıtımı değerlendireyim" : "Yanıtımı karşılaştır", () => {
    state.reviewed = true;
    renderExercise();
    get("review-heading").focus();
  }, true);
  if (task.spoken) {
    response.textContent = "Önce sesli yanıt ver, ardından örnekle karşılaştır.";
  } else {
    const label = document.createElement("label");
    label.textContent = "Almanca yanıtın";
    const area = document.createElement("textarea");
    area.lang = "de";
    area.rows = task.criteria.length > 3 ? 6 : 4;
    area.value = state.values[0];
    area.readOnly = state.reviewed;
    const count = document.createElement("small");
    function updateText() {
      state.values[0] = area.value;
      count.textContent = (area.value.trim().match(/\S+/gu) || []).length + " kelime" + (task.target ? " · Hedef " + task.target : "");
      compare.disabled = !area.value.trim();
    }
    area.addEventListener("input", updateText);
    updateText();
    label.append(area);
    response.append(label, count);
  }
  if (!state.reviewed) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Görev ölçütleri";
    const list = document.createElement("ul");
    for (const criterion of task.criteria) {
      const item = document.createElement("li");
      item.textContent = criterion;
      list.append(item);
    }
    details.append(summary, list);
    review.append(details);
    get("task-actions").append(compare);
    if (task.spoken) get("task-actions").append(exerciseButton("İki tur çalış", () => {
      state.attempt = newAttempt();
      state.round = "first";
      renderExercise();
      get("task-prompt").focus();
    }));
    return;
  }
  const heading = document.createElement("h3");
  heading.id = "review-heading";
  heading.tabIndex = -1;
  heading.textContent = "Örnek yanıt";
  const model = document.createElement("p");
  model.lang = "de";
  model.textContent = task.model;
  const checklist = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = "Kendi yanıtını değerlendir";
  checklist.append(legend);
  const finish = exerciseButton("Değerlendirmeyi bitir", () => {
    state.assessed = true;
    trackSelf(task, state);
    updateProgress();
    get("task-next").focus();
  }, true);
  function updateProgress() {
    get("task-feedback").textContent = (state.assessed ? "Değerlendirme tamamlandı. " : "") +
      state.ticks.size + " / " + task.criteria.length + " ölçüt işaretli.";
    finish.hidden = state.assessed;
    if (activeModule.sequential) get("task-next").disabled = !state.assessed;
    get("task-next").className = "button " + (state.assessed ? "primary" : "secondary");
  }
  task.criteria.forEach((criterion, i) => {
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = state.ticks.has(i);
    box.addEventListener("change", () => {
      state.assessed = false;
      if (box.checked) state.ticks.add(i);
      else state.ticks.delete(i);
      updateProgress();
    });
    label.append(box, criterion);
    checklist.append(label);
  });
  review.append(heading, model, checklist);
  addTeacherRubric(task, state, review);
  updateProgress();
  get("task-actions").append(finish, exerciseButton(task.spoken ? "Yeniden sesli yanıt ver" : "Yanıtımı düzenle", () => {
    state.attempt = newAttempt();
    state.rubric = {};
    state.reviewed = false;
    state.assessed = false;
    state.ticks.clear();
    renderExercise();
    (get("task-response").querySelector("textarea") || get("task-prompt")).focus();
  }));
}

document.getElementById("topic-filter").addEventListener("change", () => chooseExerciseSet());
function navigateExercise(step) {
  const task = activeSet.order[activeSet.index];
  if (task?.kasusSource) {
    const state = exerciseDraft(task);
    if (!state.checked && !state.reveal) {
      const action = state.values[0] ? "check" : "reveal";
      get("task-actions").querySelector('[data-kasus-action="' + action + '"]').click();
      get("task-feedback").focus();
      return;
    }
  }
  changeQuestion(activeSet.index + step);
}
document.getElementById("task-prev").addEventListener("click", () => navigateExercise(-1));
document.getElementById("task-next").addEventListener("click", () => navigateExercise(1));

function refreshDailyDate() {
  if (!document.hidden && location.hash === "#bugunku-tekrar" && dailySession?.day !== studyDay()) openDaily();
}
document.addEventListener("visibilitychange", refreshDailyDate);
window.addEventListener("focus", refreshDailyDate);

for (const event of ["click", "input", "change", "keyup"]) {
  document.getElementById("exercises").addEventListener(event, () => persistExercise());
}
