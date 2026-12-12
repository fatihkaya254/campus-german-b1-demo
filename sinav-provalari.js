"use strict";

const identityTitle = "Gleichheit und Identität";
const mixedExamTitle = "Kapitel 7–9 · Karma prova";
function examGap(prompt, ...answers) {
  return { topic: mixedExamTitle, prompt, fields: [field("Boşluk", ...answers)] };
}
const mixedExam = [
  examGap("Als wir vor der Haustür standen, merkten wir: Der Schlüssel war weg. Wir ___ ihn im Hotel gelassen.", "hatten"),
  examGap("Ich schneide ___ gerade die Fingernägel. (Pronomen)", "mir"),
  examGap("Es gibt zwei rote Jacken. Meine sieht aus wie deine. Wir haben also ___ Jacke, aber jede hat ihre eigene. (gleich / derselbe)", "die gleiche"),
  examGap("Der Eintritt ist frei. Ihr braucht keine Karten ___. (kaufen)", "zu kaufen"),
  examGap("Wir reisten ohne ___ Plan durch das Land. (fest)", "festen"),
  examGap("___ der Wecker geklingelt hatte, stand Dana auf. Sie hörte den Wecker zuerst. (bevor / nachdem)", "Nachdem"),
  {sourceTaskId: "ex-177uv4x", ...examGap("Timo darf keine Milch trinken und keinen Saft trinken. Fasse beide Verbote in der angegebenen Reihenfolge zusammen. Timo darf ___ trinken.", "weder Milch noch Saft")},
  examGap("Beim Tanzen hat Nora ___ am Knie verletzt. (Pronomen)", "sich"),
  {sourceTaskId: "ex-2y8yon", ...examGap("Heute nehme ich die Straßenbahn. Korrigiere nur das Verkehrsmittel. Ich fahre heute ___, sondern mit der Straßenbahn. (mit dem Rad)", "nicht mit dem Rad")},
  examGap("___ ich diesen Kurs besuche, spreche ich jeden Tag Deutsch. Das begann mit der ersten Stunde und dauert bis heute.", "Seit", "Seitdem"),
  {sourceTaskId: "ex-1p1grfa", ...examGap("Im Flur hängt ein einziges Bild. Gestern und heute betrachteten wir ___ Bild. Betone, dass es nur ein Original gibt. (gleich / derselbe)", "dasselbe")},
  examGap("Der Arzt empfiehlt den ___ Kurs für den Rücken. (neu)", "neuen"),
  examGap("Warte am Telefon, ___ ich dir die Nummer vorgelesen habe.", "bis"),
  examGap("Die Wohnung ist zwar klein, ___ sie hat einen Balkon.", "aber", "doch"),
  {sourceTaskId: "ex-ygo2id", ...examGap("Die Gäste kamen um neun. Der Unterricht begann um zehn. Ergänze das frühere Ereignis im Plusquamperfekt. Als der Unterricht anfing, ___. (alle Gäste / bereits / ankommen)", "waren alle Gäste bereits angekommen", "waren bereits alle Gäste angekommen")}
];

// Structure practised by each mixed item, also used to choose a different example after an error.
const mixedGrammarKeys = ["hatte-partizip-ii","ich-wasche-mir-die-hande",identityTitle,"kein-brauchen-zu",
  "frischer-kaffee-heissen-tee","nachdem","weder-noch","mich-dich-sich","nicht-sondern","seit-seitdem",
  identityTitle,"das-neue-gerat-dem-neuen-mitarbeiter","bis","zwar-aber","war-partizip-ii"];

