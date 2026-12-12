"use strict";

// Kapalı görevlerde her alan ayrı kontrol edilir. Alternatifler aynı alanın olası cevaplarıdır.
function field(label, ...answers) {
  return { label, answers };
}

function gap(topic, prompt, hint, ...answers) {
  const fields = answers.map((value, i) => field(answers.length === 1 ? "Boşluk" : (i + 1) + ". boşluk", value));
  return { topic, prompt, hint, fields };
}

function noun(word, meaning, article, plural, usage = "") {
  const fields = [field("Artikel", article)];
  if (plural) fields.push(field("Çoğul (artikeliyle)", "die " + plural));
  fields[0].reviewId = "noun/" + word + "/article";
  if (plural) fields[1].reviewId = "noun/" + word + "/plural";
  return { topic: "Artikel ve çoğul", prompt: word, detail: [meaning, usage].filter(Boolean).join(" · "), fields };
}

function vocabGap(id, ...args) {
  const task = gap(...args);
  task.fields[0].reviewId = id;
  return task;
}

const vocabularyTasks = [
  noun("Bewerbung", "iş başvurusu", "die", "Bewerbungen"),
  noun("Erlebnis", "deneyim", "das", "Erlebnisse"),
  noun("Entfernung", "mesafe", "die", "Entfernungen"),
  noun("Schutz", "koruma", "der", null, "Bu anlamda tekil kullanılır."),
  noun("Taste", "tuş", "die", "Tasten"),
  noun("Knopf", "düğme", "der", "Knöpfe"),
  noun("Sonderangebot", "özel indirimli ürün", "das", "Sonderangebote"),
  noun("Gegensatz", "karşıtlık", "der", "Gegensätze"),
  noun("Bedingung", "koşul", "die", "Bedingungen"),
  noun("Umschlag", "zarf", "der", "Umschläge"),
  noun("Entwicklung", "gelişme", "die", "Entwicklungen"),
  noun("Maßnahme", "önlem", "die", "Maßnahmen"),
  noun("Ursache", "neden", "die", "Ursachen"),
  noun("Anlass", "vesile", "der", "Anlässe"),
  noun("Ausrede", "bahane", "die", "Ausreden"),
  noun("Pflicht", "görev, yükümlülük", "die", "Pflichten"),
  noun("Gelegenheit", "fırsat", "die", "Gelegenheiten"),
  noun("Wertsachen", "değerli eşyalar", "die", null, "Bu sözcük çoğul kullanılır. Çoğul artikelini yaz."),
  noun("Signal", "sinyal", "das", "Signale"),
  noun("Missgeschick", "aksilik", "das", "Missgeschicke"),
  noun("Stadtteil", "semt", "der", "Stadtteile"),
  noun("Bedürfnis", "ihtiyaç", "das", "Bedürfnisse"),
  noun("Vorurteil", "önyargı", "das", "Vorurteile"),
  vocabGap("prep/interessieren", "Fiil ve edat", "Ich interessiere mich ___ die Stelle.", "sich interessieren ile kullanılan edatı hatırla.", "für"),
  vocabGap("prep/warten", "Fiil ve edat", "Wir warten ___ den Bus.", "Beklenen şeyi fiile bağlayan edatı yaz.", "auf"),
  vocabGap("prep/teilnehmen", "Fiil ve edat", "Sie nimmt ___ einem Sprachkurs teil.", "Teilnehmen fiilinin Dativ alan edatını düşün.", "an"),
  vocabGap("prep/erinnern", "Fiil ve edat", "Ich erinnere mich gern ___ unsere Reise.", "sich erinnern ile anılan olayı bağla.", "an"),
  vocabGap("prep/warnen", "Fiil ve edat", "Der Arzt warnt mich ___ zu viel Stress.", "Bir tehlikeye karşı uyarmak için kullanılan edatı yaz.", "vor"),
  vocabGap("prefix/anrufen", "Ayrılabilir fiil", "anrufen · Ich rufe dich heute Abend ___.", "Öneki ana cümlenin sonuna taşı.", "an"),
  vocabGap("prefix/teilnehmen", "Ayrılabilir fiil", "teilnehmen · Wir nehmen am Treffen ___.", "Fiilin ayrılan ilk parçasını yaz.", "teil"),
  vocabGap("prefix/mitbringen", "Ayrılabilir fiil", "mitbringen · Bringst du deine Notizen ___?", "Bir şeyi beraberinde getirmeyi anlatan öneki kullan.", "mit"),
  vocabGap("prefix/eindringen", "Ayrılabilir fiil", "eindringen · Wasser dringt durch das Fenster ___.", "Öneki ana cümlenin sonuna taşı.", "ein"),
  vocabGap("prefix/auspacken", "Ayrılabilir fiil", "auspacken · Nach der Reise packe ich den Koffer ___.", "Çantanın içini boşaltmayı anlatan öneki yaz.", "aus")
];

