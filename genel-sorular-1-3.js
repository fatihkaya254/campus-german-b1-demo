"use strict";

const examEarly = [
  {
    chapter: 1,
    grammar: [
      ["Grammatik-1-zpaluq",
        "Mara bleibt in Kiel. Ihr Bruder soll sie in Lübeck vertreten. Auf welche Zusage hofft Mara? Sie hofft, [dass ihr Bruder nach Lübeck fährt].",
        "Umut eden Mara, yolculuğa çıkacak kişi ise kardeşi. İkinci özneyi dass ile kurulan cümlede belirtiriz. Çekimli fährt sona gelir.",
        ["selbst nach Lübeck zu fahren", "dass ihr Bruder nach Lübeck fährt", "dass ihr Bruder in Kiel bleibt"]],
      ["Grammatik-1-1j4lsga",
        "Der Fahrkartenautomat nimmt nur Münzen. Du hast nur einen Geldschein. Jemand fragt, warum du am Schalter anstehst. Was antwortest du? „[Weil ich am Automaten nicht bezahlen kann].“",
        "Sana sıraya girme nedenin soruluyor. Weil ile başlayan cevapta çekimli kann en sonda, bezahlen hemen önünde yer alır.",
        ["Nachdem ich am Automaten bezahlt habe", "Obwohl ich am Automaten bezahlen kann", "Weil ich am Automaten nicht bezahlen kann"]],
      ["Grammatik-1-jqcyob",
        "Sven hat Höhenangst. Niemand hätte gedacht, dass er mitfahren würde. Er steigt in die Seilbahn, [obwohl] er Höhenangst hat.",
        "Yükseklik korkusu teleferiğe binmesine engel olabilirdi. Beklenmedik kararı korkusuyla obwohl bağlar.",
        ["obwohl", "weil", "sobald"]],
      ["Grammatik-1-zpaluq",
        "Rita packt für die Reise und erinnert ihren Sohn an den Wecker. Ergänze mit «deinen Wecker / einpacken». „Vergiss nicht, [deinen Wecker einzupacken]!“",
        "Vergiss nicht kalıbı hatırlatılan eylemi mastarla alır. Ayrılabilir einpacken fiilinde zu, ein ile packen arasındadır.", null],
      ["Grammatik-1-1j4lsga",
        "Der Lift funktioniert nicht. Nur deshalb nimmt Ada die Treppe. Ergänze den ganzen Nebensatz mit «der Lift / kaputt / sein» im Präsens. Ada nimmt die Treppe, [weil der Lift kaputt ist|da der Lift kaputt ist].",
        "Asansörün arızası Ada’nın kararının nedeni. Hem weil hem da bu nedeni bildirebilir. İkisinde de ist yan cümlenin sonuna gider.", null],
      ["Grammatik-1-jqcyob",
        "Die Eintrittskarte war teuer. Trotzdem kaufte Niko sie. Ergänze einen Nebensatz mit «die Karte / teuer / sein» im Präteritum. Niko kaufte sie, [obwohl die Karte teuer war|obgleich die Karte teuer war|obschon die Karte teuer war].",
        "Yüksek fiyatın Niko’yu vazgeçirmesi beklenirdi. Obwohl die Karte teuer war bu karşıtlığı bildirir. Obgleich ve obschon da aynı anlamı verir.", null]
    ],
    phrases: [
      ["eine-reise-planen", "İki arkadaşın bir gece treni için yer ayırtacak. Sana «Gang oder Fenster?» diye soruyorlar. Manzarayı izlemek için cam kenarını istiyorsun.",
        ["Welche Plätze sind euch lieber?", "Ich hätte gern einen Fensterplatz.", "Sind die Gangplätze schon ausgebucht?"], 1,
        "Sana kendi koltuk tercihin soruldu. Ich hätte gern ile istediğin yeri açıkça söylersin."],
      ["eine-reise-planen", "Ortak gezi için rehberli tur alacaksınız. Saat üçteki tura karar verdiniz. Rehberle telefondasın, yalnızca grubun nerede buluşacağını öğrenmen gerekiyor.",
        ["Wie lange dauert der Rundgang um drei?", "Hätten Sie auch noch einen früheren Termin?", "Wo ist der Treffpunkt für die Führung um drei?"], 2,
        "Saat zaten kararlaştırıldı. Wo ist der Treffpunkt sorusu buluşulacak yeri netleştirir."],
      ["eine-reise-planen", "Hafta sonu için iki rota buldun. Birinde göl çevresinde bisiklete biniliyor, diğerinde ormanda yürünüyor. Karar vermeden önce arkadaşının hangisini istediğini öğren.",
        ["Was würdest du lieber machen, am See radeln oder im Wald wandern?", "Am See zu radeln gefällt mir besser als die Wanderung.", "Dann reserviere ich für uns zwei Fahrräder am See."], 0,
        "Würdest du lieber … diye sorduğunda seçimi arkadaşına bırakırsın. Kendi tercihini açıklamak veya rezervasyon yapmak onun seçimini öğrenmeyi sağlamaz."]
    ]
  },
  {
    chapter: 2,
    grammar: [
      ["Grammatik-2-1axnvmz",
        "Der Scanner gehört Farid. Farid gibt ihn morgens im Fachgeschäft ab. Die Technikerin reinigt ihn, während Farid im Büro ist. Was erzählt Farid am Abend? „[Ich habe den Scanner reinigen lassen].“",
        "Temizliği uzman yaptı, Farid işi yaptırdı. Perfekt’te haben sonrasında reinigen lassen biçiminde iki mastar kullanılır.",
        ["Ich habe den Scanner selbst gereinigt", "Ich habe der Technikerin beim Reinigen geholfen", "Ich habe den Scanner reinigen lassen"]],
      ["Grammatik-2-1vz9zxd",
        "Der Strom fällt aus. Deswegen hört die Maschine auf zu arbeiten. Wie verbindest du Ursache und Folge in dieser Reihenfolge? „Der Strom fällt aus, [sodass die Maschine stehen bleibt].“",
        "Önce elektrik kesiliyor, makinenin durması bunun sonucu. Sodass yan cümlesinde çekimli fiil sona gelir.",
        ["sodass die Maschine stehen bleibt", "weil die Maschine stehen bleibt", "obwohl die Maschine weiterläuft"]],
      ["Grammatik-2-1x9u86d",
        "Die Tastatur ist gebraucht und hat Kratzer. Darum war sie besonders günstig. Auf der Rechnung steht: „Preisnachlass [wegen der Kratzer].“",
        "Çizikler indirimin gerekçesi. Wegen kullanılır ve çoğul Kratzer, Genitiv’de der Kratzer olur.",
        ["trotz der Kratzer", "wegen der Kratzer", "nach der Reparatur"]],
      ["Grammatik-2-wn4xb4",
        "Im Geschäft stehen zwei Lautsprecher. Nur die Verpackung des kleineren ist beschädigt. Ergänze mit «der kleine Lautsprecher» ohne Präposition. Die Verpackung [des kleinen Lautsprechers] ist beschädigt.",
        "Ambalajın hangi hoparlöre ait olduğu soruluyor. Eril tekil Genitiv’de artikel des, sıfat kleinen, isim Lautsprechers olur.", null],
      ["Grammatik-2-1axnvmz",
        "Ella bringt ihren Mantel zur Schneiderei. Dort kürzt ein Schneider die Ärmel. Was hat Ella gemacht? Ergänze mit «kürzen» und falls nötig «lassen». Ella hat die Ärmel [kürzen lassen].",
        "Kısaltmayı terziye yaptırdığı için Ella’nın eylemi hat kürzen lassen olur. Hat gekürzt işi Ella’nın yaptığı anlamına gelirdi.", null],
      ["Grammatik-2-1x9u86d",
        "Die Freisprechanlage funktioniert gut. Auf der Baustelle ist es laut. Trotzdem verstehen wir jedes Wort. Ergänze mit «wegen» oder «trotz» und «der Lärm» im Genitiv. Wir verstehen [trotz des Lärms|trotz des Lärmes] jedes Wort.",
        "Gürültü duymayı zorlaştırır ama burada konuşmayı anlayabiliyoruz. Trotz bu engeli bildirir. Des Lärms ve des Lärmes geçerli Genitiv biçimleridir.", null]
    ],
    phrases: [
      ["werbung-und-umtausch", "Bir kahve makinesi ilanında «Sofort heiß!» yazıyor. Sınıf arkadaşın sloganı nasıl bulduğunu soruyor. Akılda kalıcı buldun ama makineyi hiç denemedin.",
        ["Ich hätte gern den Kaufpreis zurück.", "Bei meinem Gerät bleibt der Kaffee leider kalt.", "Der Spruch bleibt im Kopf. Ob die Maschine wirklich so schnell ist, weiß ich nicht."], 2,
        "Soru ilandaki sloganla ilgili. Der Spruch bleibt im Kopf onu nasıl bulduğunu ifade eder. İkinci cümle ürünle deneyiminin sınırını belirtir."],
      ["werbung-und-umtausch", "Telefon kılıfı sipariş ettin. Faturada doğru model yazıyor ama kutudaki kılıf başka bir modele ait. Satıcı «Was genau stimmt mit der Lieferung nicht?» diye soruyor.",
        ["Auf der Rechnung steht das richtige Modell, aber die Hülle im Paket passt zu einem anderen Handy.", "Könnten Sie mir bitte noch eine Kopie der Rechnung schicken?", "Wann könnte ich eine andere Farbe bestellen?"], 0,
        "Satıcı teslimattaki hatanın ne olduğunu soruyor. Fatura ile paketin içeriğini karşılaştıran cevap, hangi parçanın yanlış geldiğini belirtir."],
      ["werbung-und-umtausch", "Sen satıcısın. Müşteri bir el fenerini değişime getirdi. Aynı model bugün yok, yarın gelecek. Müşteriye isterse yarına bir tane ayırabileceğini söyle.",
        ["Könnten Sie mir bitte bis morgen eine Taschenlampe zurücklegen?", "Wenn Sie möchten, lege ich Ihnen morgen eine aus der neuen Lieferung zurück.", "Ich kann Ihnen heute schon dasselbe Modell mitgeben."], 1,
        "Satıcı olarak ayırma teklifini müşteriye yöneltiyorsun. Lege ich Ihnen … zurück bu rolü ve yarınki teslimatı ifade eder."]
    ]
  },
  {
    chapter: 3,
    grammar: [
      ["Grammatik-3-f80b8d",
        "Die neue Brücke wurde 2021 eröffnet. Von da an fahren die Busse jeden Tag über sie, auch heute. Die Busse nutzen die Brücke [seit] 2021.",
        "Kullanım 2021’de başlamış ve bugün sürüyor. Seit başlangıç noktasını şimdiki zamana bağlar.",
        ["bis", "seit", "vor"]],
      ["Grammatik-3-b8f9vz",
        "Nora schreibt ihrem Bruder: „Heute bin ich zum ersten Mal allein umgezogen. Die schweren Kisten [habe ich selbst getragen].“ Welche Ergänzung passt zu Noras abgeschlossener Arbeit?",
        "Nora kutuları taşımayı tamamladı. Taşıyan kişinin Nora olduğunu haben ve getragen ile bildiririz.",
        ["werde ich selbst tragen", "hätte ich selbst tragen können", "habe ich selbst getragen"]],
      ["Grammatik-3-3slv8b",
        "Ein Bericht erzählt von gestern: „Der Sturm begann am Mittag. Ein Ast [fiel] auf die Straße. Danach sperrte die Polizei die Fahrbahn.“",
        "Begann ve sperrte anlatının geçmişteki akışını kurar. Tekil özne ein Ast için fallen fiilinin Präteritum biçimi fiel olur.",
        ["fiel", "fällt", "fielen"]],
      ["Grammatik-3-f80b8d",
        "Am 1. Juni zog Pia aus. Heute ist der 8. Juni. Ergänze mit «eine Woche» und der passenden Präposition. Pia ist [vor einer Woche] ausgezogen.",
        "Taşınma bir hafta önce tamamlanmış tek bir olay. Geriye doğru süreyi vor bildirir, ardından Dativ einer Woche gelir.", null],
      ["Grammatik-3-b8f9vz",
        "Lukas erzählt: „Am Montag bin ich aus dem Wohnheim ausgezogen. Am Dienstag [bin ich in meine Wohnung eingezogen].“ Behalte die Zeitform bei und verwende «ich / in meine Wohnung / einziehen».",
        "İlk cümledeki Perfekt sürüyor. Einziehen yer değişikliği ifade ettiği için sein alır. Am Dienstag ilk sırada olduğundan bin özneden önce gelir.", null],
      ["Grammatik-3-3slv8b",
        "In einem alten Tagebuch steht: „Der Regen hörte auf. Danach [liefen wir zum Ufer].“ Setze den Bericht in derselben Zeitform fort und verwende «wir / zum Ufer / laufen».",
        "Hörte auf anlatı için Präteritum’u kuruyor. Laufen fiilinin çoğul geçmişi liefen olur. Danach birinci konumu aldığı için fiil özneden önce gelir.", null]
    ],
    phrases: [
      ["frueher-und-heute", "Mahallendeki eski sinema şimdi market. Arkadaşın «Was hat sich in dieser Straße verändert?» diye soruyor. Aynı binanın iki dönemdeki kullanımını anlat.",
        ["Ich weiß noch, wie ich dort meinen ersten Film gesehen habe.", "Früher war in dem Gebäude ein Kino. Jetzt kann man dort Lebensmittel kaufen.", "Der Eingang des Gebäudes ist auf der linken Seite."], 1,
        "Soru sokaktaki değişimi soruyor. Früher ve jetzt binanın eski ve yeni işlevlerini karşılaştırır."],
      ["frueher-und-heute", "Bir okul buluşmasında arkadaşın ilk dersini hatırlayıp hatırlamadığını soruyor. O gün öğretmenin isimlerinizi öğrenmek için bir oyun oynattığını anlatmak istiyorsun.",
        ["Ich weiß noch, wie unsere Lehrerin mit uns ein Spiel gespielt hat, um unsere Namen zu lernen.", "Unsere alte Schule hatte drei Stockwerke.", "Heute gibt es mehr Kinder in einer Klasse als früher."], 0,
        "Arkadaşın belirli bir anıyı soruyor. Ich weiß noch, wie … o derste yaşanan olaya geçmeni sağlar."],
      ["frueher-und-heute", "Dedenin eski bavulunu sınıfa getirdin. Arkadaşın fotoğrafta seçemediği ayrıntıyı soruyor: «Woran erkennt man diesen Koffer?» Köşelerinin metal, sapının kırmızı olduğunu söyle.",
        ["Mein Großvater nahm den Koffer immer mit ans Meer.", "Heute reise ich mit einem viel leichteren Koffer.", "An den Ecken ist Metall, und er hat einen roten Griff."], 2,
        "Woran erkennt man … bavulu ayırt etmeye yarayan özellikleri sorar. Köşeler ile sap nesneyi tanımak için görülebilir iki ipucu verir."]
    ]
  }
];
