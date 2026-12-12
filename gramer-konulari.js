"use strict";

// Each family points to the original course topic. Leaves reuse the progress IDs of its exercises.
const grammarFamilies = [
  { source: "Grammatik-1-zpaluq", title: "Mastar grupları", leaves: [
    { key: "zu-infinitiv", title: "Fiilden sonra mastar", form: "zu + Infinitiv",
      rule: "Planlanan veya denenen ikinci eylemi zu ile mastar hâlinde sona getir.", ids: ["gram-1uvm8x4"] },
    { key: "aufzustehen", title: "Ayrılabilir fiilde zu’nun yeri", form: "aufzustehen",
      rule: "Zu, ayrılabilir önek ile fiil kökünün arasına girer.", ids: ["gram-15b1zap","gram-lvvo3t"] },
    { key: "es-ist-wichtig-zu", title: "Sıfatla değerlendirme", form: "es ist wichtig, … zu …",
      rule: "Sıfatın hangi eylemi değerlendirdiğini mastar grubuyla belirt.", prompt: "Es ist wichtig, die Tickets rechtzeitig [zu buchen]. (buchen)" },
    { key: "zeit-haben-zu", title: "İsimli kalıptan sonra mastar", form: "Zeit haben, … zu …",
      rule: "Zeit veya Lust haben gibi kalıpları bir mastar grubuyla tamamla.", prompt: "Wir haben Zeit, das Museum [zu besuchen]. (besuchen)" },
  ] },
  { source: "Grammatik-1-1j4lsga", title: "Neden bildiren yan cümleler", leaves: [
    { key: "weil", title: "Nedeni weil ile açıklama", form: "weil",
      rule: "Weil ile başlayan yan cümlede çekimli fiil sona gider.", ids: ["gram-1ssryxe","gram-8291g5"] },
    { key: "da", title: "Nedeni da ile öne alma", form: "da",
      rule: "Da ile başlayan neden cümlesi baştaysa ana cümlenin çekimli fiili virgülden hemen sonra gelir.", ids: ["gram-dx2xbu"] },
  ] },
  { source: "Grammatik-1-jqcyob", title: "Karşıtlık bildiren yan cümleler", leaves: [
    { key: "obwohl", title: "Beklentiye aykırı durum", form: "obwohl",
      rule: "Obwohl ile bir engeli belirt ve buna rağmen gerçekleşen olayı ana cümlede anlat.", ids: ["gram-jx27yl","gram-59wn4b","gram-xlomy7"] },
  ] },
  { source: "Grammatik-2-1axnvmz", title: "Bir işi başkasına yaptırma", leaves: [
    { key: "lassen-infinitiv", title: "Şimdiki zamanda yaptırma", form: "lassen + Infinitiv",
      rule: "Lassen şahsa göre çekimlenir ve işin kendisi yalın mastarla sona gider.", ids: ["gram-1vg6i65","gram-11vm4yy"] },
    { key: "haben-infinitiv-lassen", title: "Geçmiş zamanda yaptırma", form: "haben + Infinitiv + lassen",
      rule: "Perfekt’te haben çekimlenir. Sonda işin mastarı ve lassen yer alır.", ids: ["gram-4db76t"] },
  ] },
  { source: "Grammatik-2-1vz9zxd", title: "Sonuç bildirme", leaves: [
    { key: "deshalb-deswegen-darum-daher", title: "Ana cümlede sonuç", form: "deshalb · deswegen · darum · daher",
      rule: "Sonuç belirten bu zarflar ilk sıradaysa çekimli fiil hemen ardından gelir.", ids: ["gram-1fas0hs","gram-p9pj1m"] },
    { key: "sodass", title: "Yan cümlede sonuç", form: "sodass",
      rule: "Sodass bir sonuca bağlar ve çekimli fiili yan cümlenin sonuna gönderir.", prompt: "Der Bus kam zu spät, [sodass|so dass] wir den Zug verpassten. (Folge, Konjunktion mit so)" },
    { key: "so-dass", title: "Dereceye bağlı sonuç", form: "so …, dass …",
      rule: "So bir sıfatın veya zarfın derecesini, dass yan cümlesi bunun sonucunu belirtir.", ids: ["gram-r1fywn"] },
  ] },
  { source: "Grammatik-2-wn4xb4", title: "Aitlik bildirme", leaves: [
    { key: "des-e-s", title: "Eril ve nötr isimlerde Genitiv", form: "des …-(e)s",
      rule: "Eril ve nötr tekil isimlerde belirli artikel des olur. İsim çoğunlukla -s veya -es alır.", ids: ["gram-phwf86","gram-8ab06m"] },
    { key: "der-tasche-der-gerate", title: "Dişil ve çoğul isimlerde Genitiv", form: "der Tasche · der Geräte",
      rule: "Belirli artikel hem dişil tekilde hem çoğulda der olur.", ids: ["gram-1m94agx"] },
    { key: "von-dativ", title: "Von ile aitlik", form: "von + Dativ",
      rule: "Sahibi von ile belirtirken edattan sonraki isim grubunu Dativ yap.", prompt: "Das ist die Tasche von [meiner Schwester]. (meine Schwester)" },
  ] },
  { source: "Grammatik-2-1x9u86d", title: "Genitiv alan edatlar", leaves: [
    { key: "wegen", title: "Neden bildiren edat", form: "wegen",
      rule: "Wegen’den sonra nedeni bildiren isim grubunu bu kullanımda Genitiv yap.", ids: ["gram-yysa8c","gram-184pb6w"] },
    { key: "trotz", title: "Engele rağmen gerçekleşen olay", form: "trotz",
      rule: "Trotz’dan sonra engeli belirten isim grubunu Genitiv yap.", ids: ["gram-ff4si6"] },
  ] },
  { source: "Grammatik-3-3slv8b", title: "Präteritum çekimi", leaves: [
    { key: "arbeiten-arbeitete", title: "Düzenli fiiller", form: "arbeiten → arbeitete",
      rule: "Fiil köküne -te ve kişi eki getir. Arbeiten gibi fiillerde araya e girer.", ids: ["gram-s9hx4e"] },
    { key: "gehen-ging", title: "Düzensiz fiiller", form: "gehen → ging",
      rule: "Güçlü fiillerin Präteritum kökünü öğren ve kişiye göre çekimle.", ids: ["gram-4w7abo","gram-12lnrnm"] },
    { key: "bringen-brachte", title: "Karma fiiller", form: "bringen → brachte",
      rule: "Bazı fiiller hem kök değiştirir hem -te alır.", prompt: "Gestern [brachte] er die Unterlagen. (bringen, Präteritum)" },
    { key: "probierte-aus", title: "Ayrılabilir fiiller", form: "probierte … aus",
      rule: "Ana cümlede çekimli fiil ikinci konumda, ayrılabilir önek sondadır.", prompt: "Sie [probierte] gestern einen neuen Beruf aus. (ausprobieren, Präteritum)" },
  ] },
  { source: "Grammatik-3-b8f9vz", title: "Geçmişi anlatırken zaman seçimi", leaves: [
    { key: "habe-gelernt-bin-aufgebrochen", title: "Konuşmada Perfekt", form: "habe gelernt · bin aufgebrochen",
      rule: "Kişisel deneyimi anlatırken haben veya sein ile Partizip II kullan.", ids: ["gram-1avenva","gram-1lhkxqd"] },
    { key: "sie-schrieb", title: "Yazılı anlatıda Präteritum", form: "sie schrieb",
      rule: "Rapor ve öykülerde geçmiş olayları sıklıkla Präteritum ile anlatırsın.", ids: ["gram-108oq9"] },
    { key: "war-hatte-musste", title: "Konuşmada kısa geçmiş biçimleri", form: "war · hatte · musste",
      rule: "Sein, haben ve modal fiiller konuşma dilinde de sık sık Präteritum ile kullanılır.", prompt: "Gestern [musste] ich länger arbeiten. (müssen, Präteritum)" },
  ] },
  { source: "Grammatik-3-f80b8d", title: "Zaman bildiren edatlar", leaves: [
    { key: "seit-an-in-vor-nach", title: "Dativ ile zaman", form: "seit · an · in · vor · nach",
      rule: "Seit başlangıç ve süreyi, an günü, in ise dönemi veya gelecekteki zamanı belirtir.", ids: ["gram-baa72p","gram-olwxbz","gram-wu6nhq"] },
    { key: "wahrend-innerhalb-ausserhalb", title: "Genitiv ile zaman", form: "während · innerhalb · außerhalb",
      rule: "Bir süreyi veya zaman aralığının içini ve dışını Genitiv alan edatlarla belirt.", prompt: "Während [des Kurses] blieb mein Handy aus. (der Kurs, Genitiv)" },
  ] },
  { source: "Grammatik-4-1bzzjcq", title: "İstek ve nezaket için Konjunktiv II", leaves: [
    { key: "konnten-sie", title: "Kibar rica", form: "könnten Sie …?",
      rule: "Bir ricayı yumuşatmak için können fiilini Konjunktiv II’de çekimle.", ids: ["gram-riojij"] },
    { key: "hatte-gern-ware", title: "İstek ve değerlendirme", form: "hätte gern · wäre",
      rule: "İstek için hätte gern, varsayımsal bir durumu nitelemek için wäre kullan.", ids: ["gram-1whh6tq","gram-1dqlakm"] },
    { key: "wurde-infinitiv", title: "Mastarla Konjunktiv II", form: "würde + Infinitiv",
      rule: "Würde özneye göre çekimlenir, asıl eylem mastarla sona gider.", prompt: "Ich [würde] gern im Ausland arbeiten. (werden, Konjunktiv II)" },
  ] },
  { source: "Grammatik-4-waxon3", title: "Varsayımsal koşullar", leaves: [
    { key: "wenn-konjunktiv-ii", title: "Gerçekleşmemiş koşul ve sonucu", form: "wenn + Konjunktiv II",
      rule: "Koşulu wenn yan cümlesinde, ona bağlı varsayımsal sonucu ana cümlede ver.", ids: ["gram-o5157v","gram-1xu2rcf","gram-1wkysct"] },
  ] },
  { source: "Grammatik-4-ubsnnl", title: "Edatlı fiillerle gönderme", leaves: [
    { key: "mit-ihr-an-ihn", title: "Kişiye gönderme", form: "mit ihr · an ihn",
      rule: "Kişiye gönderme yaparken fiilin edatını koru ve uygun kişi zamirini seç.", ids: ["gram-vb7omf"] },
    { key: "da-r-praposition", title: "Şeye veya duruma gönderme", form: "da(r) + Präposition",
      rule: "Da ile edatı birleştir. Ünlüyle başlayan edattan önce r ekle.", ids: ["gram-14wsfqh","gram-1px6yhw"] },
  ] },
  { source: "Grammatik-4-3vdbnq", title: "Edatlı fiilin tümleçleri", leaves: [
    { key: "darauf-dass", title: "Bir olguyu yan cümleyle anlatma", form: "darauf, dass …",
      rule: "Fiilin edatını darauf gibi bir sözcük taşır, dass yan cümlesi olguyu açıklar.", ids: ["gram-t6v8q3"] },
    { key: "davon-zu", title: "İkinci eylemi mastarla anlatma", form: "davon, … zu …",
      rule: "İki eylemin öznesi ortaksa uygun fiillerde mastar grubu kullanabilirsin.", ids: ["gram-62kkat"] },
    { key: "davon-ob", title: "Belirsizliği dolaylı soruyla anlatma", form: "davon, ob …",
      rule: "Yanıtın evet mi hayır mı olduğu bilinmiyorsa ob yan cümlesi kullanılır.", ids: ["gram-1h51k9i"] },
  ] },
  { source: "Grammatik-5-11prrly", title: "İsimden önce karşılaştırma", leaves: [
    { key: "komparativ-adjektivendung", title: "Daha yüksek derece", form: "Komparativ + Adjektivendung",
      rule: "Karşılaştırma biçimine ismin hâline ve artikel grubuna uygun sıfat eki getir.", ids: ["gram-8i060","gram-17oldrx"] },
    { key: "superlativ-adjektivendung", title: "En yüksek derece", form: "Superlativ + Adjektivendung",
      rule: "İsmin önündeki üstünlük biçimi de sıfat çekim eki alır.", ids: ["gram-15chhrb"] },
    { key: "mehr-weniger", title: "Miktar karşılaştırması", form: "mehr · weniger",
      rule: "Mehr ve weniger isimden önce bu kullanımda çekim eki almaz.", prompt: "Dieses Auto braucht [weniger] Strom als das alte. (wenig, Komparativ)" },
  ] },
  { source: "Grammatik-5-hes9b", title: "Amaç bildirme", leaves: [
    { key: "damit", title: "Özneli amaç cümlesi", form: "damit",
      rule: "Amaç cümlesinin kendi öznesi ve sonda çekimli fiili vardır. Özneler farklıysa damit kullan.", ids: ["gram-ss8xce"] },
    { key: "um-zu", title: "Ortak özneyle amaç", form: "um … zu",
      rule: "İki işi yapan aynı kişiyse amaç eylemini um ve zu ile mastar hâlinde verebilirsin.", ids: ["gram-qxa9v9","gram-1bezgbm"] },
  ] },
  { source: "Grammatik-6-4ckpu8", title: "Gelecek ve niyet", leaves: [
    { key: "futur-i", title: "Gelecek zaman çekimi", form: "Futur I",
      rule: "Werden şahsa göre çekimlenir, asıl fiilin mastarı sonda durur.", ids: ["gram-4xx4yr","gram-1yn01o5","gram-xbit1z"] },
    { key: "prasens-zeitangabe", title: "Zaman ifadesiyle gelecek", form: "Präsens + Zeitangabe",
      rule: "Gelecekteki zamanı belirten bir ifadeyle planını Präsens kullanarak söyleyebilirsin.", prompt: "Nächsten Montag [beginnt] der Kurs. (beginnen, Präsens)" },
    { key: "mochten-wollen-infinitiv", title: "Gelecek için istek", form: "möchten · wollen + Infinitiv",
      rule: "Planlanan eylemi yalın mastar ile sonda belirt.", prompt: "Im Sommer möchte ich in Wien [arbeiten]. (arbeiten)" },
    { key: "vorhaben-zu", title: "Planlanan eylem", form: "vorhaben + zu",
      rule: "Niyeti vorhaben ile anlatırken ikinci eylemi zu ile mastar yap.", prompt: "Ich habe vor, im Mai [umzuziehen]. (umziehen)" },
  ] },
  { source: "Grammatik-6-1lmlg25", title: "Eril isimlerde n-Deklination", leaves: [
    { key: "der-student-dem-studenten", title: "Hâle göre -n veya -en", form: "der Student → dem Studenten",
      rule: "Bu gruptaki isimler Nominativ tekil dışında -n veya -en alır.", ids: ["ex-1mvvn5p","ex-cwpjie"] },
    { key: "des-namens", title: "Name sözcüğünün özel çekimi", form: "des Namens",
      rule: "Name sözcüğü Genitiv tekilde -ns ile biter.", ids: ["ex-1xf9v1f"] },
  ] },
  { source: "Grammatik-6-pombvu", title: "İlgi cümleleri", leaves: [
    { key: "nominativ", title: "Özne olan ilgi zamiri", form: "Nominativ",
      rule: "İlgi zamiri yan cümlenin öznesiyse Nominativ kullan.", prompt: "Das ist der Bus, [der] zum Bahnhof fährt." },
    { key: "akkusativ", title: "Nesne olan ilgi zamiri", form: "Akkusativ",
      rule: "İlgi zamiri yan cümlenin Akkusativ nesnesiyse hâlini buna göre seç.", ids: ["gram-bpjosy"] },
    { key: "dativ", title: "Dativ alan fiille ilgi zamiri", form: "Dativ",
      rule: "Helfen gibi Dativ isteyen fiiller ilgi zamirinin hâlini belirler.", ids: ["gram-186jzhq"] },
    { key: "mit-der-auf-den", title: "Edatlı ilgi zamiri", form: "mit der · auf den",
      rule: "Edat ilgi zamirinin önünde durur. Zamir, edatın gerektirdiği hâli alır.", ids: ["gram-mvd3nx"] },
  ] },
  { source: "Grammatik-7-1eb2c66", title: "Daha önce tamamlanan olay", leaves: [
    { key: "hatte-partizip-ii", title: "Haben ile Plusquamperfekt", form: "hatte + Partizip II",
      rule: "Perfekt’i haben ile kurulan fiillerde önceki olayı hatte ile anlat.", ids: ["gram-14bk8v9","gram-18aw2j8","ex-pgfjn9"] },
    { key: "war-partizip-ii", title: "Sein ile Plusquamperfekt", form: "war + Partizip II",
      rule: "Perfekt’i sein ile kurulan fiillerde önceki olayı war ile anlat.", ids: ["gram-akieqz"] },
  ] },
  { source: "Grammatik-7-1nu56el", title: "Zaman bildiren yan cümleler", leaves: [
    { key: "bevor", title: "Bir olaydan önce", form: "bevor",
      rule: "Ana cümledeki eylem, bevor yan cümlesindeki eylemden önce gerçekleşir.", ids: ["gram-11rgzgp"] },
    { key: "nachdem", title: "Bir olaydan sonra", form: "nachdem",
      rule: "Nachdem yan cümlesindeki olay önce tamamlanır.", prompt: "[Nachdem] sie gegessen hatte, machte sie einen Spaziergang. (nach dem Essen)" },
    { key: "bis", title: "Bir bitiş noktasına kadar", form: "bis",
      rule: "Bis yan cümlesi ana cümledeki durumun ne zamana kadar sürdüğünü belirtir.", ids: ["gram-1gjbdpz"] },
    { key: "seit-seitdem", title: "Bir başlangıçtan bu yana", form: "seit · seitdem",
      rule: "Seit veya seitdem, devam eden durumun başlangıcını belirtir.", ids: ["gram-1sr88yn"] },
    { key: "wahrend", title: "Eşzamanlı iki olay", form: "während",
      rule: "Während yan cümlesi iki eylemin aynı zaman diliminde gerçekleştiğini gösterir.", prompt: "[Während] ich kochte, deckte er den Tisch. (beide Handlungen gleichzeitig, Konjunktion mit w)" },
  ] },
  { source: "Grammatik-8-eiia0d", title: "Brauchen ile gereklilik", leaves: [
    { key: "nicht-brauchen-zu", title: "Bir işin gerekmemesi", form: "nicht brauchen + zu",
      rule: "Bir eylemin gerekli olmadığını nicht brauchen ve zu ile belirt.", ids: ["ex-27rvb9","ex-fj913z"] },
    { key: "kein-brauchen-zu", title: "Olumsuzluğu isimde belirtme", form: "kein … brauchen + zu",
      rule: "İsim grubunda kein varsa ayrıca nicht ekleme.", ids: ["ex-12666u5"] },
    { key: "nur-brauchen-zu", title: "Yapılması yeterli olan iş", form: "nur brauchen + zu",
      rule: "Nur, belirtilen işi yapmanın yeterli olduğunu bildirir.", ids: ["ex-50qoz3"] },
  ] },
  { source: "Grammatik-8-1fn7jtq", title: "Dönüşlü zamirler", leaves: [
    { key: "mich-dich-sich", title: "Doğrudan nesne olan zamir", form: "mich · dich · sich",
      rule: "Eylemin doğrudan nesnesi özneyle aynı kişiyse Akkusativ dönüşlü zamir kullan.", ids: ["ex-odkc2t"] },
    { key: "ich-wasche-mir-die-hande", title: "Vücut bölümüyle Dativ seçimi", form: "ich wasche mir die Hände",
      rule: "Vücut bölümü Akkusativ nesneyse eylemden etkilenen kişiyi Dativ zamirle belirt.", ids: ["ex-1bs1u4h","ex-1f4g9h7"] },
  ] },
  { source: "Grammatik-8-zbywly", title: "İki parçalı bağlaçlar", leaves: [
    { key: "sowohl-als-auch", title: "İki ögeyi birlikte sayma", form: "sowohl … als auch",
      rule: "İki ögenin de geçerli olduğunu belirt.", ids: ["gram-97e9l","ex-10gb83z"] },
    { key: "nicht-nur-sondern-auch", title: "İkinci bir özellik ekleme", form: "nicht nur …, sondern auch",
      rule: "İlk özelliğe ikinci bir özellik ekle.", prompt: "Sie spielt nicht nur Klavier, [sondern auch] Geige. (zweiteiliger Konnektor)" },
    { key: "entweder-oder", title: "İki seçenek sunma", form: "entweder … oder",
      rule: "Birbirine alternatif iki seçeneği bağla.", ids: ["ex-ksnbjn","ex-3u8edr"] },
    { key: "weder-noch", title: "İki ögeyi birlikte olumsuzlama", form: "weder … noch",
      rule: "İki ögenin de geçerli olmadığını belirt.", ids: ["ex-cdlf12"] },
    { key: "zwar-aber", title: "Bir yargıyı sınırlama", form: "zwar …, aber",
      rule: "İkinci bölümde ilk yargıya bir sınırlama getir.", ids: ["ex-1i5e630"] },
    { key: "einerseits-andererseits", title: "İki yönü tartma", form: "einerseits …, andererseits",
      rule: "Bir durumun farklı yönlerini iki ana cümleyle anlat.", prompt: "Einerseits ist der Weg lang, [andererseits] ist er schön. (zweiteiliger Konnektor)" },
  ] },
  { source: "Grammatik-9-1qo8g1e", title: "Olumsuzluk", leaves: [
    { key: "kein-keine-keinen", title: "İsmi olumsuzlaştırma", form: "kein · keine · keinen",
      rule: "Belirsiz artikelli veya artikelsiz ismi kein ile olumsuzlaştır. Eki ismin cinsiyetine ve hâline göre seç.", ids: ["ex-1tqtlmq","ex-1c1hp75","ex-1poao66"] },
    { key: "nicht", title: "Eylemi olumsuzlaştırma", form: "nicht",
      rule: "Cümlenin bütününü olumsuzlarken nicht genellikle sona yakın, varsa ikinci fiil parçasının önünde durur.", ids: ["ex-p81sjf"] },
    { key: "nicht-teuer-nicht-fur-kunst", title: "Sıfatı veya edat grubunu olumsuzlaştırma", form: "nicht teuer · nicht für Kunst",
      rule: "Nicht’i yüklemdeki sıfatın veya fiili tamamlayan edat grubunun önüne getir.", prompt: "Der Eintritt ist [nicht] teuer. (Verneinung)" },
    { key: "nicht-sondern", title: "Tek bir ögeyi düzeltme", form: "nicht …, sondern …",
      rule: "Nicht’i düzeltmek istediğin günün, yerin veya başka bir ögenin hemen önüne getir.", ids: ["ex-t4490b","ex-1vvittq","ex-1oiamc","ex-1d2s1km"] },
  ] },
  { source: "Grammatik-9-w5o07a", title: "Sıfat çekimi", leaves: [
    { key: "frischer-kaffee-heissen-tee", title: "Artikelsiz özne ve nesne", form: "frischer Kaffee · heißen Tee",
      rule: "Artikelsiz isimde hâli sıfat eki gösterir. Eril tekilde Nominativ -er, Akkusativ -en alır.", ids: ["ex-1t5050d"] },
    { key: "mit-kaltem-wasser", title: "Artikelsiz Dativ", form: "mit kaltem Wasser",
      rule: "Artikelsiz Dativ’de eril ve nötr sıfat -em, dişil sıfat -er, çoğul sıfat -en alır.", prompt: "Sie malt mit [blauer] Farbe. (blau)" },
    { key: "wegen-starken-regens", title: "Artikelsiz Genitiv", form: "wegen starken Regens",
      rule: "Eril ve nötr tekilde sıfat -en alır, Genitiv’i isimdeki -(e)s gösterir.", prompt: "Wegen [starken] Windes schließt das Museum. (stark)" },
    { key: "das-neue-gerat-dem-neuen-mitarbeiter", title: "Artikelli sıfatlarla karşılaştırma", form: "das neue Gerät · dem neuen Mitarbeiter",
      rule: "Belirli artikel hâli gösterdiğinde sıfat -e veya -en alır. Bu alıştırmalarda artikelli biçimleri de karşılaştır.", ids: ["ex-12t7hvl","ex-x7ou2m"] },
  ] },
  { source: "Grammatik-10-avfxo7", title: "Aktiften edilgene geçiş", leaves: [
    { key: "aktiv-passiv", title: "Nesneyi özneye dönüştürme", form: "Aktiv → Passiv",
      rule: "Aktif cümlenin Akkusativ nesnesi edilgen cümlenin öznesi olur. Werden yeni özneye göre çekimlenir.", ids: ["gram-1ugxs8z","gram-1skqyvz","gram-119gycq"] },
    { key: "von-dativ", title: "İşi yapanı belirtme", form: "von + Dativ",
      rule: "Edilgen cümlede işi yapan kişi veya kurumu von ve Dativ ile ekle.", prompt: "Das Paket wird von [dem Boten] gebracht. (der Bote)" },
  ] },
  { source: "Grammatik-10-1tc1gt6", title: "Edilgenin zamanları", leaves: [
    { key: "wird-partizip-ii", title: "Şimdiki zamanda edilgen", form: "wird + Partizip II",
      rule: "Präsens’te werden çekimlenir ve Partizip II sona gelir.", ids: ["gram-eis1sb"] },
    { key: "wurde-partizip-ii", title: "Präteritum’da edilgen", form: "wurde + Partizip II",
      rule: "Geçmişteki edilgen olayı wurde veya wurden ile anlat.", ids: ["gram-7uyq6j"] },
    { key: "ist-partizip-ii-worden", title: "Perfekt’te edilgen", form: "ist + Partizip II + worden",
      rule: "Sein şahsa göre çekimlenir, cümle worden ile biter.", ids: ["gram-1ng5dsi"] },
  ] },
  { source: "Grammatik-10-r1yun3", title: "Modal fiille edilgen", leaves: [
    { key: "modalverb-partizip-ii-werden", title: "Modal fiilli edilgende söz dizimi", form: "Modalverb + Partizip II + werden",
      rule: "Modal fiil çekimlenir. Sonda sırasıyla Partizip II ve werden bulunur.", ids: ["gram-64ykfg","gram-2pynwy","gram-1advpjc"] },
  ] }
];

