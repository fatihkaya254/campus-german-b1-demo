"use strict";

const listeningSets = [
  {
    topic: "Doktor muayenehanesi", file: "randevu", segment: [11.23, 17.97],
    gist: "Warum ruft die Praxis an?", choices: ["Einen Termin verschieben", "Ein Rezept bestellen", "Eine Rechnung erklären"],
    details: [field("An welchem Tag?", "Donnerstag", "am Donnerstag"), field("Um wie viel Uhr?", "halb zehn", "9:30", "09:30", "9.30", "09.30", "neun Uhr dreißig")],
    transcript: "Guten Morgen, Frau Yilmaz. Hier spricht Frau Weber aus der Praxis von Doktor Klein. Ich rufe wegen Ihres Termins zur Kontrolle an. Leider müssen wir ihn verschieben. Ihr Termin ist nicht am Dienstag, sondern am Donnerstag. Bitte kommen Sie um halb zehn in die Praxis. Bringen Sie bitte Ihre Versichertenkarte mit. Wenn Sie keine Zeit haben, rufen Sie uns bitte heute noch zurück. Vielen Dank und auf Wiederhören."
  },
  {
    topic: "İstasyon anonsu", file: "istasyon", segment: [10.34, 18.03],
    gist: "Was erfahren die Reisenden?", choices: ["Das Gleis ändert sich", "Der Zug fällt aus", "Die Fahrt endet früher"],
    details: [field("Von welchem Gleis fährt der Zug ab?", "7", "sieben", "Gleis 7", "Gleis sieben", "von Gleis sieben", "von Gleis 7"), field("Wann fährt der Zug ab?", "14:20", "14.20", "vierzehn Uhr zwanzig", "zwanzig nach zwei")],
    transcript: "Achtung, eine Durchsage für die Reisenden nach Bremen. Der Regionalzug nach Bremen fährt heute von einem anderen Gleis ab. Bitte beachten Sie die Änderung. Der Zug fährt nicht von Gleis drei, sondern von Gleis sieben. Die neue Abfahrtszeit ist vierzehn Uhr zwanzig. Den neuen Bahnsteig erreichen Sie durch die Unterführung. Wir wünschen Ihnen eine angenehme Reise."
  },
  {
    topic: "Arkadaştan sesli mesaj", file: "arkadas", segment: [13.65, 18.34],
    gist: "Warum hinterlässt Lena eine Nachricht?", choices: ["Den Treffpunkt ändern", "Den Ausflug absagen", "Ein Buch ausleihen"],
    details: [field("Wo treffen sie sich?", "vor dem Museum", "vorm Museum"), field("Um wie viel Uhr?", "Viertel nach elf", "11:15", "11.15", "elf Uhr fünfzehn")],
    transcript: "Hallo Alex, hier ist Lena. Ich freue mich auf unseren Ausflug am Samstag. Ich habe gerade gesehen, dass die Bibliothek am Wochenende geschlossen ist. Wir brauchen also einen anderen Treffpunkt. Wir treffen uns vor dem Museum. Komm bitte um Viertel nach elf dorthin. Von dort können wir zusammen zum Park laufen. Bring etwas zu trinken mit und sag mir kurz Bescheid, ob das für dich passt. Bis Samstag!"
  }
];

const listeningTasks = listeningSets.flatMap((clip, index) => {
  const options = clip.choices.slice(index).concat(clip.choices.slice(0, index));
  return [
    { topic: clip.topic, prompt: clip.gist, clip, options, fields: [field("Ana fikir", clip.choices[0])] },
    { topic: clip.topic, prompt: "Hören Sie noch einmal und ergänzen Sie die Details.", clip, fields: clip.details }
  ];
});

