import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { checkKasusScope } from "./kasus-kapsam.mjs";

const root = new URL("../", import.meta.url);
const read = name => readFileSync(new URL(name, root), "utf8");

// The content scripts share a scope in the browser. Load them in entry-point order.
const context = vm.createContext({
  persons: ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"],
  columns: [["present","Präsens"], ["past","Präteritum"], ["perfect","Perfekt"], ["subjunctive","Konjunktiv II (Gegenwart)"]]
});
const files = [...read("index.html").matchAll(/<script src="([^"]+)"/g)].map(match => match[1]);
const dataFiles = new Set(["verben.js", "ogretmen-fiilleri.js", "alistirma-verileri.js", "sinav-provalari.js",
  "tekrar.js", "atolyeler.js", "kelime-destesi.js", "kelime-resimleri.js", "kelime-ogren.js", "kelime-kullanimi.js",
  "genel-sorular-1-3.js", "genel-sorular-4-6.js", "genel-sorular-7-10.js", "genel-deneme.js", "konu-kaynaklari.js", "iletisim-ayrim.js", "mufredat.js", "kasus.js", "gramer-pratik-1-3.js", "gramer-pratik-4-6.js", "gramer-pratik-7-10.js", "gramer-ayrim-1-3.js", "gramer-ayrim-4-6.js", "gramer-ayrim-7-10.js", "gramer-ayrim-kapiteller.js", "gramer-konulari.js", "ilerleme.js"]);