const readingTitle = "Lesen und Sprachbausteine";
const readingNotice = "Am Samstag organisiert das Stadtteilzentrum eine Tauschbörse. Wegen der Bauarbeiten im Hof treffen wir uns im Lesesaal der Stadtbibliothek. Wer etwas anbieten möchte, meldet sich bis Donnerstag per E-Mail an. Besucher ohne eigenen Stand können ohne Anmeldung kommen. Kleider und Bücher sind willkommen. Elektrogeräte nehmen wir aus Sicherheitsgründen nicht an. Um zehn Uhr öffnen wir für Besucher. Wer einen Stand aufbaut, kann schon ab neun Uhr hinein. Alles, was am Ende übrig bleibt, nehmen die Besitzer wieder mit.";
function readingQuestion(prompt, options, correct, passage = readingNotice) {
  return {topic: readingTitle, passage, prompt, options, fields: [field("Cevap", correct)]};
}
const readingTasks = [
  readingQuestion("Warum findet die Tauschbörse in der Bibliothek statt?", ["Im Hof wird gearbeitet.", "Der Lesesaal ist größer.", "Die Veranstaltung ist nur für Leser."], "Im Hof wird gearbeitet."),
  readingQuestion("Mia möchte nur etwas tauschen und braucht keinen eigenen Stand. Was gilt für sie?", ["Sie muss bis Donnerstag schreiben.", "Sie kann ab zehn Uhr ohne Anmeldung kommen.", "Sie darf nur Bücher mitbringen."], "Sie kann ab zehn Uhr ohne Anmeldung kommen."),
  readingQuestion("Was macht ein Anbieter nach der Tauschbörse mit seinem übrigen Mantel?", ["Er lässt ihn im Lesesaal.", "Er schickt ihn an das Stadtteilzentrum.", "Er nimmt ihn wieder mit."], "Er nimmt ihn wieder mit."),
  {
    topic: readingTitle, passage: readingNotice, prompt: "Guten Tag, ich habe gelesen, ___ Sie eine Tauschbörse organisieren. Ich möchte mich ___ einen Stand anmelden. Könnten Sie mir sagen, ___ ich meinen Tisch selbst mitbringen muss?",
    detail: "Duyuruya verilen e-postada üç boşluğu tamamla.",
    fields: [field("1. boşluk", "dass"), field("2. boşluk", "für"), field("3. boşluk", "ob")]
  }
];

const repairNotice = "Im Nachbarschaftshaus öffnet am Freitag eine Fahrradwerkstatt. Zwischen 16 und 19 Uhr zeigen Freiwillige, wie man kleine Schäden selbst repariert. Werkzeug ist vorhanden. Wer einen neuen Schlauch braucht, muss ihn selbst besorgen. Die Teilnahme kostet nichts. Eine Anmeldung ist nur für Gruppen ab vier Personen nötig. Bei Regen arbeiten wir in der Garage statt im Garten.";
const courseMessage = "Liebe Kursteilnehmende, am Montag besuchen wir statt des Unterrichts im Kursraum die Stadtbibliothek. Wir treffen uns um 9 Uhr direkt vor dem Eingang. Wer erst später kommen kann, wartet bitte an der Information im Erdgeschoss. Die Führung ist kostenlos. Nur wer Bücher ausleihen möchte, braucht einen Bibliotheksausweis. Bringen Sie für einen neuen Ausweis einen Lichtbildausweis mit. Am Mittwoch findet der Unterricht wieder wie gewohnt statt. Viele Grüße, Lea Sommer";