const grammarTasks = [
  gap("Nicht ve kein", "Ich habe ___ Auto. Das Fahrrad benutze ich heute ___. (Verneine beide Sätze.)", "Belirsiz bir ismi kein ile, buradaki belirli nesneli eylemi nicht ile olumsuzlaştır.", "kein", "nicht"),
  gap("Nicht ve kein", "Wir kaufen ___ neuen Computer. (Verneinung)", "Computer eril isimdir ve burada Akkusativ nesnedir.", "keinen"),
  gap("Nicht ve kein", "Ich habe heute ___ Zeit. (Verneinung)", "Zeit dişil isimdir.", "keine"),
  {sourceTaskId: "ex-t4490b", ...gap("Nicht’in yeri", "Der Termin wurde von Dienstag auf Donnerstag verlegt. Korrigiere den falschen Tag. Wir kommen ___, sondern am Donnerstag.", "İptal edilen günün önüne nicht getir. Boşluğa günle birlikte yaz.", "nicht am Dienstag")},
  gap("Nicht’in yeri", "Das Ziel ist Bremen. Ergänze: Sie fährt morgen ___, sondern nach Bremen. (Hamburg)", "Olumsuzlanan hedefin tamamını nicht ile yaz.", "nicht nach Hamburg"),
  gap("Nicht’in yeri", "Ich habe den Brief ___, sondern nur gelesen. (nicht / beantworten, Perfekt)", "Nicht, Partizip II’den önce gelir.", "nicht beantwortet"),
  gap("Sıfat ekleri", "Frisch___ Kaffee duftet gut. Ich bestelle heiß___ Tee.", "Artikel yok. İlk eril isim özne, ikincisi Akkusativ nesne.", "er", "en"),
  {sourceTaskId: "ex-12t7hvl", ...gap("Sıfat ekleri", "Das kalt___ Wasser hilft. Mit dem neu___ Gerät geht es schneller.", "Das sonrasında sıfat -e alır. Mit dem Dativ gerektirdiği için ikinci sıfat -en alır.", "e", "en")},
  gap("Sıfat ekleri", "Die freundlich___ Kollegen helfen dem neu___ Mitarbeiter.", "Belirli artikelden sonra çoğulda ve Dativde -en kullanılır.", "en", "en"),
  gap("Dönüşlü zamirler", "Ich wasche ___. Ich wasche ___ die Hände.", "Die Hände ikinci cümlenin Akkusativ nesnesidir.", "mich", "mir"),
  gap("Dönüşlü zamirler", "Du hast ___ verletzt. Du hast ___ den Fuß verletzt.", "Vücut bölümü nesneyse kişinin zamiri Dativ olur.", "dich", "dir"),
  gap("Dönüşlü zamirler", "Ihr beeilt ___. Wir treffen ___ am Eingang.", "Zamiri özneye göre seç.", "euch", "uns"),
  gap("n-Deklination", "Ich sehe den ___ und spreche mit dem ___. (Student / Kollege)", "Bu iki eril isim Nominativ tekil dışında n veya en alır.", "Studenten", "Kollegen"),
  gap("n-Deklination", "Der ___ kommt heute. Ich helfe dem ___. (Praktikant)", "İlk isim Nominativ, ikincisi Dativ.", "Praktikant", "Praktikanten"),
  gap("n-Deklination", "Die Bedeutung des ___ ist mir unbekannt. (Name)", "Name sözcüğünün Genitiv tekil biçiminde ayrıca s bulunur.", "Namens"),
  gap("İki parçalı bağlaçlar", "Ich trinke ___ Kaffee ___ Tee. Beides mag ich nicht.", "İki ögeyi birlikte olumsuzlaştır.", "weder", "noch"),
  gap("İki parçalı bağlaçlar", "Wir fahren ___ heute ___ morgen. Nur einer der Termine ist möglich.", "İki seçenekten yalnız biri geçerli.", "entweder", "oder"),
  gap("Geçmişte olay sırası", "Nachdem sie den Bericht ___ ___, ging sie nach Hause. (schreiben)", "Daha önce tamamlanan olay için Plusquamperfekt kullan. Yan cümlede çekimli fiil sonda.", "geschrieben", "hatte")
];

function rewrite(topic, prompt, direction, hint, ...answers) {
  return { topic, prompt, direction, hint, multiline: true, fields: [field("Yeni cümle", ...answers)] };
}

// Açık uçlu görevler örnek yanıt ve öz değerlendirme ölçütleriyle çalışır.
function openTask(topic, prompt, model, criteria, options = {}) {
  return { topic, prompt, model, criteria, ...options };
}

const rewriteTasks = [
  rewrite("Brauchen + zu", "Du musst heute nicht arbeiten.", "Beginne mit „Du brauchst heute …“.", "Çekimli brauchen’den sonra nicht zu + mastar gelir.", "Du brauchst heute nicht zu arbeiten."),
  rewrite("Brauchen + zu", "Wir müssen nur das Formular unterschreiben.", "Beginne mit „Wir brauchen nur das Formular …“.", "Nur korunur. Mastar zu ile sona gider.", "Wir brauchen nur das Formular zu unterschreiben."),
  rewrite("Brauchen + zu", "Ihr müsst keine Fahrkarte kaufen.", "Beginne mit „Ihr braucht keine Fahrkarte …“.", "Olumsuzluk keine Fahrkarte grubunda zaten var.", "Ihr braucht keine Fahrkarte zu kaufen."),
  rewrite("Brauchen + zu", "Sie müssen morgen nicht anrufen.", "Beginnen Sie mit „Sie brauchen morgen …“.", "Ayrılabilir fiilde zu, önek ile mastar arasına girer.", "Sie brauchen morgen nicht anzurufen."),
  rewrite("Cümleleri bağla", "Ich spreche Deutsch. Ich spreche Englisch.", "Verbinde beide Sprachen ohne Komma. Benutze das zweiteilige Paar für zwei gleichwertige Angaben. Beginne mit „Ich spreche“ und nenne Deutsch zuerst.", "İkinci dili als auch ile bağla.", "Ich spreche sowohl Deutsch als auch Englisch."),
  rewrite("Cümleleri bağla", "Der Job ist anstrengend. Er macht Spaß.", "Räume den Nachteil ein und ergänze den positiven Gegensatz. Verwende das Paar mit aber und beginne mit „Der Job ist“.", "İkinci bölümde özneyi kullanabilir veya ortak özneyi bir kez yazabilirsin.", "Der Job ist zwar anstrengend, aber er macht Spaß.", "Der Job ist zwar anstrengend, macht aber Spaß.", "Der Job ist zwar anstrengend, aber macht Spaß."),
  openTask("Cümleleri bağla", "Verbinde die Sätze mit „entweder … oder“. Wir fahren mit der Bahn. Wir nehmen den Bus.", "Entweder fahren wir mit der Bahn oder wir nehmen den Bus.", ["Entweder ve oder ile iki seçenek sundum.", "İki cümlede de aynı yolculuk seçeneklerini korudum.", "Çekimli fiilleri doğru yere koydum."]),
  openTask("Anlamı değiştir", "Ich fahre am Freitag nach Köln. Verneine einmal den Tag und einmal das Ziel. Schreibe zwei Sätze.", "Ich fahre nicht am Freitag nach Köln, sondern am Samstag.\nIch fahre am Freitag nicht nach Köln, sondern nach Bonn.", ["İlk cümlede günü olumsuzlaştırdım.", "İkinci cümlede hedefi olumsuzlaştırdım.", "Nicht’i her defasında vurguladığım ögenin önüne koydum."]),
  openTask("Anlamı değiştir", "Wir treffen uns am Montag im Café. Verneine zuerst den Treffpunkt und dann den Tag.", "Wir treffen uns am Montag nicht im Café, sondern im Park.\nWir treffen uns nicht am Montag im Café, sondern am Dienstag.", ["Bir cümlede yeri, diğerinde günü değiştirdim.", "Treffen fiilini ve uns zamirini korudum."])
];

