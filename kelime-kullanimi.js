"use strict";

// Each entry names a vocabulary headword in its own chapter. The bracket marks
// what the learner must supply in this sentence.
const chapterVerbPractice = [
  [
    ["sich erholen", "Nach dem Umzug muss ich mich [von] der Anstrengung erholen."],
    ["sich entschließen", "Wir entschließen uns [zu] einer Reise mit dem Zug."],
    ["aufbauen", "Wir bauen das Zelt am See [auf].", "prefix"],
    ["festmachen", "Bitte mach das Boot am Steg [fest].", "prefix"],
    ["mitarbeiten", "Unsere Klasse plant ein Reiseheft. Wer möchte [an] diesem Projekt mitarbeiten?", "prep", "reiseheft"],
    ["festmachen", "Die Fahne soll oben hängen. Macht sie bitte mit diesem Seil [an] diesem Mast fest!", "prep", "fahne"],
    ["sich entschließen", "Wegen des Sturms haben sich die Wanderer [zu] einer Rückkehr ins Tal entschlossen.", "prep", "rueckkehr"],
    ["heimfahren", "Der Urlaub ist vorbei. Fahrt ihr gleich [heim] oder bleibt ihr noch bei uns?", "prefix", "rueckfahrt"],
    ["einpacken", "Morgen geht es los. Pack bitte die Regenjacke in deinen Rucksack [ein].", "prefix", "regenjacke"],
    ["vorbeikommen", "Unser Campingplatz liegt auf deinem Weg. Komm doch auf einen Kaffee [vorbei].", "prefix", "besuch"]
  ], [
    ["anpassen", "Du kannst die Größe [an] deine Bedürfnisse anpassen."],
    ["wirken", "Das helle Zimmer wirkt [auf] mich größer."],
    ["anschließen", "Ich schließe die Tastatur an den Computer [an].", "prefix"],
    ["einstecken", "Steck bitte den Ladestecker ganz [ein].", "prefix"],
    ["anschließen", "Ich möchte Fotos drucken. Wie schließe ich mein Handy [an] den Drucker an?", "prep", "drucker"],
    ["umtauschen", "Die Kopfhörer passen nicht. Darf ich sie [gegen] ein anderes Modell umtauschen?", "prep", "kopfhoerer"],
    ["sich Sorgen machen", "Die Reparatur kostet mehr als erwartet. Wir machen uns Sorgen [um] unser Geld.", "prep", "reparaturkosten"],
    ["aufladen", "Der Akku ist fast leer. Ich lade das Tablet gleich [auf].", "prefix", "akku"],
    ["zurückzahlen", "Leihst du mir den Kaufpreis? Am Freitag zahle ich dir das Geld [zurück].", "prefix", "kaufpreis"],
    ["nachsehen", "Hat das Geschäft sonntags geöffnet? Sieh bitte auf der Website [nach].", "prefix", "oeffnungszeiten"]
  ], [
    ["führen", "Der neue Bahnhof führte [zu] großen Veränderungen."],
    ["kämpfen", "Unser Verein möchte den Wald retten. Wir kämpfen [für] seinen Erhalt."],
    ["aufgeben", "Die Aufgabe ist schwierig, aber wir geben noch nicht [auf].", "prefix"],
    ["aussuchen", "Such dir einen passenden Beruf [aus].", "prefix"],
    ["sich verlieben", "Beim ersten Konzert hat sich Paula [in] den Gitarristen verliebt.", "prep", "konzert"],
    ["klagen", "Die Leute möchten nachts schlafen. Sie klagen [über] den Lärm auf dem Platz.", "prep", "nachtruhe"],
    ["sich einsetzen", "Alle Kinder sollen kostenlos lesen können. Der Verein setzt sich [für] eine kostenlose Bücherei ein.", "prep", "buecherei"],
    ["aufwachen", "Ohne Wecker schlafe ich lange. Heute wache ich erst gegen zehn [auf].", "prefix", "morgen"],
    ["wegziehen", "Die Nachbarin hat eine Stelle in Wien gefunden. Nächsten Monat zieht sie von hier [weg].", "prefix", "umzug"],
    ["aufhalten", "Ein Mann trägt zwei Kisten ins Haus. Ich halte ihm die Tür [auf].", "prefix", "haustuer"]
  ], [
    ["sich eignen", "Dieser Kurs eignet sich [für] neue Mitarbeitende."],
    ["sich erkundigen", "Eine Bewerberin erkundigt sich [nach] den Arbeitszeiten."],
    ["aushalten", "Den Lärm hält unser Kollege kaum [aus].", "prefix"],
    ["abschreiben", "Ich schreibe die Telefonnummer vom Zettel [ab].", "prefix"],
    ["sich beziehen", "Hiermit beziehe ich mich [auf] Ihre Anzeige vom Montag.", "prep", "stellenanzeige"],
    ["sich beschäftigen", "Im Praktikum beschäftigt sich Leon [mit] der Planung einer Messe.", "prep", "messe"],
    ["überzeugen", "Im Gespräch überzeugte uns die Bewerberin [von] ihren Sprachkenntnissen.", "prep", "bewerbung"],
    ["mitschicken", "Der Betrieb braucht ein Zeugnis. Schick bei der Bewerbung eine Kopie [mit].", "prefix", "zeugnis"],
    ["austragen", "Die Schülerin verdient morgens Geld. Sie trägt in ihrer Straße Zeitungen [aus].", "prefix", "zeitungen"],
    ["zusammenstellen", "Für die Messe stellen wir ein Team aus drei Abteilungen [zusammen].", "prefix", "messeteam"]
  ], [
    ["schützen", "Eine Hecke schützt die Pflanzen [vor] starkem Wind."],
    ["sich beteiligen", "Viele Familien beteiligen sich [an] unserer Müllsammelaktion."],
    ["zurückbekommen", "Am Automaten bekommst du dein Pfand [zurück].", "prefix"],
    ["zurückbringen", "Morgen bringe ich die leeren Gläser [zurück].", "prefix"],
    ["aufklären", "Der Förster klärt die Schulklasse [über] die Folgen des Waldbrands auf.", "prep", "waldbrand"],
    ["unterscheiden", "Im Wald muss man essbare Pilze [von] giftigen Pilzen unterscheiden können.", "prep", "pilze"],
    ["verlangen", "Wer den Bach verschmutzt, soll zahlen. Die Gemeinde verlangt Ersatz [von] der Fabrik.", "prep", "ersatz"],
    ["aufheben", "Auf dem Spielplatz liegt eine Scherbe. Mit Handschuhen hebe ich sie [auf].", "prefix", "scherbe"],
    ["sich anschließen", "Die Radgruppe fährt gemeinsam zur Demo. Wir schließen uns der Gruppe [an].", "prefix", "radgruppe"],
    ["durchstreichen", "Zwei Punkte auf der Umweltliste sind erledigt. Streicht sie bitte mit einem Stift [durch].", "prefix", "liste"]
  ], [
    ["befragen", "Wir befragen die Nachbarn [zu] ihren Zukunftsplänen."],
    ["nachdenken", "Ich muss [über] deinen Vorschlag nachdenken."],
    ["ausgehen", "Die Expertin geht von einem milden Winter [aus].", "prefix"],
    ["nachdenken", "Wir denken über die Folgen [nach].", "prefix"],
    ["ausgehen", "Wir planen für zwanzig Gäste. Dabei gehen wir [von] einer Person pro Anmeldung aus.", "prep", "anmeldungen"],
    ["nachdenken", "Die Stadt braucht mehr Wohnungen. Der Rat denkt deshalb [über] den Bau eines neuen Viertels nach.", "prep", "stadtplanung"],
    ["befragen", "Die Schülerzeitung will wissen, was sich in der Schule ändern soll. Sie befragt die Klassen [zu] ihren Wünschen.", "prep", "schulzeitung"],
    ["sich vornehmen", "Ich verbringe zu viel Zeit am Handy. Für nächste Woche nehme ich mir eine Stunde ohne Bildschirm pro Tag [vor].", "prefix", "vorsatz"],
    ["mitsingen", "Alle kennen das Lied. Beim Refrain singt sogar unser Lehrer [mit].", "prefix", "refrain"],
    ["sich aufhalten", "Wo ist die Reisegruppe gerade? Sie hält sich bis morgen in Berlin [auf].", "prefix", "reisegruppe"]
  ], [
    ["sich verstehen", "Ich verstehe mich gut [mit] meinem neuen Nachbarn."],
    ["sich einigen", "Wir einigen uns [auf] einen gemeinsamen Termin."],
    ["zusammenwohnen", "Meine Schwester und ich wohnen seit März [zusammen].", "prefix"],
    ["zusammenstoßen", "Im Nebel stoßen zwei Fahrräder [zusammen].", "prefix"],
    ["sich aufregen", "Schon wieder laute Musik nach Mitternacht! Der Nachbar regt sich [über] den Krach auf.", "prep", "nachbarschaft"],
    ["sich verspäten", "Der Zug kommt um 18:20 Uhr statt um 18 Uhr. Er verspätet sich [um] zwanzig Minuten.", "prep", "zugfahrt"],
    ["zusammenstoßen", "Die Radfahrerin konnte nicht mehr bremsen. Sie stieß [mit] einem Lieferwagen zusammen.", "prep", "unfall"],
    ["nachgeben", "Beide wollen das letzte Stück Kuchen. Schließlich gibt Paul [nach] und überlässt es Lea.", "prefix", "streit"],
    ["vorsingen", "Beim Treffen des Chors singt uns die neue Sängerin ein Lied [vor].", "prefix", "chorprobe"],
    ["feststellen", "Beim Nachzählen stellen wir [fest], dass ein Stuhl für die Familienfeier fehlt.", "prefix", "familienfeier"]
  ], [
    ["leiden", "Meine Freundin leidet [an] einer Pollenallergie."],
    ["raten", "Die Ärztin rät mir [zu] einer Pause."],
    ["einbauen", "Der Techniker baut einen neuen Filter [ein].", "prefix"],
    ["aufteilen", "Wir teilen die Aufgaben untereinander [auf].", "prefix"],
    ["eincremen", "Bevor er in die Sonne geht, cremt er seine Arme [mit] einer Sonnencreme ein.", "prep", "sonnenschutz"],
    ["warnen", "Das Eis auf dem See ist dünn. Die Feuerwehr warnt [vor] dem Betreten der Eisfläche.", "prep", "eis"],
    ["sich wundern", "Nach der kurzen Nacht bin ich voller Energie. Ich wundere mich [über] meine gute Laune.", "prep", "tagesform"],
    ["einnehmen", "Die Ärztin hat Tabletten verschrieben. Nehmen Sie morgens eine Tablette mit Wasser [ein].", "prefix", "medikament"],
    ["aufbewahren", "Die Salbe bleibt im Kühlschrank. Dort bewahren wir sie nach dem Öffnen [auf].", "prefix", "kuehlung"],
    ["sich ausbreiten", "Mehrere Klassen sind schon krank. Die Grippe breitet sich in der Schule weiter [aus].", "prefix", "grippe"]
  ], [
    ["herankommen", "Wie komme ich noch [an] eine Eintrittskarte für heute heran?"],
    ["bestehen", "Die Skulptur besteht [aus] drei Holzteilen."],
    ["anregen", "Die Ausstellung regt mich zum Nachdenken [an].", "prefix"],
    ["ansprechen", "Die ruhigen Farben sprechen mich besonders [an].", "prefix"],
    ["anregen", "Das Theaterstück regt uns [zu] einem Gespräch über Freundschaft an.", "prep", "theater"],
    ["besprechen", "Die Schauspielerin bespricht ihre Rolle [mit] der Regisseurin.", "prep", "rolle"],
    ["ersetzen", "Für die Aufführung fehlt eine Geige. Das Orchester ersetzt sie [durch] eine Flöte.", "prep", "instrument"],
    ["aufführen", "Zum Stadtfest führt die Theatergruppe ihr neues Stück zum ersten Mal [auf].", "prefix", "stadtfest"],
    ["zusehen", "Ich male noch nicht selbst. Heute sehe ich der Künstlerin bei der Arbeit [zu].", "prefix", "atelier"],
    ["auftreten", "Die Band hat am Samstag ihr erstes Konzert. Sie tritt um acht vor Publikum [auf].", "prefix", "konzert"]
  ], [
    ["abstimmen", "Die Mitglieder stimmen [über] den neuen Vorschlag ab."],
    ["abziehen", "Wir ziehen die Unkosten [von] den Einnahmen ab."],
    ["zulassen", "Der Verein lässt auch Jugendliche [zu].", "prefix"],
    ["abräumen", "Nach dem Treffen räumen wir den Tisch [ab].", "prefix"],
    ["abmelden", "Ich kann leider nicht mitfahren. Wo kann ich mich [von] der Vereinsfahrt abmelden?", "prep", "vereinsfahrt"],
    ["spenden", "Das Tierheim braucht neue Decken. Viele Leute spenden Geld [für] diesen Zweck.", "prep", "tierheim"],
    ["schließen", "Für den neuen Sportplatz schließt die Stadt einen Vertrag [mit] dem Verein.", "prep", "sportplatz"],
    ["durchführen", "Vor dem Umbau führt die Gemeinde eine Umfrage unter den Anwohnern [durch].", "prefix", "umfrage"],
    ["herausfinden", "Die Helfer möchten den Unfall verstehen. Sie finden [heraus], warum das Licht ausging.", "prefix", "unfallursache"],
    ["beitreten", "Der Schachklub sucht Mitglieder. Nächsten Monat trete ich dem Klub [bei].", "prefix", "schachklub"]
  ]
];