const grammarLeaves = new Map();
const familiesByChapter = new Map();
const legacyGrammarTopics = new Map();

function buildGrammarIndex() {
  for (const family of grammarFamilies) {
    const source = courseTopics.get(family.source);
    const chapter = source.chapter;
    if (!familiesByChapter.has(chapter)) familiesByChapter.set(chapter, []);
    familiesByChapter.get(chapter).push(family);
    family.topics = family.leaves.map(leaf => {
      const id = source.id + "-" + leaf.key;
      let tasks;
      if (leaf.prompt) {
        const task = addGrammarPrompt(source, leaf.prompt, leaf.rule);
        tasks = [task];
      } else {
        tasks = leaf.ids.map(taskId => courseTasks.get(taskId));
      }
      const topic = { id, chapter, group: source.group, title: leaf.title, form: leaf.form,
        rule: leaf.rule, family: family.title, tasks, references: [] };
      grammarLeaves.set(id, topic);
      return topic;
    });
  }
  // Old links and unfinished sets for this general topic predate its placement in Kapitel 9.
  const title = "Nicht ve kein";
  const oldId = "Grammatik-0-" + courseId(title);
  const nounNegation = grammarFamilies.flatMap(f => f.topics).find(t => t.tasks.some(task => task.topic === title));
  legacyGrammarTopics.set(oldId, { ...nounNegation, id: oldId, title });
}

function studyTopic(id) {
  return grammarLeaves.get(id) || courseTopics.get(id) || legacyGrammarTopics.get(id);
}
