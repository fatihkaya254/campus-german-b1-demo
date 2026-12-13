"use strict";

const kasusTopic = topicFor("Grammatik", 0, "Kasus im Kontext");
kasusTopic.caption = {de:kasusTopic.title, tr:"İsmin dört hâli"};
kasusTopic.contrast = true;

// Keep the original question IDs so saved positions, reviews and backups still resolve.
const kasusQuestions = {
  Nominativ: [
    ["kasus-xprwmx", "Grammatik-10-avfxo7-aktiv-passiv", "Am Hauptbahnhof wird [der Lift] repariert.", "Onarılan asansör edilgen cümlenin öznesidir. Eylemden etkilense de Nominativ alır."],
    ["kasus-1b5f7wt", "Grammatik-6-pombvu-nominativ", "Das ist die Mitarbeiterin, [die] das Gespräch führt.", "Görüşmeyi yapan kişi ilgi cümlesinin öznesidir. Önündeki isim dişil ve tekil olduğu için zamir die olur."],
    ["kasus-xpbhov", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "[Ein technisches Merkmal] wird nicht überprüft.", "Kontrol edilmeyen özellik öznedir. Belirsiz ein nötr hâli açıkça göstermediği için sıfat -es alır."],
    ["kasus-1jmrll1", "Grammatik-10-avfxo7-aktiv-passiv", "Wegen der Krise wird [die Lieferung] gestoppt.", "Nedeni belirten grup wegen ile başlar. Durdurulan teslimat ise edilgen cümlenin öznesidir."],
    ["kasus-125uoar", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Dem Teilnehmer gehört [ein digitaler Wecker].", "Sahip olan kişi Dativ, ona ait olan saat öznedir. Eril ein’den sonra digitaler gelir."],
    ["kasus-zs8vdd", "Grammatik-6-pombvu-nominativ", "Das ist das Unternehmen, [das] den Transport finanziert.", "Taşımayı finanse eden şirket ilgi cümlesinin öznesidir. Nötr tekil isim için zamir das olur."],
    ["kasus-1dlhoxy", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "[Die regionale Herkunft] ist das Merkmal dieses Produkts.", "Ürünün özelliği olarak tanımlanan şey kökendir. Dişil özne die alır, sıfat -e ile biter."],
    ["kasus-i4svka", "Grammatik-10-avfxo7-aktiv-passiv", "Während des Gesprächs werden [die Wertsachen] aufbewahrt.", "Saklanan değerli eşyalar çoğul öznedir. Çoğul werden bu grupla uyumludur."],
    ["kasus-o2pcd1", "Grammatik-6-pombvu-nominativ", "Ich begrüße den Leser, [der] das Magazin bewertet.", "Ana cümlede okuyucu nesnedir. İlgi cümlesinde ise dergiyi değerlendiren kişidir ve der olur."],
    ["kasus-17qfet8", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "[Ein zuverlässiger Mitarbeiter] übernimmt die Planung.", "Planlamayı üstlenen kişi öznedir. Eril belirsiz artikelden sonra Nominativ işareti -er sıfata gelir."],
    ["kasus-gqlveo", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Vor der Haustür steht [der] runde Spiegel.", "Ayakta duran şey aynadır. Eril tekil özne için belirli artikel der olur.", ["den", "dem", "des"]],
    ["kasus-1rcnbb1", "Grammatik-6-pombvu-nominativ", "Das ist die Teilnehmerin, [die] den Vortrag hält.", "Sunumu yapan kişi ilgi cümlesinin öznesidir. Teilnehmerin dişil olduğu için die gerekir.", ["der", "den", "dem"]],
    ["kasus-mxs51g", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Das ist [ein] digitales Produkt.", "Sein’den sonra özne tanımlanıyor. Nötr tekil isim için belirsiz artikel ein olur.", ["einen", "einem", "eines"]],
    ["kasus-grrw4", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "[Eine verständliche] Anleitung erleichtert die Nutzung.", "Kullanımı kolaylaştıran şey kılavuzdur. Dişil Nominativ’de eine ve sıfatta -e kullanılır.", ["Einer verständlichen", "Einem verständlichen", "Einen verständlichen"]],
    ["kasus-1cer3nc", "Grammatik-9-w5o07a-frischer-kaffee-heissen-tee", "[Technischer] Fortschritt erleichtert den Transport.", "Taşımayı kolaylaştıran şey ilerlemedir. Artikelsiz eril Nominativ’de sıfat -er alır.", ["Technischen", "Technischem", "Technisches"]],
    ["kasus-dtsdmf", "Grammatik-6-pombvu-nominativ", "Das ist das Ladekabel, [das] zur Waschmaschine gehört.", "Yan cümlede ait olan şey kablodur. Nötr tekil özneyi das karşılar.", ["dem", "den", "der"]],
    ["kasus-ok9bko", "Grammatik-10-avfxo7-aktiv-passiv", "Im Unternehmen wird [das] Infoblatt verteilt.", "Dağıtılan bilgi kâğıdı edilgen cümlenin öznesidir. Nötr belirli artikel das olur.", ["dem", "den", "des"]],
    ["kasus-gmhrhd", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Am Haupteingang steht [ein runder] Topf.", "Girişte duran şey tenceredir. Eril ein’den sonra Nominativ işareti -er sıfata geçer.", ["einen runden", "einem runden", "eines runden"]],
    ["kasus-1cny2r5", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "[Die] technische Anleitung ist unverständlich.", "Anlaşılmaz olan şey kılavuzdur. Dişil tekil özne için die gerekir.", ["Der", "Dem", "Den"]],
    ["kasus-x7tozq", "Grammatik-6-pombvu-nominativ", "Das ist der Mitarbeiter, [der] die Lieferung übernimmt.", "Teslimatı üstlenen kişi yan cümlenin öznesidir. Eril tekil Nominativ zamiri der olur.", ["den", "dem", "die"]],
    ["kasus-o5vc9i", "Grammatik-9-w5o07a-frischer-kaffee-heissen-tee", "[Digitale] Produkte sind erhältlich.", "Temin edilebilen ürünler çoğul öznedir. Artikelsiz çoğul Nominativ’de sıfat -e alır.", ["Digitalen", "Digitaler", "Digitalem"]],
    ["kasus-1mk6hot", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "[Mein] eigener Kuli liegt auf der Couch.", "Kanepede duran şey kalemdir. Eril tekil Nominativ’de iyelik artikeli mein ek almaz.", ["Meinen", "Meinem", "Meines"]],
    ["kasus-4btunl", "Grammatik-10-avfxo7-aktiv-passiv", "Nach dem Treffen werden [die] Fragen besprochen.", "Ele alınan sorular çoğul öznedir. Çoğul Nominativ belirli artikeli die olur.", ["den", "der", "dem"]],
    ["kasus-w4xl8y", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "[Dieses] digitale Magazin ist gratis.", "Ücretsiz olan şey dergidir. Magazin nötr tekildir, işaret artikeli Nominativ’de dieses olur.", ["Diesem", "Diesen", "Dieser"]],
    ["kasus-128af8j", "Grammatik-9-w5o07a-frischer-kaffee-heissen-tee", "[Frische] Ideen entstehen im Gespräch.", "Ortaya çıkan fikirler çoğul öznedir. Artikel olmadığı için sıfat çoğul Nominativ’de -e alır.", ["Frischen", "Frischem", "Frischer"]],
  ],
  Akkusativ: [
    ["kasus-x67088", "Grammatik-6-pombvu-akkusativ", "Das ist der Karton, [den] ich trage.", "Yan cümlenin öznesi ich. Taşınan kutu doğrudan nesne olduğundan eril ilgi zamiri den olur."],
    ["kasus-1l8vmze", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Wir testen [einen digitalen Wecker].", "Test edilen saat doğrudan nesnedir. Eril tekilde ein, Akkusativ’de einen olur."],
    ["kasus-1qkp3q3", "Grammatik-8-1fn7jtq-mich-dich-sich", "Nach dem Aufenthalt erholt sie [sich].", "Dinlenen kişi özneyle aynıdır. Sich erholen kalıbındaki dönüşlü zamir Akkusativ’dir."],
    ["kasus-1nh23ch", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "[Den zuverlässigen Mitarbeiter] begrüßt die Teilnehmerin.", "Selamlayan kişi katılımcıdır. Başta yer alsa da selamlanan çalışan den ile işaretlenmiş nesnedir."],
    ["kasus-57p0o", "Grammatik-6-pombvu-akkusativ", "Die Anleitung, [die] wir benötigen, ist unverständlich.", "İhtiyaç duyan wir, ihtiyaç duyulan ise kılavuzdur. Dişil ilgi zamiri die burada Akkusativ’dir."],
    ["kasus-waj8r1", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Er repariert [das technische Produkt].", "Onarılan ürün doğrudan nesnedir. Nötr belirli artikel Akkusativ’de de das olarak kalır."],
    ["kasus-1rl2y1c", "Grammatik-9-w5o07a-frischer-kaffee-heissen-tee", "Wir besprechen [regionale Produkte].", "Ele alınan ürünler çoğul nesnedir. Artikelsiz çoğul Akkusativ’de sıfat -e alır."],
    ["kasus-18w97bz", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Die Mitarbeiterin erstellt [eine digitale Vorlage].", "Çalışanın hazırladığı şablon nesnedir. Dişil tekil Akkusativ’de eine değişmez."],
    ["kasus-1ilprfp", "Grammatik-6-pombvu-akkusativ", "Der Anhang, [den] ihr mitschickt, enthält die Analyse.", "Yan cümlede gönderen ihr, gönderilen ise ektir. Eril nesne için den gerekir."],
    ["kasus-j5wvfz", "Grammatik-8-1fn7jtq-mich-dich-sich", "Vor dem Treffen erkundige ich [mich] nach dem Weg.", "Sich erkundigen kalıbı dönüşlü Akkusativ alır. Ich için bu biçim mich’tir."],
    ["kasus-8z2t4r", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Ich packe [den] digitalen Kopfhörer ein.", "Hazırlanıp çantaya konan şey kulaklıktır. Eril tekil doğrudan nesne den alır.", ["der", "dem", "des"]],
    ["kasus-1ot2y0y", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Sie benötigt [eine] technische Anleitung.", "İhtiyaç duyulan şey kılavuzdur. Dişil tekil Akkusativ’de belirsiz artikel eine olur.", ["einer", "einem", "einen"]],
    ["kasus-w3fcm0", "Grammatik-6-pombvu-akkusativ", "Das ist der Umschlag, [den] du zurückgeben musst.", "Geri verme eyleminin öznesi du, nesnesi zarftır. Eril tekil ilgi zamiri den gerekir.", ["der", "dem", "das"]],
    ["kasus-1jmeanb", "Grammatik-9-w5o07a-frischer-kaffee-heissen-tee", "Wir brauchen [frischen] Mut.", "İhtiyaç duyulan cesaret doğrudan nesnedir. Mut eril ve artikelsiz olduğundan sıfat -en alır.", ["frischer", "frischem", "frisches"]],
    ["kasus-buxn4n", "Grammatik-8-1fn7jtq-mich-dich-sich", "Du erholst [dich] nach dem Treffen.", "Dönüşlü fiilin öznesi du. Akkusativ dönüşlü zamir dich olur.", ["dir", "du", "dein"]],
    ["kasus-1njapbr", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Der Leser bewertet [dieses] digitale Magazin.", "Değerlendirilen dergi nesnedir. Nötr tekil Akkusativ’de dieses kullanılır.", ["diesem", "diesen", "dieser"]],
    ["kasus-1yvbovq", "Grammatik-6-pombvu-akkusativ", "Die Produkte, [die] das Unternehmen herstellt, sind erhältlich.", "Şirket üretiyor, ürünler üretiliyor. Yan cümlede çoğul nesne için die gerekir.", ["denen", "dem", "der"]],
    ["kasus-1z0pcvd", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Die Teilnehmerin trägt [ihren] eigenen Karton.", "Taşınan kutu nesnedir. Eril iyelik artikeli Akkusativ’de ihren olur.", ["ihr", "ihrem", "ihres"]],
    ["kasus-e71f7l", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Das Produkt hat [ein technisches] Merkmal.", "Ürünün sahip olduğu özellik nesnedir. Nötr tekilde ein ek almaz, sıfat -es alır.", ["ein technischer", "einem technischen", "eines technischen"]],
    ["kasus-c39ohx", "Grammatik-8-1fn7jtq-mich-dich-sich", "Ich entschließe [mich] zur Teilnahme.", "Sich entschließen fiilinde ich için Akkusativ dönüşlü zamir mich kullanılır.", ["mir", "mein", "ich"]],
    ["kasus-1z05w1d", "Grammatik-9-w5o07a-frischer-kaffee-heissen-tee", "Wir unterstützen [regionale] Unternehmen.", "Desteklenen şirketler çoğul nesnedir. Artikelsiz çoğul Akkusativ’de sıfat -e alır.", ["regionalen", "regionaler", "regionalem"]],
    ["kasus-yuhpmy", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Die Mitarbeiterin nimmt [das] Signal auf.", "Kaydedilen sinyal doğrudan nesnedir. Nötr belirli artikel Akkusativ’de das olur.", ["dem", "der", "des"]],
    ["kasus-1musmkl", "Grammatik-6-pombvu-akkusativ", "Der Vortrag, [den] wir aufnehmen, ist verständlich.", "Kaydeden wir, kaydedilen ise sunumdur. Eril ilgi zamiri Akkusativ’de den olur.", ["der", "dem", "die"]],
    ["kasus-1sabele", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Ich brauche [einen zuverlässigen] Wecker.", "İhtiyaç duyulan saat eril nesnedir. Artikel einen olur, sıfat -en alır.", ["ein zuverlässiger", "einem zuverlässigen", "eines zuverlässigen"]],
    ["kasus-6onvc1", "Grammatik-6-1lmlg25-der-student-dem-studenten", "Ich verrate [den Gedanken] nicht.", "Açıklamadığım düşünce nesnedir. Gedanke eril bir isimdir ve Akkusativ’de Gedanken olur.", ["der Gedanke", "dem Gedanken", "des Gedankens"]],
  ],
  Dativ: [
    ["kasus-r2mo63", "Grammatik-6-pombvu-dativ", "Das ist der Mitarbeiter, [dem] wir vertrauen.", "Güvenilen kişiyi vertrauen fiili Dativ yapar. Eril tekil ilgi zamiri dem olur."],
    ["kasus-1qqwupb", "Grammatik-2-wn4xb4-von-dativ", "Der Karton von [meiner Mitarbeiterin] steht am Haupteingang.", "Kutunun sahibi von ile belirtilmiş. Von’dan sonra dişil iyelik artikeli meiner olur."],
    ["kasus-1cwudv8", "Grammatik-3-f80b8d-seit-an-in-vor-nach", "Nach [dem Gespräch] kommt der Teilnehmer vorbei.", "Görüşmeden sonraki zamanı belirten nach Dativ alır. Nötr isimle dem kullanılır."],
    ["kasus-19kck5n", "Grammatik-6-pombvu-dativ", "Die Teilnehmer, [denen] du begegnest, sind entspannt.", "Begegnen fiili karşılaşılan kişiyi Dativ yapar. Çoğul ilgi zamiri denen olur."],
    ["kasus-1xrytf6", "Grammatik-10-avfxo7-von-dativ", "Die Anleitung wird von [einem Mitarbeiter] erstellt.", "Edilgende işi yapan kişi von ile belirtilir. Ardından eril Dativ biçimi einem gelir."],
    ["kasus-1uqxvfe", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Ich widerspreche [dieser ungewöhnlichen Behauptung].", "Widersprechen fiili itiraz edilen ifadeyi Dativ yapar. Dişil tekilde dieser kullanılır."],
    ["kasus-155ts26", "Grammatik-6-pombvu-mit-der-auf-den", "Das ist die Teilnehmerin, mit [der] ich den Vortrag halte.", "İlgi zamirinin hâlini mit belirler. Dişil Dativ ilgi zamiri der olur."],
    ["kasus-120xwrs", "Grammatik-3-f80b8d-seit-an-in-vor-nach", "Vor [dem Vortrag] bin ich entspannt.", "Vor sunumdan önceki zamanı belirtiyor. Bu zamansal kullanım Dativ ister."],
    ["kasus-1c1jox7", "Grammatik-2-wn4xb4-von-dativ", "Die Anfragen von [den Teilnehmerinnen] werden besprochen.", "İsteklerin kimlerden geldiğini von bildiriyor. Çoğul Dativ artikeli den olur."],
    ["kasus-oabpfu", "Grammatik-10-avfxo7-von-dativ", "Das Resultat wird von [der Mitarbeiterin] überprüft.", "Kontrolü yapan kişi edilgende von ile belirtilmiş. Von’dan sonra die, der olur."],
    ["kasus-kac8dq", "Grammatik-6-pombvu-dativ", "Das ist die Leserin, [der] der Wecker gehört.", "Ait olma ilişkisinde sahip Dativ alır. Dişil tekil ilgi zamiri der olur.", ["die", "dem", "den"]],
    ["kasus-1ovfbgh", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Wir vertrauen [dem] zuverlässigen Mitarbeiter.", "Vertrauen fiili güvenilen kişiden Dativ ister. Eril belirli artikel dem olur.", ["der", "den", "des"]],
    ["kasus-mfrxr9", "Grammatik-3-f80b8d-seit-an-in-vor-nach", "Nach [einem] angenehmen Aufenthalt fahre ich heim.", "Nach zaman bildirirken Dativ alır. Aufenthalt eril tekil olduğu için artikel einem, sıfat angenehm ise angenehmen olur.", ["ein", "einen", "eines"]],
    ["kasus-1vx4g1f", "Grammatik-6-pombvu-mit-der-auf-den", "Das ist der Kuli, mit [dem] ich die Frage abschreibe.", "Araç bildiren mit Dativ alır. Kuli eril olduğu için ilgi zamiri dem olur.", ["den", "der", "das"]],
    ["kasus-1t8mshn", "Grammatik-2-wn4xb4-von-dativ", "Die Broschüre von [unserer] Organisation ist digital.", "Broşürün hangi kuruluşa ait olduğunu von bildirir. Dişil Dativ’de iyelik artikeli unserer olur.", ["unsere", "unseren", "unserem"]],
    ["kasus-1fpahbd", "Grammatik-10-avfxo7-von-dativ", "Das Produkt wird von [diesem] Unternehmen hergestellt.", "Üretici, edilgen cümlede von ile veriliyor. Nötr tekil Dativ’de diesem kullanılır.", ["dieses", "diesen", "dieser"]],
    ["kasus-79sfax", "Grammatik-9-w5o07a-mit-kaltem-wasser", "Mit [technischem] Verständnis kann ich das Ladekabel reparieren.", "Mit Dativ ister. Artikelsiz nötr isimde -em işaretini sıfat taşır.", ["technisches", "technischen", "technischer"]],
    ["kasus-jdtun8", "Grammatik-9-w5o07a-das-neue-gerat-dem-neuen-mitarbeiter", "Ich begegne [einer] engagierten Teilnehmerin.", "Begegnen karşılaşılan kişiyi Dativ yapar. Dişil tekil belirsiz artikel einer olur.", ["eine", "einem", "einen"]],
    ["kasus-jttp9u", "Grammatik-6-pombvu-dativ", "Der Teilnehmer, [dem] die Teilnehmerin widerspricht, ist überrascht.", "Widersprechen fiilinin muhatabı Dativ’dir. Eril tekil kişi için dem gerekir.", ["den", "der", "die"]],
    ["kasus-95tfqd", "Grammatik-3-f80b8d-seit-an-in-vor-nach", "Seit [diesem] Treffen bin ich entspannt.", "Seit başlangıç noktasını bildirir ve Dativ alır. Nötr Treffen ile diesem kullanılır.", ["dieses", "diesen", "dieser"]],
    ["kasus-72e3sk", "Grammatik-8-1fn7jtq-ich-wasche-mir-die-hande", "Ich mache [mir] Gedanken über die Lieferung.", "Düşünceleri belirten Gedanken sözcüğü doğrudan nesnedir. Sich Gedanken machen kalıbında ich için dönüşlü zamir bu yüzden mir olur.", ["mich", "ich", "mein"]],
    ["kasus-3m8ds5", "Grammatik-9-w5o07a-mit-kaltem-wasser", "Mit [regionalen] Produkten decken wir die Nachfrage.", "Mit çoğul Dativ alır. Artikelsiz sıfat -en alır, Produkte sözcüğüne de -n eklenir.", ["regionale", "regionaler", "regionalem"]],
    ["kasus-4q2eqj", "Grammatik-10-avfxo7-von-dativ", "Das Treffen wird von [den] Teilnehmern mitorganisiert.", "Edilgende von işi yapanları belirtir. Çoğul Dativ’de artikel den, isim Teilnehmern olur.", ["die", "der", "dem"]],
    ["kasus-btbbrr", "Grammatik-6-pombvu-mit-der-auf-den", "Das ist die Mitarbeiterin, bei [der] ich mich erkundige.", "Bei Dativ alır. Soru sorduğum kişi dişil tekil olduğu için der gerekir.", ["die", "den", "dem"]],
    ["kasus-khgoja", "Grammatik-3-f80b8d-seit-an-in-vor-nach", "Vor [der] Lieferung überprüfen wir das Produkt.", "Teslimattan önceki zamanı anlatan vor Dativ ister. Dişil Lieferung ile der kullanılır.", ["die", "den", "des"]],
  ],
  Genitiv: [
    ["kasus-e3cqk1", "Grammatik-2-wn4xb4-des-e-s", "Der Knopf [des Kopfhörers] ist sichtbar.", "Düğmenin hangi eşyaya ait olduğunu tamlayan gösterir. Eril Genitiv’de des ve isimde -s bulunur."],
    ["kasus-1k4ici3", "Grammatik-2-wn4xb4-der-tasche-der-gerate", "Die Herkunft [der Produkte] wird überprüft.", "Kökenin hangi ürünlere ait olduğu soruluyor. Çoğul tamlayan Genitiv’de der alır."],
    ["kasus-r0khh0", "Grammatik-2-1x9u86d-wegen", "Wegen [des Konflikts] schweigt der Teilnehmer.", "Susmanın nedenini wegen bildiriyor. Bu cümlede des ve -s Genitiv’i gösterir."],
    ["kasus-12yqny7", "Grammatik-2-1x9u86d-trotz", "Trotz [des angenehmen Aufenthalts] ist die Mitarbeiterin erschöpft.", "Konaklama hoş geçtiği hâlde çalışan yorgun. Bu karşıtlığı bildiren trotz burada Genitiv ile kullanılmıştır. Des ve Aufenthalts üzerindeki -s Genitiv işaretleridir."],
    ["kasus-1tllj6j", "Grammatik-3-f80b8d-wahrend-innerhalb-ausserhalb", "Während [des Vortrags] wird das Infoblatt verteilt.", "Während burada bir isim grubunu yönetiyor. Sunum süresince anlamında des Vortrags Genitiv olur."],
    ["kasus-1z70vv", "Grammatik-2-wn4xb4-des-e-s", "Die Wirkung [des Signals] ist sichtbar.", "Hangi sinyalin etkisi olduğu belirtiliyor. Nötr Genitiv’de des ve isimde -s gerekir."],
    ["kasus-1gq7236", "Grammatik-2-wn4xb4-der-tasche-der-gerate", "Die Aufmerksamkeit [der Leserin] wächst.", "Dikkatin kime ait olduğunu belirten die Leserin, Genitiv’de der Leserin olur."],
    ["kasus-1qt6dmt", "Grammatik-2-wn4xb4-des-e-s", "Die Ursache [dieses Missverständnisses] ist unverständlich.", "Hangi yanlış anlamanın nedeni olduğu belirtiliyor. Nötr Genitiv’de dieses kullanılır. Missverständnis sözcüğü bu hâlde Missverständnisses olur."],
    ["kasus-1v31htg", "Grammatik-3-f80b8d-wahrend-innerhalb-ausserhalb", "Innerhalb [des Unternehmens] wird diese Vorschrift angewendet.", "İşletmenin sınırları içini belirten innerhalb burada Genitiv ile kullanılmıştır."],
    ["kasus-1dnd9o4", "Grammatik-2-wn4xb4-der-tasche-der-gerate", "Der Einfluss [der regionalen Unternehmen] wächst.", "Etkiyi hangi şirketlerin yarattığı belirtiliyor. Çoğul tamlayan der alır, sıfat -en ile biter."],
    ["kasus-8zrhyh", "Grammatik-2-wn4xb4-des-e-s", "Die Planung [des] Transports ist geregelt.", "Taşımanın planlaması bir isim tamlamasıdır. Eril Genitiv artikeli des olur, Transport -s alır.", ["der", "dem", "den"]],
    ["kasus-ddtqaq", "Grammatik-2-wn4xb4-der-tasche-der-gerate", "Die Kritik [der] Teilnehmerin ist gerecht.", "Eleştirinin kime ait olduğunu tamlayan gösterir. Dişil tekil Genitiv artikeli der olur.", ["die", "dem", "den"]],
    ["kasus-1khcajw", "Grammatik-2-1x9u86d-wegen", "Wegen [eines technischen] Versehens wird die Lieferung gestoppt.", "Durmanın nedenini wegen bildiriyor. Nötr Genitiv’de eines, sıfatta -en ve isimde -s gerekir.", ["ein technisches", "einem technischen", "einen technischen"]],
    ["kasus-17o8gdi", "Grammatik-2-1x9u86d-trotz", "Trotz [des] Rabatts ist der Bedarf begrenzt.", "“Rağmen” anlamına gelen trotz burada Genitiv alır. Eril Rabatt için des gerekir.", ["der", "dem", "den"]],
    ["kasus-12zrt2h", "Grammatik-2-wn4xb4-der-tasche-der-gerate", "Die Fragen [unserer] Teilnehmerinnen werden besprochen.", "Soruların kime ait olduğu belirtiliyor. Çoğul tamlayanda iyelik artikeli unserer olur.", ["unsere", "unserem", "unseren"]],
    ["kasus-1ghpe3l", "Grammatik-2-wn4xb4-des-e-s", "Der Zweck [dieses] Treffens ist die Planung.", "Hangi buluşmanın amacı? Nötr Genitiv’de dieses, isimde -s kullanılır.", ["diesem", "diesen", "dieser"]],
    ["kasus-v1ukjv", "Grammatik-3-f80b8d-wahrend-innerhalb-ausserhalb", "Während [des] Aufenthalts erholt sie sich.", "Süreyi bildiren während burada bir isim grubunu yönetir. Eril Genitiv artikeli des gerekir.", ["den", "dem", "der"]],
    ["kasus-17ta7hs", "Grammatik-2-wn4xb4-des-e-s", "Die Nutzung [meines] Terminkalenders ist angenehm.", "Ajandanın kullanımı bir isim tamlamasıdır. Eril Genitiv’de iyelik artikeli meines olur.", ["mein", "meinem", "meinen"]],
    ["kasus-1bcd69x", "Grammatik-2-wn4xb4-der-tasche-der-gerate", "Die Lieferung [der] regionalen Produkte ist gesichert.", "Hangi ürünlerin teslimatı? Çoğul tamlayan der alır, sıfat -en ile biter.", ["die", "den", "dem"]],
    ["kasus-1cqolxt", "Grammatik-2-wn4xb4-des-e-s", "Die Wirkung [eines] Wortes ist ungewöhnlich.", "Sözcüğün etkisi bir isim tamlamasıdır. Nötr Genitiv’de eines ve isimde -(e)s kullanılır.", ["ein", "einem", "einen"]],
    ["kasus-8jsrna", "Grammatik-2-wn4xb4-der-tasche-der-gerate", "Die Wirkung [dieser] Maßnahme ist sichtbar.", "Hangi önlemin etkisi? Dişil isim Genitiv’de dieser alır ve isme ek gelmez.", ["diese", "diesem", "diesen"]],
    ["kasus-1lxe8k5", "Grammatik-3-f80b8d-wahrend-innerhalb-ausserhalb", "Außerhalb [des] Stadtteils liegt der Hauptbahnhof.", "Bölgenin dışını belirten außerhalb burada Genitiv alır. Eril tekilde des ve isimde -s kullanılır.", ["dem", "den", "der"]],
    ["kasus-1itpf5q", "Grammatik-2-wn4xb4-des-e-s", "Das Resultat [meines] Vortrags ist sichtbar.", "Sunumun sonucu bir isim tamlamasıdır. Eril Genitiv’de meines ve isimde -s gerekir.", ["mein", "meinen", "meinem"]],
    ["kasus-bimmo9", "Grammatik-2-wn4xb4-der-tasche-der-gerate", "Die Analyse [der] Mitarbeiterinnen enthält das Resultat.", "Analizi yapan çalışanlar bir isim tamlayanıyla belirtiliyor. Çoğul Genitiv artikeli der olur.", ["die", "den", "dem"]],
    ["kasus-2nw1lm", "Grammatik-2-1x9u86d-trotz", "Trotz [dieses] Konflikts wird das Treffen finanziert.", "“Rağmen” anlamındaki trotz bir isim grubunu yönetir. Konflikts biçimi Genitiv’dir, işaret artikeli dieses olur.", ["diesem", "diesen", "dieser"]],
  ],
};

function addKasusPractice() {
  const cases = Object.keys(kasusQuestions);
  for (const [kasus, questions] of Object.entries(kasusQuestions)) {
    for (const [id, source, sentence, reason, distractors] of questions) {
      const phrase = sentence.match(/\[([^\]]+)\]/u)[1];
      const full = sentence.replace("[" + phrase + "]", phrase);
      const answer = distractors ? phrase : kasus;
      const task = {
        topic: kasusTopic.title,
        kasusSource: source,
        prompt: distractors ? sentence.replace("[" + phrase + "]", "___") : full,
        fields: [field(distractors ? "Boşluğa hangi biçim gelir?" : "„" + phrase + "“ hangi Kasus’ta?", answer)],
        options: distractors ? shuffledWords([answer, ...distractors]) : cases,
        explanation: "Doğru cevap: " + answer + (distractors ? " (" + kasus + "). " + full : ".") + " " + reason
      };
      addCourseTask(kasusTopic, task, id);
    }
  }
}
