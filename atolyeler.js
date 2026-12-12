"use strict";

const listeningSets = [
  {
    topic: "Doktor muayenehanesi", file: "randevu", segment: [11.23, 17.97],
    followUps: [
      { prompt: "Was soll Frau Yilmaz mitbringen?", options: ["Ihren Impfpass", "Ihre Versichertenkarte", "Den letzten Arztbrief"], answer: "Ihre Versichertenkarte" },
      { prompt: "Donnerstag passt für Frau Yilmaz nicht. Was soll sie tun?", options: ["Heute noch zurückrufen", "Am Dienstag wie geplant kommen", "Erst am Donnerstag absagen"], answer: "Heute noch zurückrufen" }
    ],
    gist: "Warum ruft die Praxis an?", choices: ["Einen Termin verschieben", "Ein Rezept bestellen", "Eine Rechnung erklären"],
    details: [field("An welchem Tag?", "Donnerstag", "am Donnerstag"), field("Um wie viel Uhr?", "halb zehn", "9:30", "09:30", "9.30", "09.30", "neun Uhr dreißig")],
    transcript: "Guten Morgen, Frau Yilmaz. Hier spricht Frau Weber aus der Praxis von Doktor Klein. Ich rufe wegen Ihres Termins zur Kontrolle an. Leider müssen wir ihn verschieben. Ihr Termin ist nicht am Dienstag, sondern am Donnerstag. Bitte kommen Sie um halb zehn in die Praxis. Bringen Sie bitte Ihre Versichertenkarte mit. Wenn Sie keine Zeit haben, rufen Sie uns bitte heute noch zurück. Vielen Dank und auf Wiederhören."
  },
  {
    topic: "İstasyon anonsu", file: "istasyon", segment: [10.34, 18.03],
    followUps: [
      { prompt: "Wie erreicht man den neuen Bahnsteig?", options: ["Über eine Brücke", "Durch den Haupteingang gegenüber", "Durch die Unterführung"], answer: "Durch die Unterführung" },
      { prompt: "Ein Reisender wartet noch an Gleis drei. Welchen Rat geben Sie ihm?", options: ["Bleiben Sie dort bis zur nächsten Durchsage.", "Gehen Sie zum anderen Bahnsteig.", "Steigen Sie in den Ersatzbus."], answer: "Gehen Sie zum anderen Bahnsteig." }
    ],
    gist: "Was erfahren die Reisenden?", choices: ["Das Gleis ändert sich", "Der Zug fällt aus", "Die Fahrt endet früher"],
    details: [field("Von welchem Gleis fährt der Zug ab?", "7", "sieben", "Gleis 7", "Gleis sieben", "von Gleis sieben", "von Gleis 7"), field("Wann fährt der Zug ab?", "14:20", "14.20", "vierzehn Uhr zwanzig", "zwanzig nach zwei")],
    transcript: "Achtung, eine Durchsage für die Reisenden nach Bremen. Der Regionalzug nach Bremen fährt heute von einem anderen Gleis ab. Bitte beachten Sie die Änderung. Der Zug fährt nicht von Gleis drei, sondern von Gleis sieben. Die neue Abfahrtszeit ist vierzehn Uhr zwanzig. Den neuen Bahnsteig erreichen Sie durch die Unterführung. Wir wünschen Ihnen eine angenehme Reise."
  },
  {
    topic: "Arkadaştan sesli mesaj", file: "arkadas", segment: [13.65, 18.34],
    followUps: [
      { prompt: "Warum eignet sich der alte Treffpunkt nicht?", options: ["Die Bibliothek hat am Wochenende zu.", "Das Museum öffnet später.", "Der Park ist zu weit weg."], answer: "Die Bibliothek hat am Wochenende zu." },
      { prompt: "Was möchte Lena schon vor dem Ausflug von Alex wissen?", options: ["Was er trinken möchte", "Ob er eine Eintrittskarte hat", "Ob der neue Plan für ihn passt"], answer: "Ob der neue Plan für ihn passt" }
    ],
    gist: "Warum hinterlässt Lena eine Nachricht?", choices: ["Den Treffpunkt ändern", "Den Ausflug absagen", "Ein Buch ausleihen"],
    details: [field("Wo treffen sie sich?", "vor dem Museum", "vorm Museum"), field("Um wie viel Uhr?", "Viertel nach elf", "11:15", "11.15", "elf Uhr fünfzehn")],
    transcript: "Hallo Alex, hier ist Lena. Ich freue mich auf unseren Ausflug am Samstag. Ich habe gerade gesehen, dass die Bibliothek am Wochenende geschlossen ist. Wir brauchen also einen anderen Treffpunkt. Wir treffen uns vor dem Museum. Komm bitte um Viertel nach elf dorthin. Von dort können wir zusammen zum Park laufen. Bring etwas zu trinken mit und sag mir kurz Bescheid, ob das für dich passt. Bis Samstag!"
  },
  {
    topic: "Befund abholen", file: "praxis-befund", segment: [9.22, 13.22],
    followUps: [
      { prompt: "Herr Lindner hat keinen Termin. Was erfährt er?", options: ["Er muss online einen Termin buchen.", "Er kann den Befund trotzdem abholen.", "Er muss auf einen Brief warten."], answer: "Er kann den Befund trotzdem abholen." },
      { prompt: "Was soll Herr Lindner zur Abholung mitnehmen?", options: ["Sein Rezept", "Seinen Arbeitsvertrag", "Seine Versichertenkarte"], answer: "Seine Versichertenkarte" }
    ],
    gist: "Warum meldet sich die Praxis?", choices: ["Das Ergebnis liegt zur Abholung bereit", "Der Arzt bietet einen Hausbesuch an", "Die Praxis schließt früher"],
    details: [field("An welchem Tag?", "Mittwoch", "am Mittwoch"), field("In welchem Zimmer?", "12", "zwölf", "Zimmer 12", "Zimmer zwölf", "in Zimmer zwölf", "in Zimmer 12", "im Zimmer zwölf", "im Zimmer 12")],
    transcript: "Guten Tag, Herr Lindner. Hier ist die Praxis am Markt. Ihr Bluttest ist fertig. Sie können den schriftlichen Befund bei uns abholen. Kommen Sie bitte am Mittwoch. Melden Sie sich in Zimmer zwölf. Sie brauchen dafür keinen Termin. Bringen Sie bitte Ihre Versichertenkarte mit. Auf Wiederhören!"
  },
  {
    topic: "Weiterfahrt mit dem Bus", file: "bahnhof-ersatzbus", segment: [9.45, 14.29],
    followUps: [
      { prompt: "Ein Fahrgast hat schon eine Fahrkarte nach Ulm. Was gilt für den Bus?", options: ["Die Fahrkarte gilt auch dort.", "Er muss im Bus nachzahlen.", "Er braucht eine neue Fahrkarte."], answer: "Die Fahrkarte gilt auch dort." },
      { prompt: "Was soll ein Reisender mit seinem Koffer machen?", options: ["Ihn im Zug lassen", "Ihn zum Bus mitnehmen", "Ihn am Schalter abgeben"], answer: "Ihn zum Bus mitnehmen" }
    ],
    gist: "Wie geht die Reise weiter?", choices: ["Mit einem Ersatzbus", "Mit dem nächsten Schnellzug", "Mit einem Taxi"],
    details: [field("Wo wartet der Bus?", "vor dem Haupteingang", "vorm Haupteingang", "vor dem Haupteingang des Bahnhofs"), field("Wann fährt er ab?", "18:10", "18.10", "achtzehn Uhr zehn", "18 Uhr 10", "zehn nach sechs")],
    transcript: "Eine Information für die Fahrgäste nach Ulm. Wegen Bauarbeiten endet Ihr Zug heute hier. Für die Weiterfahrt steht ein Ersatzbus bereit. Der Bus wartet vor dem Haupteingang. Er fährt um achtzehn Uhr zehn ab. Ihre Fahrkarte gilt auch im Bus. Bitte nehmen Sie Ihr Gepäck mit."
  },
  {
    topic: "Ein vergessener Schlüssel", file: "nachricht-schluessel", segment: [7.19, 12.78],
    followUps: [
      { prompt: "Wo genau möchte Paula den Schlüssel entgegennehmen?", options: ["Oben im Lesesaal", "Vor Mias Wohnung", "Unten am Empfang"], answer: "Unten am Empfang" },
      { prompt: "Mia kann morgen nicht kommen. Was bittet Paula sie zu tun?", options: ["Paula anzurufen", "Den Schlüssel mit der Post zu schicken", "Bei der Bibliothek abzusagen"], answer: "Paula anzurufen" }
    ],
    gist: "Was möchte Paula?", choices: ["Ihren Schlüssel zurückbekommen", "Ein Buch verlängern", "Ihre Arbeitsschicht tauschen"],
    details: [field("Wo arbeitet Paula morgen?", "in der Stadtbibliothek", "Stadtbibliothek", "in der Bibliothek", "in der Stadtbücherei", "Bibliothek"), field("Wann beginnt ihre Pause?", "12:45", "12.45", "Viertel vor eins", "zwölf Uhr fünfundvierzig", "12 Uhr 45", "Viertel vor ein Uhr", "dreiviertel eins")],
    transcript: "Hallo Mia, hier ist Paula. Ich habe meinen Schlüssel bei dir vergessen. Kannst du ihn mir morgen vorbeibringen? Ich arbeite morgen in der Stadtbibliothek. Meine Pause beginnt um Viertel vor eins. Wir können uns dann unten am Empfang sehen. Ruf mich an, wenn du keine Zeit hast. Danke!"
  }
];