const situationTasks = [
  openTask("Konuşma", "Sie planen mit einem Freund eine Reise. Schlagen Sie ein Ziel vor, begründen Sie Ihre Wahl und fragen Sie nach seiner Meinung.", "Ich würde gern an die Ostsee fahren, weil wir dort schwimmen und wandern können. Letztes Jahr hat mir der Strand in Kiel besonders gut gefallen. Was hältst du davon?", ["Bir hedef önerdim.", "Tercihimi gerekçelendirip bir örnek verdim.", "Arkadaşımın fikrini sordum."], { chapter: 1, spoken: true, goals: ["Hedefi açıkça öner", "Öneriye gerekçe ve örnek ekle", "Arkadaşının fikrini sor"] }),
  openTask("E-posta", "Sie haben online einen Kopfhörer gekauft. Er ist kaputt. Beschreiben Sie das Problem und bitten Sie das Geschäft höflich um einen Umtausch.", "Sehr geehrte Damen und Herren,\nletzte Woche habe ich bei Ihnen einen Kopfhörer bestellt. Seit gestern höre ich nur auf einer Seite etwas. Könnten Sie mir bitte ein Ersatzgerät schicken? Die Rechnung füge ich bei.\nMit freundlichen Grüßen\nAlex Weber", ["Hitap ve kapanış kullandım.", "Satın almayı ve sorunu açıkladım.", "Konjunktiv II ile kibar bir ricada bulundum."], { chapter: 2 }),
  openTask("Kısa metin", "Wie hat sich Ihr Alltag verändert? Vergleichen Sie früher und heute und nennen Sie ein konkretes Beispiel.", "Früher wohnte ich weit von der Arbeit entfernt. Jeden Morgen musste ich zwei Busse nehmen. Seit meinem Umzug fahre ich mit dem Rad. Dadurch habe ich abends mehr Zeit für meine Familie.", ["Geçmişi ve bugünü karşılaştırdım.", "Zaman biçimlerini anlatıma göre seçtim.", "Günlük hayatımdan somut bir örnek verdim."], { chapter: 3 }),
  openTask("E-posta", "Sie interessieren sich für eine Stellenanzeige. Erklären Sie Ihr Interesse, fragen Sie nach den Arbeitszeiten und bitten Sie höflich um eine Antwort.", "Sehr geehrte Frau Berger,\nich habe Ihre Anzeige gelesen und interessiere mich für die Stelle im Verkauf. Ich arbeite gern mit Menschen und habe bereits in einem Geschäft gearbeitet. Könnten Sie mir bitte die Arbeitszeiten nennen? Über eine Antwort würde ich mich freuen.\nMit freundlichen Grüßen\nAlex Weber", ["Uygun bir hitap ve kapanış seçtim.", "İlgimi açıkladım ve çalışma saatlerini sordum.", "Kibar ricada Konjunktiv II kullandım."], { chapter: 4 }),
  openTask("Kısa metin", "Sie haben eine neue Arbeitsstelle. Beschreiben Sie den Arbeitsplatz, Ihre Zeit davor und Ihre Aufgaben. Was brauchen Sie nicht zu tun? Was gefällt Ihnen? Was möchten Sie ändern?", "Seit einem Monat arbeite ich in einem kleinen Hotel am Bahnhof. An der Rezeption begrüße ich die Gäste, beantworte Fragen und helfe bei der Buchung. Bevor ich dort angefangen habe, hatte ich zwei Jahre lang in einem Café gearbeitet. Der Kontakt mit den Gästen war mir also schon vertraut. Besonders gut gefällt mir, dass meine Kolleginnen auch an stressigen Tagen freundlich bleiben. Wenn viele Gäste gleichzeitig ankommen, übernimmt jemand das Telefon. Ich brauche am Abend keine Rechnungen zu schreiben, weil das meine Kollegin am nächsten Morgen erledigt. Manchmal wechseln meine Arbeitszeiten sehr kurzfristig. Das ist schwierig, weil ich zweimal pro Woche einen Deutschkurs besuche. In Zukunft möchte ich mit meinem Chef einen festen freien Abend vereinbaren. Dann könnte ich regelmäßig zum Unterricht gehen.", ["İşyerimi tarif ettim.", "İşe başlamadan önce yaptıklarımı zaman sırasıyla aktardım.", "Günlük görevlerimi anlattım.", "Gerekmeyen bir işi brauchen + zu ile belirttim.", "İşyerinde neyi beğendiğimi yazdım.", "Değiştirmek istediğim bir noktayı açıkladım.", "120–150 kelimelik hedefi kontrol ettim."], { chapter: 4, target: "120–150 kelime", legacyCriteria: [[0, 2], [1], [3], [4, 5], [6]] }),
  openTask("Konuşma", "Sollten Geschäfte weniger Einwegverpackungen verwenden? Sagen Sie Ihre Meinung, begründen Sie sie und nennen Sie ein Beispiel.", "Meiner Meinung nach sollten Geschäfte weniger Einwegverpackungen verwenden, weil jeden Tag viel Müll entsteht. In meinem Lieblingscafé kann man zum Beispiel seinen eigenen Becher mitbringen. Das finde ich praktisch.", ["Görüşümü bir Redemittel ile ifade ettim.", "Nedenini açıkladım.", "Somut bir örnek verdim."], { chapter: 5, spoken: true, goals: ["Görüşünü bir Redemittel ile belirt", "Görüşünü gerekçelendir", "Somut bir örnek ver"] }),
  openTask("Kısa metin", "Wie wird Ihre Stadt in zehn Jahren aussehen? Formulieren Sie eine Vermutung, einen Wunsch und einen Grund.", "Ich vermute, dass es in meiner Stadt mehr Radwege geben wird. Ich wünsche mir einen sicheren Weg zur Schule, weil dort morgens viele Kinder unterwegs sind. Vielleicht fahren dann auch weniger Eltern mit dem Auto.", ["Bir tahminde bulundum.", "Dileğimi ifade ettim.", "Sebep bildiren cümlede fiili uygun yere koydum."], { chapter: 6 }),
  openTask("Konuşma", "Ein Freund ist verärgert, weil Sie zu spät gekommen sind. Entschuldigen Sie sich, erklären Sie die Situation und schlagen Sie eine Lösung vor.", "Es tut mir leid, dass du so lange warten musstest. Mein Zug hatte Verspätung. Ich verstehe, dass dich das ärgert. Beim nächsten Mal schreibe ich dir sofort. Wollen wir jetzt zusammen ins Café gehen?", ["Özür diledim.", "Durumu açıkladım ve arkadaşımın tepkisine karşılık verdim.", "Bir çözüm önerdim."], { chapter: 7, spoken: true, goals: ["Uygun bir kalıpla özür dile", "Gecikmenin nedenini anlat", "Bir çözüm öner"] }),
  openTask("E-posta", "Eine Freundin hat sich am Fuß verletzt. Schreiben Sie ihr, bieten Sie konkrete Hilfe an und fragen Sie, wann sie Zeit hat.", "Liebe Lisa,\nich habe gehört, dass du dir den Fuß verletzt hast. Wie geht es dir? Ich könnte am Freitag für dich einkaufen. Schreib mir bitte, was du brauchst und wann ich vorbeikommen kann. Gute Besserung!\nLiebe Grüße\nAlex", ["Arkadaşıma uygun hitap ettim.", "Somut bir yardım önerdim.", "Zaman sordum ve mesajı kapattım."], { chapter: 8 }),
  openTask("Kısa metin", "Beschreiben Sie ein Kunstwerk aus einer Ausstellung. Nennen Sie ein Detail und erklären Sie, wie das Werk auf Sie wirkt.", "In der Ausstellung habe ich ein Bild von einer leeren Straße gesehen. Besonders auffällig war ein einziges helles Fenster. Das Bild wirkt auf mich ruhig, weil fast alle Farben dunkel sind. Ich würde gern wissen, wer in dem Haus wohnt.", ["Bir eseri betimledim.", "Belirli bir ayrıntı seçtim.", "Eserin üzerimdeki etkisini gerekçelendirdim."], { chapter: 9 }),
  openTask("Konuşma", "Stellen Sie im Kurs eine Idee für Ihre Nachbarschaft vor. Eröffnen Sie die Präsentation, nennen Sie ein Beispiel und schließen Sie Ihren Beitrag ab.", "Heute möchte ich Ihnen unsere Idee für einen Nachbarschaftsgarten vorstellen. Dort könnten wir gemeinsam Gemüse anbauen. Zum Beispiel könnte jede Familie ein kleines Beet pflegen. So lernen sich die Menschen besser kennen. Vielen Dank fürs Zuhören. Haben Sie Fragen?", ["Sunumu bir kalıpla açtım.", "Öneriyi bir örnekle açıkladım.", "Sunumu kapattım ve dinleyicilere söz verdim."], { chapter: 10, spoken: true, goals: ["Sunumu bir Redemittel ile aç", "Önerini bir örnekle destekle", "Dinleyicilere söz ver"] })
];

