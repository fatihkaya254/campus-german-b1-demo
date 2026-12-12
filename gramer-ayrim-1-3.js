"use strict";

const contrastEarly = [
  {
    key: "reiseentscheidungen", chapter: 1, de: "Grund und Gegengrund",
    tr: "Yolculuk kararının gerekçesini veya kararı zorlaştıran durumu ayırt et.",
    families: ["Grammatik-1-1j4lsga", "Grammatik-1-jqcyob"],
    items: [
      ["Im Gespräch fragt Jo: „Warum sitzt ihr im Gang?“ Welche knappe Antwort klingt hier am natürlichsten? „[Weil] alle Plätze besetzt sind.“", "Warum? sorusuna tek başına verilen kısa yanıtın doğal başlangıcı weil olur. Da daha çok bir ana cümleye arka plan sağlar.", ["Da", "Weil", "Obwohl"]],
      ["Alle im Team kennen den Umbau. In einer formellen Rundmail soll er als bereits bekannter Grund eingeführt werden. Welche Einleitung ist dafür besonders typisch? „[Da] der Haupteingang, wie Sie wissen, gesperrt ist, benutzen Sie bitte den Seiteneingang.“", "Bilinen gerekçeyi duyurunun başına yerleştirmek da için tipik bir kullanımdır. Weil de dilbilgisel olarak mümkün. Burada seçim, resmî duyuruda bilginin nasıl sunulduğuyla ilgili.", ["Da", "Obwohl", "Damit"]],
      ["Der Schnellzug kostet mehr als das Auto. Wir wollen sparen und nehmen das Auto, [weil|da] der Zug so teuer ist. (weil / da / obwohl)", "Trenin pahalılığı araba seçiminin gerekçesi. Weil ve da bu ilişkiyi kurar."],
      ["Der Schnellzug kostet mehr als das Auto. Wir wollen unterwegs lesen und nehmen den Zug, [obwohl] er teurer ist. (weil / obwohl)", "Pahalı olması tren seçimine karşı bir gerekçe. Seçim yine de gerçekleştiği için obwohl gerekir."],
      ["Vor der Hütte gibt es keinen Handyempfang. Ben konnte dort seine Schwester nicht anrufen. Setze einen passenden Anfang ein. [Da|Weil] es dort keinen Empfang gab, konnte Ben nicht telefonieren. (da / weil / obwohl)", "Telefon edememesini şebekenin olmayışı açıklıyor. Neden cümlesi baştayken da ve weil kullanılabilir."],
      ["Eva kann kaum schwimmen. Sie meldet sich für eine lange Bootstour an. Ihr Bruder ist überrascht. Er fragt: „Fährst du wirklich mit, [obwohl] du kaum schwimmen kannst?“ (obwohl / weil)", "Kardeşinin şaşırması, yüzememenin bir engel olarak görüldüğünü gösteriyor. Obwohl bu beklentiyi aktarır."],
      ["Am Museum steht „Eintritt frei“. Ali freut sich: „Gut, dass ich meine Geldbörse im Hotel lassen kann, [weil|da] ich hier nichts bezahlen muss.“ (obwohl / weil / da)", "Cüzdanını otelde bırakabilmesinin nedeni girişin ücretsiz olması. Yan cümleyi çekimli muss bitirir."],
      ["Im Fahrplan steht 19 Uhr. Um 19:25 Uhr warten wir immer noch auf den Bus, [obwohl] er längst hier sein müsste. (weil / obwohl)", "Tarifeye göre otobüs gelmiş olmalıydı. Gerçek durum bu beklentiyle çelişiyor."],
      ["Unsere Unterkunft verleiht kostenlos Fahrräder. Deshalb kaufen wir keine Fahrkarten. Verbinde mit weil oder obwohl. Wir kaufen keine Fahrkarten, [weil uns die Unterkunft kostenlos Fahrräder leiht|weil die Unterkunft uns kostenlos Fahrräder leiht]. (die Unterkunft / uns / kostenlos Fahrräder / leihen)", "Bisiklet imkânı bilet almama kararını açıklıyor. Weil’den sonra çekimli leiht sona gider."],
      ["Das Gasthaus hat kein freies Zimmer. Die Wirtin stellt für uns zwei Feldbetten im Saal auf. Wir können bleiben, [obwohl das Gasthaus kein freies Zimmer hat]. (weil oder obwohl / das Gasthaus / kein freies Zimmer / haben)", "Kalabilmemiz, boş oda olmamasına rağmen mümkün. Obwohl yan cümlesinin sonuna hat gelir."]
    ]
  },
  {
    key: "plaene-und-nachrichten", chapter: 1, de: "Infinitiv oder Nebensatz?",
    tr: "Eylemi kimin yaptığına ve ilk fiile göre mastar grubunu veya çekimli cümleyi kur.",
    families: ["Grammatik-1-zpaluq"],
    items: [
      ["Jan reist selbst. Ergänze ohne ein zweites Subjekt: Jan hofft, schon am Freitag [anzukommen]. (ankommen)", "Varacak olan Jan. İkinci özne kullanılmayınca ankommen mastarında zu önek ile kökün arasına girer."],
      ["Jan bleibt zu Hause. Seine Tante ist unterwegs. Ergänze die Nachricht mit dass oder einer Infinitivgruppe. Jan hofft, [dass seine Tante pünktlich ankommt]. (seine Tante / pünktlich / ankommen)", "Umut eden Jan, varacak olan teyzesi. İkinci özneyi dass ile yaz ve ankommt fiilini sona al."],
      ["Wir haben jetzt die Erlaubnis zum Zelten. Setze zelten in die passende Form: Wir dürfen auf dieser Wiese [zelten].", "Dürfen çekimli modal fiildir. Arkasındaki eylem yalın mastar biçimindedir."],
      ["Am Strand ist es erlaubt, aber wir übernachten lieber im Haus. Wir haben keine Lust, draußen [zu zelten]. (zelten)", "Keine Lust haben kalıbı, isteksiz olunan eylemi zu ile bağlar. İzin veren dürfen yapısından farklıdır."],
      ["Nora soll ihren Pass selbst mitnehmen. Ergänze ihre Zusage ohne zweites Subjekt: „Ich verspreche, meinen Pass [mitzunehmen].“ (mitnehmen)", "Söz veren ve pasaportu götürecek kişi aynı. Ayrılabilir mitnehmen mastarı mitzunehmen olur."],
      ["Nora erklärt, was ihr Vater bereits getan hat. Ergänze mit dass oder einer Infinitivgruppe: Sie berichtet, [dass ihr Vater den Pass gefunden hat]. (ihr Vater / den Pass / gefunden haben)", "Haberi veren Nora, pasaportu bulan babası. Dass yan cümlesinde Perfekt sırası gefunden hat olur."],
      ["Auf der Fähre reisen Kinder mit. Ihre Eltern finden es wichtig, die Kinder vor der Abfahrt [zu informieren]. (informieren)", "Değerlendirilen eylem informieren olduğu için wichtig sonrasında zu kullanılır. Informieren ayrılmaz."],
      ["Auf dem Campingplatz gilt eine Regel. Setze schließen mit oder ohne zu ein: Nach 22 Uhr müssen alle Gäste das Tor leise [schließen].", "Kuralı bildiren müssen ikinci fiili yalın mastar olarak alır. Es ist wichtig yapısında aynı fiil zu schließen olurdu."]
    ]
  },
  {
    key: "reparaturauftrag", chapter: 2, de: "Selbst machen oder machen lassen?",
    tr: "İşi kimin yaptığına ve ne zaman gerçekleştiğine göre fiil yapısını seç.",
    families: ["Grammatik-2-1axnvmz"],
    items: [
      ["Clara ist Technikerin und hat gerade Werkzeug in der Hand. Sie erledigt alles selbst. Ergänze mit reparieren, bei Bedarf auch mit lassen. Heute [repariert] sie den Drucker.", "Drucker’i onaran Clara olduğu için repariert çekimli fiildir. Lassen eklenirse işi başkasına yaptırdığı anlaşılır."],
      ["Clara hat heute keine Zeit. Die Werkstatt übernimmt den Auftrag. Heute [lässt] Clara den Drucker reparieren. (reparieren / lassen, passend gebeugt)", "Onarımı atölye yapıyor. İşi veren Clara için lässt çekimlenir, asıl iş reparieren olarak sonda kalır."],
      ["Gestern hat Clara die Arbeit selbst erledigt. Ergänze nur das Satzende mit prüfen, bei Bedarf auch mit lassen. Sie hat die Anschlüsse [geprüft].", "Kendi yaptığı bir işin Perfekt biçimi hat geprüft olur. İkinci bir kişiye verilen görev yok."],
      ["Die Werkstatt hat gestern für uns gearbeitet. Ergänze nur das Satzende mit prüfen, bei Bedarf auch mit lassen. Wir haben die Anschlüsse dort [prüfen lassen].", "İşi başkasına yaptırınca haben sonrasında iki mastar gelir. Prüfen lassen biçimi, işi sizin yaptığınız geprüft biçiminden ayrılır."],
      ["Wer übernimmt die Montage? – Ich gebe einem Fachmann den Auftrag. Ergänze die ganze Antwort mit ich / den Herd / anschließen, bei Bedarf auch mit lassen: [Ich lasse den Herd anschließen].", "Herd’i bağlayan uzman. Auftrag veren ich için lasse gerekir. Anschließen mastar hâlinde birleşik yazılır."],
      ["Wer übernimmt die Montage? – Ich mache es selbst. Ergänze mit ich / den Herd / anschließen, bei Bedarf auch mit lassen: [Ich schließe den Herd an].", "İşi yapan ich olduğu için anschließen çekimlenir. Ana cümlede ayrılabilir an sona gider."],
      ["Der Verkäufer fragt die Kundin nach ihrem fertigen Auftrag. Ergänze im Perfekt mit Sie / den Akku / austauschen und bei Bedarf lassen: „[Haben Sie den Akku austauschen lassen]?“ Ein Mitarbeiter hat den neuen Akku eingebaut.", "Müşteri değişimi yaptırdı. Evet-hayır sorusunda haben başa gelir, austauschen lassen sona gider."],
      ["Der Verkäufer fragt den Mitarbeiter nach seiner eigenen Arbeit. Ergänze im Perfekt mit du / den Akku / austauschen und bei Bedarf lassen: „[Hast du den Akku ausgetauscht]?“", "Muhatap aküyü bizzat değiştiren çalışan. Tek eylemde haben ile Partizip II ausgetauscht kullanılır."]
    ]
  },
  {
    key: "technik-und-folgen", chapter: 2, de: "Ursache, Folge und Gegensatz",
    tr: "Arıza, engel ve sonuç arasındaki ilişkiyi ifade et.",
    families: ["Grammatik-2-1vz9zxd", "Grammatik-2-1x9u86d"],
    items: [
      ["Die Hauptleitung ist beschädigt. Darum fällt die Heizung aus. Auf dem Aushang steht: „[Wegen] des Schadens bleibt die Heizung aus.“ (wegen / trotz)", "Hasar ısıtmanın çalışmamasına yol açıyor. Nedeni belirten isim grubunun önüne wegen gelir."],
      ["Die Hauptleitung ist beschädigt. Eine zweite Leitung versorgt die Heizung. „[Trotz] des Schadens ist es hier warm.“ (wegen / trotz)", "Hasar var, fakat normalde beklenen soğuk sonuç gerçekleşmedi. Trotz engeli bildirir."],
      ["Der Bildschirm ist kaputt. Ergänze den Anschluss aus deshalb / obwohl / sodass: „Der Bildschirm ist kaputt. [Deshalb] benutze ich einen zweiten Monitor.“", "İkinci cümle sonucu bildiriyor ve çekimli benutze ikinci konumda. Deshalb bu ana cümle sırasıyla uyuşur."],
      ["Das Update dauerte lange, [sodass|so dass] wir den Computer erst am Abend benutzen konnten. Wähle zwischen deshalb, obwohl und sodass. Vorher war der Computer für die Benutzer gesperrt.", "Burada sonuç yan cümlede, çekimli konnten en sonda. Sodass ve ayrı yazılan so dass aynı işlevi görür."],
      ["Die Lampe leuchtet so schwach, [dass] man die Tasten kaum erkennen kann. (dass / obwohl / deswegen)", "So schwach ne kadar zayıf olduğunu bildirir. Derecenin doğurduğu sonuç dass ile bağlanır."],
      ["Die Sicherung ist in Ordnung. Wir hatten also mit Licht gerechnet. [Trotz] der intakten Sicherung bleibt die Küche dunkel. (wegen / trotz)", "Çalışan sigorta, karanlığın gerekçesi olarak verilmedi. Buna rağmen ışık yanmıyor."],
      ["Unser Router ist defekt. Das Handy stellt aber eine Verbindung her. Ergänze mit wegen oder trotz und dem Ausdruck der defekte Router: [Trotz des defekten Routers] kann ich meine E-Mails lesen.", "Bozuk yönlendiriciye rağmen erişim var. Trotz sonrasında eril Genitiv des defekten Routers olur."],
      ["Es gibt im Keller keinen Empfang. Ergänze die ganze zweite Aussage mit deshalb oder sodass. Die Wortgruppe beginnt direkt nach dem Punkt: „Im Keller gibt es keinen Empfang. [Deshalb gehe ich nach draußen].“ (ich / nach draußen / gehen)", "İkinci bağımsız cümlede sonucu öne alan deshalb ilk konumu doldurur. Ardından gehe ve ich gelir."]
    ]
  },
  {
    key: "geraete-im-haus", chapter: 2, de: "Genitiv und von + Dativ",
    tr: "Sahip, neden ve engel bildirirken isim grubunun hâlini seç.",
    families: ["Grammatik-2-wn4xb4", "Grammatik-2-1x9u86d"],
    items: [
      ["Zu welchem Gerät gehört diese Hülle? Ergänze ohne Präposition, mit bestimmtem Artikel: Das ist die Hülle [des Tablets]. (das Tablet)", "Aranan bilgi kılıfın hangi cihaza ait olduğu. Edatsız aitlikte nötr tekil isim des Tablets biçimini alır."],
      ["Wem gehört diese Hülle? Ergänze den angefangenen Ausdruck: Die Hülle ist von [meinem Bruder]. (mein Bruder)", "Von zaten cümlede var ve Dativ ister. Bu yüzden meinem Bruder kullanılır."],
      ["Die Waschmaschine war kaputt und blieb aus. Ergänze mit wegen oder trotz und bestimmtem Artikel: [Wegen des Defekts|Wegen des Defektes] mussten wir im Waschsalon waschen. (der Defekt)", "Defekt bir sahip bildirmiyor, çamaşırhaneye gidişin nedenini bildiriyor. Genitiv biçiminde Defekts ve Defektes geçerlidir."],
      ["Beide Lampen haben jetzt neue Kabel. Formuliere ohne von, mit bestimmtem Artikel: Die Kabel [der beiden Lampen] sind neu. (die beiden Lampen)", "İki lambaya ait kablolardan söz ediliyor. Çoğul Genitiv artikeli der olur."],
      ["Die Rechnung ist teuer. Wir bezahlen sie trotzdem sofort. Ergänze mit wegen oder trotz und dem Ausdruck der hohe Preis: [Trotz des hohen Preises] zahlen wir gleich.", "Yüksek fiyat hemen ödemeye engel olabilirdi. Trotz ve Genitiv des hohen Preises bu ilişkiyi kurar."],
      ["Der Reparaturdienst hat zwei Kundinnen. Ihre Pakete stehen hier. Ergänze nach von: Die Pakete von [den beiden Kundinnen] stehen hier. (die beiden Kundinnen)", "Sahipleri von ile ifade edince çoğul artikel den olur. Kundinnen zaten -n ile biter."],
      ["Was ist beschädigt? Nur der Griff, nicht die ganze Maschine. Ergänze die Zugehörigkeit ohne Präposition: Der Griff [der Maschine] ist abgebrochen. (die Maschine, bestimmter Artikel)", "Sap ile makinenin ilişkisi aitlik. Dişil Genitiv der Maschine olur. Wegen burada bir neden eklerdi."],
      ["Der neue Herd ist größer als der alte. Allein seine Größe verhindert die Lieferung durch die enge Tür. Ergänze mit wegen oder trotz: Der Herd passt [wegen seiner Größe] nicht durch die Tür. (seine Größe)", "Kapıdan geçememenin nedeni ocağın boyutu. Dişil Genitiv biçimi seiner Größe olur."]
    ]
  },
  {
    key: "ein-ereignis-erzaehlen", chapter: 3, de: "Perfekt und Präteritum",
    tr: "Bağlama ve cümle yapısına uygun geçmiş biçimini kur.",
    families: ["Grammatik-3-3slv8b", "Grammatik-3-b8f9vz"],
    items: [
      ["Ergänze den Bericht im Stil des ersten Satzes. „Die Türen öffneten sich. Eine junge Sängerin [trat] als Erste auf die Bühne.“ (treten; ein Wort)", "Açılıştaki öffneten anlatı zamanını belirliyor. Güçlü treten fiilinde düzenli -te yerine kök değişimiyle trat kullanılır."],
      ["Im Gespräch sagt die Sängerin: „Ich bin gestern zum ersten Mal auf einer Bühne [aufgetreten].“ (auftreten)", "Yardımcı fiil bin zaten verilmiş. Auftreten fiilinin bu Perfekt biçiminde ge, önek ile kökün arasına girer."],
      ["Ergänze den Zeitungsbericht wie den ersten Satz: „Das Publikum wartete. Die Helfer [brachten] einen zweiten Stuhl.“ (bringen; ein Wort)", "Bringen karma fiildir. Präteritum kökü brach- ve -te ekiyle oluşur. Çoğul özne için brachten gerekir."],
      ["Die Helferin beschreibt denselben Abend: „Wir haben einen zweiten Stuhl [gebracht].“ (bringen)", "Verilen haben ile Partizip II gebracht gerekir. Brachten kendi başına çekimli bir geçmiş biçimidir."],
      ["Mila erklärt ihrem Freund, warum sie nichts hörte: „Mein Radio [war] kaputt.“ (sein; ein Wort, Vergangenheit)", "Konuşmada sein için tek sözcüklü war doğaldır. Perfekt kullansaydın iki fiil gerekirdi."],
      ["Im Bericht steht: „Die Band trat auf. Danach [räumten die Helfer die Bühne auf].“ Verwende denselben Erzählstil. (die Helfer / die Bühne / aufräumen)", "Düzenli räumen çoğulda räumten olur. Danach birinci konumu doldurur, çekimli fiil hemen ardından, ayrılabilir auf sonda gelir."],
      ["Zwei Jugendliche erzählen: „Nach dem Konzert sind wir spät nach Hause [gefahren].“ (fahren)", "Sein ile kurulmuş bu hareket cümlesi Partizip II gefahren ister. Fuhr veya fuhren tek başına Präteritum olurdu."],
      ["Warum bist du vor dem Ende gegangen? – „Ich [musste] um zehn den letzten Bus nehmen.“ (müssen; ein Wort, Vergangenheit)", "Konuşmada gerekliliği anlatan modal fiilin kısa geçmiş biçimi musste kullanılır. Nehmen mastarı sonda kalır."]
    ]
  },
  {
    key: "zeit-im-kalender", chapter: 3, de: "Termine und Zeiträume",
    tr: "Sürenin devam etmesine, son tarihe veya olayların sırasına göre zaman ifadesini seç.",
    families: ["Grammatik-3-f80b8d", "Grammatik-3-b8f9vz"],
    items: [
      ["Heute ist der 8. Mai. Ich habe am 5. Mai angefangen und arbeite immer noch hier. Ich arbeite [seit] drei Tagen hier. (vor / seit / in)", "Başlangıç geçmişte, çalışma devam ediyor. Seit ve şimdiki zaman bu süreyi bugüne bağlar."],
      ["Heute ist der 8. Mai. Am 5. Mai habe ich zugesagt. Ich habe [vor] drei Tagen zugesagt. (vor / seit / in)", "Söz verme bitmiş tek bir olay. Geriye doğru kaç gün olduğunu vor belirtir."],
      ["Heute ist der 8. Mai. Der Vertrag beginnt am 11. Mai. Ich fange [in] drei Tagen an. (vor / seit / in)", "Bugünden ileriye doğru sayıyoruz. In drei Tagen işe başlama anını, seit ise devam eden süreyi bildirir."],
      ["Das Konzert dauert von acht bis zehn. Um neun geht plötzlich der Strom aus. Der Strom fiel [während] des Konzerts aus. (nach / während / außerhalb)", "Elektrik kesildiğinde konser sürüyordu. Während ve Genitiv des Konzerts kullanılır."],
      ["Die Prüfung ist um zwölf zu Ende. Erst um 12:15 Uhr öffne ich mein Handy. Ich schalte es [nach] der Prüfung ein. (vor / nach / während)", "Telefonun açılması sınavın bitişinden sonra gerçekleşiyor. Nach Dativ alır."],
      ["Für die Antwort gibt es eine Frist vom 1. bis zum 15. Juni. Der Brief muss spätestens am 15. Juni eintreffen, also [innerhalb] dieser Frist. (außerhalb / innerhalb / nach)", "Yanıt belirtilen zaman sınırını aşmamalı. Innerhalb dieser Frist bu sınırın içinde kalmayı anlatır."],
      ["Der Kurs geht immer von 18 bis 20 Uhr. Einzelberatung gibt es nur um 17 oder 21 Uhr, also [außerhalb] der Kurszeiten. (während / innerhalb / außerhalb)", "Verilen iki randevu da ders saatlerinin dışında. Außerhalb bu zaman aralığının dışını belirtir."],
      ["Die Praxis schließt um 17 Uhr. Ich sehe auf die Uhr: 16:50 Uhr. Ich bin zehn Minuten [vor] der Schließung angekommen. (vor / seit / nach)", "Varış için iki geçmiş an karşılaştırılıyor. Hâlâ gerideki bir andan beri devam eden durum anlatılmıyor."]
    ]
  }
];
