"use strict";

const contrastMiddle = [
  {
    key: "wunsch-und-wirklichkeit",
    chapter: 4, de: "Wirklichkeit, Wunsch und Bedingung", tr: "Gerçek durum, istek ve varsayımı ayırt et.",
    families: ["Grammatik-4-1bzzjcq", "Grammatik-4-waxon3"],
    items: [
      ["Am Empfang werden die Schlüssel ausgegeben. Die Mitarbeiterin prüft eine Tatsache: „[Haben] Sie Ihre Personalnummer dabei?“ (haben / hätten)", "Görevli mevcut durumu öğreniyor. Personalnummer’in şu anda yanında olup olmadığını haben ile sorar."],
      ["Vor der Sitzung sagt Tim: „Ich habe heute wirklich nur zehn Minuten. Wenn ich eine ganze Stunde [hätte], würde ich beim Aufbau helfen.“ (habe / hätte)", "Tim'in bir saati yok. Koşul, gerçeğin tersini kurduğu için hätte gerekir."],
      ["Eine Kollegin ruft wegen der Kopien an. Sie fragt ausdrücklich nach gestern: „[Konntest] du die Unterlagen gestern noch drucken?“ (konntest / könntest)", "Dünkü işi yapabildin mi sorusu geçmiş zamandadır. Könntest du bugün yöneltilen bir rica olabilirdi."],
      ["Die gleichen Unterlagen liegen noch im Drucker. Du möchtest deine Kollegin jetzt um einen Gefallen bitten: „[Könntest] du sie bitte mitbringen?“ (konntest / könntest)", "Konuşan, geçmişte ne olduğunu sormuyor. Şu an için kibar rica könntest ile kurulur."],
      ["Heute ist der Besprechungsraum frei. Er wird sofort gebucht. „Gut, dass der Raum frei [ist]!“ (ist / wäre)", "Odanın boş olduğu doğrulanmış. Gerçek durumu bildiren dass cümlesinde ist kullanılır."],
      ["Die Buchungen sind voll. „Wenn doch noch ein Raum frei [wäre]! Dann müssten wir nicht ins Café.“ (ist / wäre / hätte)", "Boş bir oda olması isteniyor. Frei sein yapısı gerçekleşmemiş dilekte wäre olur."],
      ["Samir hat keinen Führerschein. Stell dir vor, er hätte einen. Wähle zwischen fährt und würde fahren und setze das Verb richtig ein: „Dann [würde er selbst zum Lager fahren].“ (er / selbst / zum Lager / fahren)", "Olası sonuç, gerçekleşmemiş bir koşula bağlı. Dann başta olduğunda würde hemen ardından gelir ve fahren sonda kalır."],
      ["Die Chefin braucht für die Abrechnung ein Gerät und äußert einen Wunsch: „Ich [hätte] gern einen zweiten Bildschirm.“ (wäre / hätte)", "İstenen şey bir nesnedir. Einen zweiten Bildschirm haben ilişkisinden hätte gern çıkar."],
      ["Auf dem tatsächlichen Dienstplan stehen morgen zwei Kolleginnen im Lager. Die mögliche Änderung lautet: „[Wenn beide im Büro wären|Wenn die beiden im Büro wären], könnten wir die Anrufe besser verteilen.“ (beide / im Büro sein)", "Dienstplan’da depodalar. Karşıt varsayımda iki kişi için wären kullanılır ve çekimli fiil wenn cümlesinin sonuna gider."]
    ]
  },
  {
    key: "worauf-wir-uns-beziehen",
    chapter: 4, de: "Präpositionen mit Pronomen und Nebensätzen", tr: "Kişiye, bir şeye, kesin bilgiye veya açık soruya gönderme yap.",
    families: ["Grammatik-4-ubsnnl", "Grammatik-4-3vdbnq"],
    items: [
      ["Seda antwortet auf die Frage „Auf wen wartet ihr?“ – „Auf Frau Beck. Wir warten schon seit acht Uhr [auf sie].“ Ersetze den Namen durch ein Pronomen.", "Warten auf Akkusativ alır. Beklenen kişi Frau Beck olduğu için auf sie kullanılır."],
      ["„Worauf wartet ihr?“ – „Auf den Bescheid. Wir warten schon seit drei Tagen [darauf].“ Antworte mit einem einzigen Wort.", "Burada bir bildirim bekleniyor. Kişi dışındaki bir şeye gönderme yapan da ve ünlüyle başlayan auf arasına r girer."],
      ["„Hast du von den beiden neuen Kollegen gehört?“ – „Ja, [von ihnen] habe ich schon gehört, aber kennengelernt habe ich sie noch nicht.“ Ersetze die Kollegen.", "Kollegen çoğul kişilerdir. Von Dativ ister ve çoğul zamir ihnen olur."],
      ["„Wusstest du von der neuen Regel?“ – „Nein, [davon] habe ich bisher nichts gehört.“ Verwende einen kurzen Rückverweis.", "Sözü edilen şey bir kuraldır. Von edatı korunur ve davon biçiminde birleşir."],
      ["Die E-Mail bestätigt die Entscheidung bereits. „Wir freuen uns darüber, [dass] unser Vorschlag angenommen wurde.“ (dass / ob)", "Karar e-postayla doğrulanmış. Sevincin nedeni kesin bir bilgi olarak dass ile aktarılır."],
      ["Der Vorstand berät erst morgen. „Wir sprechen heute darüber, [ob] unser Vorschlag überhaupt eine Chance hat.“ (dass / ob)", "Şansın olup olmadığı henüz cevapsız. Dolaylı evet-hayır sorusunda ob gerekir."],
      ["Paula hat am Donnerstag selbst Dienst. Sie darf früher gehen. Bilde den kürzeren Satz ohne zweites Subjekt: „Paula freut sich [darüber, früher gehen zu dürfen].“ (sich freuen über / früher gehen dürfen)", "Sevinen ve çıkacak olan kişi aynı. İkinci özneyi yinelemeden darüber ve mastar grubu kullanılır. Modal fiilde zu, dürfen önüne gelir."],
      ["Paula bleibt im Büro. Ihr Sohn darf bereits nach Hause gehen. Ergänze die ganze Mitteilung: „Paula freut sich [darüber, dass ihr Sohn bereits nach Hause gehen darf|darüber, dass ihr Sohn schon nach Hause gehen darf].“ (sich freuen über / ihr Sohn / bereits nach Hause gehen dürfen)", "Sevinen Paula, eve gidecek kişi oğlu. Ayrı özne gerektiği için dass cümlesi kurulur ve darf sona gider."],
      ["Die Finanzierung ist offen. Gib die offene Frage „Zahlt die Stadt?“ vollständig wieder: „Die Sanierung hängt [davon ab, ob die Stadt zahlt].“ (abhängen von)", "Abhängen von yapısı davon ab verir. Belediyenin ödeyip ödemeyeceğini ob cümlesine çeviririz."],
      ["Die Anleitung ist unverständlich. „Können wir morgen [darüber] sprechen?“ Ein Wort statt über die Anleitung.", "Üzerinde konuşulan şey bir talimat. Sprechen über ile darüber gerekir. Darüber, bir muhatabı belirtmez."],
      ["Die Kollegin hat die Anleitung geschrieben. „Kann ich morgen [mit ihr] sprechen?“ Ersetze die Kollegin und nenne sie als Gesprächspartnerin.", "Bu kez meselenin kendisi yerine muhatap soruluyor. Sprechen mit ve dişil Dativ zamiri mit ihr olur."]
    ]
  },
  {
    key: "produkte-im-vergleich",
    chapter: 5, de: "Vergleich, Höchstwert und Menge", tr: "İki şeyi karşılaştır, en uç değeri veya miktar farkını belirt.",
    families: ["Grammatik-5-11prrly"],
    items: [
      ["Die bisherige Heizung verbraucht 800 Einheiten, das neue Modell 650. Das ist eine [sparsamere] Heizung als die bisherige. (sparsam)", "İki cihazın göreli özelliği karşılaştırılıyor. Als karşılaştırmayı gösterir. Sparsamer kökü dişil isimle eine sparsamere Heizung olur."],
      ["Von allen zehn Wohnungen hat diese die niedrigsten Heizkosten. Unter allen Angeboten ist sie die [günstigste] Wohnung beim Heizen. (günstig)", "On konutun tümünde en düşük değere sahip. Bu nedenle en üstün derece ve die ile -e eki gerekir."],
      ["Wir hatten zwölf Kisten, jetzt sind noch fünf da. Im Lager stehen jetzt [weniger] Kisten. (mehr / weniger)", "Karşılaştırılan şey kasaların adedi. Sayı azaldığı için çekim eki almayan weniger kullanılır."],
      ["Der Transporter war schon voll. Trotzdem müssen heute sieben zusätzliche Pakete mit. Heute haben wir [mehr] Pakete zu liefern als sonst. (mehr / größer)", "Eklenen yedi paket sayıyı artırır. Mehr miktarı anlatır. Größer tek tek paketlerin boyutunu karşılaştırırdı."],
      ["Die Kiste links ist 30 Zentimeter breit, die rechts 50. Ermittle die Breite, nicht die Anzahl: Der Drucker passt nur in die [breitere] Kiste. (breit)", "Genişlik iki nesne arasında karşılaştırılıyor. Dişil Akkusativ olan die Kiste önünde breitere gelir."],
      ["Im Team schaffen drei Drucker 20, 35 und 50 Seiten pro Minute. Für den Auftrag arbeiten wir mit dem [schnellsten] Drucker von allen. (schnell)", "Üç cihazın en hızlısı seçiliyor. Mit dem sonrasında sıfatın sonu -en olur."],
      ["Die alte Leitung ist zehn Meter lang, die neue nur fünf. Für den neuen Standort reicht ein [kürzeres] Kabel als bisher. (kurz)", "İki uzunluk arasında fark var. Ein Kabel nötr olduğu için Komparativ kürzer, -es alır."],
      ["Ein Katalog nennt zwölf Stühle. Für unseren sehr kleinen Raum suchen wir den [schmalsten] Stuhl im gesamten Katalog. (schmal)", "Bütün katalog içinde tek bir uç değer aranıyor. Eril Akkusativ den Stuhl ile schmalsten kullanılır."]
    ]
  },
  {
    key: "gruende-und-ziele",
    chapter: 5, de: "Grund und Absicht", tr: "Nedeni ve amacı ayır, eylemi kimin yaptığını takip et.",
    families: ["Grammatik-5-hes9b"],
    items: [
      ["Die Besucher kennen den Weg nicht. Das ist der Grund für ihren Anruf: Sie rufen an, [weil sie den Weg nicht kennen|da sie den Weg nicht kennen]. (sie / den Weg nicht kennen)", "Burada aramanın mevcut sebebi veriliyor. Weil ve da bu gerçek durumu aktarabilir."],
      ["Das Büro nennt den Besuchern den Treffpunkt. Sie sollen ohne Umwege dorthin kommen. Das Büro nennt ihnen den Treffpunkt, [damit sie ohne Umwege dorthin kommen|damit sie ohne Umwege dorthin kommen können].", "Bilgiyi büro veriyor, hedeflenen hareketi ziyaretçiler yapıyor. Ayrı özneye yer veren damit kullanılır."],
      ["Tom nutzt die Mittagspause für die Abholung seines Passes. Sage sein Ziel: Er geht zum Amt, [um seinen Pass abzuholen|damit er seinen Pass abholen kann|damit er seinen Pass abholt]. (seinen Pass / abholen)", "Giden de pasaportu alacak olan da Tom. Ortak özne um … zu grubuna izin verir. Aynı özneyle kurulmuş bir damit cümlesi de mümkündür."],
      ["Das Fahrradlicht funktioniert schon seit gestern nicht. Jana schiebt ihr Rad, [weil das Licht nicht funktioniert|da das Licht nicht funktioniert]. (das Licht / nicht funktionieren)", "Arızalı ışık mevcut bir durum ve yürümenin sebebi. Amaç bağlacı, ışığın çalışmamasını istenen sonuç gibi gösterirdi."],
      ["Die Lehrerin macht das Fenster zu. Der Lärm soll die Klasse bei der Aufnahme nicht stören. Sie schließt das Fenster, [damit der Lärm die Klasse nicht stört]. (der Lärm / die Klasse nicht stören)", "Pencereyi kapatan öğretmen, yan cümlenin öznesi ise gürültü. Olumsuz amaç damit ve sonda stört ile kurulur."],
      ["Der Fahrer hält an der nächsten Tankstelle. Er will den Luftdruck prüfen. Ergänze den Zweck: Er hält an, [um den Luftdruck zu prüfen|damit er den Luftdruck prüfen kann|damit er den Luftdruck prüft].", "Her iki eylemi sürücü yaptığı için um … zu en kısa biçimdir. Er öznesiyle kurulan damit cümlesi de aynı amacı verir."],
      ["Der Hof muss um sieben frei sein. Die Hausmeisterin schreibt an die Nachbarn, [damit sie ihre Autos rechtzeitig wegfahren|damit die Nachbarn ihre Autos rechtzeitig wegfahren]. (die Nachbarn / ihre Autos rechtzeitig wegfahren)", "Yazan kişi ile arabaları çıkaracak kişiler farklı. Damit cümlesi yapan kişiyi açıkça belirtir. Ayrılabilir wegfahren sonda birleşir."],
      ["Der Paketbote klingelt. Er möchte selbst nicht warten, bis jemand zufällig herauskommt. Ergänze sein Ziel mit dem kürzeren Satz ohne zweites Subjekt: Er klingelt, [um nicht länger warten zu müssen]. (nicht länger / warten müssen)", "Beklemek zorunda kalmak istemeyen de zile basan da kurye. Ortak özne ile um … zu mümkündür ve zu, modal mastar müssen önüne gelir."]
    ]
  },
  {
    key: "termine-und-erwartungen",
    chapter: 6, de: "Termin, Absicht und Vermutung", tr: "Kesin randevuyu, kişisel niyeti ve tahmini birbirinden ayır.",
    families: ["Grammatik-6-4ckpu8"],
    items: [
      ["Auf dem Ticket steht eine feste Abfahrt. Du liest sie deinem Freund vor: „Unser Zug [fährt morgen um 7.12 Uhr].“ (fährt morgen um 7.12 Uhr / möchte morgen um 7.12 Uhr fahren)", "Bilet kesin tarifeyi bildirir. Zamanı morgen belirttiği için Präsens yeterli. Möchte bir isteği anlatırdı."],
      ["Noch gibt es weder Karten noch einen Plan. Ela spricht von einem persönlichen Wunsch: „Ich [möchte] einmal das Polarlicht sehen.“ (möchte / werde bestimmt)", "Ela bir geziyi kesin olarak duyurmuyor. Möchte kişisel dileği, werde bestimmt ise güçlü bir gelecek iddiasını ifade eder."],
      ["Die WG hat abgestimmt. Alle sind sich über ihr Ziel einig: „Wir [wollen] die Wohnung selbst streichen.“ Wähle zwischen wollen und sollen. Es gibt keinen Auftrag von außen.", "Karar gruba ait. Wollen niyeti bildirir. Sollen dışarıdan gelen bir beklentiyi aktarırdı."],
      ["Laut Wetterbericht ist es noch unsicher: „Vermutlich [wird] der erste Schnee am Wochenende fallen.“ (wird / will)", "Kar, niyet sahibi bir özne olamaz. Wird … fallen, vermutlich ile birlikte bir tahmin verir."],
      ["Die Renovierung ist erst ein Vorhaben und noch nicht vereinbart. Setze den Satzanfang „Ich habe vor“ fort: [das Bad im Frühling zu renovieren|im Frühling das Bad zu renovieren]. (das Bad / im Frühling / renovieren)", "Vorhaben planı zu + mastar ile kurar. Wollen ise ardından zu almayan mastar isterdi."],
      ["Die Lehrerin fragt nicht nach dem späteren Berufswunsch, sondern nach dem tatsächlichen Ort des morgigen Praktikums. Wähle eine Frage: „Wo [arbeitest du morgen|wirst du morgen arbeiten]?“ (arbeiten / du / morgen)", "Gerçekleşecek iş için hem zaman ifadeli Präsens hem Futur I mümkündür. Möchtest du arbeiten, öğrencinin tercihini sorardı."],
      ["Das Kind sagt, was es sich wünscht. Seine Mutter gibt keine Vorhersage, sondern diesen Wunsch wieder: „Mila [möchte Tierärztin werden|will Tierärztin werden].“ (Tierärztin / werden, Wunsch oder Berufsziel)", "Buradaki werden meslek edinmek anlamında asıl fiildir. Möchte bir dilek, will daha kararlı bir hedef bildirir. İkisi de çocuğun isteğini aktarabilir."],
      ["Die Uhrzeit wurde gerade bestätigt. Gib nur den Termin, ohne einen Wunsch zu äußern: „Am Freitag [findet die Übergabe um zehn Uhr statt|wird die Übergabe um zehn Uhr stattfinden].“ (die Übergabe / um zehn Uhr / stattfinden)", "Sabit bir tarih çoğunlukla Präsens ile söylenir. Futur I de aynı olayı geleceğe yerleştirebilir. Stattfinden çekildiğinde önek sonda ayrılır."],
      ["Tim sagt den Nachbarn verbindlich zu, sich um die Pflanzen zu kümmern. Wähle das passende Ende: „Keine Sorge, ich [werde sie jeden Abend gießen].“ (werde sie jeden Abend gießen / möchte sie vielleicht gießen)", "Bir söz verme bağlamında werde … gießen güvence verir. Möchte … vielleicht niyeti belirsiz bırakır."]
    ]
  },
  {
    key: "personen-im-bericht",
    chapter: 6, de: "Starke und schwache Nomen", tr: "İsmin cümledeki görevine ve çekim türüne göre eki seç.",
    families: ["Grammatik-6-1lmlg25"],
    items: [
      ["Der [Journalist] bittet um ein Interview und schaltet sein Mikrofon ein. (Journalist, eine Person)", "Eylemleri yapan kişi özne. Zayıf çekimli isim Nominativ tekilde -en almaz."],
      ["Diesmal stellt die Direktorin die Fragen. Sie befragt den [Journalisten] zu seinem Beruf. (Journalist, dieselbe einzelne Person)", "Gazeteci bu kez soruları yönelten özne değil, befragen fiilinin nesnesi. Akkusativ tekilde -en gerekir."],
      ["Vor der Sitzung gibt die Sekretärin einem [Kollegen] den Schlüssel. (Kollege)", "Anahtarın verildiği kişi Dativ. Sonu -e ile biten bu zayıf isme -n gelir."],
      ["Ein Besucher hilft dem [Lehrer] beim Tragen. Wähle die Form von Lehrer für eine Person.", "Dem Dativ’i gösterir fakat her eril isim n-Deklination almaz. Lehrer tekilde aynı kalır."],
      ["Auf zwei Kärtchen stehen Zahlen. „Bitte schreiben Sie auch Ihren [Namen] auf eines der Kärtchen.“ (Name, Singular)", "Yazılacak şey Akkusativ nesnedir. Der Name burada den Namen olur. Genitiv biçimi Namens yalnız sahiplik gibi yapılarda kullanılır."],
      ["Die Moderatorin erklärt die Herkunft des [Namens] der neuen Gruppe. (Name, Singular)", "Des burada Genitiv'i gösteriyor. Name bu hâlde yalnız -n ile bitmez, Namens olur."],
      ["Die Redakteurin begrüßt einen [Herrn], der auf seinen Termin wartet. (Herr, eine Person)", "Einen eril Akkusativ tekildir. Herr bu durumda Herrn olur. Herren biçimi çoğulda kullanılır."],
      ["Die zweite Zeile auf dem Formular ist leer. „Wie lautet der [Name] der Ansprechperson?“ (Name)", "Lauten fiilinin öznesi der Name'dir. Der Ansprechperson grubu öznenin kime ait olduğunu belirtir ve Name'ye ek getirmez."],
      ["Der Bericht enthält die Aussage eines [Zeugen]. (Zeuge, eine Person)", "Eines Genitiv tekildir. Zeuge zayıf çekilir ve Zeugen olur. Düzenli eril isimler gibi -s almaz."]
    ]
  },
  {
    key: "wer-wem-was",
    chapter: 6, de: "Relativpronomen im Kontext", tr: "İlgi cümlesinde özne, nesne, dolaylı nesne ve edatı ayırt et.",
    families: ["Grammatik-6-pombvu"],
    items: [
      ["Das ist der Sanitäter, [der] das Kind beruhigt hat. Setze das Relativpronomen ein. Wer hat das Kind beruhigt? Der Sanitäter.", "Sağlık görevlisi ilgi cümlesindeki eylemi yapıyor. Eril tekil özne der olur."],
      ["Das ist der Sanitäter, [den] das Kind gleich wiedererkannt hat. Das Kind kennt ihn vom letzten Besuch.", "Bu kez tanıyan özne çocuk, tanınan kişi sağlık görevlisi. Eril Akkusativ zamiri den gerekir."],
      ["Das ist der Sanitäter, [dem] das Kind für seine Hilfe gedankt hat. Wähle die Form im Relativsatz.", "Danken fiili yardımı yapan kişiyi Dativ ile alır. Aynı öncül burada dem olur."],
      ["Schräg gegenüber wohnt die Redakteurin, [mit der] Leo das Interview vorbereitet hat. Die beiden haben zusammengearbeitet. Wähle mit oder über und ergänze das Pronomen.", "Birlikte çalışılan kişi için mit gerekir. Edat dişil Dativ ile mit der grubunu kurar."],
      ["Die Kartons, [die] im Flur stehen, gehören der Theatergruppe. Ergänze das Relativpronomen.", "Kutular, stehen fiilinin çoğul öznesidir. Burada die gerekir. Denen çoğul Dativ için kullanılır."],
      ["Die Leute, [denen] wir die Kartons geliehen haben, kommen am Montag zurück. Wir haben die Kartons diesen Leuten geliehen.", "Ödünç verilen nesne kutular, onları alan kişiler Dativ'dir. Çoğul Dativ ilgi zamiri denen olur."],
      ["Der Stift, [mit dem] ich die Quittung unterschrieben habe, liegt am Empfang. Wähle mit oder von und ergänze das Pronomen.", "Kalem imzalamaya yarayan araçtır. Mit edatının istediği Dativ ve eril Stift birleşince mit dem kullanılır."],
      ["Die Studentin, [für die] wir einen Platz freihalten, kommt mit dem nächsten Bus. Wähle für oder zu und ergänze das Pronomen.", "Für Akkusativ ister. Dişil tekil için für die olur. Für der biçimi kullanılmaz."],
      ["Wir suchen das Fenster, [durch das] die Katze ins Haus gekommen ist. Ergänze die Präposition für den Weg durch eine Öffnung und das Relativpronomen.", "Geçilen açıklık için durch gerekir. Nötr Akkusativ zamiri das olduğundan tüm grup durch das olur."],
      ["Den Handwerker, [der] gestern hier war, rufe ich noch einmal an. Achte auf die Aufgabe des Relativpronomens im Nebensatz.", "Den Handwerker ana cümlenin nesnesi. İlgi cümlesinde ise burada bulunan kişi özne olduğu için der seçilir."]
    ]
  }
];
