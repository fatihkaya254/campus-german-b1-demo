"use strict";

// Contrast forms from different Kapitel once both have been introduced.
const contrastAcrossChapters = [
  {
    key: "zeitangaben-satz-oder-nomen", chapter: 7,
    de: "Zeitangaben mit Satz oder Nomen", tr: "Olayların sırasına ve boşluktan sonraki yapıya göre bağla",
    families: ["Grammatik-7-1nu56el", "Grammatik-3-f80b8d"],
    items: [
      ["Der Unterricht endet um zwölf. Erst dann gehen wir essen. Wir essen [nach dem] Unterricht.", "Önce ders bitiyor, sonra yemek yiyoruz. Unterricht bir isim. Nach edatı ile Dativ artikel dem ayrı yazılır. Nachdem ise çekimli fiili olan bir yan cümle başlatır.", ["nach dem", "nachdem", "vor dem"], "ayrim-zeitangaben-satz-oder-nomen-10xmepr"],
      ["Der Bus fuhr zuerst ab. Erst dann erreichten wir die Haltestelle. Wir kamen an, [nachdem] der Bus abgefahren war.", "Der Bus abgefahren war kendi öznesi ve sonda çekimli fiili olan bir yan cümledir. Otobüs önce gittiği için nachdem kullanılır. Nach dem ardından bir isim grubu gerektirirdi.", ["nach dem", "nachdem", "bevor"], "ayrim-zeitangaben-satz-oder-nomen-15260if"],
      ["Zuerst packt Jana, dann fährt sie los. Drücke es mit einer Wortgruppe statt mit einem Nebensatz aus: Jana packt [vor der Abfahrt]. (vor / nach / die Abfahrt)", "Bavulu hazırlama yolculuktan öncedir. İsimle vor ve Dativ kullanılır."],
      ["Um 8.00 Uhr prüft Nils die Adresse. Um 8.10 Uhr steigt er ins Taxi. Er prüft die Adresse, [bevor|ehe] er ins Taxi steigt.", "Nils adresi daha önce kontrol ediyor. Er ins Taxi steigt bir yan cümledir. Bevor veya eş anlamlı ehe iki olayı bağlar.", ["vor", "nachdem", "bevor"]],
      ["Der Film lief von acht bis zehn. Um neun fiel der Strom aus. Der Strom fiel [während des Films|während des Filmes] aus. (während / nach / der Film, mit Genitiv)", "Kesinti filmin gösterimi sırasında oldu. İsimle kullanılan während burada Genitiv alır."],
      ["Die ganze Probe lang spielte Sami Klavier, gleichzeitig sang Lea. Verbinde die Handlungen: Lea sang, [während Sami Klavier spielte]. (Sami / Klavier / spielen, Präteritum)", "İki eylem aynı anda sürüyor. Während bir cümle başlattığında kendi öznesi olur ve spielte sonda yer alır."],
      ["Der Umbau begann am Montag und dauert noch an. Die Straße ist [seit] Montag gesperrt.", "Montag, hâlâ süren bir durumun başlangıcıdır. İsimle seit kullanılır.", ["seit", "bis", "nach"]],
      ["Der Umbau hat im Mai angefangen. Von diesem Zeitpunkt an nehmen wir den Bus. Wir nehmen den Bus, [seitdem|seit] die Bauarbeiten begonnen haben.", "Başlangıç olayı çekimli bir yan cümledir. Süregelen sonuç için seit ve seitdem geçerlidir.", ["seitdem", "bis", "bevor"]],
      ["Die Kinder bastelten nur so lange, wie der Kleber reichte. Sie hörten sofort auf, als er leer war. Sie bastelten, [bis] der Kleber aufgebraucht war.", "Tutkalın bitmesi etkinliğin son sınırını oluşturur. Bis o noktaya kadar süren eylemi bildirir.", ["nachdem", "seit", "bis"]],
      ["Zuerst wurde das Paket zugestellt. Danach kam die Rechnung. Ersetze den Nebensatz durch eine Wortgruppe: Die Rechnung kam [nach der Zustellung]. (vor / nach / die Zustellung)", "Teslimat önce gerçekleşti. İsim grubuyla sonralık nach der Zustellung şeklinde kurulur."],
      ["Die Band spielt erst nach der Begrüßung. Der Moderator begrüßt die Gäste, [bevor die Band spielt|ehe die Band spielt]. (die Band / spielen, Präsens)", "Verilen cümlede selamlama önce gelir. Sonraki olayı bevor ile bağla ve çekimli fiili sona koy."],
      ["Es gibt nur eine Mittagspause. Das Telefon klingelt mitten in dieser Pause. Ergänze die ganze Wortgruppe: Das Telefon klingelt [während der Mittagspause]. (vor / nach / während + die Mittagspause, Genitiv)", "Arama aranın tam ortasına denk geliyor. Burada während bir ismi bağlayan edattır."]
    ]
  },
  {
    key: "grund-folge-ziel-gegensatz", chapter: 5,
    de: "Aussagen logisch verbinden", tr: "Neden, sonuç, amaç ve karşıtlık arasından seç",
    families: ["Grammatik-5-hes9b", "Grammatik-2-1vz9zxd", "Grammatik-1-1j4lsga", "Grammatik-1-jqcyob"],
    items: [
      ["Mara kennt den Weg nicht. Das ist der Grund für ihren Anruf. Sie ruft an, [weil|da] sie den Weg nicht kennt.", "Yolu bilmemek aramanın nedenidir. Weil ve da bu neden ilişkisini kurabilir.", ["weil", "obwohl", "damit"]],
      ["Die Lehrerin macht das Fenster zu. Ihr Ziel ist mehr Ruhe für die Kinder. Sie schließt es, [damit] die Kinder in Ruhe lesen können.", "Çocukların rahat okuyabilmesi hedeflenen sonuçtur. Amaç yan cümlesinin öznesi öğretmenden farklıdır.", ["weil", "sodass", "damit"]],
      ["Der Kopierer ist kaputt. Trotzdem kommen alle Unterlagen rechtzeitig an. Alle erhalten die Unterlagen, [obwohl] der Kopierer kaputt ist.", "Arıza normalde işi zorlaştırır. Sonucun beklentiye aykırı olduğunu obwohl gösterir.", ["weil", "damit", "obwohl"]],
      ["Der Wind riss unerwartet ein Kabel ab. Als Ergebnis fiel das Licht aus. Ein Kabel riss, [sodass|so dass] das Licht ausfiel.", "Işığın sönmesi amaçlanmamış, gerçekleşmiş bir sonuçtur. Sodass yan cümlesinde ausfiel sona gider.", ["damit", "sodass", "obwohl"]],
      ["Der Akku ist leer. Aus diesem Grund lässt sich das Gerät nicht starten. Der Akku ist leer. [Deshalb|Darum|Daher|Deswegen] lässt sich das Gerät nicht starten.", "İkinci bölüm çekimli fiili ikinci konumda olan bir ana cümledir. Sonuç bildiren deshalb, darum, daher veya deswegen uygundur.", ["Obwohl", "Deshalb", "Sodass"]],
      ["Levent möchte mehr Deutsch hören. Aus diesem Grund hört er jeden Morgen Radio. Drücke sein Ziel als Infinitivgruppe aus: Er hört Radio, [um mehr Deutsch zu hören]. (mehr Deutsch / hören)", "Radyoyu dinleyen ve daha çok Almanca duymak isteyen kişi aynı. Um … zu ile amacı kurabilirsin."],
      ["Der Zug ist verspätet. Die Gruppe fährt trotzdem mit. Verbinde mit einem Nebensatz und beginne mit der Verspätung: [Obwohl der Zug verspätet ist, fährt die Gruppe mit]. (der Zug / verspätet sein / die Gruppe / mitfahren)", "Gecikme engel olsa da grup gidiyor. Obwohl bölümünde ist sonda, sonraki ana cümlede fährt özneden önce gelir."],
      ["Der Raum war sehr eng. Als Folge mussten zwei Gäste draußen warten. Ergänze die Wörter um das Adjektiv herum: Der Raum war [so eng, dass] zwei Gäste draußen warten mussten. (eng)", "Darlığın derecesi sonucu doğuruyor. So sıfatın önünde, dass sonuç cümlesinin başındadır."]
    ]
  },
  {
    key: "werden-im-kontext", chapter: 10,
    de: "Wer handelt, und wann?", tr: "Eylemi yapanı, zamanı ve zorunluluğu ayırt et",
    families: ["Grammatik-10-avfxo7", "Grammatik-10-1tc1gt6", "Grammatik-10-r1yun3", "Grammatik-6-4ckpu8"],
    items: [
      ["Der Techniker kündigt an, was er selbst morgen tut. Ergänze das Verb am Ende: Morgen werde ich die Geräte [prüfen].", "Özne işi yapacak kişi. Werde ile mastar birleşerek gelecek zaman kurar.", ["prüfen", "geprüft", "geprüft worden"]],
      ["In der Werkstatt arbeitet das Team gerade am Motor. Ergänze die laufende Handlung aus Sicht des Motors: Der Motor [wird geprüft]. (prüfen)", "Motor kontrol edilen nesnedir. Sürmekte olan işlemde wird + Partizip II gerekir."],
      ["Der Bericht erzählt im Präteritum. Die Arbeiter schlossen gestern die Straße. Berichte über die Straße ohne die handelnden Personen: Die Straße [wurde gestern geschlossen|wurde geschlossen].", "Straße eylemden etkilenir. Präteritum istenince wurde ile Partizip II seçilir."],
      ["Du meldest am Telefon den abgeschlossenen Vorgang im Perfekt. Eine Firma hat das Dach repariert. Das Dach [ist repariert worden]. (reparieren)", "Onarımın gerçekleştiğini Perfekt edilgen ile anlatırken ist + repariert + worden gerekir."],
      ["Die Hausordnung verlangt, dass jemand den Ausgang freihält. Die Vorschrift beginnt mit dem Ausgang: Der Ausgang [muss freigehalten werden]. (müssen / freihalten)", "Burada bir işlem anlatılmıyor, bir zorunluluk bildiriliyor. Muss çekimlenir, freigehalten werden sonda durur."],
      ["Was plant die Chefin für morgen? Sie selbst führt das Gespräch. Sie wird das Gespräch [führen].", "Chefin işi yapar, Gespräch nesnedir. Aktif Futur I, Partizip yerine mastar ister.", ["führen", "geführt", "geführt werden"]],
      ["Das Gespräch läuft gerade im Nebenraum. Die Personen interessieren uns nicht. Im Nebenraum [wird das Gespräch geführt]. (das Gespräch / führen, beginne mit dem Verb)", "Im Nebenraum ilk konumu doldurur. Edilgenin çekimli wird fiili ikinci konumda, geführt sonda yer alır."],
      ["Die Geräte sind noch ungeprüft. Vor dem Verkauf ist eine Prüfung Pflicht. Die Geräte [müssen geprüft werden]. (müssen / prüfen)", "Bir gereklilik var ve işi yapan belirtilmiyor. Çoğul özneyle müssen, ardından geprüft werden gelir."]
    ]
  }
];