readingTasks.push(
  readingQuestion("Jonas kommt allein und möchte einen kaputten Schlauch ersetzen. Was muss er vorher tun?",
    ["Einen Platz reservieren.", "Einen passenden Schlauch besorgen.", "Werkzeug ausleihen."], "Einen passenden Schlauch besorgen.", repairNotice),
  readingQuestion("Vier Freundinnen wollen gemeinsam teilnehmen. Welche Regel gilt für sie?",
    ["Sie brauchen einen Termin nach 19 Uhr.", "Eine von ihnen muss Reparaturen unterrichten.", "Sie müssen sich als Gruppe anmelden."], "Sie müssen sich als Gruppe anmelden.", repairNotice),
  readingQuestion("Was ändert sich bei schlechtem Wetter?",
    ["Die Werkstatt findet in einem anderen Raum statt.", "Die Öffnungszeit wird kürzer.", "Die Freiwilligen reparieren die Räder ohne die Gäste."], "Die Werkstatt findet in einem anderen Raum statt.", repairNotice),
  { topic: readingTitle, passage: repairNotice, prompt: "Guten Tag, wir möchten uns als Gruppe ___ die Werkstatt anmelden. Ein Freund fragt, ___ er seinen eigenen Schlauch mitbringen muss. Vielen Dank ___ Ihre Hilfe!",
    detail: "Grubu kaydettir. Arkadaşının “Kendi iç lastiğimi getirmeli miyim?” sorusunu dolaylı soruya dönüştür ve teşekkür et.", fields: [field("1. boşluk", "für"), field("2. boşluk", "ob"), field("3. boşluk", "für")] },
  readingQuestion("Emir kommt am Montag zehn Minuten zu spät. Wo soll er hingehen?",
    ["In den Kursraum.", "Zur Information im Erdgeschoss.", "Zum Eingang des Nachbarschaftshauses."], "Zur Information im Erdgeschoss.", courseMessage),
  readingQuestion("Mara hat keinen Bibliotheksausweis und möchte nur an der Führung teilnehmen. Was gilt?",
    ["Sie kann kostenlos mitgehen.", "Sie muss zuerst einen Ausweis beantragen.", "Sie kann erst am Mittwoch mitgehen."], "Sie kann kostenlos mitgehen.", courseMessage),
  readingQuestion("Welche Nachricht an einen Mitschüler fasst die Änderung richtig zusammen?",
    ["Ab jetzt lernen wir jeden Montag in der Bibliothek.", "Am Mittwoch fällt der Kurs aus.", "Am Montag treffen wir uns ausnahmsweise außerhalb des Kursraums."], "Am Montag treffen wir uns ausnahmsweise außerhalb des Kursraums.", courseMessage),
  { topic: readingTitle, passage: courseMessage, prompt: "Liebe Frau Sommer, ich weiß noch nicht, ___ ich es bis neun Uhr schaffe. Falls ich später komme, warte ich ___ der Information. Ich freue mich ___ den Besuch!",
    detail: "Dokuza yetişip yetişemeyeceğini henüz bilmediğini söyle, geç kalırsan nerede bekleyeceğini ve ziyareti heyecanla beklediğini yaz.", fields: [field("1. boşluk", "ob"), field("2. boşluk", "an", "bei"), field("3. boşluk", "auf")] }
);

exerciseModules["kapitel-karma"] = {title: mixedExamTitle, tasks: mixedExam, singleTopic: true};
exerciseModules["lesen-sprachbausteine"] = {title: readingTitle, tasks: readingTasks, singleTopic: true};