situationTasks.push(
  openTask("Konuşma", "Der Kursraum ist am Abend oft leer. Schlagen Sie Ihrer Lerngruppe eine Nutzung vor. Begründen Sie Ihren Vorschlag, nennen Sie ein Beispiel und reagieren Sie auf den Einwand: „Dafür haben wir wenig Zeit.“",
    "Ich schlage vor, dass wir einmal pro Woche zusammen Deutsch sprechen. Letzten Monat haben wir vor der Prüfung schon einmal in kleinen Gruppen geübt. Das hat mir geholfen. Ich verstehe den Einwand. Würden zwanzig Minuten direkt nach dem Kurs für euch passen?",
    ["Önerimi uygun bir Redemittel ile sundum.", "Gerekçemi somut bir örnekle destekledim.", "İtiraza yanıt verdim."],
    {chapter: 7, spoken: true, goals: ["Önerini gerekçelendir", "Somut bir örnek ver", "İtiraza yanıt ver"]}),
  openTask("E-posta", "Sie haben sich für einen Fotokurs angemeldet. Der Termin wurde verschoben. Schreiben Sie an Frau Schulz. Erklären Sie, warum der neue Termin schwierig ist. Nennen Sie eine mögliche Alternative und bitten Sie höflich um eine Lösung.",
    "Sehr geehrte Frau Schulz,\nvielen Dank für Ihre Nachricht. Ich habe mich für den Fotokurs angemeldet, weil ich gern Porträts machen möchte. Am neuen Termin muss ich leider arbeiten. Letztes Jahr konnte ich nachmittags kommen, aber jetzt arbeite ich bis sechs Uhr. Könnten Sie mir bitte einen Platz im Samstagskurs anbieten? Ich freue mich auf Ihre Antwort.\nMit freundlichen Grüßen\nAlex Weber",
    ["Hitap ve kapanış kullandım.", "Yeni tarihin neden zor olduğunu bir örnekle açıkladım.", "Bir seçenek önerdim.", "Konjunktiv II ile kibar bir ricada bulundum."], {chapter: 9})
);

