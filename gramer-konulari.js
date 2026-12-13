"use strict";

// Each family points to the original course topic. Leaves reuse the progress IDs of its exercises.
const grammarFamilies = [
  { source: "Grammatik-1-zpaluq", de: "Infinitivgruppen mit zu", title: "Mastar grupları", leaves: [
    { key: "zu-infinitiv", de: "Infinitiv nach Verben", title: "Fiilden sonra mastar", form: "zu + Infinitiv",
      example: "Ich hoffe, bald wieder tanzen zu können.",
      rule: "Planlanan veya denenen ikinci eylemi zu ile mastar hâlinde sona getir.", ids: ["gram-1uvm8x4"],
      practice: [
        "Lea verspricht ihrem Bruder, [eine Postkarte zu schreiben]. (eine Postkarte / schreiben)",
        "Setze den Satz fort. Ich habe vor der Abfahrt vergessen, [meinen Pass einzupacken|meinen Reisepass einzupacken]. (meinen Pass / einpacken)",
      ] },
    { key: "aufzustehen", de: "Zu bei trennbaren Verben", title: "Ayrılabilir fiilde zu’nun yeri", form: "aufzustehen",
      example: "Wir versuchen, rechtzeitig loszufahren.",
      rule: "Zu, ayrılabilir önek ile fiil kökünün arasına girer.", ids: ["gram-15b1zap","gram-lvvo3t"],
      practice: [
        "Morgen fliegt Pia nach Rom. Sie hat noch viel zu tun und versucht, [online einzuchecken]. (online / einchecken)",
      ] },
    { key: "es-ist-wichtig-zu", de: "Infinitiv nach Adjektiven", title: "Sıfatla değerlendirme", form: "es ist wichtig, … zu …",
      example: "Es ist schön, dich zu sehen.",
      rule: "Sıfatın hangi eylemi değerlendirdiğini mastar grubuyla belirt.", prompt: "Es ist wichtig, die Tickets rechtzeitig [zu buchen]. (buchen)",
      practice: [
        "Bilde die Wortgruppe. Es ist anstrengend, [schwere Koffer zu tragen]. (schwere Koffer / tragen)",
        "Für Kinder ist es gefährlich, [allein über die Straße zu gehen|alleine über die Straße zu gehen]. (allein / über die Straße / gehen)",
      ] },
    { key: "zeit-haben-zu", de: "Infinitiv nach Nomen", title: "İsimli kalıptan sonra mastar", form: "Zeit haben, … zu …",
      example: "Sie hat den Wunsch, im Ausland zu studieren.",
      rule: "Zeit veya Lust haben gibi kalıpları bir mastar grubuyla tamamla.", prompt: "Wir haben Zeit, das Museum [zu besuchen]. (besuchen)",
      practice: [
        "Formuliere mit Lust. Heute haben wir keine Lust, [im Regen zu wandern]. (im Regen / wandern)",
        "Am Flughafen gibt es die Möglichkeit, [Geld zu wechseln]. (Geld / wechseln)",
      ] },
  ] },
  { source: "Grammatik-1-1j4lsga", de: "Kausalsätze", title: "Neden bildiren yan cümleler", leaves: [
    { key: "weil", de: "Nebensätze mit weil", title: "Nedeni weil ile açıklama", form: "weil",
      rule: "Warum? sorusuna yeni bir neden verirken doğrudan weil ile cevap verebilirsin. Yan cümlede çekimli fiil sona gider.",
      example: "Warum gehst du zu Fuß? – Weil mein Fahrrad kaputt ist.",
      exercises: [
        { id: "gram-1ssryxe", prompt: "Warum nehmt ihr den Bus?",
          detail: "Konuşmada doğrudan bir neden ver. Uygun bağlacı seç ve verilen sözcükleri sırala (regnet / es / stark).",
          fields: [field("Kısa yanıtın", "Weil es stark regnet")],
          hint: "Doğrudan Warum? yanıtına weil ile başla. Yan cümlenin fiili regnet en sona gelir." },
        { id: "gram-8291g5", prompt: "Ich warte. Meine Schwester kommt erst um acht an.",
          detail: "İlk cümleyi başta tut. Nedeni weil ile ekleyerek iki cümleyi birleştir.",
          fields: [field("Birleşik cümle", "Ich warte, weil meine Schwester erst um acht ankommt")],
          hint: "Ana cümlede kommt … an ayrılır. Weil ile kurulan yan cümlede ankommt birleşir ve en sona gider." }
      ],
      practice: [
        "Verbinde beide Sätze mit weil. Beginne mit „Weil“. Der Motor ist kaputt. Wir nehmen den Zug. [Weil der Motor kaputt ist, nehmen wir den Zug].",
        { id: "weil-ausfall",
          line: "Warum fährt Paul mit dem Rad? Antworte nur mit einem Nebensatz. (der Bus / heute / nicht fahren) [Weil der Bus heute nicht fährt].",
          hint: "Warum? sorusuna kısa bir neden verebilirsin. Çekimli fährt yan cümleyi bitirir." },
        { id: "weil-modal",
          line: "Du schreibst einer Freundin. „Ich komme später.“ Der Grund ist: Du musst noch arbeiten. Ergänze deine Nachricht. Ich komme später, [weil ich noch arbeiten muss].",
          hint: "Mesajı kendi ağzından yazdığın için özne ich olur. Mastar arbeiten, çekimli muss fiilinden önce gelir." },
        { id: "weil-korrektur",
          line: "Korrigiere nur die Wortstellung nach dem Komma. „Mia nimmt ein Taxi, weil sie hat den Bus verpasst.“ Mia nimmt ein Taxi, [weil sie den Bus verpasst hat].",
          hint: "Perfekt ile kurulan yan cümlede Partizip II verpasst, çekimli hat fiilinden önce gelir." },
        { id: "weil-inversion",
          line: "Stelle den Grund an den Anfang. Wir gehen ins Café, weil es regnet. [Weil es regnet, gehen wir ins Café].",
          hint: "Weil cümlesi başa da gelebilir. İlk konumu doldurduğu için ana cümle gehen wir ile devam eder." },
        { id: "weil-grund",
          line: "Der Bus hält hier nicht. Deshalb laufen wir zum Bahnhof. Beginne mit „Wir laufen“ und nenne den Grund mit weil. [Wir laufen zum Bahnhof, weil der Bus hier nicht hält].",
          hint: "Sonuç yürümemiz, neden ise otobüsün durmaması. Weil bölümünde hält sona gelir." },
      ] },
    { key: "da", de: "Nebensätze mit da", title: "Nedeni da ile öne alma", form: "da",
      rule: "Dinleyenin bildiği bir nedeni başta hatırlatırken da sık kullanılır. Yan cümlenin fiili sonda, ardından gelen ana cümlenin fiili virgülün hemen sonundadır.",
      example: "Da die Brücke gesperrt ist, nehmen wir den Bus.",
      exercises: [
        { id: "gram-dx2xbu", prompt: "Der letzte Zug ist schon weg. Wir bleiben hier.",
          detail: "Son trenin gittiğini ikiniz de biliyorsunuz. Bu nedeni da ile başa al ve iki cümleyi birleştir. Fiiller çekilmiş hâlde verildi.",
          fields: [field("Birleşik cümle", "Da der letzte Zug schon weg ist, bleiben wir hier")],
          hint: "Da ile başlayan bölüm ist ile biter. Bu bölüm ana cümlenin ilk yerini doldurur. Virgülden sonra bleiben wir gelir." }
      ],
      practice: [
        "Verbinde mit da und beginne mit dem Grund. Alle Zimmer sind belegt. Wir suchen eine andere Unterkunft. [Da alle Zimmer belegt sind, suchen wir eine andere Unterkunft].",
        "Stelle den Grund an den Anfang und verwende da. Tim bleibt zu Hause, weil er Fieber hat. [Da Tim Fieber hat, bleibt er zu Hause|Da er Fieber hat, bleibt Tim zu Hause].",
        { id: "da-reihenfolge",
          line: "Ordne alle Teile. Beginne mit „Da“. (geschlossen ist / wir / der Schalter / online / buchen) [Da der Schalter geschlossen ist, buchen wir online].",
          hint: "Özne der Schalter ile geschlossen ist aynı yan cümlededir. Virgülden sonra buchen wir gelir." },
        { id: "da-nachgestellt",
          line: "Die Straße ist gesperrt. Der Bus fährt einen Umweg. Beginne mit „Der Bus“ und füge den Grund mit da an. [Der Bus fährt einen Umweg, da die Straße gesperrt ist].",
          hint: "Da cümlesi gerekçeyi sonradan da ekleyebilir. Ana cümlede fährt ikinci yerde, yan cümlede ist sondadır." },
        { id: "da-hauptsatz",
          line: "Im Aushang ist nur die Reihenfolge nach dem Komma falsch. Korrigiere sie. „Da der Aufzug kaputt ist, die Gäste nehmen die Treppe.“ [Da der Aufzug kaputt ist, nehmen die Gäste die Treppe].",
          hint: "Baştaki da cümlesi ilk konumu doldurur. Bu yüzden virgülün ardından önce nehmen, sonra die Gäste gelir." },
        { id: "da-trennbar",
          line: "Die Fähre legt früh ab. Wir übernachten am Hafen. Beginne mit „Da die Fähre“ und verbinde die Sätze. [Da die Fähre früh ablegt, übernachten wir am Hafen].",
          hint: "Legt … ab yan cümlede birleşerek ablegt olur. Ana cümlede übernachten virgülden hemen sonra gelir." },
        { id: "da-modal",
          line: "Wir müssen um sechs aufstehen. Wir gehen früh ins Bett. Verbinde die Sätze und beginne mit „Da wir“. [Da wir um sechs aufstehen müssen, gehen wir früh ins Bett].",
          hint: "Ayrılabilir fiil burada mastar olarak aufstehen biçiminde kalır. Yan cümleyi çekimli müssen bitirir." },
        { id: "da-perfekt",
          line: "Der Gast hat schon bezahlt. Er kann direkt abreisen. Beginne mit „Da der Gast“ und behalte das Perfekt bei. [Da der Gast schon bezahlt hat, kann er direkt abreisen].",
          hint: "Nedende bezahlt hat sırası gerekir. Sonuçta çekimli kann virgülden hemen sonra gelir." },
        { id: "da-aushang",
          line: "Alle kennen die Bauarbeiten. Schreibe einen Aushang mit da und beginne mit dem Grund. (der Eingang ist gesperrt / bitte benutzen Sie den Hintereingang) [Da der Eingang gesperrt ist, benutzen Sie bitte den Hintereingang|Da der Eingang gesperrt ist, benutzen Sie den Hintereingang bitte].",
          hint: "Bilinen neden önce gelir. Kibar talimatta çekimli benutzen sözcüğünü Sie izler." },
        { id: "da-grund-finden",
          line: "Wir nehmen eine Taschenlampe mit. Im Tunnel ist es dunkel. Welcher Satz erklärt den anderen? Stelle den Grund mit da voran und behalte „wir“ bei. [Da es im Tunnel dunkel ist, nehmen wir eine Taschenlampe mit|Da es dunkel im Tunnel ist, nehmen wir eine Taschenlampe mit].",
          hint: "Karanlık olması nedendir, fener taşımak sonuçtur. Da bölümünde ist, ana cümlenin başında nehmen bulunur." },
        { id: "da-umformen",
          line: "Formuliere die bekannte Ursache als da-Satz. Wegen des Streiks fallen die Züge aus. Verwende „das Personal streikt“ und beginne mit dem Grund. [Da das Personal streikt, fallen die Züge aus].",
          hint: "Wegen ile isim grubu kullanılır. Da ile özne ve çekimli fiil gerekir. Ana cümlede aus sonda kalır." },
      ] },
    { key: "da-oder-weil", de: "Da oder weil?", title: "Bağlacı bağlama göre seçme", form: "da / weil",
      rule: "İkisi de neden bildirir ve çekimli fiili sona gönderir. Weil doğrudan Warum? yanıtlarında, da ise bilinen bir nedeni arka plan olarak sunarken sık kullanılır. Neden cümlesi ikisiyle de başa gelebilir.",
      example: "Warum fährst du mit dem Bus? – Weil es regnet. / Da es regnet, fällt unser Picknick aus.",
      exercises: [
        { id: "kausal-dialog", prompt: "„Warum kommst du erst morgen?“ – „___ ich heute arbeiten muss.“",
          detail: "Gündelik konuşmada soruya tek bir yan cümleyle yanıt veriyorsun. Hangi bağlaç daha doğal?",
          options: ["Da", "Weil"], fields: [field("Bağlaç", "Weil")],
          hint: "Tek başına verilen doğrudan Warum? yanıtı tipik olarak weil ile başlar. Çekimli modal fiil muss sonda kalır." },
        { id: "kausal-hintergrund", prompt: "___ die Halle, wie Sie bereits wissen, renoviert wird, findet das Konzert im Freien statt.",
          detail: "Resmî duyuruda okurun zaten bildiği nedeni arka plan olarak sunuyorsun. Bu anlatıma daha tipik olan bağlacı seç.",
          options: ["Da", "Weil"], fields: [field("Bağlaç", "Da")],
          hint: "Wie Sie bereits wissen nedeni bilinen bir bilgi olarak sunar. Bu üslupta da tipiktir. Weil de dilbilgisi bakımından mümkündür." },
        { id: "kausal-offen", prompt: "Die Fähre fährt heute nicht. Der Wind ist zu stark.",
          detail: "Nedeni başa al. Da veya weil kullanarak verilen iki cümleyi tek cümleye dönüştür.",
          fields: [field("Birleşik cümle", "Da der Wind zu stark ist, fährt die Fähre heute nicht", "Weil der Wind zu stark ist, fährt die Fähre heute nicht")],
          hint: "İki bağlaç da burada olur. Nedeni bitiren ist virgülden önce, sonucu anlatan fährt ise virgülden hemen sonra gelir." }
      ],
      practice: [
        { id: "kausal-telefon",
          line: "„Warum bist du noch zu Hause?“ – Antworte im Gespräch mit einem kurzen Nebensatz. (ich / auf ein Paket / warten) [Weil ich auf ein Paket warte].",
          hint: "Doğrudan Warum? sorusuna bağımsız kısa yanıt verirken weil doğaldır. Warte sonda gelir." },
        { id: "kausal-neutral",
          line: "Runde den Bericht mit einem Grund ab. Wir verschieben die Reise, [weil unser Kind krank ist|da unser Kind krank ist]. (da oder weil / unser Kind ist krank)",
          hint: "Nedeni ana cümleden sonra veriyorsun. Burada iki bağlaç da aynı fiil sırasını gerektirir." },
        { id: "kausal-bekannt",
          line: "„Wie ihr wisst, wird unser Büro renoviert.“ Stelle diesen bekannten Grund an den Anfang einer Rundmail. Verwende da oder weil. (unser Büro wird renoviert / wir arbeiten zu Hause) [Da unser Büro renoviert wird, arbeiten wir zu Hause|Weil unser Büro renoviert wird, arbeiten wir zu Hause].",
          hint: "Bilinen nedeni bir duyuruda öne alırken da tipiktir. Weil de gerekçeyi anlatır. Her iki durumda da wird yan cümlenin sonundadır." },
        { id: "kausal-verbwahl",
          line: "Ändere nur die falsche Wortstellung. „Der Zug wartet, weil sind noch nicht alle eingestiegen.“ [Der Zug wartet, weil noch nicht alle eingestiegen sind].",
          hint: "Bağlaç doğru seçilmiş. Perfekt yardımcı fiili sind, eingestiegen sözcüğünden sonra gelir." },
        { id: "kausal-perspektive",
          line: "„Der Weg ist vereist. Deshalb gehen wir langsam.“ Beginne mit dem Grund und ersetze deshalb durch einen kausalen Nebensatz. [Da der Weg vereist ist, gehen wir langsam|Weil der Weg vereist ist, gehen wir langsam].",
          hint: "Buzlanma neden olduğu için yan cümleye girer. Da ve weil başta kullanılabilir, ana cümle gehen wir ile başlar." },
      ] },
  ] },
  { source: "Grammatik-1-jqcyob", de: "Konzessivsätze", title: "Karşıtlık bildiren yan cümleler", leaves: [
    { key: "obwohl", de: "Nebensätze mit obwohl", title: "Beklentiye aykırı durum", form: "obwohl",
      example: "Obwohl der Laden klein ist, finden wir alles.",
      rule: "Obwohl ile bir engeli belirt ve buna rağmen gerçekleşen olayı ana cümlede anlat.", ids: ["gram-jx27yl","gram-59wn4b","gram-xlomy7"] },
  ] },
  { source: "Grammatik-2-1axnvmz", de: "Lassen + Infinitiv", title: "Bir işi başkasına yaptırma", leaves: [
    { key: "lassen-infinitiv", de: "Lassen im Präsens", title: "Şimdiki zamanda yaptırma", form: "lassen + Infinitiv",
      example: "Mira lässt ihren Mantel reinigen.",
      rule: "Lassen şahsa göre çekimlenir ve işin kendisi yalın mastarla sona gider.", ids: ["gram-1vg6i65","gram-11vm4yy"],
      practice: [
        "Bilde einen Satz mit lassen. Beginne mit „Die Ärztin“. (die Ärztin / den Patienten / warten) [Die Ärztin lässt den Patienten warten].",
      ] },
    { key: "haben-infinitiv-lassen", de: "Lassen im Perfekt", title: "Geçmiş zamanda yaptırma", form: "haben + Infinitiv + lassen",
      example: "Mira hat ihren Mantel reinigen lassen.",
      rule: "Perfekt’te haben çekimlenir. Sonda işin mastarı ve lassen yer alır.", ids: ["gram-4db76t"],
      practice: [
        "Gestern war Leas Fahrrad kaputt. Erzähle im Perfekt und beginne mit „Lea“. (Lea / ihr Fahrrad / reparieren lassen) [Lea hat ihr Fahrrad reparieren lassen].",
        "Antworte im Perfekt mit „Wir“. Habt ihr die Fenster selbst geputzt? Nein, [wir haben die Fenster putzen lassen|wir haben sie putzen lassen]. (putzen lassen)",
      ] },
  ] },
  { source: "Grammatik-2-1vz9zxd", de: "Folgen ausdrücken", title: "Sonuç bildirme", leaves: [
    { key: "deshalb-deswegen-darum-daher", de: "Deshalb, deswegen, darum und daher", title: "Ana cümlede sonuç", form: "deshalb · deswegen · darum · daher",
      example: "Die Straße ist gesperrt. Deshalb fährt der Bus heute anders.",
      rule: "Sonuç belirten bu zarflar ilk sıradaysa çekimli fiil hemen ardından gelir.", ids: ["gram-1fas0hs","gram-p9pj1m"],
      practice: [
        "Dein Zug fällt aus. Drücke die Folge mit einem Adverb am Satzanfang aus. Verwende alle Wörter. (ich / den Bus / nehmen) [Deswegen nehme ich den Bus|Daher nehme ich den Bus|Deshalb nehme ich den Bus|Darum nehme ich den Bus].",
      ] },
    { key: "sodass", de: "Nebensätze mit sodass", title: "Yan cümlede sonuç", form: "sodass",
      example: "Der Bus fuhr früher los, sodass alle pünktlich ankamen.",
      rule: "Sodass bir sonuca bağlar ve çekimli fiili yan cümlenin sonuna gönderir.", prompt: "Der Bus kam zu spät, [sodass|so dass] wir den Zug verpassten. (Folge, Konjunktion mit so)",
      practice: [
        "Drücke die Folge mit sodass aus. Die Schlange war lang, [sodass wir den Zug verpassten|so dass wir den Zug verpassten]. (wir / den Zug / verpassen, Präteritum)",
        "Verbinde mit sodass. Das Hotel hatte kein Zimmer frei. Wir mussten weiterfahren. [Das Hotel hatte kein Zimmer frei, sodass wir weiterfahren mussten|Das Hotel hatte kein Zimmer frei, so dass wir weiterfahren mussten].",
      ] },
    { key: "so-dass", de: "So …, dass …", title: "Dereceye bağlı sonuç", form: "so …, dass …",
      example: "Die Tasche ist so schwer, dass ich sie kaum tragen kann.",
      rule: "So bir sıfatın veya zarfın derecesini, dass yan cümlesi bunun sonucunu belirtir.", ids: ["gram-r1fywn"],
      practice: [
        "Welchen Grad und welche Folge beschreibt der Satz? Verbinde mit so und dass. Der Koffer war sehr schwer. Niemand konnte ihn tragen. [Der Koffer war so schwer, dass niemand ihn tragen konnte].",
        "Ergänze ab dem Adjektiv und benutze so und dass. Das Radio ist [so laut, dass ich nichts höre|so laut, dass ich nichts hören kann]. (laut / ich höre nichts)",
      ] },
  ] },
  { source: "Grammatik-2-wn4xb4", de: "Zugehörigkeit ausdrücken", title: "Aitlik bildirme", leaves: [
    { key: "des-e-s", de: "Genitiv bei Maskulina und Neutra", title: "Eril ve nötr isimlerde Genitiv", form: "des …-(e)s",
      example: "Der Eingang des Hotels liegt hinten.",
      rule: "Eril ve nötr tekil isimlerde belirli artikel des olur. İsim çoğunlukla -s veya -es alır.", ids: ["gram-phwf86","gram-8ab06m"],
      practice: [
        "Verbinde die Nomen ohne von. Wem gehört die rote Tür? Sie ist die Tür [des neuen Büros]. (das neue Büro)",
      ] },
    { key: "der-tasche-der-gerate", de: "Genitiv bei Feminina und im Plural", title: "Dişil ve çoğul isimlerde Genitiv", form: "der Tasche · der Geräte",
      example: "Die Schlüssel der Gäste liegen hier.",
      rule: "Belirli artikel hem dişil tekilde hem çoğulda der olur.", ids: ["gram-1m94agx"],
      practice: [
        "Formuliere ohne von. Die Displays von den Geräten sind kaputt. Die Displays [der Geräte] sind kaputt.",
        { id: "gram-eoh1wo", line: "Auf dem Plan stehen Zeiten für mehrere internationale Züge. Ergänze die Genitivgruppe. Die Ankunftszeiten [der internationalen Züge] stehen auf dem Plan. (die internationalen Züge)", hint: "Çoğul Genitiv’de artikel der, ardından sıfat eki -en olur." },
      ] },
    { key: "von-dativ", de: "Von + Dativ", title: "Von ile aitlik", form: "von + Dativ",
      example: "Das sind die Pläne von unserem neuen Haus.",
      rule: "Sahibi von ile belirtirken edattan sonraki isim grubunu Dativ yap.", prompt: "Das ist die Tasche von [meiner Schwester]. (meine Schwester)",
      practice: [
        "Wem gehört der Schirm? Er ist [von meinem Vater]. (von / mein Vater)",
        "Schreibe die markierte Beziehung mit von. Die Fahrräder der Kinder stehen draußen. Die Fahrräder [von den Kindern] stehen draußen.",
      ] },
  ] },
  { source: "Grammatik-2-1x9u86d", de: "Präpositionen mit Genitiv", title: "Genitiv alan edatlar", leaves: [
    { key: "wegen", de: "Wegen + Genitiv", title: "Neden bildiren edat", form: "wegen",
      example: "Wegen des Nebels startet das Flugzeug später.",
      rule: "Wegen’den sonra nedeni bildiren isim grubunu bu kullanımda Genitiv yap.", ids: ["gram-yysa8c","gram-184pb6w"],
      practice: [
        "Was ist der Grund für die Verspätung? Formuliere mit wegen und Genitiv. Der Zug fährt später [wegen eines technischen Problems|wegen eines technischen Problemes]. (ein technisches Problem)",
      ] },
    { key: "trotz", de: "Trotz + Genitiv", title: "Engele rağmen gerçekleşen olay", form: "trotz",
      example: "Trotz des Nebels startet das Flugzeug pünktlich.",
      rule: "Trotz’dan sonra engeli belirten isim grubunu Genitiv yap.", ids: ["gram-ff4si6"],
      practice: [
        "Das Gerät funktioniert immer noch, [trotz seines Alters]. (trotz / sein Alter)",
        "Formuliere die Wortgruppe am Satzanfang mit trotz. Obwohl es viele Beschwerden gibt, bleibt der Laden offen. [Trotz vieler Beschwerden] bleibt der Laden offen.",
      ] },
  ] },
  { source: "Grammatik-3-3slv8b", de: "Verbformen im Präteritum", title: "Präteritum çekimi", leaves: [
    { key: "arbeiten-arbeitete", de: "Regelmäßige Verben", title: "Düzenli fiiller", form: "arbeiten → arbeitete",
      example: "Letzten Winter wohnte ich in Mainz.",
      rule: "Fiil köküne -te ve kişi eki getir. Arbeiten gibi fiillerde araya e girer.", ids: ["gram-s9hx4e"],
      practice: [
        "Als Kinder [sammelten] wir bunte Steine. (sammeln, Präteritum)",
        "Erzähle in der Vergangenheit. Du wartest vor dem Rathaus. Damals [wartetest du vor dem Rathaus]. (Präteritum)",
      ] },
    { key: "gehen-ging", de: "Unregelmäßige Verben", title: "Düzensiz fiiller", form: "gehen → ging",
      example: "Gestern las sie die Nachricht.",
      rule: "Güçlü fiillerin Präteritum kökünü öğren ve kişiye göre çekimle.", ids: ["gram-4w7abo","gram-12lnrnm"],
      practice: [
        "Beginne den Bericht mit „Das Kind“. (das Kind / die Geldbörse / finden, Präteritum) [Das Kind fand die Geldbörse].",
      ] },
    { key: "bringen-brachte", de: "Gemischte Verben", title: "Karma fiiller", form: "bringen → brachte",
      example: "Niemand kannte seine Adresse.",
      rule: "Bazı fiiller hem kök değiştirir hem -te alır.", prompt: "Gestern [brachte] er die Unterlagen. (bringen, Präteritum)",
      practice: [
        "Damals [dachten] wir oft an den Umzug. (denken, Präteritum)",
        "Schreibe den Satz im Präteritum. Die neuen Nachbarn kennen den Weg. [Die neuen Nachbarn kannten den Weg].",
      ] },
    { key: "probierte-aus", de: "Trennbare Verben", title: "Ayrılabilir fiiller", form: "probierte … aus",
      example: "Am Morgen rief er seine Eltern an.",
      rule: "Ana cümlede çekimli fiil ikinci konumda, ayrılabilir önek sondadır.", prompt: { id: "gram-1g9lqfx", line: "Setze den Satz ins Präteritum. Die Köchin probiert ein neues Rezept aus. Beginne mit „Die Köchin“. [Die Köchin probierte ein neues Rezept aus].", hint: "Çekimli probierte ikinci konumda kalır, önek aus cümleyi bitirir." },
      practice: [
        "Bilde den ganzen Satz im Präteritum. Beginne mit „Mia“. (Mia / das Licht / ausschalten) [Mia schaltete das Licht aus].",
        "Schreibe den ganzen Satz im Präteritum. Der Unterricht fängt um acht an. [Der Unterricht fing um acht an].",
      ] },
  ] },
  { source: "Grammatik-3-b8f9vz", de: "Vergangenes erzählen", title: "Geçmişi anlatırken zaman seçimi", leaves: [
    { key: "habe-gelernt-bin-aufgebrochen", de: "Perfekt im Gespräch", title: "Konuşmada Perfekt", form: "habe gelernt · bin aufgebrochen",
      example: "Wir sind nach Köln gefahren und haben Freunde besucht.",
      rule: "Kişisel deneyimi anlatırken haben veya sein ile Partizip II kullan.", ids: ["gram-1avenva","gram-1lhkxqd"],
      practice: [
        "Am Telefon erzählst du wie im Beispiel „Ich habe schon gepackt“. Was ist mit dem Ticket passiert? Beginne mit „Ich“. (ich / mein Ticket / verlieren) [Ich habe mein Ticket verloren].",
      ] },
    { key: "sie-schrieb", de: "Präteritum in Erzählungen", title: "Yazılı anlatıda Präteritum", form: "sie schrieb",
      example: "Die Tür ging auf. Eine Frau trat ein.",
      rule: "Rapor ve öykülerde geçmiş olayları sıklıkla Präteritum ile anlatırsın.", ids: ["gram-108oq9"],
      practice: [
        "Dasselbe Ereignis steht jetzt im schriftlichen Bericht. Setze den Erzählstil fort. „Der Reisende stieg aus. Er [verlor sein Ticket].“ (sein Ticket / verlieren)",
        "Setze die Erzählung im Stil des ersten Satzes fort. „Mina verließ das Büro. Vor dem Haus [traf sie ihren Nachbarn]“. (sie / ihren Nachbarn / treffen)",
      ] },
    { key: "war-hatte-musste", de: "War, hatte und Modalverben im Gespräch", title: "Konuşmada kısa geçmiş biçimleri", form: "war · hatte · musste",
      example: "Ich hatte Fieber und konnte nicht kommen.",
      rule: "Sein, haben ve modal fiiller konuşma dilinde de sık sık Präteritum ile kullanılır.", prompt: "Gestern [musste] ich länger arbeiten. (müssen, Präteritum)",
      practice: [
        "Am Telefon fragt jemand: „Warum bist du gestern nicht gekommen?“ Antworte mit der kurzen Vergangenheitsform. „Ich [war] krank.“ (sein)",
        "„Konntet ihr die Kollegin anrufen?“ – „Nein, wir [hatten] ihre Nummer nicht.“ (haben, kurze Vergangenheitsform)",
      ] },
  ] },
  { source: "Grammatik-3-f80b8d", de: "Temporale Präpositionen", title: "Zaman bildiren edatlar", leaves: [
    { key: "seit-an-in-vor-nach", de: "Zeitangaben mit Dativ", title: "Dativ ile zaman", form: "seit · an · in · vor · nach",
      example: "Vor dem Essen ging sie spazieren. Nach dem Essen schlief sie.",
      rule: "Seit başlangıç ve süreyi, an günü, in ise dönemi veya gelecekteki zamanı belirtir.", ids: ["gram-baa72p","gram-olwxbz","gram-wu6nhq"],
      practice: [
        "Das Konzert endet um zehn. Um elf beginnt der Abbau. Welches Wort passt, vor oder nach? Die Bühne wird erst [nach] dem Konzert abgebaut.",
        "Erst anmelden, dann teilnehmen. Wähle vor oder nach und ergänze den Artikel. Die Anmeldung ist nur [vor dem] Kursbeginn möglich. (der Kursbeginn)",
        "Der Kurs startet am 3. Mai. Von diesem Tag an steht der Raum offen. Wähle ab oder bis zu. [Ab] dem 3. Mai können alle hinein.",
        "Die Kinder bleiben im Hort, bis die Ferien beginnen. Wähle ab oder bis zu und verbinde mit dem Artikel. Der Hort bleibt [bis zum|bis zu dem] Ferienbeginn geöffnet.",
      ] },
    { key: "wahrend-innerhalb-ausserhalb", de: "Zeitangaben mit Genitiv", title: "Genitiv ile zaman", form: "während · innerhalb · außerhalb",
      example: "Während der Pause bleibt das Büro geschlossen.",
      rule: "Bir süreyi veya zaman aralığının içini ve dışını Genitiv alan edatlarla belirt.", prompt: "Während [des Kurses] blieb mein Handy aus. (der Kurs, Genitiv)",
      practice: [
        "Der Vertrag gibt dir vierzehn Tage Zeit. Wähle innerhalb oder außerhalb und ergänze die ganze Wortgruppe. Die Antwort muss [innerhalb der Frist] eintreffen. (die Frist)",
        "Die Praxis schließt um 18 Uhr. Um 20 Uhr ist nur der Notdienst erreichbar. Das ist [außerhalb der Sprechzeiten]. (innerhalb oder außerhalb / die Sprechzeiten)",
      ] },
  ] },
  { source: "Grammatik-4-1bzzjcq", de: "Konjunktiv II", title: "İstek ve nezaket için Konjunktiv II", leaves: [
    { key: "konnten-sie", de: "Höfliche Bitten mit könnten", title: "Kibar rica", form: "könnten Sie …?",
      example: "Könnten Sie bitte die Tür schließen?",
      rule: "Bir ricayı yumuşatmak için können fiilini Konjunktiv II’de çekimle.", ids: ["gram-riojij"],
      practice: [
        "Bitte eine Freundin mit können höflich um Hilfe. [Könntest du mir helfen|Könntest du mir bitte helfen]? (du / mir / helfen)",
        "Du bittest zwei Kollegen gemeinsam um Ruhe. Benutze können in der höflichen Wunschform. [Könntet ihr bitte leiser sprechen|Könntet ihr leiser sprechen]? (ihr / bitte / leiser sprechen)",
      ] },
    { key: "hatte-gern-ware", de: "Wünsche mit hätte und Aussagen mit wäre", title: "İstek ve değerlendirme", form: "hätte gern · wäre",
      example: "Ich hätte gern ein ruhiges Zimmer. Ein Balkon wäre schön.",
      rule: "İstek için hätte gern, varsayımsal bir durumu nitelemek için wäre kullan.", ids: ["gram-1whh6tq","gram-1dqlakm"],
      practice: [
        "Ich arbeite heute bis spät. Ergänze meinen Wunsch mit der passenden Form von haben oder sein. „Wenn ich doch schon zu Hause [wäre]!“",
      ] },
    { key: "wurde-infinitiv", de: "Würde + Infinitiv", title: "Mastarla Konjunktiv II", form: "würde + Infinitiv",
      example: "Mit mehr Urlaub würden wir öfter wandern.",
      rule: "Würde özneye göre çekimlenir, asıl eylem mastarla sona gider.", prompt: { id: "gram-c19416", line: "Stelle dir eine andere Arbeit vor. Ergänze ab dem Verb in der würde-Form. Ich [würde gern im Ausland arbeiten|würde gerne im Ausland arbeiten]. (gern / im Ausland / arbeiten)", hint: "Würde çekimlenir. Asıl eylem arbeiten mastar biçiminde sona gider." },
      practice: [
        "Verwende die würde-Form und beginne mit „Wir“. (wir / gern / länger / bleiben) [Wir würden gern länger bleiben|Wir würden gerne länger bleiben].",
        "Wie lautet die Frage mit der würde-Form? (du / den Job / annehmen) [Würdest du den Job annehmen]?",
      ] },
  ] },
  { source: "Grammatik-4-waxon3", de: "Irreale Bedingungssätze", title: "Varsayımsal koşullar", leaves: [
    { key: "wenn-konjunktiv-ii", de: "Wenn-Sätze im Konjunktiv II", title: "Gerçekleşmemiş koşul ve sonucu", form: "wenn + Konjunktiv II",
      example: "Wenn das Wetter besser wäre, könnten wir draußen sitzen.",
      rule: "Koşulu wenn yan cümlesinde, ona bağlı varsayımsal sonucu ana cümlede ver.", ids: ["gram-o5157v","gram-1xu2rcf","gram-1wkysct"],
      practice: [
        "Es regnet. Wir können nicht draußen arbeiten. Beschreibe das Gegenteil und beginne mit „Wenn“. (nicht regnen, würde-Form / draußen arbeiten können) [Wenn es nicht regnen würde, könnten wir draußen arbeiten].",
      ] },
  ] },
  { source: "Grammatik-4-ubsnnl", de: "Pronomen nach Präpositionen", title: "Edatlı fiillerle gönderme", leaves: [
    { key: "mit-ihr-an-ihn", de: "Präposition + Personalpronomen", title: "Kişiye gönderme", form: "mit ihr · an ihn",
      example: "Sie fragt nach dem Nachbarn. Sie fragt nach ihm.",
      rule: "Kişiye gönderme yaparken fiilin edatını koru ve uygun kişi zamirini seç.", ids: ["gram-vb7omf"],
      practice: [
        "Tom wartet auf seinen Chef. Der Chef kommt gleich. Tom wartet [auf ihn]. (ersetze seinen Chef)",
        "Wir telefonieren oft mit unseren Eltern. Wir telefonieren oft [mit ihnen]. (ersetze unseren Eltern)",
      ] },
    { key: "da-r-praposition", de: "Pronominaladverbien mit da(r)-", title: "Şeye veya duruma gönderme", form: "da(r) + Präposition",
      example: "Sie fragt nach dem Ergebnis. Sie fragt danach.",
      rule: "Da ile edatı birleştir. Ünlüyle başlayan edattan önce r ekle.", ids: ["gram-14wsfqh","gram-1px6yhw"],
      practice: [
        "Ihr wollt über den Vertrag sprechen. Ersetze den Vertrag durch einen kurzen Verweis. Wir sprechen morgen [darüber].",
      ] },
  ] },
  { source: "Grammatik-4-3vdbnq", de: "Ergänzungen bei Verben mit Präposition", title: "Edatlı fiilin tümleçleri", leaves: [
    { key: "darauf-dass", de: "Dass-Sätze mit Pronominaladverb", title: "Bir olguyu yan cümleyle anlatma", form: "darauf, dass …",
      example: "Wir achten darauf, dass die Tür geschlossen bleibt.",
      rule: "Fiilin edatını darauf gibi bir sözcük taşır, dass yan cümlesi olguyu açıklar.", ids: ["gram-t6v8q3"],
      practice: [
        "Die Lieferung kommt pünktlich. Ergänze die ganze Aussage aus Sicht der Kundin. „Ich rechne [damit, dass die Lieferung pünktlich kommt].“",
        "Deine Schwester bekommt die Stelle. Das freut dich. Formuliere den zweiten Teil mit dem Verb sich freuen über. Ich freue mich [darüber, dass meine Schwester die Stelle bekommt|darüber, dass sie die Stelle bekommt].",
      ] },
    { key: "davon-zu", de: "Infinitivgruppen mit Pronominaladverb", title: "İkinci eylemi mastarla anlatma", form: "davon, … zu …",
      example: "Er freut sich darauf, euch zu besuchen.",
      rule: "İki eylemin öznesi ortaksa uygun fiillerde mastar grubu kullanabilirsin.", ids: ["gram-62kkat"],
      practice: [
        "Mina träumt von einem eigenen Café. Formuliere den Wunsch mit einem Infinitiv. Mina träumt [davon, ein eigenes Café zu eröffnen]. (ein eigenes Café / eröffnen)",
        "Ergänze die Absicht ohne zweiten Nebensatz. Das Team bemüht sich [darum, die Wartezeit zu verkürzen]. (sich bemühen um / die Wartezeit verkürzen)",
      ] },
    { key: "davon-ob", de: "Ob-Sätze mit Pronominaladverb", title: "Belirsizliği dolaylı soruyla anlatma", form: "davon, ob …",
      example: "Es kommt darauf an, ob noch Plätze frei sind.",
      rule: "Yanıtın evet mi hayır mı olduğu bilinmiyorsa ob yan cümlesi kullanılır.", ids: ["gram-1h51k9i"],
      practice: [
        "Kommt genug Geld zusammen? Das ist noch offen. Unser Plan hängt [davon ab, ob genug Geld zusammenkommt]. (abhängen von / die offene Frage)",
        "Gibt es am Sonntag einen Bus? Wir sind uns unsicher. Wir sprechen [darüber, ob es am Sonntag einen Bus gibt|darüber, ob es einen Bus am Sonntag gibt]. (sprechen über / die offene Frage)",
      ] },
  ] },
  { source: "Grammatik-5-11prrly", de: "Vergleiche vor Nomen", title: "İsimden önce karşılaştırma", leaves: [
    { key: "komparativ-adjektivendung", de: "Komparativ vor Nomen", title: "Daha yüksek derece", form: "Komparativ + Adjektivendung",
      example: "Wir brauchen einen längeren Tisch.",
      rule: "Karşılaştırma biçimine ismin hâline ve artikel grubuna uygun sıfat eki getir.", ids: ["gram-8i060","gram-17oldrx"],
      practice: [
        "Die alte Lampe ist zu dunkel. Ich ersetze sie durch eine [hellere] Lampe. (hell)",
      ] },
    { key: "superlativ-adjektivendung", de: "Superlativ vor Nomen", title: "En yüksek derece", form: "Superlativ + Adjektivendung",
      example: "Das war der schönste Tag der Reise.",
      rule: "İsmin önündeki üstünlük biçimi de sıfat çekim eki alır.", ids: ["gram-15chhrb"],
      practice: [
        "Drei Wege führen zum Bahnhof. Auf dem [schnellsten] Weg brauche ich nur fünf Minuten. (schnell, höchste Stufe)",
        "Unter allen Geräten verbraucht dieses am wenigsten Strom. Es ist das [sparsamste] Gerät. (sparsam)",
      ] },
    { key: "mehr-weniger", de: "Mehr und weniger", title: "Miktar karşılaştırması", form: "mehr · weniger",
      example: "Im Winter haben wir weniger Licht als im Sommer.",
      rule: "Mehr ve weniger isimden önce bu kullanımda çekim eki almaz.", prompt: "Dieses Auto braucht [weniger] Strom als das alte. (wenig, Komparativ)",
      practice: [
        "Früher fuhr ein Bus pro Stunde, jetzt fahren drei. Heute fahren [mehr] Busse als früher.",
        "Im Januar gab es acht Frosttage, im Februar nur zwei. Im Februar gab es [weniger] Frosttage als im Januar.",
      ] },
  ] },
  { source: "Grammatik-5-hes9b", de: "Finalsätze", title: "Amaç bildirme", leaves: [
    { key: "damit", de: "Nebensätze mit damit", title: "Özneli amaç cümlesi", form: "damit",
      example: "Sie schreibt groß, damit auch die Kinder alles lesen können.",
      rule: "Amaç cümlesinin kendi öznesi ve sonda çekimli fiili vardır. Özneler farklıysa damit kullan.", ids: ["gram-ss8xce"],
      practice: [
        "Der Vater öffnet das Fenster. Seine Tochter soll besser schlafen können. Ergänze das Ziel. Der Vater öffnet das Fenster, [damit seine Tochter besser schlafen kann].",
        "Fasse den Zweck als Nebensatz. Auf dem Schild steht ein Pfeil, [damit die Besucher den Eingang finden]. (die Besucher sollen den Eingang finden)",
      ] },
    { key: "um-zu", de: "Um … zu + Infinitiv", title: "Ortak özneyle amaç", form: "um … zu",
      example: "Sie geht zum Bahnhof, um ihre Freundin abzuholen.",
      rule: "İki işi yapan aynı kişiyse amaç eylemini um ve zu ile mastar hâlinde verebilirsin.", ids: ["gram-qxa9v9","gram-1bezgbm"],
      practice: [
        "Drücke den Zweck mit einer Infinitivgruppe aus. Ich gehe zum Fundbüro, [um meinen Schlüssel abzuholen]. (meinen Schlüssel abholen)",
      ] },
  ] },
  { source: "Grammatik-6-4ckpu8", de: "Zukunft und Absichten", title: "Gelecek ve niyet", leaves: [
    { key: "futur-i", de: "Futur I mit werden", title: "Gelecek zaman çekimi", form: "Futur I",
      example: "Am Sonntag werde ich dich besuchen.",
      rule: "Werden şahsa göre çekimlenir, asıl fiilin mastarı sonda durur.", ids: ["gram-4xx4yr","gram-1yn01o5","gram-xbit1z"] },
    { key: "prasens-zeitangabe", de: "Präsens mit Zeitangabe", title: "Zaman ifadesiyle gelecek", form: "Präsens + Zeitangabe",
      example: "Am Freitag beginnt unser Urlaub.",
      rule: "Gelecekteki zamanı belirten bir ifadeyle planını Präsens kullanarak söyleyebilirsin.", prompt: { id: "gram-187cky3", line: "Der Kalender zeigt einen festen Termin. Verwende Präsens mit Zeitangabe und beginne mit „Nächsten Montag“. (der Kurs / beginnen) [Nächsten Montag beginnt der Kurs].", hint: "Nächsten Montag geleceği gösterir. Zaman ifadesinden sonra Präsens fiil, ardından özne gelir." },
      practice: [
        "Der Fahrplan für morgen steht fest. Um sieben [fährt unser Zug ab]. (unser Zug / abfahren, Präsens)",
        "Welcher Satz passt in den Kalender? Beginne mit „Am Dienstag“ und benutze das Präsens. (wir / die Schule / besuchen) [Am Dienstag besuchen wir die Schule].",
      ] },
    { key: "mochten-wollen-infinitiv", de: "Wünsche mit möchten und wollen", title: "Gelecek için istek", form: "möchten · wollen + Infinitiv",
      example: "Ich möchte gern mitfahren. Ich will heute die Tickets kaufen.",
      rule: "Planlanan eylemi yalın mastar ile sonda belirt.", prompt: { id: "gram-tzj01k", line: "Lea sagt: „Das wäre mein Wunsch, aber entschieden ist noch nichts.“ Verwende die Wunschform von mögen. Lea [möchte im Sommer in Wien arbeiten|möchte in Wien im Sommer arbeiten]. (im Sommer / in Wien / arbeiten)", hint: "Möchte burada bir isteği anlatır. Asıl eylem arbeiten sonda mastar olarak kalır." },
      practice: [
        "Das ist unser fester Entschluss. Formuliere mit wollen und beginne mit „Wir“. (wir / eine Firma / gründen) [Wir wollen eine Firma gründen].",
        "Du äußerst einen persönlichen Wunsch. Beginne mit „Ich“ und nutze möchten. (ich / nächstes Jahr / in Berlin / studieren) [Ich möchte nächstes Jahr in Berlin studieren|Ich möchte in Berlin nächstes Jahr studieren].",
      ] },
    { key: "vorhaben-zu", de: "Vorhaben + zu", title: "Planlanan eylem", form: "vorhaben + zu",
      example: "Wir haben vor, nächstes Jahr umzuziehen.",
      rule: "Niyeti vorhaben ile anlatırken ikinci eylemi zu ile mastar yap.", prompt: "Ich habe vor, im Mai [umzuziehen]. (umziehen)",
      practice: [
        "Welchen Plan habt ihr? Antwortet mit vorhaben. Beginnt mit „Wir“. (wir / unsere Freunde / einladen) [Wir haben vor, unsere Freunde einzuladen].",
        "Formuliere als Frage mit vorhaben. (du / in Hamburg / bleiben) [Hast du vor, in Hamburg zu bleiben]?",
      ] },
  ] },
  { source: "Grammatik-6-1lmlg25", de: "n-Deklination", title: "Eril isimlerde n-Deklination", leaves: [
    { key: "der-student-dem-studenten", de: "Endungen auf -n und -en", title: "Hâle göre -n veya -en", form: "der Student → dem Studenten",
      example: "Der Junge wartet. Ich sehe den Jungen.",
      rule: "Bu gruptaki isimler Nominativ tekil dışında -n veya -en alır.", ids: ["ex-1mvvn5p","ex-cwpjie"],
      practice: [
        "Die Reiseleiterin begrüßt [den Herrn] aus Berlin. (der Herr, mit Artikel)",
      ] },
    { key: "des-namens", de: "Sonderfall Name", title: "Name sözcüğünün özel çekimi", form: "des Namens",
      example: "Der Anfang des Namens ist schwer zu lesen.",
      rule: "Name sözcüğü Genitiv tekilde -ns ile biter.", ids: ["ex-1xf9v1f"],
      practice: [
        "Man erinnert sich an [den Namen] der Straße. (der Name, mit Artikel)",
        "Die Bedeutung [dieses Namens] kenne ich nicht. (dieser Name)",
      ] },
  ] },
  { source: "Grammatik-6-pombvu", de: "Relativsätze", title: "İlgi cümleleri", leaves: [
    { key: "nominativ", de: "Relativpronomen im Nominativ", title: "Özne olan ilgi zamiri", form: "Nominativ",
      example: "Kennst du die Frau, die nebenan wohnt?",
      rule: "İlgi zamiri yan cümlenin öznesiyse Nominativ kullan.", prompt: "Das ist der Bus, [der] zum Bahnhof fährt.",
      practice: [
        "Dort warten die Menschen, [die] uns gestern geholfen haben.",
        "Verbinde den zweiten Satz als Relativsatz. Das ist unsere Kollegin. Sie leitet den Kurs. Das ist unsere Kollegin, [die den Kurs leitet].",
      ] },
    { key: "akkusativ", de: "Relativpronomen im Akkusativ", title: "Nesne olan ilgi zamiri", form: "Akkusativ",
      example: "Kennst du die Frau, die ich gestern besucht habe?",
      rule: "İlgi zamiri yan cümlenin Akkusativ nesnesiyse hâlini buna göre seç.", ids: ["gram-bpjosy"],
      practice: [
        "Kennst du den Mann, [den] Mia zum Essen eingeladen hat?",
        "Verbinde die Sätze. Die Tickets sind gültig. Du hast sie gestern gekauft. Die Tickets, [die du gestern gekauft hast], sind gültig.",
      ] },
    { key: "dativ", de: "Relativpronomen im Dativ", title: "Dativ alan fiille ilgi zamiri", form: "Dativ",
      example: "Kennst du die Frau, der ich gestern geholfen habe?",
      rule: "Helfen gibi Dativ isteyen fiiller ilgi zamirinin hâlini belirler.", ids: ["gram-186jzhq"],
      practice: [
        "Die Familie, [der] das Grundstück gehört, wohnt nebenan.",
        "Füge die Information als Relativsatz ein. Den Kindern hat der Film gefallen. Die Kinder, [denen der Film gefallen hat], möchten ihn noch einmal sehen.",
      ] },
    { key: "mit-der-auf-den", de: "Relativpronomen nach Präpositionen", title: "Edatlı ilgi zamiri", form: "mit der · auf den",
      example: "Hier ist der Stift, mit dem ich unterschrieben habe.",
      rule: "Edat ilgi zamirinin önünde durur. Zamir, edatın gerektirdiği hâli alır.", ids: ["gram-mvd3nx"],
      practice: [
        "Das ist der Zug, [auf den] wir seit einer Stunde warten.",
        "Wir fahren mit den Rädern zur Arbeit. Ersetze den zweiten Satz durch einen Relativsatz. Die Räder, [mit denen wir zur Arbeit fahren], stehen im Hof.",
      ] },
  ] },
  { source: "Grammatik-7-1eb2c66", de: "Plusquamperfekt", title: "Daha önce tamamlanan olay", leaves: [
    { key: "hatte-partizip-ii", de: "Plusquamperfekt mit haben", title: "Haben ile Plusquamperfekt", form: "hatte + Partizip II",
      example: "Als es klingelte, hatte ich schon gegessen.",
      rule: "Perfekt’i haben ile kurulan fiillerde önceki olayı hatte ile anlat.", ids: ["gram-14bk8v9","gram-18aw2j8","ex-pgfjn9"] },
    { key: "war-partizip-ii", de: "Plusquamperfekt mit sein", title: "Sein ile Plusquamperfekt", form: "war + Partizip II",
      example: "Als wir zum Gleis kamen, war der Zug abgefahren.",
      rule: "Perfekt’i sein ile kurulan fiillerde önceki olayı war ile anlat.", ids: ["gram-akieqz"],
      practice: [
        "Als der Arzt eintraf, [war die Patientin schon eingeschlafen|war die Patientin bereits eingeschlafen]. (die Patientin / schon / einschlafen, das frühere Ereignis)",
        "Wir fanden unsere Plätze leer. Unsere Freunde [waren schon nach Hause gegangen|waren bereits nach Hause gegangen]. (schon / nach Hause gehen, das frühere Ereignis)",
      ] },
  ] },
  { source: "Grammatik-7-1nu56el", de: "Temporalsätze", title: "Zaman bildiren yan cümleler", leaves: [
    { key: "bevor", de: "bevor", title: "Bir olaydan önce", form: "bevor",
      example: "Bevor du losgehst, schließ bitte die Fenster.",
      rule: "Ana cümledeki eylem, bevor yan cümlesindeki eylemden önce gerçekleşir.", ids: ["gram-11rgzgp"],
      practice: [
        "Welche Verbindung passt zur Reihenfolge? Zuerst Hände waschen, dann das Brot schneiden. Wir waschen die Hände, [bevor|ehe] wir das Brot schneiden.",
        "Verbinde beide Handlungen mit bevor. Der Chef prüft den Text. Erst danach schickt er ihn ab. Beginne mit „Bevor“. [Bevor der Chef den Text abschickt, prüft er ihn|Bevor er den Text abschickt, prüft der Chef ihn].",
      ] },
    { key: "nachdem", de: "nachdem", title: "Bir olaydan sonra", form: "nachdem",
      example: "Nachdem er gegessen hatte, ging er spazieren.",
      rule: "Nachdem yan cümlesindeki olay önce tamamlanır.", prompt: "[Nachdem] sie gegessen hatte, machte sie einen Spaziergang. (nach dem Essen)",
      practice: [
        "Was geschah zuerst? Erst unterschrieb Eva den Vertrag. Dann feierte sie. Beginne mit „Nachdem“ und setze das frühere Ereignis ins Plusquamperfekt. [Nachdem Eva den Vertrag unterschrieben hatte, feierte sie|Nachdem sie den Vertrag unterschrieben hatte, feierte Eva].",
        "Die Gäste kamen um acht. Das Essen war um neun fertig. Wähle nachdem oder bevor. Wir servierten das Essen, [nachdem] die Gäste angekommen waren.",
      ] },
    { key: "bis", de: "bis", title: "Bir bitiş noktasına kadar", form: "bis",
      example: "Ich bleibe hier, bis du zurückkommst.",
      rule: "Bis yan cümlesi ana cümledeki durumun ne zamana kadar sürdüğünü belirtir.", ids: ["gram-1gjbdpz"],
      practice: [
        "Der Regen dauert noch an. Wir bleiben hier. Ergänze den Endpunkt mit einem Nebensatz. Wir bleiben hier, [bis der Regen aufhört]. (der Regen / aufhören)",
        "Der Kurs endet erst um zwölf. Du kannst im Café warten, [bis] der Kurs zu Ende ist. (Endpunkt, ein Wort)",
      ] },
    { key: "seit-seitdem", de: "seit und seitdem", title: "Bir başlangıçtan bu yana", form: "seit · seitdem",
      example: "Seit sie in Bonn lebt, fährt sie oft Rad.",
      rule: "Seit veya seitdem, devam eden durumun başlangıcını belirtir.", ids: ["gram-1sr88yn"],
      practice: [
        "Der Umzug war im März. Seither ist der Arbeitsweg kurz. Ergänze den Anfang. [Seit wir umgezogen sind|Seitdem wir umgezogen sind], ist unser Arbeitsweg kurz. (wir / umziehen)",
        "Wähle bis oder seitdem. Ich kenne Sara, [seitdem] wir zusammen in dieser Firma arbeiten. Wir arbeiten hier beide noch.",
      ] },
    { key: "wahrend", de: "während", title: "Eşzamanlı iki olay", form: "während",
      example: "Während ich aufräume, hört sie Musik.",
      rule: "Während yan cümlesi iki eylemin aynı zaman diliminde gerçekleştiğini gösterir.", prompt: { id: "gram-1kmqz73", line: "Zwei Dinge passieren gleichzeitig. Das Essen kocht. Mia deckt den Tisch. Ergänze den Nebensatz mit während. Mia deckt den Tisch, [während das Essen kocht].", hint: "İki eylem aynı anda sürüyor. Während ile kurulan cümlede kocht sona gider." },
      practice: [
        "Die Kinder malen. Zur selben Zeit liest der Vater vor. Verbinde die Sätze und beginne mit „Während“. [Während die Kinder malen, liest der Vater vor|Während der Vater vorliest, malen die Kinder].",
        "Wähle eine Verbindung für zwei gleichzeitig laufende Tätigkeiten. Ich höre einen Podcast, [während] ich zur Uni radle. (bevor / während / nachdem)",
      ] },
  ] },
  { source: "Grammatik-8-eiia0d", de: "Brauchen + zu", title: "Brauchen ile gereklilik", leaves: [
    { key: "nicht-brauchen-zu", de: "Nicht brauchen + zu", title: "Bir işin gerekmemesi", form: "nicht brauchen + zu",
      example: "Du brauchst das Buch nicht zu kaufen.",
      rule: "Bir eylemin gerekli olmadığını nicht brauchen ve zu ile belirt.", ids: ["ex-27rvb9","ex-fj913z"],
      practice: [
        "Formuliere mit brauchen. Heute musst du nicht einkaufen. [Heute brauchst du nicht einzukaufen|Du brauchst heute nicht einzukaufen].",
      ] },
    { key: "kein-brauchen-zu", de: "Brauchen mit kein", title: "Olumsuzluğu isimde belirtme", form: "kein … brauchen + zu",
      example: "Wir brauchen keine Stühle zu bestellen.",
      rule: "İsim grubunda kein varsa ayrıca nicht ekleme.", ids: ["ex-12666u5"],
      practice: [
        "Formuliere mit brauchen. Sie muss keine Fahrkarte kaufen. [Sie braucht keine Fahrkarte zu kaufen].",
        "Ergänze die Verneinung mit kein. Wir brauchen [keinen Kuchen mitzubringen]. (Kuchen mitbringen)",
      ] },
    { key: "nur-brauchen-zu", de: "Nur brauchen + zu", title: "Yapılması yeterli olan iş", form: "nur brauchen + zu",
      example: "Ihr braucht nur hier zu unterschreiben.",
      rule: "Nur, belirtilen işi yapmanın yeterli olduğunu bildirir.", ids: ["ex-50qoz3"],
      practice: [
        "Ein Knopfdruck genügt. Ergänze ab dem Verb. Du [brauchst nur den Knopf zu drücken|brauchst den Knopf nur zu drücken]. (brauchen / nur / den Knopf drücken)",
        "Formuliere mit brauchen und nur. Ihr müsst lediglich anrufen. [Ihr braucht nur anzurufen].",
      ] },
  ] },
  { source: "Grammatik-8-1fn7jtq", de: "Reflexivpronomen", title: "Dönüşlü zamirler", leaves: [
    { key: "mich-dich-sich", de: "Reflexivpronomen im Akkusativ", title: "Doğrudan nesne olan zamir", form: "mich · dich · sich",
      example: "Wir beeilen uns, weil der Zug gleich fährt.",
      rule: "Eylemin doğrudan nesnesi özneyle aynı kişiyse Akkusativ dönüşlü zamir kullan.", ids: ["ex-odkc2t"],
      practice: [
        "Du hast noch fünf Minuten. Beeile [dich]!",
        "Schreibe den Satz in der ersten Person Singular. Wir interessieren uns für Musik. [Ich interessiere mich für Musik].",
      ] },
    { key: "ich-wasche-mir-die-hande", de: "Reflexivpronomen im Dativ", title: "Vücut bölümüyle Dativ seçimi", form: "ich wasche mir die Hände",
      example: "Ich ziehe mir die Schuhe an.",
      rule: "Vücut bölümü Akkusativ nesneyse eylemden etkilenen kişiyi Dativ zamirle belirt.", ids: ["ex-1bs1u4h","ex-1f4g9h7"],
      practice: [
        "Ersetze ich durch du. Ich putze mir die Zähne. [Du putzt dir die Zähne].",
      ] },
  ] },
  { source: "Grammatik-8-zbywly", de: "Zweiteilige Konnektoren", title: "İki parçalı bağlaçlar", leaves: [
    { key: "sowohl-als-auch", de: "sowohl … als auch", title: "İki ögeyi birlikte sayma", form: "sowohl … als auch",
      example: "Im Kurs sprechen wir sowohl Deutsch als auch Englisch.",
      rule: "İki ögenin de geçerli olduğunu belirt.", ids: ["gram-97e9l","ex-10gb83z"],
      practice: [
        "Verbinde beide Ziele mit sowohl und als auch. Wir besuchen Bonn. Wir besuchen auch Köln. [Wir besuchen sowohl Bonn als auch Köln|Wir besuchen sowohl Köln als auch Bonn].",
      ] },
    { key: "nicht-nur-sondern-auch", de: "nicht nur …, sondern auch", title: "İkinci bir özellik ekleme", form: "nicht nur …, sondern auch",
      example: "Der Rucksack ist nicht nur leicht, sondern auch stabil.",
      rule: "İlk özelliğe ikinci bir özellik ekle.", prompt: { id: "gram-6677ph", line: "Sie spielt Klavier. Außerdem spielt sie Geige. Betone das zweite Instrument mit dem Paar nicht nur …, sondern auch. Sie spielt [nicht nur Klavier, sondern auch Geige].", hint: "İkinci çalgıyı ayrıca vurgulamak için önce nicht nur, virgülden sonra sondern auch kullanılır." },
      practice: [
        "Verbinde mit nicht nur und sondern auch. Nenne zuerst den Beruf. Lea ist Ärztin. Lea ist Musikerin. [Lea ist nicht nur Ärztin, sondern auch Musikerin].",
        "Formuliere mit nicht nur und sondern auch. Erwähne zuerst die Fahrzeit. Die Reise kostet Zeit. Sie kostet Geld. [Die Reise kostet nicht nur Zeit, sondern auch Geld|Die Reise kostet nicht nur Zeit, sondern sie kostet auch Geld].",
      ] },
    { key: "entweder-oder", de: "entweder … oder", title: "İki seçenek sunma", form: "entweder … oder",
      example: "Wir gehen entweder ins Kino oder ins Theater.",
      rule: "Birbirine alternatif iki seçeneği bağla.", ids: ["ex-ksnbjn","ex-3u8edr"],
      practice: [
        "Es gibt genau zwei Möglichkeiten. Ergänze beide mit entweder und oder. Wir fahren [entweder am Montag oder am Freitag|entweder am Freitag oder am Montag]. (am Montag / am Freitag)",
      ] },
    { key: "weder-noch", de: "weder … noch", title: "İki ögeyi birlikte olumsuzlama", form: "weder … noch",
      example: "Sie isst weder Fleisch noch Fisch.",
      rule: "İki ögenin de geçerli olmadığını belirt.", ids: ["ex-cdlf12"],
      practice: [
        "Verbinde die beiden Aussagen mit weder und noch. Nenne zuerst Kaffee. Ich trinke keinen Kaffee. Ich trinke keinen Tee. [Ich trinke weder Kaffee noch Tee].",
        "Formuliere mit weder und noch. Ergänze die beiden Adjektive in dieser Reihenfolge. Das Zimmer ist nicht hell. Es ist auch nicht ruhig. Das Zimmer ist [weder hell noch ruhig].",
      ] },
    { key: "zwar-aber", de: "zwar …, aber", title: "Bir yargıyı sınırlama", form: "zwar …, aber",
      example: "Der Kurs ist zwar teuer, aber sehr gut.",
      rule: "İkinci bölümde ilk yargıya bir sınırlama getir.", ids: ["ex-1i5e630"],
      practice: [
        "Verbinde die beiden Aussagen mit zwar und aber. Der Weg ist lang. Er ist sicher. [Der Weg ist zwar lang, aber sicher|Der Weg ist zwar lang, aber er ist sicher|Zwar ist der Weg lang, aber er ist sicher].",
        { id: "gram-18djy34", line: "Mina spielt selten. Trotzdem gewinnt sie oft. Verbinde beide Aussagen mit zwar und aber. Beginne mit „Mina spielt“. [Mina spielt zwar selten, aber sie gewinnt oft|Mina spielt zwar selten, gewinnt aber oft|Mina spielt zwar selten, aber gewinnt oft].", hint: "Zwar ilk bilgiyi kabul eder. Aber beklenmedik ikinci sonucu ekler." },
      ] },
    { key: "einerseits-andererseits", de: "einerseits …, andererseits", title: "İki yönü tartma", form: "einerseits …, andererseits",
      example: "Einerseits habe ich Zeit, andererseits fehlt mir das Geld.",
      rule: "Bir durumun farklı yönlerini iki ana cümleyle anlat.", prompt: { id: "gram-1cemdgs", line: "Du siehst einen Vorteil und einen Nachteil. Ergänze die zweite Perspektive ab dem Verbindungswort. Einerseits ist der Weg lang, [andererseits ist er schön]. (er / ist / schön)", hint: "Andererseits ilk konumu doldurur. İkinci ana cümlede ist hemen ardından gelir." },
      practice: [
        "Verbinde beide Sätze. Beginne mit „Einerseits“ und nenne zuerst den Preis. Das Zimmer ist günstig. Es ist sehr laut. [Einerseits ist das Zimmer günstig, andererseits ist es sehr laut].",
        "Bilde zwei Hauptsätze und beginne mit „Einerseits“. Der Kurs dauert lange. Wir lernen viel. [Einerseits dauert der Kurs lange, andererseits lernen wir viel].",
      ] },
  ] },
  { source: "Grammatik-9-1qo8g1e", de: "Negation", title: "Olumsuzluk", leaves: [
    { key: "kein-keine-keinen", de: "Negation mit kein", title: "İsmi olumsuzlaştırma", form: "kein · keine · keinen",
      example: "Ich kaufe keinen Saft. Den Tee kaufe ich nicht.",
      rule: "Belirsiz artikelli veya artikelsiz ismi kein ile olumsuzlaştır. Eki ismin cinsiyetine ve hâline göre seç.", ids: ["ex-1tqtlmq","ex-1c1hp75","ex-1poao66"] },
    { key: "nicht", de: "Satznegation mit nicht", title: "Eylemi olumsuzlaştırma", form: "nicht",
      example: "Ich kenne diese Straße nicht.",
      rule: "Cümlenin bütününü olumsuzlarken nicht genellikle sona yakın, varsa ikinci fiil parçasının önünde durur.", ids: ["ex-p81sjf"],
      practice: [
        "Verneine den ganzen Satz. Beginne mit „Ich“. Ich kenne den Autor. [Ich kenne den Autor nicht].",
        "Ordne alle Wörter. Beginne mit „Wir“. (heute / kommen / nicht / können / wir) [Wir können heute nicht kommen].",
      ] },
    { key: "nicht-teuer-nicht-fur-kunst", de: "Nicht vor Adjektiven und Präpositionalgruppen", title: "Sıfatı veya edat grubunu olumsuzlaştırma", form: "nicht teuer · nicht für Kunst",
      example: "Er fährt nicht mit dem Auto, sondern mit der Bahn.",
      rule: "Nicht’i yüklemdeki sıfatın veya fiili tamamlayan edat grubunun önüne getir.", prompt: { id: "gram-uahgpu", line: "Der Eintritt kostet nur zwei Euro. Verneine teuer, ohne das Adjektiv zu ersetzen. Der Eintritt ist [nicht teuer].", hint: "Sıfatı olumsuzlaştırırken nicht doğrudan teuer sözcüğünün önüne gelir." },
      practice: [
        "Verneine genau das Ziel der Fahrt. Beginne mit „Der Bus“. (der Bus / fahren / nicht / zum Markt / sondern / zum See) [Der Bus fährt nicht zum Markt, sondern zum See].",
        "Verneine das Adjektiv und behalte sehr bei. Der Saal ist sehr groß. [Der Saal ist nicht sehr groß].",
      ] },
    { key: "nicht-sondern", de: "Nicht …, sondern …", title: "Tek bir ögeyi düzeltme", form: "nicht …, sondern …",
      example: "Ich komme nicht am Freitag, sondern am Samstag.",
      rule: "Nicht’i düzeltmek istediğin günün, yerin veya başka bir ögenin hemen önüne getir.", ids: ["ex-t4490b","ex-1vvittq","ex-1oiamc","ex-1d2s1km"] },
  ] },
  { source: "Grammatik-9-w5o07a", de: "Adjektivdeklination", title: "Sıfat çekimi", leaves: [
    { key: "frischer-kaffee-heissen-tee", de: "Ohne Artikel im Nominativ und Akkusativ", title: "Artikelsiz özne ve nesne", form: "frischer Kaffee · heißen Tee",
      example: "Heißer Tee tut gut. Ich trinke heißen Tee.",
      rule: "Artikelsiz isimde hâli sıfat eki gösterir. Eril tekilde Nominativ -er, Akkusativ -en alır.", ids: ["ex-1t5050d"],
      practice: [
        "Im Laden liegt [frisches] Brot. (frisch, ohne Artikel)",
        "Der Koch kauft [grünen] Spargel. (grün, ohne Artikel)",
      ] },
    { key: "mit-kaltem-wasser", de: "Ohne Artikel im Dativ", title: "Artikelsiz Dativ", form: "mit kaltem Wasser",
      example: "Mit frischem Brot schmeckt die Suppe besser.",
      rule: "Artikelsiz Dativ’de eril ve nötr sıfat -em, dişil sıfat -er, çoğul sıfat -en alır.", prompt: "Sie malt mit [blauer] Farbe. (blau)",
      practice: [
        "Servieren Sie den Kuchen bitte mit [frischer] Sahne. (frisch, ohne Artikel)",
        "Der Tisch ist aus [hellem] Holz. (hell, ohne Artikel)",
      ] },
    { key: "wegen-starken-regens", de: "Ohne Artikel im Genitiv", title: "Artikelsiz Genitiv", form: "wegen starken Regens",
      example: "Trotz heftigen Regens fahren wir los.",
      rule: "Eril ve nötr tekilde sıfat -en alır, Genitiv’i isimdeki -(e)s gösterir.", prompt: "Wegen [starken] Windes schließt das Museum. (stark)",
      practice: [
        "Wegen [dichten] Nebels ist die Straße gesperrt. (dicht, ohne Artikel)",
        "Trotz [großer] Hitze trainiert das Team. (groß, ohne Artikel)",
      ] },
    { key: "das-neue-gerat-dem-neuen-mitarbeiter", de: "Nach bestimmtem und unbestimmtem Artikel", title: "Belirli ve belirsiz artikelden sonra sıfat eki", form: "das neue Gerät · dem neuen Mitarbeiter",
      example: "Das neue Rad steht hier. Dort steht ein neues Rad.",
      rule: "Belirli artikel hâli gösterdiğinde sıfat -e veya -en alır. Ein sözcüğünde ek yoksa sıfat bu bilgiyi taşır.", ids: ["ex-12t7hvl","ex-x7ou2m"],
      practice: [
        "Der alte Stuhl ist unbequem. Ich tausche [den alten Stuhl] um. (der alte Stuhl, ganzer Ausdruck)",
        "Vergleiche die Formen. Ohne Artikel bestellt sie heißen Tee. Mit Artikel bestellt sie [den heißen Tee]. (der / heiß / Tee)",
        { id: "gram-c8s0z6", line: "Setze die Beschreibung aus dem Katalog mit ein statt das ein. Das neue Gerät kostet 90 Euro. Wir brauchen [ein neues Gerät]. (neu / Gerät)", hint: "Nötr Akkusativ’de ein ek almaz. Das neue Gerät, belirsiz artikelle ein neues Gerät olur." },
      ] },
  ] },
  { source: "Grammatik-10-avfxo7", de: "Vom Aktiv zum Passiv", title: "Aktiften edilgene geçiş", leaves: [
    { key: "aktiv-passiv", de: "Vom Akkusativobjekt zum Subjekt", title: "Nesneyi özneye dönüştürme", form: "Aktiv → Passiv",
      example: "Jemand holt den Gast ab. Der Gast wird abgeholt.",
      rule: "Aktif cümlenin Akkusativ nesnesi edilgen cümlenin öznesi olur. Werden yeni özneye göre çekimlenir.", ids: ["gram-1ugxs8z","gram-1skqyvz","gram-119gycq"],
      practice: [
        "Formuliere den ganzen Satz im Passiv. Beginne mit dem neuen Subjekt und lass die handelnde Person weg. Die Mechanikerin prüft den Motor. [Der Motor wird geprüft].",
        "Formuliere im Passiv. Beginne mit dem neuen Subjekt und lass die handelnde Person weg. Das Team begrüßt die Nachbarn. [Die Nachbarn werden begrüßt].",
      ] },
    { key: "von-dativ", de: "Von + Dativ im Passiv", title: "İşi yapanı belirtme", form: "von + Dativ",
      example: "Die Suppe wird von der Köchin zubereitet.",
      rule: "Edilgen cümlede işi yapan kişi veya kurumu von ve Dativ ile ekle.", prompt: "Das Paket wird von [dem Boten] gebracht. (der Bote)",
      practice: [
        "Anna repariert die Uhr. Nenne die handelnde Person im Passiv. Die Uhr wird [von Anna] repariert.",
        "Die Mitarbeiter schicken den Brief. Ergänze die ganze Wortgruppe. Der Brief wird [von den Mitarbeitern] geschickt. (von / die Mitarbeiter)",
      ] },
  ] },
  { source: "Grammatik-10-1tc1gt6", de: "Zeitformen im Passiv", title: "Edilgenin zamanları", leaves: [
    { key: "wird-partizip-ii", de: "Passiv im Präsens", title: "Şimdiki zamanda edilgen", form: "wird + Partizip II",
      example: "Im Hof werden Fahrräder repariert.",
      rule: "Präsens’te werden çekimlenir ve Partizip II sona gelir.", ids: ["gram-eis1sb"],
      practice: [
        "Was passiert hier jeden Morgen? Die Pakete [werden sortiert]. (sortieren, Passiv)",
        "Stelle eine Frage im Präsens Passiv und beginne mit „Wann“. (die Tür / schließen) [Wann wird die Tür geschlossen]?",
      ] },
    { key: "wurde-partizip-ii", de: "Passiv im Präteritum", title: "Präteritum’da edilgen", form: "wurde + Partizip II",
      example: "Die Tür wurde gestern ausgetauscht.",
      rule: "Geçmişteki edilgen olayı wurde veya wurden ile anlat.", ids: ["gram-7uyq6j"],
      practice: [
        "Im Bericht von gestern steht: „Die Straßen [wurden gesperrt].“ (sperren, Präteritum Passiv)",
        "Erzähle im Präteritum Passiv. Jemand lud den Gast ein. [Der Gast wurde eingeladen].",
      ] },
    { key: "ist-partizip-ii-worden", de: "Passiv im Perfekt", title: "Perfekt’te edilgen", form: "ist + Partizip II + worden",
      example: "Die Tür ist gestern ausgetauscht worden.",
      rule: "Sein şahsa göre çekimlenir, cümle worden ile biter.", ids: ["gram-1ng5dsi"],
      practice: [
        "Melde das Ergebnis im Perfekt Passiv. Die Stühle [sind geliefert worden]. (liefern)",
        "Stelle die Frage im Perfekt Passiv und beginne mit „Ist“. (das Formular / ausfüllen) [Ist das Formular ausgefüllt worden]?",
      ] },
  ] },
  { source: "Grammatik-10-r1yun3", de: "Passiv mit Modalverben", title: "Modal fiille edilgen", leaves: [
    { key: "modalverb-partizip-ii-werden", de: "Satzbau mit Modalverb und Passivinfinitiv", title: "Modal fiilli edilgende söz dizimi", form: "Modalverb + Partizip II + werden",
      example: "Der Raum darf erst morgen geöffnet werden.",
      rule: "Modal fiil çekimlenir. Sonda sırasıyla Partizip II ve werden bulunur.", ids: ["gram-64ykfg","gram-2pynwy","gram-1advpjc"],
      practice: [
        "Ordne die Wörter und beginne mit „Die Maschine“. (werden / muss / die Maschine / abgeschaltet / sofort) [Die Maschine muss sofort abgeschaltet werden].",
        "Formuliere mit dem gleichen Modalverb im Passiv. Beginne mit „Die Tickets“. Man kann die Tickets online buchen. [Die Tickets können online gebucht werden].",
      ] },
  ] }
];

