"use strict";

const kasusTopic = topicFor("Grammatik", 0, "Kasus im Kontext");
kasusTopic.caption = {de:kasusTopic.title, tr:"İsmin dört hâli"};
kasusTopic.contrast = true;

// Brackets mark the phrase to identify or the form to supply.
const kasusQuestions = {
  Nominativ: [
    ["Heute kommt [der Hausmeister] etwas später.", "Fiil ilk sırada görünmese de gelen kişi der Hausmeister. Çekimli kommt fiilinin öznesi Nominativ olur."],
    ["Den schweren Koffer trägt [meine Schwester].", "Taşıyan kişi meine Schwester özne, taşınan den schweren Koffer ise nesnedir. Sıra değişse de görevleri değişmez."],
    ["Meinem Bruder gefällt [das kleine Dorf].", "Gefallen ile beğenilen şey özne olur. Das kleine Dorf Nominativ, beğenen kişi meinem Bruder Dativ’dir."],
    ["Seit gestern ist Aylin [die neue Teamleiterin].", "Sein ile Aylin’in kim olduğu söyleniyor. Bu isim yüklemi özne gibi Nominativ alır."],
    ["Nach der Ausbildung wird Ben [ein guter Koch].", "Werden burada bir mesleğe geçişi bildirir. Ein guter Koch, Ben ile aynı kişiyi anlatan Nominativ yüklemdir."],
    ["Wer hat dir das erklärt? – [Unser Nachbar].", "Cevabı cümleye dönüştür: Unser Nachbar hat mir das erklärt. Açıklayan kişi öznedir."],
    ["Morgen werden [die neuen Fenster] eingebaut.", "Edilgen cümlede takılan pencereler öznedir. Çoğul werden fiili de bunu gösterir."],
    ["Das ist die Kollegin, [die] heute den Schlüssel hat.", "Die, ilgi cümlesinde anahtara sahip olan kişidir. Zamirin hâlini bu yan cümledeki görevi belirler."],
    ["Mir fehlen [zwei wichtige Unterlagen].", "Fehlen ile eksik olan şey özne, eksikliği hisseden kişi Dativ olur. Çoğul fehlen, Unterlagen ile uyumludur."],
    ["Trotz der langen Reise blieb Leo [ein geduldiger Zuhörer].", "Bleiben burada Leo’nun nasıl biri olmaya devam ettiğini anlatır. İsim yüklemi Nominativ alır."],
    ["Im Flur steht [der] nasse Regenschirm.", "Koridorda duran şemsiye öznedir. Eril tekilde belirli artikel der, ardından sıfat eki -e olur.", ["den", "dem", "des"]],
    ["Plötzlich klingelt [ein fremdes Handy].", "Klingeln fiilinin öznesi das Handy. Ein hâli açıkça göstermediği için nötr Nominativ eki -es sıfata gelir.", ["einen fremden Handy", "einem fremden Handy", "eines fremden Handys"]],
    ["Auf dem Foto lacht [meine jüngere Schwester].", "Gülen kişi özne. Dişil tekilde meine’den sonra sıfat -e alır.", ["meiner jüngeren Schwester", "meinen jüngeren Schwester", "meinem jüngeren Schwester"]],
    ["Am Empfang wartet [ein neuer Kollege].", "Bekleyen kişi özne. Eril ein’den sonra sıfat -er alır. Kollege burada yalın biçimdedir.", ["einen neuen Kollegen", "einem neuen Kollegen", "eines neuen Kollegen"]],
    ["Nach der Pause fehlen [die] beiden Trainerinnen.", "Eksik olan kişiler öznedir. Belirli çoğul Nominativ artikeli die, ardından sıfat eki -en olur.", ["den", "der", "dem"]],
    ["Wer hilft dir? – [Er] hilft mir oft. (Paul)", "Yardım eden Paul öznedir. Kişi zamiri er olur. Mir ise yardım alan kişidir.", ["Ihn", "Ihm", "Seinen"]],
    ["Das ist der Sanitäter, [der] zuerst ankam.", "Zamir ankam fiilinin öznesidir. Der Sanitäter eril ve tekil olduğu için der seçilir.", ["den", "dem", "dessen"]],
    ["Hier wächst [frischer] Salat.", "Der Salat özne. Artikel olmadığı için sıfat eril Nominativ işareti -er’i taşır.", ["frischen", "frischem", "frisches"]],
    ["Im Regal steht nur [dieses alte Radio].", "Rafta duran şey das Radio. Nötr Nominativ işareti dieses üzerinde, sıfat ise -e biçiminde.", ["diesem alten Radio", "dieses alten Radios", "dieser alte Radio"]],
    ["Für mich bleibt Deniz [mein bester Freund].", "Bleiben ile Freund Deniz’i yeniden tanımlar. Eril Nominativ’de mein’den sonra bester gelir.", ["meinen besten Freund", "meinem besten Freund", "meines besten Freundes"]],
    ["Gestern wurde [der neue Patient] untersucht.", "Untersuchen etken cümlede Akkusativ alır. Edilgende muayene edilen kişi özne olur ve Patient yalın kalır.", ["den neuen Patienten", "dem neuen Patienten", "des neuen Patienten"]],
    ["Auf dem Tisch liegt [keine saubere Serviette].", "Liegen fiilinin öznesi die Serviette. Dişil Nominativ’de keine ve saubere birlikte kullanılır.", ["keiner sauberen Serviette", "keinen sauberen Serviette", "keinem sauberen Serviette"]],
    ["Mir schmeckt [dieser milde Käse].", "Schmecken ile tadı beğenilen peynir öznedir. Mir, kimin beğendiğini gösterir.", ["diesen milden Käse", "diesem milden Käse", "dieses milden Käses"]],
    ["Aus der Küche kommt [heißer Dampf].", "Der Dampf, kommt fiilinin öznesidir. Artikelsiz eril Nominativ’de sıfat -er alır.", ["heißen Dampf", "heißem Dampf", "heiße Dampf"]],
    ["Am Ende gewinnt [das] schnellste Team.", "Kazanan das Team öznedir. Belirli artikelden sonra üstünlük derecesindeki sıfat schnellste biçimini alır.", ["dem", "des", "den"]],
  ],
  Akkusativ: [
    ["Vor der Abreise bucht Sara [ein kleines Zimmer].", "Buchen fiilinde rezerve edilen şey doğrudan nesnedir. Nötr isimde ein biçimi Nominativ ile aynı görünür."],
    ["Der Vater gibt seinem Sohn [den Wohnungsschlüssel].", "Geben ile verilen şey Akkusativ, alan kişi Dativ olur. Burada anahtar verilen şeydir."],
    ["[Die neue Ärztin] kennt der Patient schon lange.", "Der Patient özne olarak işaretlenmiş. Tanıdığı kişi olan die neue Ärztin cümle başında olsa da Akkusativ’dir."],
    ["Wir fahren durch [einen langen Tunnel].", "Durch edatı ardından Akkusativ ister. Eril ein bu yüzden einen olur."],
    ["Die Kinder stellen den Korb neben [die Eingangstür].", "Korb yeni bir konuma yerleştiriliyor. Neben hedef bildirdiği için Akkusativ alır."],
    ["Wir warten an der Ecke auf [den Nachtbus].", "Warten auf kalıbında beklenen şey Akkusativ alır. Burada auf bir yer belirtmiyor."],
    ["Das ist der Werkzeugkasten, [den] ich gesucht habe.", "Yan cümlede arayan kişi ich, aranan şey den’dir. Eril ilgi zamiri Akkusativ olur."],
    ["Letzten Winter blieb ich [einen ganzen Monat] in Wien.", "Einen ganzen Monat, edatsız bir süreyi bildirir. “Ne kadar süre?” sorusuna verilen bu cevap Akkusativ’dir."],
    ["Jeden Morgen rasiert Jonas [sich].", "Tıraş eden ile tıraş edilen kişi aynı. Ayrı bir doğrudan nesne olmadığı için sich burada Akkusativ’dir."],
    ["Für [uns] beginnt der Kurs erst im Mai.", "Für edatı Akkusativ ister. Uns biçimi Dativ’de de kullanılır ama burada kararı edat verir."],
    ["Im Laden probiere ich [den] blauen Mantel an.", "Anprobieren fiilinin nesnesi der Mantel. Eril Akkusativ’de den ve sıfatta -en gerekir.", ["der", "dem", "des"]],
    ["Wir bestellen [einen heißen Tee].", "Sipariş edilen der Tee doğrudan nesnedir. Eril ein, Akkusativ’de einen olur.", ["ein heißer Tee", "einem heißen Tee", "eines heißen Tees"]],
    ["Ohne [meine] dicke Jacke friere ich.", "Ohne Akkusativ alır. Dişil tekilde meine dicke Jacke, yalın biçimle aynı görünür.", ["meiner", "meinem", "meinen"]],
    ["Für das Rezept brauche ich [frisches] Gemüse.", "Brauchen doğrudan nesne alır. Artikelsiz nötr Akkusativ’de sıfat eki -es olur.", ["frischem", "frischer", "frischen"]],
    ["Lea hängt das Bild an [die] weiße Wand.", "Resim duvara asılarak yeni bir konuma geçiyor. An burada hedef, dolayısıyla Akkusativ bildirir.", ["der", "dem", "das"]],
    ["Der Lehrer fragt [den neuen Schüler] nach seinem Namen.", "Almancada birine soru sormak jemanden fragen şeklindedir. Sorulan kişi Akkusativ alır.", ["der neue Schüler", "dem neuen Schüler", "des neuen Schülers"]],
    ["Kennst du Herrn Özdemir? – Ja, ich kenne [ihn].", "Kennen doğrudan nesne alır. Eril kişi zamirinin Akkusativ biçimi ihn’dir.", ["er", "ihm", "sein"]],
    ["Das ist der Hund, für [den] wir ein Zuhause suchen.", "İlgi zamiri için de für Akkusativ ister. Der Hund eril tekildir, bu yüzden den.", ["der", "dem", "dessen"]],
    ["Die Reporterin interviewt [den Präsidenten].", "Görüşülen kişi doğrudan nesne. Präsident zayıf eril isimdir, Akkusativ’de -en alır.", ["der Präsident", "dem Präsidenten", "des Präsidenten"]],
    ["Ich setze [mich] ans Fenster. (ich)", "Sich setzen kalıbında oturan kişi kendisini bir yere konumlandırır. Ich için Akkusativ dönüşlü zamir mich’tir.", ["mir", "ich", "mein"]],
    ["Die Kinder laufen um [den runden Brunnen] herum.", "Um … herum kalıbı Akkusativ ister. Eril tekilde den runden Brunnen kullanılır.", ["der runde Brunnen", "dem runden Brunnen", "des runden Brunnens"]],
    ["Unsere Werkstatt repariert [kaputte Fahrräder].", "Onarılan bisikletler doğrudan nesne. Artikelsiz çoğul Akkusativ’de sıfat -e alır.", ["kaputten Fahrrädern", "kaputter Fahrräder", "kaputten Fahrräder"]],
    ["Am Wochenende besuchen wir [unseren kranken Onkel].", "Besuchen ile ziyaret edilen kişi Akkusativ olur. Eril iyelik artikeli unseren, sıfat kranken biçimini alır.", ["unser kranker Onkel", "unserem kranken Onkel", "unseres kranken Onkels"]],
    ["Wir schieben das Sofa zwischen [die beiden Fenster].", "Sofa iki pencerenin arasına taşınıyor. Zwischen yeni konumu gösterdiği için Akkusativ alır.", ["den beiden Fenstern", "der beiden Fenster", "dem beiden Fenster"]],
    ["Ich erinnere mich gut an [meinen ersten Schultag].", "Sich erinnern an kalıbında hatırlanan olay Akkusativ alır. Burada an bir yer bildirmiyor. Der Schultag ile meinen ersten gerekir.", ["mein erster Schultag", "meinem ersten Schultag", "meines ersten Schultags"]],
  ],
  Dativ: [
    ["Der Mechaniker hilft [meiner Mutter] mit dem Fahrrad.", "Helfen fiili Dativ ister. Yardım edilen kişi meiner Mutter olur."],
    ["Der Lehrling zeigt [dem Kunden] die Rechnung.", "Zeigen ile bir şeyi gören, yani bilginin yöneldiği kişi Dativ olur. Die Rechnung gösterilen şeydir."],
    ["Die Läufer trainieren jeden Morgen in [demselben Park].", "Koşuyorlar ama parkın içinde kalıyorlar. In burada “nerede?” sorusuna cevap verir ve Dativ alır."],
    ["Nach [dem langen Gespräch] waren alle ruhiger.", "Nach edatı zamanı bildirirken de Dativ ister."],
    ["Das Buch gehört [ihr].", "Gehören ile kitabın sahibi Dativ olur. Ihr burada “ona” anlamındaki kişi zamiridir."],
    ["Das sind die Kinder, [denen] wir vorgelesen haben.", "Vorlesen ile dinleyen kişiler Dativ olur. Çoğul Dativ ilgi zamiri denen’dir."],
    ["Ich putze [mir] die Zähne.", "Doğrudan nesne die Zähne’dir. Eylemden etkilenen kişiyi gösteren mir dönüşlü Dativ’dir."],
    ["Der Brief wurde von [einer Nachbarin] geschrieben.", "Edilgende işi yapanı gösteren von edatı Dativ ister."],
    ["[Dem Gast] ist im Wartezimmer kalt.", "Kalt sein ile üşüme hissini yaşayan kişi Dativ olur. Dem Gast burada özne değildir."],
    ["Das kleine Café liegt gegenüber [dem Bahnhof].", "Gegenüber edatı tek başına Dativ ister. Eril Bahnhof ile dem kullanılır."],
    ["Mara antwortet [dem neuen Kollegen].", "Antworten ile yanıt verilen kişi Dativ olur. Kollege zayıf isim olduğu için Kollegen biçimini alır.", ["der neue Kollege", "den neuen Kollegen", "des neuen Kollegen"]],
    ["Ich fahre mit [meinem alten Fahrrad] zum Kurs.", "Mit Dativ ister. Nötr iyelik artikelinin Dativ biçimi meinem, sıfatın eki -en’dir.", ["mein altes Fahrrad", "meines alten Fahrrads", "meinen alten Fahrrad"]],
    ["Seit [einer ganzen Woche] ist die Tür kaputt.", "Seit başlangıç veya süregelen süre bildirir ve Dativ alır. Die Woche ile einer kullanılır.", ["eine ganze Woche", "einem ganzen Woche", "einen ganzen Woche"]],
    ["Sie erklärt das Spiel [den kleinen Kindern].", "Açıklamanın yöneldiği kişiler Dativ’dir. Çoğulda artikel den olur, Kinder sözcüğüne -n eklenir.", ["die kleinen Kinder", "der kleinen Kinder", "dem kleinen Kinder"]],
    ["Die Stühle stehen vor [der] geschlossenen Tür.", "Stühle’nin mevcut konumu anlatılıyor. Vor yer bildirdiği için Dativ gerekir.", ["die", "dem", "den"]],
    ["Der Bus fährt zur Schule. Ich sitze schon in [dem] fahrenden Bus.", "Otobüs hareket etse de yolcunun oturduğu yer anlatılıyor. In burada Dativ alır.", ["den", "der", "des"]],
    ["Die Kundin ist zufrieden mit [ihrem neuen Vertrag].", "Zufrieden mit kalıbında edat Dativ ister. Der Vertrag için ihrem gerekir.", ["ihr neuer Vertrag", "ihren neuen Vertrag", "ihres neuen Vertrags"]],
    ["Die Frau, mit [der] ich telefoniere, arbeitet im Rathaus.", "İlgi zamirinin hâlini mit belirler. Dişil tekil Dativ ilgi zamiri der’dir.", ["die", "den", "deren"]],
    ["Kannst du [mir] bitte den Stift reichen? (ich)", "Reichen ile uzatılan şey den Stift, alıcı ise mir olur.", ["mich", "ich", "mein"]],
    ["Die Kinder waschen sich die Hände mit [warmem] Wasser.", "Mit artikelsiz nötr Dativ ister. Bu yüzden Dativ’in -em işaretini warm sıfatı taşır.", ["warmes", "warmen", "warmer"]],
    ["Wir gratulieren [unserer] besten Freundin zur Prüfung.", "Gratulieren ile kutlanan kişi Dativ olur. Dişil tekil iyelik artikeli unserer biçimindedir.", ["unsere", "unseren", "unserem"]],
    ["Sie nimmt an [einem praktischen Kurs] teil.", "Teilnehmen an kalıbında katılınan etkinlik Dativ alır. An burada yön bildirmiyor. Der Kurs ile einem praktischen gerekir.", ["ein praktischer Kurs", "einen praktischen Kurs", "eines praktischen Kurses"]],
    ["Die Laterne hängt über [dem runden Tisch].", "Lamba asılı duruyor. Über mevcut konumu bildirdiği için Dativ gerekir.", ["den runden Tisch", "der runde Tisch", "des runden Tisches"]],
    ["Mit [zwei neuen Autos] holt uns der Verein ab.", "Mit çoğul Dativ ister. Sıfat -en alır. Zaten -s ile biten Autos sözcüğüne ayrıca -n gelmez.", ["zwei neue Autos", "zwei neuer Autos", "zwei neuen Autosen"]],
    ["Das Medikament soll [ihnen] helfen. (die Gäste)", "Helfen fiilinin tamamlayıcısı Dativ’dir. Çoğul kişi zamiri ihnen olur.", ["sie", "ihre", "ihrer"]],
  ],
  Genitiv: [
    ["Die Farbe [des alten Teppichs] passt zum Sofa.", "Hangi halının rengi? İkinci isim grubu birincisini tamlıyor. Eril Genitiv’de des ve isimde -s bulunur."],
    ["Wegen [des starken Schneefalls] fiel die Fahrt aus.", "Nedeni belirten wegen burada standart yazı dilindeki Genitiv ile kullanılmış. Des ve -s bunu gösterir."],
    ["Trotz [ihres Erfolgs] blieb die Schauspielerin bescheiden.", "Başarısına rağmen alçakgönüllü kaldı. Trotz burada Genitiv ile kullanılmış. Ihres ve Erfolgs bu biçimi gösterir."],
    ["Während [des Konzerts] blieben die Türen geschlossen.", "Während burada yan cümle başlatmıyor, bir isim grubunu yönetiyor. Des Konzerts Genitiv’dir."],
    ["Am Eingang [der Fabrik] wartet schon ein Lieferwagen.", "“Hangi yerin girişi?” sorusunun cevabı der Fabrik’tir. Am Eingang Dativ olsa da onu tamamlayan grup Genitiv olur."],
    ["Innerhalb [eines Jahres] hat sich der Ort verändert.", "Innerhalb bir zaman sınırı gösterir ve burada Genitiv alır. Das Jahr, eines Jahres olur."],
    ["Das ist die Autorin, [deren] Roman wir im Kurs lesen.", "Roman kime ait? Dişil tekil Autorin’e gönderme yapan iyelik bildiren ilgi zamiri deren’dir."],
    ["Die Fenster [beider Häuser] wurden erneuert.", "Pencerelerin hangi iki eve ait olduğunu beider Häuser söylüyor. Tamlama çoğul Genitiv’dir."],
    ["Statt [eines Taxis] nahm er den Nachtbus.", "Statt bir şeyin yerine başka bir şey seçildiğini bildirir. Buradaki eines Taxis nötr Genitiv biçimidir."],
    ["Die Reparatur [des Motors] dauert bis Freitag.", "Onarılan şey anlamca bir nesne olsa da Reparatur bir isimdir. Onu tamamlayan des Motors Genitiv olur."],
    ["Der Akku [meines neuen Handys] ist leer.", "Akünün hangi cihaza ait olduğu belirtiliyor. Nötr Genitiv’de meines, sıfatta -en ve Handy’de -s kullanılır.", ["mein neues Handy", "meinem neuen Handy", "meinen neuen Handy"]],
    ["Am Ende [der langen Reise] waren wir müde.", "Hangi yolculuğun sonu? Dişil Genitiv’de der gelir, sıfat -en alır ve Reise değişmez.", ["die lange Reise", "dem langen Reise", "den langen Reise"]],
    ["Der Direktor [des] örtlichen Museums begrüßt die Gäste.", "Müdürün hangi kuruma ait olduğu belirtiliyor. Das Museum, Genitiv’de des Museums olur.", ["das", "dem", "den"]],
    ["Wegen [dichten Nebels] starten keine Flugzeuge. (Schriftsprache, ohne Artikel)", "Artikelsiz eril Genitiv’de sıfat -en, isim -s alır. Bu nedenle dichten Nebels gerekir.", ["dichter Nebel", "dichtem Nebel", "dichten Nebel"]],
    ["Die Namen [der] neuen Mitglieder stehen auf der Liste.", "Adları verilen kişiler Genitiv çoğuldur. Artikel der, sıfat -en olur.", ["die", "den", "dem"]],
    ["Das ist der Mann, [dessen] Tochter bei uns arbeitet.", "Tochter erkeğe aittir. Eril tekil öncü için iyelik bildiren ilgi zamiri dessen kullanılır.", ["deren", "dem", "den"]],
    ["Die Nachbarn, [deren] Garten wir gießen, sind im Urlaub.", "Garten komşulara aittir. Çoğul öncü için Genitiv ilgi zamiri deren’dir.", ["dessen", "denen", "den"]],
    ["Das Ende [eines spannenden Films] hat mich überrascht.", "Filmin sonu bir isim tamlamasıdır. Eril Genitiv’de eines ve isimde -s gerekir.", ["ein spannender Film", "einen spannenden Film", "einem spannenden Film"]],
    ["Der Anfang [meines Namens] wird oft falsch geschrieben.", "Der Name özel çekilir. Genitiv biçimi yalnız Namen değil, Namens’tir.", ["mein Name", "meinem Namen", "meinen Namen"]],
    ["Während [der ersten Stunde] blieb das Handy aus. (Schriftsprache)", "Während + isim grubunda süre Genitiv ile belirtilir. Dişil tekilde der ersten Stunde kullanılır.", ["die erste Stunde", "dem ersten Stunde", "den ersten Stunde"]],
    ["Die Türen [beider Büros] sind abgeschlossen.", "Kapıların iki büroya ait olduğunu belirten grup Genitiv olur. Çoğul Genitiv’de beider kullanılır.", ["beide Büros", "beiden Büros", "beidem Büros"]],
    ["Außerhalb [des bewohnten Gebiets] gibt es keinen Bus. (Schriftsprache)", "Außerhalb burada bir alanın dışını belirten Genitiv edatıdır. Nötr isim Gebiet, Gebiets olur.", ["das bewohnte Gebiet", "dem bewohnten Gebiet", "den bewohnten Gebiet"]],
    ["Die Uniform [des jungen Polizisten] ist noch nass.", "Eril Genitiv artikeli des’tir. Polizist zayıf isimdir, bu yüzden -s yerine -en alır.", ["der junge Polizist", "den jungen Polizisten", "dem jungen Polizisten"]],
    ["Die Ursache [dieser] technischen Störung ist noch unbekannt.", "Arızanın nedeni bir isim tamlamasıdır. Dişil Genitiv’de dieser technischen Störung kullanılır.", ["diese", "dieses", "diesem"]],
    ["Trotz [heftigen] Regens fand das Spiel statt. (Schriftsprache, ohne Artikel)", "Artikelsiz eril Genitiv’de sıfat -en, isim -s alır. Standart yazı dilindeki biçim heftigen Regens’tir.", ["heftiger", "heftigem", "heftiges"]],
  ],
};

function addKasusPractice() {
  const cases = Object.keys(kasusQuestions);
  for (const [kasus, questions] of Object.entries(kasusQuestions)) {
    for (const [sentence, reason, distractors] of questions) {
      const phrase = sentence.match(/\[([^\]]+)\]/u)[1];
      const full = sentence.replace("[" + phrase + "]", phrase);
      const answer = distractors ? phrase : kasus;
      const task = {
        topic: kasusTopic.title,
        prompt: distractors ? sentence.replace("[" + phrase + "]", "___") : full,
        fields: [field(distractors ? "Boşluğa hangi biçim gelir?" : "„" + phrase + "“ hangi Kasus’ta?", answer)],
        options: distractors ? shuffledWords([answer, ...distractors]) : cases,
        explanation: (distractors ? full + " — " : "") + kasus + ". " + reason
      };
      addCourseTask(kasusTopic, task, "kasus-" + courseId(sentence));
    }
  }
}
