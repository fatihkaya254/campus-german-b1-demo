"use strict";

const courseWords = wordChapters.flatMap((c, i) => c.words.map(w => ({ ...w, chapter: i + 1 })));
const wordsById = new Map(courseWords.map(w => [w.id, w]));
const courseTopics = new Map();
const courseTasks = new Map();
const reviewTargets = new Map();

function courseId(text) {
  let value = 2166136261;
  for (const ch of text) value = Math.imul(value ^ ch.charCodeAt(0), 16777619);
  return (value >>> 0).toString(36);
}

function topicFor(group, chapter, title) {
  const id = group + "-" + chapter + "-" + courseId(title);
  if (!courseTopics.has(id)) courseTopics.set(id, { id, group, chapter, title, tasks: [], references: [] });
  return courseTopics.get(id);
}

function addCourseTask(topic, task, id, moduleRoute) {
  task.id = id;
  task.unitTopic = topic.id;
  task.moduleRoute = moduleRoute;
  task.chapter = topic.chapter;
  if (courseTasks.has(id)) throw Error("Tekrarlanan görev: " + id);
  courseTasks.set(id, task);
  topic.tasks.push(task);
  task.fields?.forEach((part, i) => {
    if (part.reviewId) reviewTargets.set(part.reviewId, { task, i });
  });
}

