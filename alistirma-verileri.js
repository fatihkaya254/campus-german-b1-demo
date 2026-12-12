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
  gap("Nicht’in yeri", "Der Termin ist am Donnerstag, nicht am Dienstag. Ergänze: Wir kommen ___, sondern am Donnerstag.", "İptal edilen günün önüne nicht getir. Boşluğa günle birlikte yaz.", "nicht am Dienstag"),
  gap("Nicht’in yeri", "Das Ziel ist Bremen. Ergänze: Sie fährt morgen ___, sondern nach Bremen. (Hamburg)", "Olumsuzlanan hedefin tamamını nicht ile yaz.", "nicht nach Hamburg"),
  gap("Nicht’in yeri", "Ich habe den Brief ___, sondern nur gelesen. (nicht / beantworten, Perfekt)", "Nicht, Partizip II’den önce gelir.", "nicht beantwortet"),
  gap("Sıfat ekleri", "Frisch___ Kaffee duftet gut. Ich bestelle heiß___ Tee.", "Artikel yok. İlk eril isim özne, ikincisi Akkusativ nesne.", "er", "en"),
  gap("Sıfat ekleri", "Mit kalt___ Wasser geht es besser. Das neu___ Gerät funktioniert.", "Mit Dativ ister. Das sonrasındaki sıfat burada Nominativ tekildir.", "em", "e"),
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
  rewrite("Cümleleri bağla", "Ich spreche Deutsch. Ich spreche Englisch.", "Beginne mit „Ich spreche sowohl Deutsch …“.", "İkinci dili als auch ile bağla.", "Ich spreche sowohl Deutsch als auch Englisch."),
  rewrite("Cümleleri bağla", "Der Job ist anstrengend. Er macht Spaß.", "Beginne mit „Der Job ist zwar anstrengend, aber …“.", "İkinci bölümde özneyi kullanabilir veya ortak özneyi bir kez yazabilirsin.", "Der Job ist zwar anstrengend, aber er macht Spaß.", "Der Job ist zwar anstrengend, macht aber Spaß.", "Der Job ist zwar anstrengend, aber macht Spaß."),
  openTask("Cümleleri bağla", "Verbinde die Sätze mit „entweder … oder“. Wir fahren mit der Bahn. Wir nehmen den Bus.", "Entweder fahren wir mit der Bahn oder wir nehmen den Bus.", ["Entweder ve oder ile iki seçenek sundum.", "İki cümlede de aynı yolculuk seçeneklerini korudum.", "Çekimli fiilleri doğru yere koydum."]),
  openTask("Anlamı değiştir", "Ich fahre am Freitag nach Köln. Verneine einmal den Tag und einmal das Ziel. Schreibe zwei Sätze.", "Ich fahre nicht am Freitag nach Köln, sondern am Samstag.\nIch fahre am Freitag nicht nach Köln, sondern nach Bonn.", ["İlk cümlede günü olumsuzlaştırdım.", "İkinci cümlede hedefi olumsuzlaştırdım.", "Nicht’i her defasında vurguladığım ögenin önüne koydum."]),
  openTask("Anlamı değiştir", "Wir treffen uns am Montag im Café. Verneine zuerst den Treffpunkt und dann den Tag.", "Wir treffen uns am Montag nicht im Café, sondern im Park.\nWir treffen uns nicht am Montag im Café, sondern am Dienstag.", ["Bir cümlede yeri, diğerinde günü değiştirdim.", "Treffen fiilini ve uns zamirini korudum."])
];