const adjectiveTasks = [
  ["Sonne", "Wetter", "Wir hoffen auf ___ Wetter.", "sonnig", "sonniges"],
  ["Freund", "Nachbarin", "Wir danken der ___ Nachbarin.", "freundlich", "freundlichen"],
  ["Wolke", "Himmel", "Über uns liegt ein ___ Himmel.", "wolkig", "wolkiger"],
  ["Mut", "Schritt", "Das war ein ___ Schritt.", "mutig", "mutiger"],
  ["Gefahr", "Kurve", "Wir warnen vor einer ___ Kurve.", "gefährlich", "gefährlichen"],
  ["Salz", "Suppe", "Niemand bestellt die ___ Suppe.", "salzig", "salzige"],
  ["Kind", "Freude", "Er lachte mit ___ Freude.", "kindlich", "kindlicher"],
  ["Beruf", "Erfolg", "Sie freut sich über ihren ___ Erfolg.", "beruflich", "beruflichen"]
].map(([base, noun, sentence, form, declined]) => ({
  topic: "Adjektive auf -ig und -lich", chapter: 9,
  prompt: "Bilde ein Adjektiv aus „" + base + "“. Setze es dann passend ein: " + sentence.replace("___", "…"),
  fields: [field("Sıfatın temel biçimi", form), field(noun + " önündeki biçim", declined)]
}));
grammarTasks.push(...adjectiveTasks,
  {...gap("Geçmişte olay sırası", "Er war müde, weil er die ganze Nacht ___ ___. (arbeiten)", "Önce gece çalıştı, sonra yorgundu.", "gearbeitet", "hatte"), reviewLeaf: "hatte-partizip-ii"},
  {...gap("Geçmişte olay sırası", "Als Lea anrief, ___ wir schon nach Hause ___. (fahren)", "Arama anından önce tamamlanmış hareketi anlat.", "waren", "gefahren"), reviewLeaf: "war-partizip-ii"},
  {...gap("İki parçalı bağlaçlar", "Ergänze das Paar ohne Komma. ___ meine Eltern ___ meine Schwester kommen mit. Alle drei haben schon gebucht.", "İki tarafı da dahil et.", "Sowohl", "als auch"), reviewLeaf: "sowohl-als-auch"},
  {...gap("İki parçalı bağlaçlar", "Hebe den zweiten Vorteil besonders hervor: Das Zimmer ist ___ ruhig, ___ hell.", "İkinci olumlu özelliği vurgula.", "nicht nur", "sondern auch"), reviewLeaf: "nicht-nur-sondern-auch"},
  {sourceTaskId: "ex-17wfvid", topic: "İki parçalı bağlaçlar", prompt: "Räume den Nachteil ein und betone anschließend den Vorteil. Ergänze das zweiteilige Paar. Der Raum ist ___ klein, ___ sehr hell.", fields: [field("1. boşluk", "zwar"), field("2. boşluk", "aber", "doch")], hint: "Zwar ile verilen ilk özelliği aber veya doch ile dengele.", reviewLeaf: "zwar-aber"},
  {sourceTaskId: "ex-152pkyq", ...gap("İki parçalı bağlaçlar", "Wäge zwei Seiten mit den beiden Adverbien auf -seits ab. ___ möchte ich reisen, ___ muss ich sparen.", "İki yönü tart.", "Einerseits", "andererseits"), reviewLeaf: "einerseits-andererseits"},
  gap(identityTitle, "Anna und Ali teilen ein Auto. Morgens fährt Anna damit, abends Ali. Sie benutzen ___ Auto. Betone, dass es nur eines gibt. (gleich / derselbe)", "Tek ve aynı nesneyi belirten biçimi yaz.", "dasselbe"),
  {sourceTaskId: "ex-15l6dr7", ...gap(identityTitle, "Beide Gäste haben je einen eigenen Koffer. Die Koffer sehen identisch aus. Sie besitzen ___ Koffer. (gleich / derselbe, Plural mit bestimmtem Artikel)", "Ayrı ama birbirine benzeyen iki nesne için gleich kullanılır. Belirli artikelden sonra çoğul sıfat -en alır.", "die gleichen")},
  {topic: identityTitle, prompt: "Jede von uns hat ihr eigenes Fahrrad. Beide stammen aus derselben Modellreihe. Wir fahren also ___ Fahrräder. (gleich / derselbe)",
    fields: [field("Boşluk", "gleiche", "die gleichen")], hint: "İki farklı bisikletin birbirine benzediğini belirt."}
);
rewriteTasks.push(
  rewrite("Wortstellung mit nicht", "den Drucker / nicht / ich / benutze", "Beginne mit „Ich“. Verneine den ganzen Satz.", "Cümlenin tümünü olumsuzlaştır.", "Ich benutze den Drucker nicht."),
  rewrite("Wortstellung mit nicht", "schwimmen / heute / kann / nicht / Paul", "Beginne mit „Paul“. Verneine die Handlung.", "Mastar ve modal fiilin yerine dikkat et.", "Paul kann heute nicht schwimmen."),
  rewrite("Wortstellung mit nicht", "nach Köln / sie / nach Bonn / sondern / fährt / nicht", "Beginne mit „Sie“. Ihr Ziel ist Bonn.", "İptal edilen hedefi öne çıkar.", "Sie fährt nicht nach Köln, sondern nach Bonn."),
  {...openTask("Cümleleri bağla", "Nina kocht. Nina backt. Verbinde die Tätigkeiten mit „nicht nur …, sondern auch“.", "Nina kocht nicht nur, sondern backt auch.", ["İki eylemi korudum.", "Nicht nur ve sondern auch ile ikinci eylemi ekledim."]), reviewLeaf: "nicht-nur-sondern-auch"},
  {...openTask("Cümleleri bağla", "Der Gast isst kein Fleisch. Er isst keinen Fisch. Fasse beides mit „weder … noch“ zusammen.", "Der Gast isst weder Fleisch noch Fisch.", ["İki ismi weder ve noch ile bağladım.", "Ek bir kein kullanmadan ikisini de olumsuzlaştırdım."]), reviewLeaf: "weder-noch"},
  {...openTask("Cümleleri bağla", "Der Umzug kostet viel. Die neue Wohnung liegt näher an der Arbeit. Wäge beides mit „einerseits …, andererseits“ ab.", "Einerseits kostet der Umzug viel, andererseits liegt die neue Wohnung näher an der Arbeit.", ["İki yönü de korudum.", "Her iki ana cümlede çekimli fiili doğru konuma koydum."]), reviewLeaf: "einerseits-andererseits"}
);