situationTasks.push(
  openTask("Konuşma", "Am Schalter: Ihr Zug zum Urlaubsort fällt aus. Erklären Sie einem Mitarbeiter Ihr Problem. Fragen Sie nach einer anderen Verbindung und klären Sie, ob Ihre Fahrkarte gilt.",
    "Guten Morgen, mein Zug nach Bremen fällt aus. Ich muss vor drei Uhr dort sein, weil ich den Schlüssel für die Ferienwohnung abholen soll. Könnten Sie mir eine andere Verbindung empfehlen? Ich könnte auch in Hannover umsteigen. Gilt meine Fahrkarte dann noch?",
    ["Yolculuktaki sorunu ve zaman sınırımı açıkladım.", "Başka bir bağlantı hakkında kibarca bilgi istedim.", "Biletimin geçerli olup olmadığını sordum."],
    {chapter: 1, spoken: true, goals: ["Sorunu ve varış saatini anlat", "Başka bir bağlantı sor", "Bilet koşulunu netleştir"]}),
  openTask("Konuşma", "Sie besuchen mit einer Freundin eine Stadt. Sie möchte den ganzen Tag Museen besuchen, Sie möchten auch draußen sein. Reagieren Sie auf ihren Wunsch und einigen Sie sich auf ein Programm.",
    "Das Stadtmuseum interessiert mich auch. Ich würde aber gern etwas von der Stadt sehen, solange die Sonne scheint. Wir könnten vormittags am Fluss entlanggehen und nach dem Mittagessen das Museum besuchen. Dann haben wir für beides Zeit. Passt dir das?",
    ["Arkadaşımın tercihine karşılık verdim.", "Kendi tercihimi bir gerekçeyle anlattım.", "Ortak bir program önerip onay istedim."],
    {chapter: 1, spoken: true, goals: ["Karşındakinin isteğine yanıt ver", "Kendi tercihini gerekçelendir", "İkiniz için bir program öner"]}),
  openTask("E-posta", "Sie haben eine Kaffeemaschine bestellt. Im Paket fehlt die Glaskanne. Schreiben Sie dem Kundenservice. Nennen Sie die Bestellung, erklären Sie die Folge und bitten Sie um eine Nachlieferung.",
    "Sehr geehrte Damen und Herren,\ngestern ist meine Kaffeemaschine aus der Bestellung 217 angekommen. Beim Auspacken habe ich gesehen, dass die Glaskanne fehlt. Deshalb kann ich die Maschine noch nicht benutzen. Ein Foto vom Inhalt des Pakets schicke ich mit. Könnten Sie mir die passende Kanne bitte nachliefern?\nMit freundlichen Grüßen\nDeniz Yilmaz",
    ["Siparişi belirttim.", "Eksik parçayı ve sonucunu anlattım.", "Konjunktiv II ile somut bir çözüm istedim."], {chapter: 2}),
  openTask("E-posta", "Sie suchen einen kleinen Kühlschrank für Ihre Küche. Antworten Sie auf eine private Anzeige. Fragen Sie nach Größe und Zustand. Schlagen Sie einen Termin zur Besichtigung vor.",
    "Guten Tag Frau König,\nich habe Ihre Anzeige für den Kühlschrank gelesen. In meiner Küche ist nur eine Nische frei. Könnten Sie mir sagen, wie breit das Gerät ist? Mich interessiert auch, ob das Gefrierfach noch gut schließt. Am Mittwoch könnte ich nach der Arbeit gegen 18 Uhr vorbeikommen. Würde Ihnen das passen?\nViele Grüße\nMira Kaya",
    ["İlana neden yazdığımı açıkladım.", "Ölçü ve durum hakkında iki somut soru sordum.", "Uygun bir saat önerdim ve kibarca onay istedim."], {chapter: 2}),
  openTask("Kısa metin", "Für die Stadtteilzeitung: Ein alter Bahnhof wird heute anders genutzt. Beschreiben Sie die frühere und die heutige Nutzung. Welchen Unterschied macht das für die Menschen?",
    "Früher hielten am alten Bahnhof nur noch wenige Züge. Als die Strecke geschlossen wurde, stand das Gebäude jahrelang leer. Heute ist dort ein Treffpunkt für den Stadtteil. Letzten Samstag habe ich in der alten Wartehalle an einem Sprachcafé teilgenommen. Mir gefällt, dass wir jetzt einen Ort haben, an dem sich auch neue Nachbarn kennenlernen können.",
    ["Eski ve yeni kullanımı karşılaştırdım.", "Değişimi anlatırken geçmiş zamanı kullandım.", "İnsanlara etkisini somut bir örnekle açıkladım."], {chapter: 3}),
  openTask("Kısa metin", "Erzählen Sie für einen Kursblog von etwas, das Sie als Kind zum ersten Mal gemacht haben. Was war vorher schwierig? Wer hat geholfen? Wie ist es heute?",
    "Als Kind hatte ich Angst vor tiefem Wasser. Bei meinem ersten Schwimmkurs blieb ich immer am Beckenrand. Eines Tages ist meine Schwester mit mir ins Schwimmbad gegangen und hat mit mir geübt. Am Ende konnte ich eine ganze Bahn schwimmen. Heute schwimme ich regelmäßig. Wenn Kinder im Wasser unsicher sind, verstehe ich das gut.",
    ["Başlangıçtaki güçlüğü anlattım.", "Kimin nasıl yardım ettiğini geçmişteki bir olayla açıkladım.", "Bugünkü durumla bağlantı kurdum."], {chapter: 3}),
  openTask("E-posta", "Sie sind zu einem Vorstellungsgespräch eingeladen. Sie können zum Termin nicht kommen. Danken Sie, nennen Sie den Grund und schlagen Sie zwei andere Zeiten vor.",
    "Sehr geehrter Herr Klein,\nvielen Dank für die Einladung zum Vorstellungsgespräch. Ich freue mich darauf, Ihr Team kennenzulernen. Am Dienstagvormittag kann ich leider nicht kommen, weil ich eine Prüfung habe. Könnten wir uns stattdessen am Dienstagnachmittag oder am Donnerstag um zehn Uhr treffen? Für beide Termine kann ich mir Zeit nehmen.\nMit freundlichen Grüßen\nAylin Yilmaz",
    ["Davet için teşekkür ettim.", "Gelememe nedenimi açıkladım.", "Konjunktiv II kullanarak iki yeni zaman önerdim."], {chapter: 4}),
  openTask("E-posta", "Während eines Praktikums möchten Sie einen Tag an einer Fortbildung teilnehmen. Schreiben Sie Ihrer Teamleiterin. Erklären Sie den Nutzen, regeln Sie Ihre Aufgaben und bitten Sie um Erlaubnis.",
    "Sehr geehrte Frau Vogt,\nam Freitag findet ein Kurs über Tabellenprogramme statt. Ich würde gern daran teilnehmen, weil ich bei uns oft Listen bearbeite. Zum Beispiel könnte ich danach unsere Bestellliste besser ordnen. Die Rechnungen für diese Woche erledige ich schon am Donnerstag. Könnten Sie mir für Freitag die Teilnahme erlauben?\nMit freundlichen Grüßen\nEda Demir",
    ["Eğitimin işime yararını bir örnekle açıkladım.", "Günlük görevlerimi nasıl tamamlayacağımı yazdım.", "Konjunktiv II ile izin istedim."], {chapter: 4}),
  openTask("Kısa metin", "Ihr Betrieb begrüßt neue Praktikanten mit einem Erfahrungsbericht. Schreiben Sie über Ihre erste Woche. Beschreiben Sie eine Aufgabe, ein Problem und die Hilfe, die Sie bekommen haben. Geben Sie zum Schluss einen Tipp.",
    "In meiner ersten Woche in der Stadtbücherei durfte ich den Besuchern schon an der Ausleihe helfen. Am Anfang war ich nervös, weil ich das Computerprogramm noch nicht kannte. Am zweiten Tag wollte ein Besucher ein Buch länger behalten. Ich suchte seinen Namen in der falschen Liste und fand ihn natürlich nicht. Meine Kollegin blieb ruhig und zeigte mir, wie ich nach der Nummer auf seiner Karte suchen konnte. Danach durfte ich es selbst noch einmal versuchen. Seit diesem Tag lege ich einen kleinen Zettel mit den wichtigsten Schritten neben den Bildschirm. Das hilft mir besonders, wenn mehrere Leute warten. Neuen Praktikanten würde ich deshalb raten, bei einem Problem früh zu fragen. Niemand erwartet, dass man am ersten Tag schon alles allein kann.",
    ["İlk haftamdaki görevi tanıttım.", "Bir sorunu ve aldığım yardımı zaman sırasıyla anlattım.", "Deneyimime dayanan bir tavsiye verdim.", "120–150 kelimelik hedefi kontrol ettim."], {chapter: 4, target: "120–150 kelime"}),
  openTask("Kısa metin", "Für das Teamheft: Sie haben den Arbeitsplatz mit einer Kollegin für einen Tag getauscht. Vergleichen Sie die Aufgaben. Was hat Sie überrascht? Was möchten Sie jetzt im Team ändern?",
    "Normalerweise arbeite ich im Büro eines kleinen Fahrradladens. Ich beantworte E-Mails und vereinbare Termine für die Werkstatt. Letzten Mittwoch habe ich für einen Tag mit unserer Mechanikerin den Arbeitsplatz getauscht. Sie hat am Telefon mit den Kunden gesprochen, während ich hinten in der Werkstatt geholfen habe. Ich durfte Ersatzteile sortieren und reparierte Räder für die Abholung vorbereiten. Besonders überrascht hat mich, wie oft eine Reparatur warten muss, weil eine wichtige Information fehlt. Ein Kunde hatte zum Beispiel am Telefon nur gesagt, dass sein Rad kaputt sei. Seit dem Tausch frage ich am Telefon genauer nach. Für das ganze Team wünsche ich mir ein kurzes Formular. Dort könnten wir den Schaden und die Telefonnummer gleich aufschreiben. Das würde uns allen viel Zeit sparen.",
    ["İki görevi karşılaştırdım.", "Beni şaşırtan noktayı yaşanmış bir örnekle açıkladım.", "Ekip için bir değişiklik önerip yararını belirttim.", "120–150 kelimelik hedefi kontrol ettim."], {chapter: 4, target: "120–150 kelime"}),
  openTask("Konuşma", "Ihr Kurs plant ein gemeinsames Frühstück. Eine Person möchte Einweggeschirr kaufen, weil das Spülen lange dauert. Reagieren Sie auf das Argument und vereinbaren Sie eine umweltfreundliche Lösung.",
    "Ich verstehe, dass niemand nach dem Frühstück allein spülen möchte. Trotzdem finde ich Einwegteller unnötig. Beim letzten Kursfest hat jeder einen Teller von zu Hause mitgebracht. Das hat gut geklappt. Wollen wir das diesmal auch so machen und nur die großen Schüsseln gemeinsam spülen?",
    ["Karşı görüşün gerekçesine karşılık verdim.", "Önerimi geçmişten bir örnekle destekledim.", "Birlikte uygulanacak bir çözüm sundum."],
    {chapter: 5, spoken: true, goals: ["İtirazı kendi sözlerinle karşıla", "Bir örnekle savun", "Görevleri paylaşmayı öner"]}),
  openTask("Konuşma", "Ihre Hausgemeinschaft will Energie sparen. Vergleichen Sie zwei Möglichkeiten im Treppenhaus. Begründen Sie Ihre Wahl und bitten Sie die Nachbarn um ihre Meinung.",
    "Wir könnten im Treppenhaus neue Lampen kaufen oder zuerst den alten Schalter prüfen lassen. Ich würde mit dem Schalter anfangen. Gestern Abend war das Licht zwei Stunden lang an, obwohl niemand mehr im Hausflur war. Ein Schalter mit einer Zeituhr könnte das verhindern. Was denken Sie darüber?",
    ["İki seçeneği karşılaştırdım.", "Bir seçeneği gözlemime dayanarak gerekçelendirdim.", "Komşularıma görüşlerini sordum."],
    {chapter: 5, spoken: true, goals: ["İki olanağı karşılaştır", "Tercihini bir gözlemle açıkla", "Diğerlerini konuşmaya davet et"]}),
  openTask("Kısa metin", "Für die Kurszeitung: Sie haben vor, im nächsten Jahr etwas Neues zu lernen. Nennen Sie Ihr Ziel, beschreiben Sie Ihren ersten Schritt und erklären Sie, was schwierig werden könnte.",
    "Nächstes Jahr habe ich vor, nähen zu lernen. Ich möchte einfache Kleidung selbst reparieren können. Als ersten Schritt melde ich mich im Januar zu einem Abendkurs an. Schwierig wird wahrscheinlich die Zeitplanung, weil ich manchmal lange arbeiten muss. Deshalb habe ich schon mit meiner Kollegin über einen festen freien Abend gesprochen.",
    ["Gelecek hedefimi ifade ettim.", "İlk adımımı zaman belirterek anlattım.", "Olası bir güçlük ve çözümünü açıkladım."], {chapter: 6}),
  openTask("Kısa metin", "Schreiben Sie eine Nachricht an Ihr zukünftiges Ich. Was soll in fünf Jahren gleich bleiben? Was wird sich vermutlich ändern? Erläutern Sie einen Wunsch mit einem Beispiel.",
    "Liebe Mira in fünf Jahren, ich hoffe, dass du immer noch mit deinen alten Freunden in Kontakt bist. Vielleicht wirst du in einer anderen Stadt wohnen, weil du eine neue Arbeitsstelle gefunden hast. Ich wünsche mir, dass auch dort Zeit für Musik bleibt. Zum Beispiel könntest du wieder mit anderen in einem Chor singen.",
    ["Aynı kalmasını istediğim bir noktayı söyledim.", "Bir değişim tahmini yaptım.", "Bir dileği somut bir örnekle açıkladım."], {chapter: 6}),
  openTask("Konuşma", "Ihre Mitbewohnerin meint, dass immer nur sie die Küche putzt. Sie sehen das anders. Beschreiben Sie Ihre Sicht, ohne sie anzugreifen, und vereinbaren Sie eine faire Aufteilung.",
    "Ich verstehe, dass du dich ärgerst. Als du letzte Woche unterwegs warst, habe ich den Herd und den Kühlschrank geputzt. Vielleicht sehen wir nicht immer, was die andere Person macht. Wie wäre es, wenn wir die Aufgaben aufschreiben und jede Woche wechseln? Wäre das für dich in Ordnung?",
    ["Rahatsızlığı anladığımı belirttim.", "Kendi görüşümü suçlamadan bir örnekle anlattım.", "Adil bir iş bölümü önerip onay istedim."],
    {chapter: 7, spoken: true, goals: ["Karşıdakinin duygusunu kabul et", "Kendi örneğini ver", "Somut bir anlaşma öner"]}),
  openTask("E-posta", "Sie möchten an einem Rückenkurs teilnehmen, können aber nicht lange stehen. Schreiben Sie dem Sportverein. Beschreiben Sie Ihre Situation, fragen Sie nach den Übungen und bitten Sie um eine Empfehlung.",
    "Sehr geehrte Damen und Herren,\nich interessiere mich für Ihren Rückenkurs am Montag. Nach einem Unfall kann ich noch nicht lange stehen. Übungen im Sitzen funktionieren dagegen gut. Gibt es in dem Kurs auch solche Übungen? Könnten Sie mir bitte sagen, welche Gruppe für mich am besten geeignet wäre?\nMit freundlichen Grüßen\nAlex Weber",
    ["Durumumu ve ihtiyacımı açıkladım.", "Egzersizler hakkında somut bir soru sordum.", "Uygun grup için kibarca tavsiye istedim."], {chapter: 8}),
  openTask("E-posta", "Ein Freund bereitet sich auf eine Prüfung vor und schläft schlecht. Schreiben Sie ihm. Zeigen Sie Verständnis, erzählen Sie von einer eigenen Erfahrung und bieten Sie konkrete Unterstützung an.",
    "Lieber Ben,\nich verstehe gut, dass du vor der Prüfung nervös bist. Vor meiner letzten Prüfung habe ich bis spät in die Nacht gelernt und war morgens sehr müde. Mir hat es geholfen, abends noch kurz spazieren zu gehen. Wenn du möchtest, könnten wir morgen nach dem Lernen zusammen eine Runde drehen. Hättest du um sechs Zeit?\nLiebe Grüße\nNora",
    ["Arkadaşımın duygusuna karşılık verdim.", "Kendi deneyimimden bir örnek verdim.", "Belirli bir destek ve zaman önerdim."], {chapter: 8}),
  openTask("Kısa metin", "Für die Internetseite des Kulturvereins: Sie haben ein Straßenkonzert gehört. Beschreiben Sie die Stimmung und einen besonderen Moment. Würden Sie anderen das Konzert empfehlen?",
    "Auf dem Marktplatz hat am Samstag eine kleine Band gespielt. Am Anfang gingen viele Menschen einfach vorbei. Als die Sängerin ein bekanntes Lied anstimmte, blieb sogar der Verkäufer vom Blumenstand stehen und sang mit. Dieser Moment hat mir gefallen, weil sich plötzlich fremde Menschen zulächelten. Ich würde das Konzert auch Familien empfehlen.",
    ["Atmosferi betimledim.", "Belirli bir anı geçmiş zamanda anlattım.", "Tavsiyemi gerekçelendirdim."], {chapter: 9}),
  openTask("Kısa metin", "Im Kurs hängen zwei Fotos derselben Straße, eines im Sommer und eines im Winter. Vergleichen Sie die Bilder und erklären Sie, welches Sie für ein Plakat wählen würden.",
    "Auf beiden Fotos ist dieselbe Straße zu sehen. Im Sommer sitzen viele Leute vor dem Café, im Winter ist nur ein Kind mit einem roten Schlitten unterwegs. Für unser Plakat würde ich das Winterfoto wählen. Der rote Schlitten fällt vor den grauen Häusern sofort auf. Dadurch bleibt das Bild meiner Meinung nach besser im Gedächtnis.",
    ["İki görseldeki ortak noktayı ve bir farkı belirttim.", "Bir görsel seçtim.", "Görsel bir ayrıntıyla tercihimi gerekçelendirdim."], {chapter: 9}),
  openTask("E-posta", "Ihre Gruppe möchte eine Ausstellung besuchen. Schreiben Sie dem Museum. Nennen Sie Gruppengröße und Wunschtermin. Fragen Sie nach einer Führung in einfacher Sprache und nach den Kosten.",
    "Sehr geehrte Damen und Herren,\nunser Deutschkurs möchte am 14. Mai Ihre Fotoausstellung besuchen. Wir sind zwölf Personen und könnten gegen 11 Uhr kommen. Wäre an diesem Vormittag eine Führung in einfacher Sprache möglich? Könnten Sie uns auch mitteilen, was Eintritt und Führung für die Gruppe kosten?\nMit freundlichen Grüßen\nMira Kaya",
    ["Grup büyüklüğünü ve tarihi belirttim.", "Rehberli turun dilini kibarca sordum.", "Giriş ve tur ücretini sordum."], {chapter: 9}),
  openTask("E-posta", "Sie haben ein Foto für einen Wettbewerb eingereicht. Der Kulturverein möchte es auf seiner Internetseite zeigen. Antworten Sie. Stimmen Sie unter einer Bedingung zu und bitten Sie um den Link.",
    "Sehr geehrte Frau Brandt,\nvielen Dank für Ihre Nachricht. Ich freue mich, dass Ihnen mein Foto vom alten Hafen gefällt. Sie dürfen es gern auf Ihrer Internetseite zeigen, wenn mein Name unter dem Bild steht. Könnten Sie mir den Link schicken, sobald das Foto online ist? Dann kann ich die Seite auch meiner Familie zeigen.\nMit freundlichen Grüßen\nLeo Winter",
    ["Gönderilen mesaja uygun biçimde yanıt verdim.", "İznimi açık bir koşula bağladım.", "Konjunktiv II ile bağlantıyı istedim."], {chapter: 9}),
  openTask("Konuşma", "Ihre Klasse möchte einem neuen Kursteilnehmer helfen. Stellen Sie zwei Ideen vor und erklären Sie, welche Sie zuerst ausprobieren möchten. Laden Sie am Ende zu Fragen ein.",
    "Ich möchte kurz zwei Ideen vorstellen. Wir könnten einen Rundgang durch die Schule machen oder eine Person als Ansprechpartner auswählen. Ich würde mit dem Rundgang anfangen, weil man dabei gleich die wichtigsten Räume kennenlernt. Danach könnte jemand zeigen, wo die Hausaufgaben stehen. Haben Sie dazu Fragen oder weitere Vorschläge?",
    ["İki öneriyi bir giriş kalıbıyla sundum.", "Önceliğimi gerekçelendirdim.", "Katılımcılardan soru veya öneri istedim."],
    {chapter: 10, spoken: true, goals: ["Sunuma bir kalıpla başla", "Önceliğini gerekçelendir", "Sorulara geçiş yap"]}),
  openTask("Konuşma", "Beim Nachbarschaftstreffen berichten Sie über einen gemeinsamen Reparaturtag. Erzählen Sie von einem Erfolg und einem Problem. Schließen Sie mit einem Vorschlag für das nächste Treffen.",
    "Guten Abend, ich berichte kurz von unserem ersten Reparaturtag. Wir haben acht Fahrräder repariert, und viele Nachbarn haben einander geholfen. Leider mussten einige sehr lange auf Werkzeug warten. Für das nächste Mal schlage ich vor, vorher eine Liste zu machen und mehr Werkzeug auszuleihen. Vielen Dank fürs Zuhören. Wer könnte beim Organisieren helfen?",
    ["Etkinliğin bir başarısını ve bir sorununu anlattım.", "Bir sonraki etkinlik için uygulanabilir bir öneri sundum.", "Konuşmayı kapatıp dinleyicilere söz verdim."],
    {chapter: 10, spoken: true, goals: ["Bir sonuç ve bir sorun bildir", "Önerini açıkça belirt", "Sunumu kapat"]})
);

const exerciseModules = {
  "kelimeyi-kullan": { title: "Kelimeyi kullan", tasks: vocabularyTasks },
  "cumleyi-tamamla": { title: "Cümleyi tamamla", tasks: grammarTasks },
  "cumleyi-yeniden-kur": { title: "Cümleyi yeniden kur", tasks: rewriteTasks },
  "duruma-cevap-ver": { title: "Duruma cevap ver", tasks: situationTasks }
};