const grammarLeaves = new Map();
const familiesByChapter = new Map();
const legacyGrammarTopics = new Map();

const contrastTopics = [];
const contrastsBySource = new Map();

function buildConnectorSequence(topic, stages) {
  // Keep the former cards addressable by existing review and backup records.
  topic.legacyTasks = topic.tasks;
  topic.tasks = [];
  topic.fixedOrder = true;
  const labels = connectorPairs.map(([first, second]) => first + " … " + second);
  const parts = connectorPairs.flatMap(([first, second]) => [first, second]).sort();
  const names = ["Çifti seç", "Parçaları sırayla seç", "İki parçayı yaz"];
  stages.forEach((stage, level) => {
    stage.forEach(([sentence, detail], i) => {
      const answers = [...sentence.matchAll(/\[([^\]]+)\]/gu)].map(match => match[1].toLowerCase());
      const pair = connectorPairs.findIndex(([first, second]) => first === answers[0] && second === answers[1]);
      const fields = level === 0 ? [field("Cümleyi tamamlayan bağlaç çifti", labels[pair])] :
        answers.map((answer, j) => field((j + 1) + ". parça", answer));
      const task = {topic:topic.title, detail, prompt:sentence.replace(/\[[^\]]+\]/gu, "___"), fields,
        phaseLabel:(level + 1) + ". aşama · " + names[level] + " · " + (i + 1) + " / " + stage.length,
        explanation:sentence.replace(/[\[\]]/gu, "") + " — " + connectorPairs[pair][2]};
      if (level === 0) task.options = labels;
      if (level === 1) task.partBank = parts;
      if (level === 2) task.detail += " Bu ünitedeki altı bağlaç çiftinden uygun olanın iki parçasını yaz.";
      addCourseTask(topic, task, "konnektor-" + (level + 1) + "-" + courseId(sentence));
    });
  });
}