for (const task of rewriteTasks.filter(t => t.topic === "Wortstellung mit nicht")) task.chapter = 9;

// Short module sets also appear outside the Kapitel catalogue. Each new
// exercise names its review target so a mistake leads to the relevant lesson.
const moduleGapPractice = [
  ["Nicht ve kein", "kein-keine-keinen", "Die Mensa ist geschlossen. Heute gibt es ___ warmes Essen. (Verneinung)", "Artikelsiz isim grubu olumsuzken kein çekimlenir.", "kein"],
  ["Nicht ve kein", "nicht", "Das Zimmer ist noch frei. Es ist ___ reserviert. (Verneinung)", "Partizip ile bildirilen durumu nicht olumsuzlaştırır.", "nicht"],
  ["Nicht ve kein", "kein-keine-keinen", "Am Schalter können wir ___ Karten kaufen. Den Automaten benutzen wir auch ___.", "İlkinde belirsiz çoğul ismi, ikincide eylemi olumsuzlaştır.", "keine", "nicht"],
  ["Nicht ve kein", "kein-keine-keinen", "Wir brauchen ___ Dolmetscherin. Wir verstehen die Ansage. (Verneinung)", "Dişil Akkusativ isimle keine kullanılır.", "keine"],
  ["Nicht ve kein", "nicht", "Der Hausmeister arbeitet heute ___. Deshalb hat ___ Mensch einen Schlüssel für den Saal.", "İlk bölüm eylemi, ikinci bölüm bir ismi olumsuzlar.", "nicht", "kein"],
  ["Nicht’in yeri", "nicht-sondern", "Herr Wolf bestellt Tee. Korrigiere das falsche Getränk mit dem bestimmten Artikel. Er nimmt ___, sondern den Tee. (der Kaffee)", "Nicht, düzeltilen nesnenin tamamının önünde durur.", "nicht den Kaffee"],
  ["Nicht’in yeri", "nicht", "Lena kommt zu Fuß. Ergänze die ganze verneinte Angabe. Sie fährt ___ zur Schule. (mit dem Bus)", "Nicht ile ulaşım biçimini birlikte yaz.", "nicht mit dem Bus"],
  ["Nicht’in yeri", "nicht", "Der Brief liegt noch hier. Wir haben ihn ___. (noch / nicht / abschicken)", "Noch nicht’in ardından Partizip II gelir.", "noch nicht abgeschickt"],
  ["Nicht’in yeri", "nicht-teuer-nicht-fur-kunst", "Der Eintritt ist günstig. Verneine das Adjektiv. Der Eintritt ist ___. (teuer)", "Nicht doğrudan sıfatın önündedir.", "nicht teuer"],
  ["Nicht’in yeri", "nicht-sondern", "Frau Koch hat den Kurs vorbereitet. Berichtige den Namen. Den Kurs hat ___ vorbereitet, sondern Frau Koch. (Herr Wolf)", "Olumsuzlanan kişi burada öznedir.", "nicht Herr Wolf"],
  ["Sıfat ekleri", "mit-kaltem-wasser", "Wir servieren Fisch mit frisch___ Gemüse und kalt___ Soße. (ohne Artikel)", "Mit, Dativ alır. Gemüse nötr, Soße dişildir.", "em", "er"],
  ["Sıfat ekleri", "frischer-kaffee-heissen-tee", "Im Angebot: süß___ Äpfel. Wir kaufen frisch___ Obst. (ohne Artikel)", "Çoğul Äpfel ile nötr Obst farklı ek alır.", "e", "es"],
  ["Sıfat ekleri", "das-neue-gerat-dem-neuen-mitarbeiter", "Ein warm___ Mantel hängt hier. Ich suche den warm___ Mantel.", "Eril Nominativ ein ile -er, belirli Akkusativ ile -en gelir.", "er", "en"],
  ["Sıfat ekleri", "wegen-starken-regens", "Trotz heftig___ Regens und stark___ Windes beginnt das Spiel. (ohne Artikel)", "Genitiv eril isim kendi ekini taşır. Sıfat -en alır.", "en", "en"],
  ["Sıfat ekleri", "das-neue-gerat-dem-neuen-mitarbeiter", "Das Team hilft der neu___ Kollegin. Eine neu___ Kollegin beginnt am Montag.", "Dativde der sonrasında -en, dişil Nominativde eine sonrasında -e gelir.", "en", "e"],
  ["Dönüşlü zamirler", "ich-wasche-mir-die-hande", "Beim Sport hast du ___ den Arm gebrochen. Später hast du ___ ausgeruht.", "Birinci cümlede den Arm nesnedir. İkincide dönüşlü zamir nesnedir.", "dir", "dich"],
  ["Dönüşlü zamirler", "mich-dich-sich", "Frau Braun, setzen Sie ___ bitte. Ich setze ___ gleich zu Ihnen.", "Zamiri her cümlenin öznesine göre seç.", "sich", "mich"],
  ["Dönüşlü zamirler", "ich-wasche-mir-die-hande", "Ich putze ___ die Zähne, bevor ich ___ anziehe.", "Die Zähne nesne olunca zamir Dativ alır.", "mir", "mich"],
  ["Dönüşlü zamirler", "mich-dich-sich", "Warum ärgert ihr ___? Wir freuen ___ über das Ergebnis.", "Ihr ve wir dönüşlü zamirlerini ayırt et.", "euch", "uns"],
  ["Dönüşlü zamirler", "ich-wasche-mir-die-hande", "Vor dem Lauf ziehe ich ___ die Schuhe an. Du ziehst ___ die Jacke an.", "Her iki cümlede kıyafet nesnedir.", "mir", "dir"],
  ["n-Deklination", "der-student-dem-studenten", "Ein ___ bringt das Paket. Wir danken dem ___. (Bote)", "Özne temel biçimi, Dativ -n biçimini alır.", "Bote", "Boten"],
  ["n-Deklination", "des-namens", "Die Schreibweise meines ___ hat sich geändert. (Name)", "Genitiv tekilde -ns ile biter.", "Namens"],
  ["n-Deklination", "der-student-dem-studenten", "Die Ärztin begrüßt den ___ und spricht mit dem ___. (Patient / Assistent)", "İkisi de zayıf eril isimdir.", "Patienten", "Assistenten"],
  ["n-Deklination", "der-student-dem-studenten", "Der ___ antwortet auf die Frage. Wir hören den ___. (Experte)", "Tekil Nominativ ile Akkusativ biçimini karşılaştır.", "Experte", "Experten"],
  ["n-Deklination", "der-student-dem-studenten", "Die Unterschrift des ___ fehlt. Die Sekretärin ruft den ___ an. (Präsident, Singular)", "Bu isim hem Genitiv hem Akkusativde -en alır.", "Präsidenten", "Präsidenten"],
  ["İki parçalı bağlaçlar", "entweder-oder", "Die Plätze sind begrenzt. Du wählst genau einen Kurs. Du belegst ___ Theater ___ Musik.", "Birbirini dışlayan iki seçenek sun.", "entweder", "oder"],
  ["İki parçalı bağlaçlar", "weder-noch", "Beide Läden sind geschlossen. ___ der Bäcker ___ der Kiosk ist offen.", "İki seçeneği birlikte olumsuzlaştır.", "Weder", "noch"],
  ["Geçmişte olay sırası", "war-partizip-ii", "Die Gäste kamen um acht. Das Taxi fuhr erst um neun vor. Als das Taxi vorfuhr, ___ die Gäste schon ___. (ankommen)", "Önceki hareketi sein ile Plusquamperfekt yap.", "waren", "angekommen"],
  ["Geçmişte olay sırası", "hatte-partizip-ii", "Zuerst las ich den Vertrag, dann unterschrieb ich. Bevor ich unterschrieb, ___ ich den Vertrag ___.", "İmzalamadan önce tamamlanan eylemi anlat.", "hatte", "gelesen"],
  ["Geçmişte olay sırası", "hatte-partizip-ii", "Als der Regen begann, war die Wäsche schon trocken. Wir ___ sie am Morgen ___. (aufhängen)", "Önceki işte haben ve Partizip II birlikte kullanılır.", "hatten", "aufgehängt"],
  ["Geçmişte olay sırası", "war-partizip-ii", "Als der Wecker klingelte, war das Kind schon in der Küche. Es ___ vorher ___. (aufstehen)", "Yer ya da durum değişikliği için war kullan.", "war", "aufgestanden"],
  ["Geçmişte olay sırası", "hatte-partizip-ii", "Der Saal war voll, weil alle ihre Plätze vorher ___ ___. (reservieren, Plusquamperfekt)", "Weil yan cümlesinde Partizip II çekimli yardımcı fiilden önce gelir.", "reserviert", "hatten"],
  [identityTitle, null, "Es gibt nur eine Lehrerin für beide Gruppen. Beide lernen bei ___ Lehrerin. (gleich / derselbe, Identität betonen)", "Bei Dativ alır. Tek bir kadından söz ediliyor.", "derselben"],
  [identityTitle, null, "Zwei verschiedene Modelle haben identische Preise. Sie haben ___ Preis. (gleich / derselbe, mit Artikel)", "İstenen yapı der gleiche Preis ifadesinin Akkusativ biçimidir.", "den gleichen"],
  [identityTitle, null, "Wir leihen nacheinander ein einziges Mikrofon aus. Wir sprechen in ___ Mikrofon. (gleich / derselbe, Identität betonen)", "İki kişi aynı tek nesneyi kullanıyor.", "dasselbe"],
  [identityTitle, null, "Jedes Kind hat ein eigenes Bett. Beide Betten sehen gleich aus. Sie schlafen in ___ Betten. (gleich, ohne Artikel)", "Dativ çoğulda sıfat -en alır.", "gleichen"],
  [identityTitle, null, "Ich sitze heute wieder auf dem Stuhl von gestern. Es ist genau ___ Stuhl. (derselbe, Nominativ)", "Eril Nominativde derselbe kullanılır.", "derselbe"]
];
for (const [topic, reviewLeaf, prompt, hint, ...answers] of moduleGapPractice) {
  grammarTasks.push({ ...gap(topic, prompt, hint, ...answers), reviewLeaf });
}