const listeningTasks = listeningSets.flatMap((clip, index) => {
  const options = clip.choices.slice(index % clip.choices.length).concat(clip.choices.slice(0, index % clip.choices.length));
  return [
    { topic: clip.topic, prompt: clip.gist, clip, options, fields: [field("Ana fikir", clip.choices[0])] },
    { topic: clip.topic, prompt: "Hören Sie noch einmal und ergänzen Sie die Details.", clip, fields: clip.details },
    ...clip.followUps.map(q => ({ topic: clip.topic, clip, prompt: q.prompt, options: q.options, followUp: true, fields: [field("Cevap", q.answer)] }))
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
  },
  {
    topic: "Ürün değişimi", greeting: "Sehr geehrtes Serviceteam,", opening: "der Toaster aus meiner Bestellung passt leider nicht zu die Beschreibung im Shop.",
    error: "zu die Beschreibung", fix: "zur Beschreibung", alternatives: ["zu der Beschreibung"], hint: "Zu edatından sonra die Beschreibung, Dativ alır.",
    request: "Erstatten Sie mir bitte den Kaufpreis.", polite: ["Könnten Sie mir bitte den Kaufpreis erstatten?", "Könnten Sie mir den Kaufpreis erstatten?", "Könnten Sie mir den Kaufpreis bitte erstatten?"],
    transfer: "Sie haben eine blaue Tasche bestellt, aber eine grüne bekommen. Erklären Sie den Unterschied und bitten Sie um die richtige Farbe.",
    model: "Ich habe eine blaue Tasche bestellt, aber Sie haben mir eine grüne geschickt. Könnten Sie mir bitte die Tasche in Blau schicken?"
  },
  {
    topic: "İş ilanı", greeting: "Sehr geehrter Herr Roth,", opening: "vielen Dank für Ihre Einladung zum Gespräch. Ich freue mich für das persönliche Gespräch am Montag.",
    error: "für das persönliche Gespräch", fix: "auf das persönliche Gespräch", hint: "Gelecekte yapılacak görüşmeyi dört gözle beklemek için sich freuen auf kullanılır.",
    request: "Bestätigen Sie mir bitte die Uhrzeit.", polite: ["Könnten Sie mir bitte die Uhrzeit bestätigen?", "Könnten Sie mir die Uhrzeit bestätigen?", "Könnten Sie mir die Uhrzeit bitte bestätigen?"],
    transfer: "Sie sind zu einem Vorstellungsgespräch eingeladen. Bedanken Sie sich und fragen Sie höflich nach dem Treffpunkt.",
    model: "Vielen Dank für die Einladung zum Vorstellungsgespräch. Könnten Sie mir bitte den genauen Treffpunkt nennen?"
  },
  {
    topic: "Randevu değiştirme", greeting: "Sehr geehrte Frau Neumann,", opening: "leider überschneidet sich unser Termin mit einen Sprachkurs.",
    error: "mit einen Sprachkurs", fix: "mit einem Sprachkurs", hint: "Mit edatı Dativ alır. Sprachkurs eril bir isimdir.",
    request: "Verschieben Sie unser Treffen bitte auf Freitag.", polite: ["Könnten Sie unser Treffen bitte auf Freitag verschieben?", "Könnten Sie bitte unser Treffen auf Freitag verschieben?", "Könnten Sie unser Treffen auf Freitag verschieben?"],
    transfer: "Am Vormittag arbeiten Sie. Erklären Sie, wann Sie frei sind, und bitten Sie um einen Termin nach der Arbeit.",
    model: "Da ich vormittags arbeite, bin ich erst ab 15 Uhr frei. Könnten Sie mir bitte einen Termin am Nachmittag geben?"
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
  const ready = !task.options || task.followUp || state.heard;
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