function buildContrastTopics() {
  for (const set of communicationContrasts) {
    const mixed = courseTopics.get("Redemittel-" + set.chapter + "-karma-" + set.key);
    for (const title of set.sources) {
      contrastsBySource.set("Redemittel-" + set.chapter + "-" + courseId(title), [mixed]);
    }
  }
  const sources = new Map(grammarFamilies.map(family => [family.source, family]));
  for (const set of [...contrastEarly, ...contrastMiddle, ...contrastLate, ...contrastAcrossChapters]) {
    const id = "Grammatik-" + set.chapter + "-karma-" + set.key;
    if (courseTopics.has(id)) throw Error("Tekrarlanan karma konu: " + id);
    const topic = { id, chapter: set.chapter, title: set.de, caption: { de: set.de, tr: set.tr },
      group: "Grammatik", contrast: true, tasks: [], references: [] };
    courseTopics.set(id, topic);
    contrastTopics.push(topic);
    for (const source of set.families) {
      const family = sources.get(source);
      if (!family) throw Error("Bilinmeyen dilbilgisi ailesi: " + source);
      for (const key of [source, ...family.topics.map(t => t.id)]) {
        if (!contrastsBySource.has(key)) contrastsBySource.set(key, []);
        const related = contrastsBySource.get(key);
        if (source === set.families[0] && set.families.every(id => sources.get(id)?.topics[0].chapter === set.chapter)) related.unshift(topic);
        else related.push(topic);
      }
    }
    for (const title of set.extraTopics || []) {
      const key = "Grammatik-" + set.chapter + "-" + courseId(title);
      if (!courseTopics.has(key)) throw Error("Bilinmeyen dilbilgisi konusu: " + title);
      contrastsBySource.set(key, [topic]);
    }
    for (const [line, reason, options, originalId] of set.items) {
      const task = addGrammarPrompt(topic, { line, id: originalId || "ayrim-" + set.key + "-" + courseId(line) });
      if (options) {
        task.options = shuffledWords(options);
        task.fields[0].label = "Cümleyi tamamlayan ifadeyi seç";
      }
      task.explanation = reason;
      task.hint = reason;
    }
    if (set.stages) buildConnectorSequence(topic, set.stages);
  }
}