const moduleRewrites = [
  ["Wortstellung mit nicht", null, "Die Tür ist offen. Behauptung: Die Tür ist geschlossen.", "Verneine das Adjektiv. Beginne mit „Die Tür“.", "Die Tür ist nicht geschlossen."],
  ["Wortstellung mit nicht", null, "Die Kasse / ist / geöffnet / noch / nicht", "Beginne mit „Die Kasse“.", "Die Kasse ist noch nicht geöffnet."],
  ["Wortstellung mit nicht", null, "Wir treffen uns draußen. Jemand sagt: „Ihr trefft euch im Saal.“", "Korrigiere mit „Wir treffen uns nicht …, sondern …“.", "Wir treffen uns nicht im Saal, sondern draußen."],
  ["Wortstellung mit nicht", null, "den Laden / er / macht / nicht / auf", "Beginne mit „Er“. Verneine die Handlung.", "Er macht den Laden nicht auf."],
  ["Wortstellung mit nicht", null, "sie / hat / den Film / gesehen / nicht", "Beginne mit „Sie“ und verneine die Handlung.", "Sie hat den Film nicht gesehen."],
  ["Brauchen + zu", "nur-brauchen-zu", "Du musst nur deine E-Mail-Adresse angeben.", "Beginne mit „Du brauchst nur“.", "Du brauchst nur deine E-Mail-Adresse anzugeben."],
  ["Brauchen + zu", "nicht-brauchen-zu", "Wir müssen das Gerät nicht ausschalten.", "Beginne mit „Wir brauchen das Gerät“.", "Wir brauchen das Gerät nicht auszuschalten."],
  ["Brauchen + zu", "kein-brauchen-zu", "Die Gäste müssen keine Handtücher mitbringen.", "Beginne mit „Die Gäste brauchen“.", "Die Gäste brauchen keine Handtücher mitzubringen."],
  ["Brauchen + zu", "nicht-brauchen-zu", "Ihr müsst den Betrag heute nicht überweisen.", "Beginne mit „Ihr braucht den Betrag heute“.", "Ihr braucht den Betrag heute nicht zu überweisen."],
  ["Cümleleri bağla", "entweder-oder", "Wir holen das Paket ab. Wir lassen es liefern.", "Beginne mit „Entweder holen wir“. Verbinde beide Hauptsätze.", "Entweder holen wir das Paket ab oder wir lassen es liefern."],
  ["Cümleleri bağla", "sowohl-als-auch", "Der Kurs richtet sich an Eltern. Er richtet sich auch an Lehrkräfte.", "Beginne mit „Der Kurs richtet sich sowohl an Eltern“.", "Der Kurs richtet sich sowohl an Eltern als auch an Lehrkräfte."],
  ["Anlamı değiştir", "nicht-sondern", "Paul bezahlt bar. In Wirklichkeit bezahlt er mit Karte.", "Beginne mit „Paul bezahlt“ und berichtige nur die Zahlungsart mit nicht …, sondern ….", "Paul bezahlt nicht bar, sondern mit Karte."],
  ["Anlamı değiştir", "kein-keine-keinen", "Sie sucht eine Wohnung mit Garten. Gewünscht ist ein Balkon.", "Beginne mit „Sie sucht keine Wohnung mit Garten“. Stelle den gewünschten Wohnungstyp mit sondern gegenüber und wiederhole das Wort Wohnung nicht.", "Sie sucht keine Wohnung mit Garten, sondern eine mit Balkon."],
  ["Anlamı değiştir", "nicht-sondern", "Mia kauft das rote Tuch. Richtig ist das blaue.", "Beginne mit „Mia kauft“. Verwende nicht …, sondern … und nenne Tuch nur im zweiten Teil.", "Mia kauft nicht das rote, sondern das blaue Tuch."],
  ["Anlamı değiştir", "nicht-sondern", "Ihr fahrt vor dem Essen los. Tatsächlich fahrt ihr danach los.", "Beginne mit „Wir fahren“. Korrigiere den Zeitpunkt mit nicht …, sondern … und wiederhole dem Essen.", "Wir fahren nicht vor dem Essen, sondern nach dem Essen los."],
  ["Anlamı değiştir", "nicht-sondern", "Tom öffnet das Fenster. Tatsächlich öffnet er die Tür.", "Beginne mit „Tom öffnet“. Stelle die beiden Objekte mit nicht …, sondern … gegenüber.", "Tom öffnet nicht das Fenster, sondern die Tür."],
  ["Anlamı değiştir", "nicht-sondern", "Der Film läuft montags. Im Programm steht freitags.", "Beginne mit „Der Film läuft“ und berichtige den Wochentag mit nicht …, sondern ….", "Der Film läuft nicht montags, sondern freitags."]
];
for (const [topic, reviewLeaf, prompt, direction, answer] of moduleRewrites) {
  const hint = topic === "Brauchen + zu" ? "Zu’nun mastarla birlikte nereye geldiğini kontrol et."
    : reviewLeaf === "kein-keine-keinen" ? "Belirsiz isim grubunu kein ile olumsuzlaştır ve sondern ile istediğin seçeneği belirt."
    : topic === "Cümleleri bağla" ? "Bağlacın iki parçasını ilgili ögelerin önüne yerleştir."
      : "Nicht’in hangi ögeyi olumsuzlaştırdığını ve çekimli fiilin yerini kontrol et.";
  rewriteTasks.push({ ...rewrite(topic, prompt, direction, hint, answer), reviewLeaf, chapter: topic === "Wortstellung mit nicht" ? 9 : undefined });
}