const emailScenarios = [
  {
    topic: "Ürün değişimi", greeting: "Sehr geehrte Damen und Herren,", opening: "gestern habe ich bei Ihnen ein Kopfhörer gekauft. Leider funktioniert er nicht.",
    error: "ein Kopfhörer", fix: "einen Kopfhörer", hint: "Kopfhörer eril. Kaufen fiilinin nesnesi Akkusativ alır.",
    request: "Schicken Sie mir bitte ein Ersatzgerät.", polite: ["Könnten Sie mir bitte ein Ersatzgerät schicken?", "Könnten Sie mir ein Ersatzgerät schicken?", "Könnten Sie bitte ein Ersatzgerät an mich schicken?"],
    transfer: "Ihr neuer Rucksack ist kaputt. Beschreiben Sie den Kauf und bitten Sie um Ersatz.",
    model: "Gestern habe ich bei Ihnen einen Rucksack gekauft. Könnten Sie mir bitte einen neuen schicken?"
  },
  {
    topic: "İş ilanı", greeting: "Sehr geehrte Frau Berger,", opening: "ich interessiere mich an die Stelle im Verkauf.",
    error: "an die Stelle", fix: "für die Stelle", hint: "Sich interessieren fiilinin edatını ve onu izleyen hâli düşün.",
    request: "Nennen Sie mir bitte die Arbeitszeiten.", polite: ["Könnten Sie mir bitte die Arbeitszeiten nennen?", "Könnten Sie mir die Arbeitszeiten nennen?", "Könnten Sie bitte die Arbeitszeiten nennen?"],
    transfer: "Sie interessieren sich für ein Praktikum. Bekunden Sie Ihr Interesse und fragen Sie nach dem Beginn.",
    model: "Ich interessiere mich für das Praktikum in Ihrem Büro. Könnten Sie mir bitte den Starttermin nennen?"
  },
  {
    topic: "Randevu değiştirme", greeting: "Sehr geehrter Herr Klein,", opening: "leider kann ich an der Termin nicht teilnehmen.",
    error: "an der Termin", fix: "an dem Termin", alternatives: ["am Termin"], hint: "Teilnehmen an Dativ alır. Termin eril bir isimdir.",
    request: "Schlagen Sie mir bitte einen neuen Termin vor.", polite: ["Könnten Sie mir bitte einen neuen Termin vorschlagen?", "Könnten Sie mir einen neuen Termin vorschlagen?", "Könnten Sie bitte einen neuen Termin vorschlagen?"],
    transfer: "Sie können an einem Treffen nicht teilnehmen. Erklären Sie das Problem und bitten Sie um einen Ersatztermin.",
    model: "Leider kann ich an dem Treffen am Freitag nicht teilnehmen. Könnten Sie mir bitte einen Ersatztermin anbieten?"
  }
];

const emailTasks = emailScenarios.flatMap(s => [
  { topic: s.topic, prompt: "Korrigieren Sie den markierten Ausdruck.", mail: s, highlight: s.error, fields: [field("Düzeltilmiş ifade", s.fix, ...(s.alternatives || []))], hint: s.hint },
  { topic: s.topic, prompt: "Formulieren Sie die Bitte mit „Könnten Sie …?“. Behalten Sie das Verb und das Objekt bei.", mail: s, highlight: s.request, fields: [field("Kibar rica", ...s.polite)], multiline: true, hint: "Könnten Sie ile başla ve ana fiili mastar hâlinde sona koy." },
  openTask(s.topic, s.transfer + " Schreiben Sie zwei Sätze.", s.model, ["İlk cümlemde durumu uygun artikel, hâl veya edatla açıkladım.", "İkinci cümlemde Konjunktiv II ile kibar bir ricada bulundum."])
]);

Object.assign(exerciseModules, {
  "bugunku-tekrar": { title: "Bugünkü tekrar", daily: true },
  "dinle-ve-coz": { title: "Dinle ve çöz", tasks: listeningTasks, sequential: true },
  "eposta-atolyesi": { title: "E-posta düzeltme atölyesi", tasks: emailTasks, sequential: true }
});

function renderMail(task) {
  const s = task.mail;
  const opening = task.highlight === s.request ? s.opening.replace(s.error, s.fix) : s.opening;
  const text = [s.greeting, opening, s.request, "Mit freundlichen Grüßen", "Alex Weber"].join("\n");
  const [before, after] = text.split(task.highlight);
  const mark = document.createElement("mark");
  mark.textContent = task.highlight;
  get("task-material").append(before, mark, after);
}