const situationTasks = [
  openTask("Konuşma", "Sie planen mit einem Freund eine Reise. Schlagen Sie ein Ziel vor, begründen Sie Ihre Wahl und fragen Sie nach seiner Meinung.", "Ich würde gern an die Ostsee fahren, weil wir dort schwimmen und wandern können. Letztes Jahr hat mir der Strand in Kiel besonders gut gefallen. Was hältst du davon?", ["Bir hedef önerdim.", "Tercihimi gerekçelendirip bir örnek verdim.", "Arkadaşımın fikrini sordum."], { chapter: 1, spoken: true, goals: ["Hedefi açıkça öner", "Öneriye gerekçe ve örnek ekle", "Arkadaşının fikrini sor"] }),
  openTask("E-posta", "Sie haben online einen Kopfhörer gekauft. Er ist kaputt. Beschreiben Sie das Problem und bitten Sie das Geschäft höflich um einen Umtausch.", "Sehr geehrte Damen und Herren,\nletzte Woche habe ich bei Ihnen einen Kopfhörer bestellt. Seit gestern höre ich nur auf einer Seite etwas. Könnten Sie mir bitte ein Ersatzgerät schicken? Die Rechnung füge ich bei.\nMit freundlichen Grüßen\nAlex Weber", ["Hitap ve kapanış kullandım.", "Satın almayı ve sorunu açıkladım.", "Konjunktiv II ile kibar bir ricada bulundum."], { chapter: 2 }),
  openTask("Kısa metin", "Wie hat sich Ihr Alltag verändert? Vergleichen Sie früher und heute und nennen Sie ein konkretes Beispiel.", "Früher wohnte ich weit von der Arbeit entfernt. Jeden Morgen musste ich zwei Busse nehmen. Seit meinem Umzug fahre ich mit dem Rad. Dadurch habe ich abends mehr Zeit für meine Familie.", ["Geçmişi ve bugünü karşılaştırdım.", "Zaman biçimlerini anlatıma göre seçtim.", "Günlük hayatımdan somut bir örnek verdim."], { chapter: 3 }),
  openTask("E-posta", "Sie interessieren sich für eine Stellenanzeige. Erklären Sie Ihr Interesse, fragen Sie nach den Arbeitszeiten und bitten Sie höflich um eine Antwort.", "Sehr geehrte Frau Berger,\nich habe Ihre Anzeige gelesen und interessiere mich für die Stelle im Verkauf. Ich arbeite gern mit Menschen und habe bereits in einem Geschäft gearbeitet. Könnten Sie mir bitte die Arbeitszeiten nennen? Über eine Antwort würde ich mich freuen.\nMit freundlichen Grüßen\nAlex Weber", ["Uygun bir hitap ve kapanış seçtim.", "İlgimi açıkladım ve çalışma saatlerini sordum.", "Kibar ricada Konjunktiv II kullandım."], { chapter: 4 }),
  openTask("Kısa metin", "Sie haben eine neue Arbeitsstelle. Beschreiben Sie den Arbeitsplatz, Ihre Zeit davor und Ihre Aufgaben. Was brauchen Sie nicht zu tun? Was gefällt Ihnen? Was möchten Sie ändern?", "Seit einem Monat arbeite ich in einem kleinen Hotel am Bahnhof. An der Rezeption begrüße ich die Gäste, beantworte Fragen und helfe bei der Buchung. Bevor ich dort angefangen habe, hatte ich zwei Jahre lang in einem Café gearbeitet. Der Kontakt mit den Gästen war mir also schon vertraut. Besonders gut gefällt mir, dass meine Kolleginnen auch an stressigen Tagen freundlich bleiben. Wenn viele Gäste gleichzeitig ankommen, übernimmt jemand das Telefon. Ich brauche am Abend keine Rechnungen zu schreiben, weil das meine Kollegin am nächsten Morgen erledigt. Manchmal wechseln meine Arbeitszeiten sehr kurzfristig. Das ist schwierig, weil ich zweimal pro Woche einen Deutschkurs besuche. In Zukunft möchte ich mit meinem Chef einen festen freien Abend vereinbaren. Dann könnte ich regelmäßig zum Unterricht gehen.", ["İşyerini ve günlük görevleri anlattım.", "İşe başlamadan önce yaptıklarımı zaman sırasıyla aktardım.", "Gerekmeyen bir işi brauchen + zu ile belirttim.", "Beğenimi ve değiştirmek istediğim bir noktayı ifade ettim.", "120–150 kelimelik hedefi kontrol ettim."], { chapter: 4, target: "120–150 kelime" }),
  openTask("Konuşma", "Sollten Geschäfte weniger Einwegverpackungen verwenden? Sagen Sie Ihre Meinung, begründen Sie sie und nennen Sie ein Beispiel.", "Meiner Meinung nach sollten Geschäfte weniger Einwegverpackungen verwenden, weil jeden Tag viel Müll entsteht. In meinem Lieblingscafé kann man zum Beispiel seinen eigenen Becher mitbringen. Das finde ich praktisch.", ["Görüşümü bir Redemittel ile ifade ettim.", "Nedenini açıkladım.", "Somut bir örnek verdim."], { chapter: 5, spoken: true, goals: ["Görüşünü bir Redemittel ile belirt", "Görüşünü gerekçelendir", "Somut bir örnek ver"] }),
  openTask("Kısa metin", "Wie wird Ihre Stadt in zehn Jahren aussehen? Formulieren Sie eine Vermutung, einen Wunsch und einen Grund.", "Ich vermute, dass es in meiner Stadt mehr Radwege geben wird. Ich wünsche mir einen sicheren Weg zur Schule, weil dort morgens viele Kinder unterwegs sind. Vielleicht fahren dann auch weniger Eltern mit dem Auto.", ["Bir tahminde bulundum.", "Dileğimi ifade ettim.", "Sebep bildiren cümlede fiili uygun yere koydum."], { chapter: 6 }),
  openTask("Konuşma", "Ein Freund ist verärgert, weil Sie zu spät gekommen sind. Entschuldigen Sie sich, erklären Sie die Situation und schlagen Sie eine Lösung vor.", "Es tut mir leid, dass du so lange warten musstest. Mein Zug hatte Verspätung. Ich verstehe, dass dich das ärgert. Beim nächsten Mal schreibe ich dir sofort. Wollen wir jetzt zusammen ins Café gehen?", ["Özür diledim.", "Durumu açıkladım ve arkadaşımın tepkisine karşılık verdim.", "Bir çözüm önerdim."], { chapter: 7, spoken: true, goals: ["Uygun bir kalıpla özür dile", "Gecikmenin nedenini anlat", "Bir çözüm öner"] }),
  openTask("E-posta", "Eine Freundin hat sich am Fuß verletzt. Schreiben Sie ihr, bieten Sie konkrete Hilfe an und fragen Sie, wann sie Zeit hat.", "Liebe Lisa,\nich habe gehört, dass du dir den Fuß verletzt hast. Wie geht es dir? Ich könnte am Freitag für dich einkaufen. Schreib mir bitte, was du brauchst und wann ich vorbeikommen kann. Gute Besserung!\nLiebe Grüße\nAlex", ["Arkadaşıma uygun hitap ettim.", "Somut bir yardım önerdim.", "Zaman sordum ve mesajı kapattım."], { chapter: 8 }),
  openTask("Kısa metin", "Beschreiben Sie ein Kunstwerk aus einer Ausstellung. Nennen Sie ein Detail und erklären Sie, wie das Werk auf Sie wirkt.", "In der Ausstellung habe ich ein Bild von einer leeren Straße gesehen. Besonders auffällig war ein einziges helles Fenster. Das Bild wirkt auf mich ruhig, weil fast alle Farben dunkel sind. Ich würde gern wissen, wer in dem Haus wohnt.", ["Bir eseri betimledim.", "Belirli bir ayrıntı seçtim.", "Eserin üzerimdeki etkisini gerekçelendirdim."], { chapter: 9 }),
  openTask("Konuşma", "Stellen Sie im Kurs eine Idee für Ihre Nachbarschaft vor. Eröffnen Sie die Präsentation, nennen Sie ein Beispiel und schließen Sie Ihren Beitrag ab.", "Heute möchte ich Ihnen unsere Idee für einen Nachbarschaftsgarten vorstellen. Dort könnten wir gemeinsam Gemüse anbauen. Zum Beispiel könnte jede Familie ein kleines Beet pflegen. So lernen sich die Menschen besser kennen. Vielen Dank fürs Zuhören. Haben Sie Fragen?", ["Sunumu bir kalıpla açtım.", "Öneriyi bir örnekle açıkladım.", "Sunumu kapattım ve dinleyicilere söz verdim."], { chapter: 10, spoken: true, goals: ["Sunumu bir Redemittel ile aç", "Önerini bir örnekle destekle", "Dinleyicilere söz ver"] })
];

const exerciseModules = {
  "kelimeyi-kullan": { title: "Kelimeyi kullan", tasks: vocabularyTasks },
  "cumleyi-tamamla": { title: "Cümleyi tamamla", tasks: grammarTasks },
  "cumleyi-yeniden-kur": { title: "Cümleyi yeniden kur", tasks: rewriteTasks },
  "duruma-cevap-ver": { title: "Duruma cevap ver", tasks: situationTasks }
};
