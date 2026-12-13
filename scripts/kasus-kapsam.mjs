import assert from "node:assert/strict";

// The course lists lemmas, while questions and distractors contain inflected forms.
export function checkKasusScope(chapters, questions, leaves) {
  const active = chapters.flatMap(c => c.words).filter(w => w.tag === "aktif");
  const headwords = new Set(active.map(w => w.de));
  const tokenize = text => text.toLowerCase().match(/\p{L}+/gu) || [];
  const allowed = new Set(active.flatMap(w => tokenize(w.de + " " + (w.plural || ""))));
  const functionWords = "der die das den dem des denen ein eine einer einem einen eines mein meiner meinen meinem meines unsere unserer unseren unserem ihr ihren ihrem ihres diese dieses dieser diesem diesen du er sie ich wir dir mir mich dich dein am bei mit nach vor für in von zur im nicht ist sind bin hat kann musst wird werden";
  for (const word of functionWords.split(" ")) allowed.add(word);
  const inflections = {
    "der Aufenthalt": "aufenthalts", "der Konflikt": "konflikts", "der Kopfhörer": "kopfhörers",
    "das Gespräch": "gesprächs", "das Produkt": "produkts produkten", "das Missverständnis": "missverständnisses",
    "der Rabatt": "rabatts", "das Signal": "signals", "der Stadtteil": "stadtteils", "der Teilnehmer": "teilnehmern",
    "der Terminkalender": "terminkalenders", "der Transport": "transports", "das Treffen": "treffens",
    "das Unternehmen": "unternehmens", "das Versehen": "versehens", "der Vortrag": "vortrags", "das Wort": "wortes",
    "der Gedanke": "gedanken gedankens", "abschreiben": "abschreibe", "anwenden": "angewendet",
    "aufbewahren": "aufbewahrt", "begegnen": "begegne begegnest", "begrüßen": "begrüße begrüßt",
    "benötigen": "benötigt", "besprechen": "besprochen", "bewerten": "bewertet", "enthalten": "enthält",
    "sich entschließen": "entschließe", "sich erholen": "erholst", "sich erkundigen": "erkundige",
    "erleichtern": "erleichtert", "erstellen": "erstellt", "heimfahren": "fahre heim",
    "finanzieren": "finanziert", "führen": "führt", "gehören": "gehört", "sichern": "gesichert",
    "stoppen": "gestoppt", "herstellen": "hergestellt herstellt", "halten": "hält halte",
    "kommen": "kommt", "liegen": "liegt", "mitorganisieren": "mitorganisiert",
    "mitschicken": "mitschickt", "aufnehmen": "nimmt auf", "einpacken": "packe ein", "reparieren": "repariert",
    "schweigen": "schweigt", "stehen": "steht", "tragen": "trage trägt", "übernehmen": "übernimmt",
    "überprüfen": "überprüft", "verteilen": "verteilt", "wachsen": "wächst", "widersprechen": "widerspreche widerspricht",
    "brauchen": "brauche", "verraten": "verrate", "machen": "mache"
  };
  for (const [lemma, forms] of Object.entries(inflections)) {
    assert.ok(headwords.has(lemma), "Aktif listesinde bulunmayan madde: " + lemma);
    for (const form of forms.split(" ")) allowed.add(form);
  }
  for (const lemma of ["technisch","verständlich","digital","rund","angenehm","engagiert sein","frisch","zuverlässig","regional","ungewöhnlich","eigen"]) {
    assert.ok(headwords.has(lemma), lemma);
    for (const ending of ["e","en","em","er","es"]) allowed.add(lemma.split(" ")[0] + ending);
  }
  for (const rows of Object.values(questions)) {
    for (const [id, source, sentence, reason, options = []] of rows) {
      assert.ok(leaves.has(source), id + " · konu: " + source);
      assert.ok(reason.trim(), id);
      for (const text of [sentence, ...options]) {
        for (const token of tokenize(text)) assert.ok(allowed.has(token), id + " · Aktif kapsamı: " + token);
      }
    }
  }
}