for (const name of files.filter(name => dataFiles.has(name))) vm.runInContext(read(name), context, {filename: name});
const run = code => vm.runInContext(code, context);
run("buildCourseCatalog(); buildGrammarIndex(); indexGrammarReviews()");
checkKasusScope(run("wordChapters"), run("kasusQuestions"), run("grammarLeaves"));
const cases = run("kasusTopic.tasks");
assert.equal(cases.length, 100);
assert.equal(new Set(cases.map(t=>t.prompt)).size, 100);
for (const name of ["Nominativ","Akkusativ","Dativ","Genitiv"]) {
  const ids = new Set(run("kasusQuestions[" + JSON.stringify(name) + "].map(row => row[0])"));
  const questions = cases.filter(t => ids.has(t.id));
  assert.equal(questions.length, 25);
  assert.equal(questions.filter(t=>t.fields[0].answers[0]===name).length, 10);
  for (const task of questions) {
    assert.equal(new Set(task.options).size, 4);
    assert.equal(task.options.filter(o=>task.fields[0].answers.includes(o)).length, 1);
    assert.equal(run("grammarTopicByTask.get(" + JSON.stringify(task.id) + ") === kasusTopic"), true);
  }
}
const illustrated = run("wordChapters.map(c => c.words.filter(w => tourImageIndex.has(w.id) || tourImageIndex.has(w.de)))");
assert.ok(illustrated.every(words => words.length > 0));
const illustratedTerms = new Set(illustrated.flat().flatMap(w => [w.de, w.id]));
for (const key of run("[...tourImageIndex.keys()]")) assert.ok(illustratedTerms.has(key), key);
for (const leaf of run("[...grammarLeaves.values()]")) {
  assert.ok(new Set(leaf.tasks.map(task => task.prompt)).size >= 8, leaf.caption.de);
  assert.ok(leaf.tasks.every(task => task.lesson?.rule && task.lesson.example), leaf.caption.de);
}
const exam = run("[...generalExamBank.values()]");
assert.equal(exam.length, 90);
assert.equal(new Set(exam.map(q => q.prompt)).size, 90);
const originalPrompts = new Set(run("[...courseTasks.values()].map(task => task.prompt)"));
const sources = new Set(exam.map(q => q.source));
for (const family of run("grammarFamilies")) assert.ok(sources.has(family.source), family.source);
for (const chapter of run("[...examEarly, ...examMiddle, ...examLate]")) {
  for (const kind of ["choice", "write", "phrase"]) {
    assert.equal(exam.filter(q => q.chapter === chapter.chapter && q.kind === kind).length, 3);
  }
  for (const [, line] of chapter.grammar) assert.equal((line.match(/\[[^\]]+\]/gu) || []).length, 1, line);
}
for (const q of exam) {
  assert.ok(!originalPrompts.has(q.prompt) && q.reason, q.id);
  if (q.options) {
    assert.equal(new Set(q.options).size, 3, q.id);
    assert.equal(q.options.filter(o => q.answers.includes(o)).length, 1, q.id);
  }
  assert.ok(run("examPracticeTarget(generalExamBank.get(" + JSON.stringify(q.id) + ")).contrast"), q.id);
}
assert.ok(run(`(() => {
  let round = newGeneralExam();
  for (let i = 0; i < 50; i++) {
    const next = newGeneralExam(round.order);
    if (!validGeneralExam(next) || round.order.some(id => next.order.includes(id))) return false;
    round = next;
  }
  return true;
})()`));
const comparisonSets = run("[...contrastEarly, ...contrastMiddle, ...contrastLate, ...contrastAcrossChapters]");
const coverage = new Set(comparisonSets.flatMap(set => set.families));
for (const family of run("grammarFamilies")) assert.ok(coverage.has(family.source), family.source);
for (const set of comparisonSets) {
  const topic = run("studyTopic(" + JSON.stringify("Grammatik-" + set.chapter + "-karma-" + set.key) + ")");
  assert.ok(topic?.contrast && topic.tasks.length >= 8, set.key);
  const original = topic.legacyTasks || topic.tasks;
  assert.equal(new Set(original.map(t => t.prompt)).size, set.items.length, set.key);
  if (set.stages) {
    assert.equal(set.stages.length, 3);
    assert.ok(topic.fixedOrder);
    assert.equal(topic.tasks.length, 45);
    assert.equal(new Set(topic.tasks.map(t=>t.prompt)).size, 45);
    const pairs = Array.from(run("connectorPairs"), ([a,b])=>a+" … "+b);
    for (const [level, stage] of set.stages.entries()) {
      assert.equal(stage.length, 15);
      const used = new Set();
      for (const [index, [line]] of stage.entries()) {
        const task = topic.tasks[level*15 + index];
        const answers = [...line.matchAll(/\[([^\]]+)\]/gu)].map(m=>m[1].toLowerCase());
        assert.equal(answers.length, 2);
        const pair = answers.join(" … ");
        assert.ok(pairs.includes(pair));
        used.add(pair);
        assert.equal(task.prompt, line.replace(/\[[^\]]+\]/gu, "___"));
        if (!level) {
          assert.deepEqual([...task.options], pairs);
          assert.equal(task.fields[0].answers[0], pair);
        } else {
          assert.deepEqual(Array.from(task.fields, f=>f.answers[0]), answers);
          assert.equal(task.partBank?.length || 0, level===1 ? 12 : 0);
          if(level===1)assert.ok(answers.every(a=>task.partBank.includes(a)));
          assert.ok(!task.options);
        }
      }
      assert.equal(used.size, 6);
    }
  }
  for (const [index, [line, reason, options]] of set.items.entries()) {
    const task = original[index];
    assert.equal((line.match(/\[[^\]]+\]/gu) || []).length, 1, line);
    assert.ok(reason && task.explanation === reason && !task.lesson && !task.detail, task.id);
    assert.equal(run("grammarTopicByTask.get(" + JSON.stringify(task.id) + ").id"), topic.id);
    if (options) {
      assert.equal(new Set(options).size, options.length, task.id);
      assert.equal(options.filter(o => task.fields[0].answers.includes(o)).length, 1, task.id);
    }
  }
}
const communicationSets = run("communicationContrasts");
for (let chapter = 1; chapter <= 10; chapter++) assert.ok(communicationSets.some(set => set.chapter === chapter), "Redemittel " + chapter);
for (const set of communicationSets) {
  const topic = run("studyTopic(" + JSON.stringify("Redemittel-" + set.chapter + "-karma-" + set.key) + ")");
  assert.ok(topic.contrast && topic.tasks.length >= 6, set.key);
  for (const title of set.sources) {
    const source = run("studyTopic('Redemittel-" + set.chapter + "-' + courseId(" + JSON.stringify(title) + "))");
    assert.ok(source && run("primaryContrastFor(studyTopic(" + JSON.stringify(source.id) + ")).id") === topic.id, title);
  }
  for (const task of topic.tasks) {
    assert.equal(new Set(task.options).size, task.options.length, task.prompt);
    assert.ok(task.explanation && !task.lesson && task.fields.length === 1, task.id);
  }
}
for (const bank of run("[grammarPracticeEarly, grammarPracticeMiddle, grammarPracticeLate]")) {
  for (const [id, lines] of Object.entries(bank)) {
    assert.ok(run("grammarLeaves.has(" + JSON.stringify(id) + ")"), id);
    for (const line of lines) assert.equal((line.match(/\[[^\]]+\]/gu) || []).length, 1, line);
  }
}
for (const route of ["cumleyi-tamamla", "cumleyi-yeniden-kur"]) {
  const groups = Map.groupBy(run("exerciseModules[" + JSON.stringify(route) + "].tasks"), t => t.topic);
  for (const [title, tasks] of groups) {
    assert.ok(new Set(tasks.map(t => t.prompt)).size >= 8, title);
    assert.ok(tasks.every(t => !t.reviewLeaf || run("grammarTopicByTask.get(" + JSON.stringify(t.id) + ")")), title);
  }
}
const situations = Map.groupBy(run("situationTasks"), t => t.chapter + "/" + t.topic);
for (const [scope, tasks] of situations) {
  assert.ok(new Set(tasks.map(t => t.prompt)).size >= 3, scope);
  assert.ok(tasks.every(t => !t.spoken || t.goals?.length), scope);
}
for (let chapter = 1; chapter <= 10; chapter++) {
  for (const type of ["Fiil ve edat", "Ayrılabilir fiil"]) {
    const tasks = run("vocabularyTasks").filter(t => t.chapter === chapter && t.topic === type);
    assert.ok(new Set(tasks.map(t => t.prompt)).size >= 5, chapter + "/" + type);
    assert.equal(new Set(tasks.map(t => t.fields[0].reviewId)).size, tasks.length);
  }
}
assert.ok(new Set(run("readingTasks").map(t => t.passage)).size >= 3);
for (const tasks of Map.groupBy(run("emailTasks"), t => t.topic).values()) {
  assert.ok(new Set(tasks.filter(t => t.model).map(t => t.prompt)).size >= 2);
}
for (const [file, tasks] of Map.groupBy(run("listeningTasks"), t => t.clip.file)) {
  assert.ok(new Set(tasks.map(t => t.prompt)).size >= 4, file);
}
for (const task of run("[...courseTasks.values()]")) {
  if (task.fields) {
    for (const part of task.fields) assert.ok(part.answers.length && part.answers.every(v => typeof v === "string" && v.trim()), task.id);
    if (task.options) assert.ok(task.options.includes(task.fields[0].answers[0]), task.id);
  } else assert.ok(task.model && task.criteria?.length, task.id);
}
// These exercises assess sentence structure. The formerly sufficient verb
// alone must not pass, and the worked transformation must remain accepted.
for (const [id, incomplete, sentence] of [
  ["gram-jx27yl", "fahren", "Obwohl es schneit, fahren wir los"],
  ["gram-1yn01o5", "fahren", "Im Sommer werden wir nach Wien fahren"],
  ["gram-1ugxs8z", "wird", "Der Schrank wird geliefert"]
]) {
  const part = run("courseTasks.get(" + JSON.stringify(id) + ").fields[0]");
  assert.ok(part.answers.includes(sentence) && !part.answers.includes(incomplete), id);
}
assert.equal(run("mixedExam.length"), 15);
assert.ok(run("mixedExam.every(t => grammarTopicByTask.get(t.id)?.tasks.some(next => next.fields && next.prompt !== t.prompt))"));
assert.equal(run("new Set(teacherVerbNames).size"), 150);
assert.ok(run("teacherVerbNames.every(name => verbs.some(v => v.name === name))"));
assert.equal(run("courseWords.filter(w => w.pattern).length"), 272);
for (const [prefix, correct] of [["die Zwetschge", "die Zwetschke"], ["die Aussicht", "der Ausblick"]]) {
  const values = run("wordAnswerForms(courseWords.find(w => w.de.startsWith(" + JSON.stringify(prefix) + ")))");
  assert.ok(values.includes(correct), correct);
}
for (const name of ["rm-select-", "rm-use-", "rm-recall-"]) {
  const count = run("[...courseTasks.keys()].filter(id => id.startsWith(" + JSON.stringify(name) + ")).length");
  assert.equal(count, run("phraseReferences.length"));
}
for (const topic of run("[...courseTopics.values()].filter(t => t.group === 'Redemittel' && !t.contrast)")) {
  const recall = topic.tasks.filter(t => t.phraseRecall);
  assert.ok(new Set(recall.map(t => t.prompt)).size >= 6, topic.title + " · ipucusuz bağlam");
  assert.ok(topic.tasks.filter(t => !t.phraseRecall).length >= 6, topic.title + " · kılavuzlu çalışma");
}
for (const clip of run("listeningSets")) {
  assert.ok(readFileSync(new URL("sesler/" + clip.file + ".mp3", root)).byteLength > 0, clip.file);
  assert.ok(clip.segment[0] < clip.segment[1] && clip.details.length === 2, clip.file);
}
const shell = read("cevrimdisi.js");
for (const asset of [...files, ...run('listeningSets.map(clip => "sesler/" + clip.file + ".mp3")')]) {
  assert.ok(shell.includes('"' + asset + '"'), "Çevrimdışı listede eksik: " + asset);
}
console.log("Katalog, cevaplar, alt konular, karma prova, öğretmen fiilleri, kelime biçimleri, Redemittel ve çevrimdışı dosyalar doğrulandı.");