// The bracketed expression is the answer. | introduces accepted alternatives.
const grammarPrompts = [
  ["Wir versuchen, früher [aufzustehen]. (aufstehen)", "Ich habe vergessen, das Fenster [zu schließen]. (schließen)", "Sie plant, morgen [einzukaufen]. (einkaufen)"],
  ["Wir nehmen den Bus, weil es stark [regnet]. (regnen)", "Da der letzte Zug schon weg ist, [bleiben] wir hier. (bleiben)", "Ich warte, weil meine Schwester erst um acht [ankommt]. (ankommen)"],
  ["Obwohl es schneit, [fahren] wir los. (fahren)", "Sie lächelt, obwohl sie lange warten [muss]. (müssen)", "Verbinde mit obwohl: Er läuft weiter, [obwohl sein Bein schmerzt]. (sein Bein schmerzt)"],
  ["Heute [lässt] Tom sein Fahrrad reparieren. (lassen)", "Wir haben die Küche streichen [lassen].", "Ich lasse den Computer [prüfen]. (prüfen, Infinitiv)"],
  ["Es regnet stark, deshalb [bleiben] wir zu Hause. (bleiben)", "Der Weg war so glatt, dass alle langsam [gingen]. (gehen, Präteritum)", "Der Bus fällt aus. Darum [gehe] ich zu Fuß. (gehen)"],
  ["Das ist die Tür [des Hauses]. (das Haus, Genitiv)", "Die Farbe [der Tasche] gefällt mir. (die Tasche, Genitiv)", "Das Ende [des Films|des Filmes] überrascht uns. (der Film, Genitiv)"],
  ["Wegen [des Sturms|des Sturmes] fällt der Ausflug aus. (der Sturm, Genitiv)", "Trotz [der Kälte] spielen wir draußen. (die Kälte, Genitiv)", "Wegen [des schlechten Wetters] warten wir. (das schlechte Wetter, Genitiv)"],
  ["Gestern [begann] der Kurs früher. (beginnen, Präteritum)", "Früher [arbeitete] ich in Bonn. (arbeiten, Präteritum)", "Am Abend [gingen] wir heim. (gehen, Präteritum)"],
  ["Im Gespräch, Perfekt: Ich [habe] gestern lange gelernt.", "Im Bericht, Präteritum: Sie [schrieb] sofort zurück. (schreiben)", "Im Gespräch, Perfekt: Wir sind früh [aufgebrochen]. (aufbrechen)"],
  ["[Seit] drei Jahren wohne ich hier. (Beginn in der Vergangenheit bis heute)", "Der Kurs beginnt [in] zwei Wochen. (Zeitpunkt ab heute)", "Wir treffen uns [am] kommenden Montag. (an + Artikel)"],
  ["[Könnten] Sie mir bitte helfen? (können, Konjunktiv II)", "Ich [hätte] gern einen Termin. (haben, Konjunktiv II)", "Das [wäre] sehr freundlich. (sein, Konjunktiv II)"],
  ["Wenn ich Zeit [hätte], würde ich reisen. (haben)", "Wenn wir reich wären, [würden] wir ein Haus kaufen. (würde-Form)", "Wenn sie hier [wäre], könnte sie helfen. (sein)"],
  ["Ich warte auf den Brief. Ich warte [darauf]. (Pronominaladverb)", "Ich spreche mit Anna. Ich spreche mit [ihr]. (Personalpronomen)", "Er denkt an den Urlaub. Er denkt [daran]. (Pronominaladverb)"],
  ["Wir freuen uns [darauf], dass du kommst. (sich freuen auf)", "Sie träumt [davon], am Meer zu leben. (träumen von)", "Es hängt [davon] ab, ob der Zug fährt. (abhängen von)"],
  ["Ich suche einen [kleineren] Tisch. (klein, Komparativ)", "Sie nimmt den [kürzesten] Weg. (kurz, Superlativ)", "Wir wollen ein [größeres] Zimmer. (groß, Komparativ)"],
  ["Ich spreche langsam, [damit] das Kind mich versteht. (Zweck)", "Sie fährt früh los, um pünktlich [anzukommen]. (ankommen)", "Wir sparen, [um] eine Reise zu machen. (Infinitivgruppe)"],
  ["Morgen [wirst] du das Ergebnis hören. (Futur I)", "Im Sommer werden wir nach Wien [fahren]. (fahren)", "In zehn Jahren [werde] ich am Meer leben. (Futur I)"],
  [], // Existing n-declension exercises.
  ["Das ist der Mann, [dem] ich geholfen habe.", "Hier ist das Buch, [das] du suchst.", "Dort wohnt die Frau, mit [der] ich arbeite."],
  ["Als wir ankamen, [war] der Zug schon abgefahren. (Plusquamperfekt)", "Bevor sie ging, hatte sie alles [bezahlt]. (bezahlen)", "Er kannte den Weg, denn er [hatte] dort gewohnt. (Plusquamperfekt)"],
  ["[Bevor] du gehst, schließe bitte das Fenster. (vor dem Gehen)", "[Seitdem|Seit] ich hier wohne, fahre ich Rad. (ab dem Einzug)", "Wir warten, [bis] der letzte Gast da ist. (Endpunkt)"],
  [], [], // Existing brauchen and reflexive pronoun exercises.
  ["Sie spricht sowohl Spanisch [als auch] Deutsch."],
  [], [], // Existing negation and adjective exercises.
  ["Aktiv: Die Firma liefert die Ware. Passiv: Die Ware [wird] geliefert.", "Passiv: Der Brief wird [geschrieben]. (schreiben)", "Aktiv: Jemand öffnet die Fenster. Passiv: Die Fenster [werden] geöffnet."],
  ["Präteritum: Das Paket [wurde] abgeholt.", "Perfekt: Das Haus ist renoviert [worden].", "Präsens: Die Gäste [werden] begrüßt."],
  ["Der Antrag muss heute unterschrieben [werden].", "Die Türen [müssen] geschlossen werden. (müssen)", "Die Rechnung soll morgen [bezahlt] werden. (bezahlen)"]
];

const grammarTopics = grammarReferences.map(ref => {
  const topic = topicFor("Grammatik", ref.chapter, ref.title);
  topic.rule = ref.rule;
  return topic;
});
const grammarLinks = {
  "n-Deklination": 17, "Geçmişte olay sırası": 19, "Brauchen + zu": 21,
  "Dönüşlü zamirler": 22, "İki parçalı bağlaçlar": 23, "Cümleleri bağla": 23,
  "Nicht ve kein": 24, "Nicht’in yeri": 24, "Anlamı değiştir": 24, "Sıfat ekleri": 25
};