function renderListening(task, state) {
  const material = get("task-material");
  const player = document.createElement("audio");
  player.controls = true;
  player.addEventListener("error", () => {
    get("task-feedback").textContent = "Kayıt açılamadı. sesler klasörünün index.html ile aynı klasörde bulunduğunu kontrol et.";
  });
  player.preload = "metadata";
  player.src = "sesler/" + task.clip.file + ".mp3";
  player.setAttribute("aria-label", task.topic + " ses kaydı");
  material.append(player);
  material.lang = "tr";
  let stopAt = null;
  player.addEventListener("timeupdate", () => {
    if (stopAt !== null && player.currentTime >= stopAt) {
      player.pause();
      stopAt = null;
    }
  });
  const ready = !task.options || state.heard;
  if (!ready) {
    get("task-prompt").textContent = "Mesajı dinle";
    get("task-prompt").lang = "tr";
    get("task-detail").textContent = "İlk dinlemeden sonra ana fikri seçeceksin.";
    player.addEventListener("ended", () => {
      state.heard = true;
      renderExercise();
      get("task-prompt").focus();
    }, { once: true });
  }
  if (state.listeningReviewed) {
    const replay = exerciseButton("İlgili bölümü dinle", () => {
      player.currentTime = task.clip.segment[0];
      stopAt = task.clip.segment[1];
      player.play().catch(() => { get("task-feedback").textContent = "Oynat düğmesiyle tekrar dene."; });
    });
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Almanca metni aç";
    const transcript = document.createElement("p");
    transcript.lang = "de";
    transcript.textContent = task.clip.transcript;
    details.append(summary, transcript);
    material.append(replay, details);
  }
  return ready;
}

function renderTwoRounds(task, state) {
  const actions = get("task-actions");
  const detail = get("task-detail");
  const step = (phase) => {
    if (phase === "first") { state.attempt = newAttempt(); state.rubric = {}; }
    state.round = phase;
    state.assessed = phase === "done";
    if (state.assessed) trackSelf(task, state);
    renderExercise();
    get("task-prompt").focus();
  };
  if (state.round === "first") {
    detail.textContent = "1. tur · Bu konuda sesli konuş. Bitirdiğinde bir geliştirme hedefi seç.";
    actions.append(exerciseButton("İlk turu bitir", () => step("goal"), true));
  } else if (state.round === "goal") {
    detail.textContent = "İkinci anlatımında neyi geliştirmek istiyorsun?";
    for (const goal of task.goals) {
      actions.append(exerciseButton(goal, () => {
        state.goal = goal;
        step("second");
      }));
    }
  } else if (state.round === "second") {
    detail.textContent = "2. tur · Aynı konuyu yeniden anlat. Hedefin: " + state.goal;
    actions.append(exerciseButton("İkinci turu bitir", () => step("rate"), true));
  } else if (state.round === "rate") {
    detail.textContent = "Hedefine ne kadar ulaştın? " + state.goal;
    for (const rating of ["Ulaştım", "Kısmen ulaştım", "Tekrar çalışacağım"]) {
      actions.append(exerciseButton(rating, () => {
        state.rating = rating;
        step("done");
      }));
    }
  } else {
    detail.textContent = state.goal + " · " + state.rating;
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Örnek yanıtı aç";
    const model = document.createElement("p");
    model.lang = "de";
    model.textContent = task.model;
    details.append(summary, model);
    get("task-review").append(details);
    addTeacherRubric(task, state, get("task-review"));
    actions.append(exerciseButton("İki turu yeniden çalış", () => step("first")));
    get("task-next").className = "button primary";
  }
  actions.append(exerciseButton("Tek turlu çalışmaya dön", () => {
    state.round = "";
    state.assessed = false;
    renderExercise();
    get("task-prompt").focus();
  }));
}


function listeningAnswer(value) {
  return exerciseAnswer(value).replace(/^um\s+/u, "").replace(/\s*uhr$/u, "").replace(/^(\d{1,2})\.(\d{2})$/u, "$1:$2");
}