function primaryContrastFor(topic) {
  const related = contrastsBySource.get(topic.id) || [];
  return related.find(set => set.chapter === topic.chapter) || related[0];
}

function buildGrammarIndex() {
  const extraPractice = { ...grammarPracticeEarly, ...grammarPracticeMiddle, ...grammarPracticeLate };
  for (const family of grammarFamilies) {
    const source = courseTopics.get(family.source);
    source.caption = { de: family.de, tr: family.title };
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
        tasks = (leaf.ids || []).map(taskId => courseTasks.get(taskId));
      }
      for (const task of leaf.exercises || []) {
        task.topic = source.title;
        addCourseTask(source, task, task.id);
        tasks.push(task);
      }
      for (const line of [...(leaf.practice || []), ...(extraPractice[id] || [])]) {
        tasks.push(addGrammarPrompt(source, line, leaf.rule));
      }
      for (const task of tasks) {
        if (family.de === "Relativsätze") task.detail = "İlgi zamirini der/die/das dizisinden seç ve yan cümledeki görevine göre çekimle.";
        task.lesson = { rule: leaf.rule, example: leaf.example };
        if (task.fields) task.explanation = task.hint || leaf.rule;
      }
      const topic = { id, chapter, group: source.group, title: leaf.title, form: leaf.form,
        caption: { de: leaf.de, tr: leaf.title }, rule: leaf.rule, family: source.caption, tasks, references: [] };
      grammarLeaves.set(id, topic);
      return topic;
    });
  }
  buildContrastTopics();
  // Old links and unfinished sets for this general topic predate its placement in Kapitel 9.
  const title = "Nicht ve kein";
  const oldId = "Grammatik-0-" + courseId(title);
  const nounNegation = grammarFamilies.flatMap(f => f.topics).find(t => t.tasks.some(task => task.topic === title));
  legacyGrammarTopics.set(oldId, { ...nounNegation, id: oldId, title });
}

function studyTopic(id) {
  return grammarLeaves.get(id) || courseTopics.get(id) || legacyGrammarTopics.get(id);
}