function addGrammarPrompt(topic, line, hint) {
  const match = line.match(/\[([^\]]+)\]/u);
  const task = { topic: topic.title, prompt: line.replace(match[0], "___"),
    fields: [field("Boşluk", ...match[1].split("|"))], hint };
  addCourseTask(topic, task, "gram-" + courseId(line));
  return task;
}

function buildCourseCatalog() {
  for (const [route, module] of Object.entries(exerciseModules)) {
    for (const task of module.tasks || []) {
      let chapter = task.chapter || 0;
      if (task.mail) chapter = { "Ürün değişimi": 2, "İş ilanı": 4 }[task.topic] || 0;
      if (route === "eposta-atolyesi") chapter = { "Ürün değişimi": 2, "İş ilanı": 4 }[task.topic] || 0;
      if (route === "kelimeyi-kullan") {
        const matches = courseWords.filter(w => w.de.replace(/^(der|die|das) /, "") === task.prompt);
        if (matches.length === 1) { chapter = matches[0].chapter; task.wordId = matches[0].id; }
      }
      const group = route === "kelimeyi-kullan" ? "Kelime kullanımı" : route.startsWith("cumleyi") ? "Grammatik" : "Beceri";
      const topic = grammarTopics[grammarLinks[task.topic]] || topicFor(group, chapter, task.topic);
      const signature = [route, task.topic, task.prompt, task.fields?.map(f => f.answers[0]).join("|")].join("/");
      addCourseTask(topic, task, "ex-" + courseId(signature), route);
    }
  }
  grammarPrompts.forEach((lines, i) => {
    for (const line of lines) {
      addGrammarPrompt(grammarTopics[i], line, grammarTopics[i].rule);
    }
  });
  for (const ref of phraseReferences) {
    const topic = topicFor("Redemittel", ref.chapter, ref.title);
    topic.references.push(ref);
    const id = courseId([ref.chapter, ref.title, ref.phrase, ref.example].join("/"));
    const other = phraseReferences.filter(r => r.chapter !== ref.chapter && r.purpose !== ref.purpose && r.phrase !== ref.phrase);
    const wrong = shuffledWords([...new Set(other.map(r => r.phrase))]).slice(0, 3);
    addCourseTask(topic, { topic: ref.title, prompt: ref.purpose + " için hangi kalıbı kullanırsın?", promptLang: "tr", detail: ref.register, options: shuffledWords([ref.phrase, ...wrong]), fields: [field("Kalıp", ref.phrase)], hint: ref.syntax }, "rm-select-" + id);
    addCourseTask(topic, openTask(ref.title, ref.purpose + " için kendi durumuna uygun bir Almanca cümle yaz.", ref.example,
      ["İletişim amacını karşıladım.", "Hitabı ve söz dizimini bağlama uygun kullandım."], { promptLang: "tr", detail: ref.register + " · " + ref.phrase }), "rm-use-" + id);
  }
  for (const verb of verbs) {
    for (const [column, label] of columns) {
      const topic = topicFor("Grammatik", 0, "Fiil çekimi · " + label);
      topic.caption = { de: label, tr: {
        present: "Şimdiki zaman çekimi", past: "Präteritum çekimi", perfect: "Perfekt çekimi",
        subjunctive: "Şimdiki zamanda dilek ve varsayım"
      }[column] };
      persons.forEach((person, row) => {
        const id = verbReviewId(verb.name, column, row);
        const part = field("Fiil biçimi", ...verb[column][row].split("/"));
        part.reviewId = id;
        addCourseTask(topic, { topic: topic.title, prompt: [verb.name, person, label].join(" · "), fields: [part] }, id, "fiil-tablosu");
      });
    }
  }
}