function nounPractice(word) {
  const match = /^(der|die|das)(?:\/(der|die|das))? (.+)$/u.exec(word.de);
  const fields = [];
  if (match) fields.push(field("Artikel", ...match.slice(1, 3).filter(Boolean)));
  const singular = word.plural.includes("tekil");
  const pluralOnly = word.plural.includes("zaten çoğul");
  if (!singular && !pluralOnly) fields.push(field("Çoğul (artikeliyle)", ...word.plural.split(" / ")));
  // A name or nominalized expression with no source article and no plural is
  // still available as a vocabulary card with its usage note.
  if (!fields.length) return null;
  for (const part of fields) {
    part.reviewId = "noun/" + word.id + (part.label === "Artikel" ? "/article" : "/plural");
  }
  const usage = pluralOnly ? "Bu kelime çoğul kullanılır." : singular ? "Bu anlamda tekil kullanılır." : "";
  return { topic: "Artikel ve çoğul", prompt: match?.[3] || word.de, detail: [word.tr, usage].filter(Boolean).join(" · "),
    fields, chapter: word.chapter, wordId: word.id, sourceTaskId: "noun-ex-" + word.id };
}

function addSourceVocabulary() {
  const originalNouns = new Map(vocabularyTasks.filter(t => t.topic === "Artikel ve çoğul").map(t => [t.prompt, t]));
  const originalGaps = new Map(vocabularyTasks.filter(t => t.topic !== "Artikel ve çoğul").map(t => [t.fields[0].reviewId, t]));
  for (const word of courseWords) {
    if (!word.plural) {
      // The generic B1 examples stay available. Attribute them to a chapter
      // only when the verb itself occurs as a vocabulary headword.
      for (const type of ["prep", "prefix"]) {
        const original = originalGaps.get(type + "/" + word.de.replace(/^sich /u, ""));
        if (original) Object.assign(original, { chapter: word.chapter, wordId: word.id });
      }
      continue;
    }
    const task = nounPractice(word);
    if (!task) continue;
    const original = originalNouns.get(task.prompt);
    if (original) {
      // Keep original task and field identifiers used by existing profiles.
      Object.assign(original, { chapter: word.chapter, wordId: word.id });
      originalNouns.delete(task.prompt);
    } else vocabularyTasks.push(task);
  }
  chapterVerbPractice.forEach((items, i) => {
    for (const [lemma, sentence, type = "prep", context] of items) {
      const word = courseWords.find(w => w.chapter === i + 1 && w.de === lemma);
      if (!word) throw Error("Kelime kaynağında bulunamadı: Kapitel " + (i + 1) + " · " + lemma);
      const answer = sentence.match(/\[([^\]]+)\]/u)[1];
      const topic = type === "prefix" ? "Ayrılabilir fiil" : "Fiil ve edat";
      const reviewId = [type, word.id, context].filter(Boolean).join("/");
      const task = vocabGap(reviewId, topic, sentence.replace("[" + answer + "]", "___"), word.pattern || word.tr, answer);
      if (context) task.sourceTaskId = ["vocab", type, word.id, context].join("-");
      task.chapter = i + 1;
      task.wordId = word.id;
      task.detail = type === "prefix" ? word.tr + " · Ayrılan fiil parçasını yaz." : lemma + " · " + word.tr;
      vocabularyTasks.push(task);
    }
  });
  // General B1 practice revisits words heard or read in the application's
  // notices, workshops and recordings. These examples have no textbook chapter.
  vocabularyTasks.push(
    noun("Unterführung", "istasyondaki alt geçit", "die", "Unterführungen"),
    noun("Lichtbildausweis", "fotoğraflı kimlik belgesi", "der", "Lichtbildausweise"),
    noun("Ersatzbus", "tren yerine sefer yapan otobüs", "der", "Ersatzbusse"),
    noun("Kaufpreis", "satın alma bedeli", "der", "Kaufpreise"),
    noun("Lesesaal", "okuma salonu", "der", "Lesesäle"),
    noun("Bluttest", "kan testi", "der", "Bluttests"),
    noun("Ersatztermin", "önceki randevunun yerine verilen randevu", "der", "Ersatztermine"),
    vocabGap("prep/bitten-ersatztermin", "Fiil ve edat", "Ich bitte Sie ___ einen Ersatztermin.", "Birinden bir şey rica etmek için bitten ile kullanılan edatı yaz.", "um"),
    vocabGap("prep/gelten-gruppen", "Fiil ve edat", "Die Anmeldepflicht gilt nur ___ Gruppen ab vier Personen.", "Kuralın hangi gruplar için geçerli olduğunu belirt.", "für"),
    vocabGap("prefix/vorlesen-durchsage", "Ayrılabilir fiil", "Niemand kann den Aushang sehen. Lea liest ihn uns laut ___.", "Başkalarına sesli okuma eyleminde ayrılan parçayı yaz.", "vor"),
    vocabGap("prefix/ausleihen-bibliothek", "Ayrılabilir fiil", "Mit meinem Bibliotheksausweis leihe ich zwei Romane ___.", "Kütüphaneden ödünç almak anlamındaki ayrılabilir fiili tamamla.", "aus")
  );
}
