"use strict";

const courseWords = wordChapters.flatMap((c, i) => c.words.map(w => ({ ...w, chapter: i + 1 })));
const wordsById = new Map(courseWords.map(w => [w.id, w]));
const courseTopics = new Map();
const courseTasks = new Map();
const reviewTargets = new Map();

function courseId(text) {
  let value = 2166136261;
  for (const ch of text) value = Math.imul(value ^ ch.charCodeAt(0), 16777619);
  return (value >>> 0).toString(36);
}

function topicFor(group, chapter, title) {
  const id = group + "-" + chapter + "-" + courseId(title);
  if (!courseTopics.has(id)) courseTopics.set(id, { id, group, chapter, title, tasks: [], references: [] });
  return courseTopics.get(id);
}

function addCourseTask(topic, task, id, moduleRoute) {
  task.id = id;
  task.unitTopic = topic.id;
  task.moduleRoute = moduleRoute;
  task.chapter = topic.chapter;
  if (courseTasks.has(id)) throw Error("Tekrarlanan görev: " + id);
  courseTasks.set(id, task);
  topic.tasks.push(task);
  task.fields?.forEach((part, i) => {
    if (part.reviewId) reviewTargets.set(part.reviewId, { task, i });
  });
}

// The bracketed expression is the answer. | introduces accepted alternatives.
const grammarPrompts = [
  ["Wir versuchen, früher [aufzustehen]. (aufstehen)", "Ich habe vergessen, das Fenster [zu schließen]. (schließen)", "Sie plant, morgen [einzukaufen]. (einkaufen)"],
  [], // Kausalsätze use contextual tasks in the grammar index.
  [
    { id: "gram-jx27yl",
      line: "Der Schnee ist ein Hindernis. Trotzdem fahren wir los. Wähle weil oder obwohl und beginne mit dem Hindernis. (es schneit / wir fahren los) [Obwohl es schneit, fahren wir los].",
      hint: "Kar burada yola çıkmanın nedeni değil, engeli. Obwohl bölümünün sonunda schneit, virgülün ardından fahren gelir." },
    { id: "gram-59wn4b",
      line: "Mia muss lange warten. Trotzdem lächelt sie. Ergänze den ganzen Nebensatz. Mia lächelt, [obwohl sie lange warten muss].",
      hint: "Beklenmedik sonucu obwohl ile bağla. Warten mastarı, çekimli muss fiilinden hemen önce gelir." },
    { id: "gram-xlomy7",
      line: "Er läuft weiter. Sein Bein tut weh. Wähle weil oder obwohl. Ergänze den Nebensatz mit wehtun. Er läuft weiter, [obwohl sein Bein wehtut].",
      hint: "Ağrı koşmaya engel olabilirdi. Yan cümlede ayrılabilir wehtun birleşir ve sona gider." },
  ],
  [
    { id: "gram-1vg6i65",
      line: "Ein Mechaniker repariert Toms Fahrrad. Tom gibt ihm den Auftrag. Drücke das mit lassen aus. Heute [lässt Tom sein Fahrrad reparieren]. (Tom / sein Fahrrad / reparieren)",
      hint: "İşi Tom yaptırıyor. Heute ilk konumda olduğu için lässt Tom ile devam edilir, reparieren sona gider." },
    { id: "gram-4db76t",
      line: "Gestern strich eine Firma unsere Küche. Wir hatten den Auftrag gegeben. Berichte mit lassen im Perfekt. Wir [haben unsere Küche streichen lassen|haben die Küche streichen lassen].",
      hint: "Perfekt yapısı haben + streichen + lassen. Bu kullanımda gelassen yerine ikinci mastar lassen gelir." },
    { id: "gram-11vm4yy",
      line: "Ich prüfe den Computer nicht selbst. Eine Fachkraft übernimmt das. Formuliere mit lassen und beginne mit „Ich“. (den Computer / prüfen) [Ich lasse den Computer prüfen].",
      hint: "İşi başkasına yaptırdığında ilk fiil lassen çekimlenir, asıl iş prüfen mastarıyla sonda kalır." },
  ],
  [
    { id: "gram-1fas0hs",
      line: "Es regnet stark. Wir bleiben zu Hause. Leite den zweiten Hauptsatz mit einem Adverb der Folge ein. [Deshalb bleiben wir zu Hause|Deswegen bleiben wir zu Hause|Darum bleiben wir zu Hause|Daher bleiben wir zu Hause].",
      hint: "Sonucu anlatan zarf ilk yerdedir. Çekimli bleiben ikinci yerde, özne wir ondan sonra gelir." },
    { id: "gram-r1fywn",
      line: "Der Weg war sehr glatt. Alle gingen deshalb langsam. Drücke Grad und Folge mit so und dass aus. Der Weg war [so glatt, dass alle langsam gingen].",
      hint: "So sıfatın önünde durur. Dass sonucunu açıklar ve gingen bu yan cümleyi bitirir." },
    { id: "gram-p9pj1m",
      line: "Der Bus fällt aus. Ich gehe zu Fuß. Ordne den zweiten Satz. (ich / darum / zu Fuß / gehe) Beginne mit dem Adverb. [Darum gehe ich zu Fuß].",
      hint: "Darum bir ana cümle başlatır. Fiil gehe, özne ich’ten önce gelir." },
  ],
  ["Das ist die Tür [des Hauses]. (das Haus, Genitiv)", "Die Farbe [der Tasche] gefällt mir. (die Tasche, Genitiv)", "Das Ende [des Films|des Filmes] überrascht uns. (der Film, Genitiv)"],
  [
    { id: "gram-yysa8c",
      line: "Der Sturm macht die Fahrt gefährlich. Die Fahrt fällt aus. Drücke den Grund mit wegen oder trotz und Genitiv aus. [Wegen des Sturms|Wegen des Sturmes] fällt die Fahrt aus.",
      hint: "Fırtına iptale yol açıyor. Neden için wegen, eril Genitiv için des ve -s gerekir." },
    { id: "gram-ff4si6",
      line: "Es ist kalt, aber die Kinder spielen draußen. Wähle wegen oder trotz und benutze den Genitiv. [Trotz der Kälte] spielen die Kinder draußen.",
      hint: "Soğuk beklenen engeldir. Trotz bu karşıtlığı bildirir, die Kälte Genitiv’de der Kälte olur." },
    "Wegen [des schlechten Wetters] warten wir. (das schlechte Wetter, Genitiv)",
  ],
  ["Gestern [begann] der Kurs früher. (beginnen, Präteritum)", "Früher [arbeitete] ich in Bonn. (arbeiten, Präteritum)", "Am Abend [gingen] wir heim. (gehen, Präteritum)"],
  [
    { id: "gram-1avenva",
      line: "Erzähle am Telefon im Perfekt. „Wie lief es gestern?“ – „Ich [habe lange gelernt].“ (lange / lernen)",
      hint: "Lernen ile haben kullanılır. Çekimli habe öznenin ardından, gelernt sonda gelir." },
    "Im Bericht, Präteritum: Sie [schrieb] sofort zurück. (schreiben)",
    "Im Gespräch, Perfekt: Wir sind früh [aufgebrochen]. (aufbrechen)",
  ],
  [
    "[Seit] drei Jahren wohne ich hier. (Beginn in der Vergangenheit bis heute)",
    "Der Kurs beginnt [in] zwei Wochen. (Zeitpunkt ab heute)",
    { id: "gram-wu6nhq",
      line: "Der Termin steht fest. Setze an mit dem bestimmten Artikel ein und passe das Adjektiv an. Wir treffen uns [am kommenden Montag|an dem kommenden Montag]. (kommend / Montag)",
      hint: "An dem genellikle am olur. Dativ ve belirli artikelden sonra sıfat kommenden biçimini alır." },
  ],
  ["[Könnten] Sie mir bitte helfen? (können, Konjunktiv II)", "Ich [hätte] gern einen Termin. (haben, Konjunktiv II)", "Das [wäre] sehr freundlich. (sein, Konjunktiv II)"],
  [
    { id: "gram-o5157v",
      line: "Ich habe keine Zeit. Deshalb reise ich nicht. Stelle dir das Gegenteil vor. Beginne mit „Wenn ich“ und verwende die würde-Form für reisen. [Wenn ich Zeit hätte, würde ich reisen].",
      hint: "Varsayımsal koşulda hätte sonda kalır. Ardından gelen ana cümlede würde özneden önce gelir." },
    { id: "gram-1xu2rcf",
      line: "Wir sind nicht reich. Ein Haus können wir uns nicht leisten. Ergänze die gedachte Folge mit kaufen in der würde-Form. Wenn wir reich wären, [würden wir ein Haus kaufen].",
      hint: "Baştaki koşul ilk konumu doldurur. Sonuçta önce würden, ardından wir, en sonda kaufen gelir." },
    "Wenn sie hier [wäre], könnte sie helfen. (sein)",
  ],
  ["Ich warte auf den Brief. Ich warte [darauf]. (Pronominaladverb)", "Ich spreche mit Anna. Ich spreche mit [ihr]. (Personalpronomen)", "Er denkt an den Urlaub. Er denkt [daran]. (Pronominaladverb)"],
  [
    { id: "gram-t6v8q3",
      line: "Du kommst morgen zu Besuch. Wir freuen uns auf den Besuch. Ersetze den Besuch durch eine Aussage mit dass. Wir freuen uns [darauf, dass du morgen zu Besuch kommst|darauf, dass du morgen kommst].",
      hint: "Auf, bir cümleye işaret ederken darauf olur. Dass yan cümlesinde kommst sona gider." },
    { id: "gram-62kkat",
      line: "Ihr Traum ist ein Leben am Meer. Formuliere den Traum als eigene Handlung. Sie träumt [davon, am Meer zu leben]. (am Meer / leben)",
      hint: "Träumen von ile gönderme sözcüğü davon olur. Mastar grubu zu leben ile biter." },
    { id: "gram-1h51k9i",
      line: "Fährt der Zug? Davon hängt der Plan ab. Formuliere die offene Frage als Nebensatz. Der Plan hängt [davon ab, ob der Zug fährt].",
      hint: "Açık evet-hayır sorusu ob ile başlar. Ana cümlede davon ab, yan cümlenin sonunda fährt gelir." },
  ],
  ["Ich suche einen [kleineren] Tisch. (klein, Komparativ)", "Sie nimmt den [kürzesten] Weg. (kurz, Superlativ)", "Wir wollen ein [größeres] Zimmer. (groß, Komparativ)"],
  [
    { id: "gram-ss8xce",
      line: "Ich spreche langsam. Das Kind soll mich verstehen. Verbinde die Sätze zu einem Ziel. Ich spreche langsam, [damit das Kind mich versteht|damit mich das Kind versteht].",
      hint: "Konuşan kişi ile anlayacak kişi farklı. Amaç cümlesi kendi öznesini korur ve versteht ile biter." },
    { id: "gram-qxa9v9",
      line: "Lea fährt früh los. Sie will pünktlich ankommen. Ergänze das Ziel als Infinitivgruppe. Lea fährt früh los, [um pünktlich anzukommen].",
      hint: "Her iki işi de Lea yapıyor. Um grubu başlatır, zu ayrılabilir ankommen fiilinin ortasına girer." },
    { id: "gram-1bezgbm",
      line: "Wir sparen. Unser Ziel ist eine Reise. Ergänze den Zweck mit einer Infinitivgruppe oder einem damit-Satz. Wir sparen, [um eine Reise zu machen|damit wir eine Reise machen können|damit wir eine Reise machen]. (eine Reise machen)",
      hint: "Özne ortaktır. Um … zu ile özne yinelenmez. Damit ile özne yazılır ve çekimli fiil sona gider." },
  ],
  [
    { id: "gram-4xx4yr",
      line: "Formuliere die Ankündigung im Futur I und beginne mit „Morgen“. (du / das Ergebnis / hören) [Morgen wirst du das Ergebnis hören].",
      hint: "Morgen ilk konumda. Çekimli wirst ikinci konumda, hören mastarı sondadır." },
    { id: "gram-1yn01o5",
      line: "Wir fahren im Sommer nach Wien. Setze den Satz ins Futur I. Beginne mit „Im Sommer“. [Im Sommer werden wir nach Wien fahren].",
      hint: "Yeni zamanda werden kişiye göre çekimlenir, fahren mastar olur ve sona gider." },
    { id: "gram-xbit1z",
      line: "Wo wirst du in zehn Jahren leben? Antworte mit „Ich“ im Futur I. (am Meer / leben) [Ich werde am Meer leben].",
      hint: "Futur I için birinci tekil kişi werde ve sonda asıl fiilin mastarı leben gerekir." },
  ],
  [], // Existing n-declension exercises.
  ["Das ist der Mann, [dem] ich geholfen habe.", "Hier ist das Buch, [das] du suchst.", "Dort wohnt die Frau, mit [der] ich arbeite."],
  [
    "Als wir ankamen, [war] der Zug schon abgefahren. (Plusquamperfekt)",
    { id: "gram-14bk8v9",
      line: "Zuerst bezahlte sie alles. Dann ging sie. Erzähle das frühere Ereignis im Plusquamperfekt. Bevor sie ging, [hatte sie alles bezahlt].",
      hint: "Ödeme ayrılmadan önce bitmişti. Bu yüzden hatte ve bezahlt birlikte kullanılır." },
    { id: "gram-18aw2j8",
      line: "Er wohnte früher dort. Später fand er den Weg sofort. Ergänze den Grund im Plusquamperfekt. Er kannte den Weg, denn [er hatte dort gewohnt|er hatte früher dort gewohnt].",
      hint: "Wohnen, haben ile kurulur. Denn sonrasında ana cümle sırası korunur, hatte ikinci konumdadır." },
  ],
  ["[Bevor] du gehst, schließe bitte das Fenster. (vor dem Gehen)", "[Seitdem|Seit] ich hier wohne, fahre ich Rad. (ab dem Einzug)", "Wir warten, [bis] der letzte Gast da ist. (Endpunkt)"],
  [], [], // Existing brauchen and reflexive pronoun exercises.
  [
    { id: "gram-97e9l",
      line: "Beide Sprachen gehören zu ihrem Repertoire. Ergänze beide Teile der Verbindung ohne Komma. Sie spricht [sowohl Spanisch als auch Deutsch]. (Spanisch / Deutsch, in dieser Reihenfolge)",
      hint: "İki seçenek de geçerli. Sowohl birincinin, als auch ikincinin önüne gelir." },
  ],
  [], [], // Existing negation and adjective exercises.
  [
    { id: "gram-1ugxs8z",
      line: "Die Firma liefert den Schrank. Formuliere im Präsens Passiv und lass die Firma weg. [Der Schrank wird geliefert].",
      hint: "Den Schrank nesneydi. Edilgenin öznesi olunca der Schrank olur. Tekil özne wird ile kullanılır." },
    { id: "gram-1skqyvz",
      line: "Eine Mitarbeiterin schreibt einen Brief. Stelle den Brief in den Mittelpunkt und lass die Person weg. Verwende Präsens Passiv und behalte den unbestimmten Artikel. [Ein Brief wird geschrieben].",
      hint: "Einen Brief, edilgen cümlenin öznesi olarak ein Brief olur. Werden + Partizip II eylemi bildirir." },
    { id: "gram-119gycq",
      line: "Jemand öffnet die Fenster. Beginne mit den Fenstern, verwende Präsens Passiv und lass die Person weg. [Die Fenster werden geöffnet].",
      hint: "Çoğul özne die Fenster ile werden gerekir. Geöffnet sona gelir." },
  ],
  [
    { id: "gram-7uyq6j",
      line: "Im Bericht steht: „Das Paket wird abgeholt.“ Setze den ganzen Satz ins Präteritum Passiv. [Das Paket wurde abgeholt].",
      hint: "Edilgende zamanı werden taşır. Wird geçmişte wurde olur, abgeholt korunur." },
    { id: "gram-1ng5dsi",
      line: "Das Haus wurde renoviert. Melde das abgeschlossene Ereignis im Perfekt Passiv. [Das Haus ist renoviert worden].",
      hint: "Tamamlanmış edilgen eylem ist + Partizip II + worden ile anlatılır." },
    { id: "gram-eis1sb",
      line: "Was geschieht gerade? Das Team begrüßt die Gäste. Antworte im Präsens Passiv ohne handelnde Person. [Die Gäste werden begrüßt].",
      hint: "Devam eden işlemde werden + Partizip II kullanılır. Çoğul Gäste ile werden gerekir." },
  ],
  [
    { id: "gram-64ykfg",
      line: "Man muss den Antrag heute unterschreiben. Beginne mit „Der Antrag“ und setze den Satz ins Passiv. [Der Antrag muss heute unterschrieben werden].",
      hint: "Modal fiil muss ikinci konumdadır. Edilgen mastar unterschrieben werden sona gider." },
    { id: "gram-2pynwy",
      line: "Man muss die Türen schließen. Formuliere die Vorschrift im Passiv mit demselben Modalverb. Beginne mit „Die Türen“. [Die Türen müssen geschlossen werden].",
      hint: "Die Türen özne olur. Müssen çoğuldur, iki parçalı geschlossen werden sonda kalır." },
    { id: "gram-1advpjc",
      line: "Man soll die Rechnung morgen bezahlen. Ordne die Passivfassung. (morgen / werden / die Rechnung / soll / bezahlt) Beginne mit „Die Rechnung“. [Die Rechnung soll morgen bezahlt werden].",
      hint: "Çekimli soll ikinci konuma gelir. Sondaki fiil grubu Partizip II + werden sırasındadır." },
  ],
];

const grammarTopics = grammarReferences.map(ref => {
  const topic = topicFor("Grammatik", ref.chapter, ref.title);
  topic.rule = ref.rule;
  return topic;
});
const grammarLinks = {
  "n-Deklination": 17, "Geçmişte olay sırası": 19, "Brauchen + zu": 21,
  "Dönüşlü zamirler": 22, "İki parçalı bağlaçlar": 23, "Cümleleri bağla": 23,
  "Nicht ve kein": 24, "Nicht’in yeri": 24, "Anlamı değiştir": 24, "Sıfat ekleri": 25
};

// Edited prompts keep their original ID so progress and review links still resolve.
function addGrammarPrompt(topic, entry, defaultHint) {
  const {line, hint = defaultHint, id} = typeof entry === "string" ? {line: entry} : entry;
  const match = line.match(/\[([^\]]+)\]/u);
  const task = { topic: topic.title, prompt: line.replace(match[0], "___"),
    fields: [field("Boşluk", ...match[1].split("|"))], hint };
  addCourseTask(topic, task, id || "gram-" + courseId(line));
  return task;
}

const phraseSituations = {
  "Tercihleri sorma ve yanıtlama": "Bir arkadaşınla hafta sonu gezisinde ne yapmak istediğinizi konuşuyorsun.",
  "Seyahat planlama": "Bir seyahat acentesinde tatil seçenekleri konuşuluyor. Verilen role göre yanıt ver.",
  "Ürünü şikâyet etme ve değiştirme": "Bir mağazada arızalı bir ürün için müşteriyle satıcı görüşüyor. Verilen rolü üstlen.",
  "Reklam hakkında görüş bildirme": "Sınıfta iki reklamı karşılaştırıyorsunuz. Reklamlardan biri hakkında söz al.",
  "Geçmişle bugünü karşılaştırma": "Kurs arkadaşlarınla günlük hayatın yıllar içinde nasıl değiştiğini konuşuyorsun.",
  "Bir nesneyi veya olayı anlatma": "Bir arkadaşına senin için anlamlı bir eşya veya bir gün hakkında bir anı anlatıyorsun.",
  "Özür dileme": "İşyerinde bir hata yaptın. Bundan etkilenen kişiyle konuşuyorsun.",
  "Özre karşılık verme": "Birlikte çalıştığın kişi küçük bir hatası için senden özür diliyor. Ona cevap ver.",
  "İş ilanı hakkında bilgi alma": "Bir iş ilanını gördün ve işvereni arıyorsun.",
  "İş ilanı hakkında bilgi verme": "İşyerindeki açık pozisyon için telefon eden bir adaya cevap veriyorsun.",
  "Görüş bildirme": "Sınıfta çevreyi korumak için hangi adımların atılabileceği tartışılıyor.",
  "Aynı fikirde olma": "Bir arkadaşın okulda atıkların azaltılması için bir öneri sundu. Önerisini destekliyorsun.",
  "Karşı görüş bildirme": "Bir arkadaşın ulaşım konusunda bir görüş ileri sürdü. Sen farklı düşünüyorsun.",
  "Bir çevre etkinliğini tanıtma": "Mahallendeki çevre etkinliği hakkında kurs grubuna bilgi veriyorsun.",
  "Tahminde bulunma": "Bir arkadaşınla gelecekte şehir hayatının nasıl olacağı hakkında konuşuyorsun.",
  "Değişimi anlatma": "Mahallende önümüzdeki yıllarda hayatın nasıl değişeceğini anlatıyorsun.",
  "Dilek bildirme": "Gençler için gelecekte yaşadığın yerde neyin mümkün olmasını istediğini konuşuyorsun.",
  "Şarkı veya metni değerlendirme": "Kursta yeni bir şarkı dinlediniz. Şarkı veya sözleri hakkında konuşuyorsun.",
  "Önemli bir noktayı vurgulama": "Grubunla iyi bir arkadaşlıkta nelerin önemli olduğunu konuşuyorsun.",
  "Anlaşmazlığı yatıştırma": "Bir arkadaşınla aranızda küçük bir anlaşmazlık çıktı. Ortamı sakinleştirmek istiyorsun.",
  "Anlaşmazlıkta sert tepki verme": "Tartıştığın kişi bir davranışıyla sınırını aştı. Ona tepki ver.",
  "Yardım teklif etme": "Karşındaki kişi bir işi yapmakta zorlanıyor. Yardım konusunu aç.",
  "Yardımı kabul etme": "Ellerin doluyken biri yardım teklif ediyor. Teklifi kabul et.",
  "Yardımı geri çevirme": "Yolda biri yardım teklif ediyor. İşi kendi başına yapabilirsin.",
  "Kuvvetli tavsiye veya uyarı": "Karşındaki kişi sağlığını zorlayacak bir şey yapmak üzere.",
  "Bir metinden bilgi aktarma": "Sağlık hakkında kısa bir metin okudun. Sınıf arkadaşlarına içeriğini aktarıyorsun.",
  "Ayrıntı sorma": "Bir sergide rehber bir eseri anlattı. Anlatımda bir noktayı açıklığa kavuşturmak istiyorsun.",
  "Bir değerlendirmeyi güçlendirme": "Bir sergiyi gezen arkadaşına eserlere nasıl güçlü bir tepki verdiğini anlatıyorsun.",
  "Bir değerlendirmeyi yumuşatma": "Bir sergi hakkındaki görüşünü arkadaşına ölçülü biçimde söylemek istiyorsun.",
  "Seçim yapma": "Gönüllü olarak çalışabileceğin projelerden birini seçiyorsun.",
  "Sunumu açma": "Kurs grubunun karşısındasın. Sunumuna henüz başlıyorsun.",
  "Sunumun ana bölümü": "Gönüllü çalışmalarla ilgili sunumunun ana bölümünde dinleyicilere sesleniyorsun.",
  "Sunumu kapatma": "Kurs grubuna yaptığın sunumun sonuna geldin."
};

// Existing recall IDs connect each situation to its original source and saved progress.
// A missing second element reuses the example from the book's phrase reference.
const phraseRecallCases = {
  // Tercihleri sorma ve yanıtlama
  "6jx3lq": ["Birlikte otel arıyorsunuz. Arkadaşına istasyona yakınlığın onun için ne kadar önemli olduğunu sor.", "Ist es dir wichtig, dass das Hotel in der Nähe des Bahnhofs liegt?"],
  "hbepop": ["Bir arkadaşınla yağmurlu gün için plan yapıyorsun. Müzeleri gezmekten keyif alıp almadığını sor.", "Macht es dir Spaß, Museen zu besuchen?"],
  "1f2jbz5": ["Arkadaşın ilk kez bir tekne turuna katıldı. Deneyimini nasıl bulduğunu sor.", "Wie hat dir die Bootsfahrt gefallen?"],
  "1aigtlm": ["Bu akşam için açık hava sinemasında iki bilet buldun. Arkadaşının gitmek isteyip istemediğini öğren.", "Hast du Lust, heute mit mir ins Freiluftkino zu gehen?"],
  "e4h0nl": ["Arkadaşın yaz tatili için para biriktiriyor. Bisikletle seyahat etmeyi planlayıp planlamadığını sor.", "Hast du vor, im Sommer mit dem Fahrrad zu reisen?"],
  "1s5pxii": ["Pazar günü gölde buluşacaksınız. Arkadaşına orada ne yapmayı planladığını sor.", "Was hast du am See vor?"],
  "rjn2nb": ["Birlikte seyahat edeceğin arkadaşına, tatilde Almanca konuşmaya çalışıp çalışmadığını sor."],
  "14xmryg": ["Arkadaşın bu yıl tatile çıkmayı düşünüp düşünmediğini soruyor. Gideceğin yeri belirterek olumlu cevap ver."],
  "xl7h3h": ["Arkadaşın bütün gün plajda oturmayı öneriyor. Fikri beğenmiyorsun. Yapmayı tercih edeceğin hareketli bir etkinlik öner."],
  "b981bl": ["Gezi grubuna bir şehri tanırken sabahları yapmaktan hoşlandığın bir şeyi anlat."],
  "buktk7": ["Bir arkadaşın yağmurda dışarı çıkmayı öneriyor. İstemediğini söyle ve bulunduğunuz yerde kalmayı öner."],
  "1d42pqj": ["Ev arkadaşın yeni kelimeler öğrenmek için düzenli bir şey yapıp yapmadığını soruyor. Alışkanlığını anlat."],
  "xmekd4": ["Grup gezi için özel bir günün olup olmadığını soruyor. Herkesin zamanının olduğu bir gün seçip sebebini söyle."],
  "ehq211": ["Tatilini aylar öncesinden ayarlamak hoşuna gidiyor mu? Son anda karar vermeyi tercih eden biri olarak yanıtla."],
  // Seyahat planlama
  "11aodjs": ["Acentede görevliye iki kişi için ekimde kısa bir şehir gezisi aradığını söyle.", "Ich suche für Oktober eine kurze Städtereise für zwei Personen."],
  "121fdhy": ["Tekerlekli sandalyeyle rahatça gezilebilecek bir tatil yeri arıyorsun. Görevliden tavsiye iste.", "Welchen Urlaubsort können Sie uns empfehlen? Meine Mutter ist mit dem Rollstuhl unterwegs."],
  "1qa7yd0": ["Teklif edilen otel bütçeni aşıyor. Görevliye daha uygun başka bir seçenek sor.", "Das Hotel ist leider zu teuer. Haben Sie ein günstigeres Angebot?"],
  "1hmvlmx": ["İlanda konukevinin adresi yazmıyor. Acenteden sahile yakın olup olmadığını öğren.", "Könnten Sie mir sagen, wie weit die Pension vom Strand entfernt ist?"],
  "1yuldeh": ["Aktarmalı yolculuk için yalnız bir günün var. Görevliye toplam yol süresini sor.", "Wie lange dauert die ganze Fahrt mit dem Umsteigen?"],
  "1a5z9t0": ["Rehberli turun öğrenci ücretini gişeye sor.", "Was kostet die Führung für Studierende?"],
  "11yzwe8": ["Prag turunun ilanında oda fiyatı yazıyor. Kahvaltının fiyata dâhil olup olmadığını acenteye sor."],
  "e43upo": ["Acentede iki seyahati karşılaştırdın. Prag turunu seçtiğini görevliye bildir."],
  "afkut1": ["Acente çalışanısın. İtalya'ya gidecek müşterinin kaç gün kalmayı düşündüğünü öğren."],
  "jn4v0a": ["İsviçre turlarını anlatmadan önce müşterinin bu ülkeye daha önce gidip gitmediğini sor."],
  "b3ur5v": ["Müşteri sessiz ve suya yakın bir konaklama yeri arıyor. Uygun bir oda öner."],
  "1wec7p5": ["Markt meydanındaki pansiyonda güzel bir tatil geçirdin. Nerede kalabileceğini soran bir müşteriye tavsiyede bulun."],
  "rbbipn": ["Sonbahar tatilinde ailesiyle uygun fiyata gezmek isteyen müşteriye güncel bir fırsattan söz et."],
  "4of9ux": ["Müşteri araba ve tren arasında kararsız. Şu anda tren fiyatlarının avantajını anlat."],
  "fqebxw": ["Müşteri geç varacağı için istasyona yakın bir yer istiyor. Otelin konumunu tarif et."],
  "utms9a": ["Müşteri otobüs ve tren arasında seçim yapacak. Trenin üç saat sürdüğünü ve otobüsün daha uzun olduğunu söyle."],
  "1eitn85": ["Paketi pahalı bulan müşteriye kahvaltının ve giriş biletinin fiyata dâhil olduğunu açıkla."],
  "1itglzg": ["Cuma için oda isteyen müşteri teklifini kabul etti. Rezervasyon işlemini teyit et."],
  // Ürünü şikâyet etme ve değiştirme
  "1oxt11j": ["Dün aldığın su ısıtıcısı düğmesine basınca hemen kapanıyor. Mağaza görevlisine arızayı anlat.", "Der Wasserkocher schaltet sich sofort wieder aus, wenn ich ihn einschalte."],
  "32f60e": ["Yeni sırt çantanın fermuarını kapatamıyorsun. Kasada bozuk parçayı göster.", "Sehen Sie, der Reißverschluss an diesem Rucksack ist kaputt."],
  "gl4ltm": ["Sipariş ettiğin ayakkabıyla gelen ürün farklı renkte. Memnuniyetsizliğini nazikçe bildir.", "Ich habe schwarze Schuhe bestellt. Mit den braunen, die ich bekommen habe, bin ich nicht zufrieden."],
  "14iq1im": ["Doğum günü hediyesi olan tişört küçük geldi. Bir büyük bedenle değişim iste.", "Könnte ich dieses T-Shirt gegen ein größeres umtauschen?"],
  "16jp8w0": ["Lambanın kutusunu açtın ama kullanmadın. Satıcıya geri verebilme koşulunu sor.", "Kann ich die Lampe noch zurückgeben, obwohl die Verpackung schon offen ist?"],
  "1fs0k9s": ["Mağaza çalışanı kulaklığın ne zaman alındığını soruyor. Alışverişi belgeleyebildiğini söyle.", "Ich habe den Kopfhörer am Dienstag gekauft. Hier ist der Kassenbon."],
  "i53cze": ["Bozulan kameranı götürdüğün mağazada görevli garantiyi soruyor. Daha altı ay geçerli olduğunu belirt."],
  "ymdu3m": ["Elinde bir kutuyla iade masasının önünde bekleyen müşteriye görevli olarak yaklaş."],
  "14cavbl": ["Bir müşteri monitörünün çalışmadığını söylüyor. Sorunu daha ayrıntılı öğrenmek için soru sor."],
  "1h1pedg": ["Telefonu şarj olmayan müşteriden kablosunu incelemek üzere izin iste."],
  "1sqqnsn": ["Yeni kulaklığın pili hemen bitiyormuş. Müşterinin cihazı tam olarak şarj edip etmediğini öğren."],
  "fhcdnt": ["Kasada değişim isteyen müşteriye satın alma belgesini yanında getirip getirmediğini sor."],
  "514t68": ["Ayakkabısı kusurlu çıkan müşteriye başka bir çift ve para iadesi seçeneklerini sun."],
  "zwv5sc": ["Arızalı bir tabletin sahibiyle konuşuyorsun. Garantisinin devam edip etmediğini öğren."],
  // Reklam hakkında görüş bildirme
  "cxgyt7": ["Sınıfınız yürüyüş ayakkabısı için iki afiş seçiyor. Yağmurda çekilen fotoğrafı neden tercih ettiğini söyle.", "Ich würde das Foto im Regen nehmen, weil man sieht, wofür die Schuhe gut sind."],
  "16srxwt": ["Üç kısa reklamdan en az beğendiğini ve nedenini arkadaşına anlat.", "Der dritte Spot gefällt mir am wenigsten. Die Musik ist so laut, dass ich den Text kaum verstehe."],
  "1oiem3f": ["Mahalle şenliği için renkli afiş mi siyah beyaz afiş mi kullanılacak? Favorini söyle.", "Mein Favorit ist das bunte Plakat. Es passt zum Fest."],
  "1rssxvs": ["İki bisiklet reklamından biri hız, diğeri güvenlik vurguluyor. Sende bıraktıkları izlenimi karşılaştır.", "Auf mich wirkt die Werbung mit dem Helm zuverlässiger als die mit dem schnellen Rad."],
  "19e5agf": ["Bir çay reklamında yalnız bir fincan ve bir saat var. Bu görselin etkisini yorumla.", "Das Bild mit der Uhr gefällt mir. Es erinnert mich daran, eine Pause zu machen."],
  "fp5q9f": ["Bir reklam ürünün fiyatını en son anda küçük harflerle gösteriyor. Bunu neden eleştirdiğini açıkla.", "Mich stört, dass der Preis kaum zu lesen ist. Ich möchte sofort wissen, was das Produkt kostet."],
  "88mgd9": ["Arkadaşın yeni bir afişi modern buluyor. Renklerinden dolayı sana neden eski moda göründüğünü söyle."],
  "1cujjpv": ["Bir radyo reklamının müziği konuşmayı bastırıyor. Arkadaşına reklamın hangi yönünü beğenmediğini açıkla."],
  // Geçmişle bugünü karşılaştırma
  "1vg6e4e": ["On yıl önce tek otobüs geçen köyüne artık üç hat geliyor. Değişimin boyutunu anlat.", "Bei uns hat sich viel verändert. Früher gab es bei uns nur eine Buslinie, heute sind es drei."],
  "244u3n": ["Eskiden mektup yazan bir aile şimdi görüntülü görüşüyor. İki alışkanlığı karşılaştır.", "Früher schrieb die Familie Briefe, heute macht sie Videoanrufe."],
  "145ggcz": ["Büyükannenin anlattığı alışverişle bugün marketten sipariş vermeyi karşılaştır.", "Meine Großmutter musste alles nach Hause tragen. Heute kann man sich den Einkauf liefern lassen."],
  "16wgh6r": ["Eskiden istasyona yürümek 30 dakika sürüyordu. Yeni yolla 10 dakika. Farkı vurgula.", "Der Weg zum Bahnhof ist viel kürzer geworden. Jetzt brauche ich nur noch zehn Minuten."],
  "lnat4t": ["Bir sokakta eski otoparkın yerine oyun alanı kurulmuş. Değişimin çocuklara etkisini yorumla.", "Seit dort ein Spielplatz ist, können die Kinder draußen spielen. Das finde ich eine gute Veränderung."],
  "q2970p": ["Eski okulundaki ortak öğle yemeklerini özlüyorsun. Eskiden neyi iyi bulduğunu söyle.", "Früher haben wir mittags alle zusammen gegessen. Das hat mir an meiner alten Schule gefallen."],
  "1douodo": ["Mahalledeki yeni otoparkın yerinde eskiden bir okul bulunduğunu bir komşudan duydun. Bilgiyi ona dayanarak arkadaşına aktar."],
  // Bir nesneyi veya olayı anlatma
  "zudynh": ["Kursta aileden kalan bir eşyayı tanıtacaksın. Nedir, sana kim verdi?", "Ich habe die Taschenuhr meines Großvaters mitgebracht. Er hat sie mir zum Geburtstag geschenkt."],
  "lbby3y": ["Hiç unutmadığın bir günü konuştunuz. İlk kez yalnız seyahat ettiğin günü tanıt.", "Den Tag meiner ersten Reise allein vergesse ich nie. Ich bin damals mit dem Nachtzug nach Wien gefahren."],
  "1n04w79": ["Eski konser biletini neden sakladığını arkadaşına anlat.", "Diese Karte erinnert mich an das erste Konzert mit meiner Schwester. Deshalb hebe ich sie auf."],
  "u2y6nw": ["Bir taşınma gününden söz ediyorsun. Önce ve sonra neler yaptığınızı sırala.", "Zuerst haben wir die Kartons aus dem Auto getragen. Danach haben unsere Nachbarn uns zum Essen eingeladen."],
  "1ci0goo": ["Sokakta ekmek kokusu aldığında aklına gelen bir anıyı arkadaşına anlat.", "Der Geruch erinnert mich an die Bäckerei neben unserer alten Wohnung."],
  "15xdbv4": ["Bir dil değişim programı sana nasıl etki etti? Önce çekindiğin bir şeyi örnek ver.", "Vor dem Austausch hatte ich Angst vor Telefongesprächen. Danach konnte ich ohne Hilfe einen Termin vereinbaren."],
  // Özür dileme
  "im75im": ["Toplantıya beş dakika geç girdin. Kısa bir özürle müdürüne seslen.", "Entschuldigen Sie bitte meine Verspätung."],
  "1qjkwbh": ["Bir kursiyere yanlış sınav saati gönderildi. Kurum adına resmî bir özür yaz.", "Wir möchten uns dafür entschuldigen, dass Sie eine falsche Uhrzeit erhalten haben."],
  "lfdnzb": ["Restoranda başkasının paltosunu almışsın. Sahibi beklemek zorunda kaldı. Sonucu ve üzüntünü dile getir.", "Es tut mir leid, dass Sie wegen meines Fehlers auf Ihren Mantel warten mussten."],
  "1eoogto": ["İş arkadaşının sözünü yanlışlıkla kestin. Bunu bilerek yapmadığını söyle.", "Entschuldigung, ich wollte Sie nicht unterbrechen. Bitte sprechen Sie weiter."],
  "18wbnpa": ["Bir müşterinin adını iki kez yanlış söyledin. Mahcubiyetini nazikçe ifade et.", "Das ist mir wirklich peinlich. Entschuldigen Sie bitte, dass ich Ihren Namen falsch ausgesprochen habe."],
  "1c2syv1": ["Dünkü görüşmede sert konuştun. Bugün pişman olduğunu bildir.", "Ich bedaure, dass ich gestern so unfreundlich war. Das war nicht in Ordnung."],
  // Özre karşılık verme
  "1gznwpf": ["Komşun yanlışlıkla senin zilini çaldı ve özür diledi. Özrünü kabul et.", "Schon gut, ich nehme Ihre Entschuldigung an."],
  "1qz370z": ["Meslektaşın kalemi ancak ertesi gün geri getirebileceği için özür diliyor. Sorun olmadığını söyle.", "Kein Problem. Morgen reicht völlig."],
  "1nszonq": ["Stajyer ilk telefon görüşmesindeki hatası için endişeli. Onu rahatlat.", "Mach dir keine Sorgen. Beim nächsten Anruf helfe ich dir gern."],
  "jl0b7p": ["Arkadaşın bahçe partisine salata getirmeyi unuttu. Olayı küçültüp neyin hazır olduğunu söyle.", "Das ist halb so schlimm. Wir haben schon genug zu essen."],
  "1iyxz5i": ["Yeni bir iş arkadaşı depo raflarını karıştırdı. Böyle hataların olağan olduğunu söyle.", "Das kann am Anfang jedem passieren. Ich zeige Ihnen noch einmal die Regale."],
  // İş ilanı hakkında bilgi alma
  "1dfdbhn": ["Bir fırındaki hafta sonu işi için arıyorsun. Görüşmenin başında arama nedenini belirt.", "Guten Tag, ich rufe wegen der Wochenendstelle in Ihrer Bäckerei an."],
  "1fa2lmn": ["Belediye panosunda bir kütüphane ilanı gördün. Telefonda hangi ilan olduğunu belirt.", "Ich habe Ihren Aushang zur Stelle in der Stadtbibliothek gesehen."],
  "1ah0ksa": ["Otelde gece vardiyası ilanı ilgini çekti. Resepsiyonda daha önce çalıştığını ekle.", "Ich interessiere mich für die Nachtschicht. Ich habe bereits an einer Rezeption gearbeitet."],
  "tui738": ["Gazetedeki şoför ilanı üç haftalık. İşverenle pozisyonun durumunu konuş.", "Ist die Stelle als Fahrer noch frei?"],
  "1akcyyf": ["Bir kitapçıda geçici işin süresini öğrendin. Haftada kaç saat çalışılacağını da sor.", "Ich hätte noch eine Frage. Wie viele Stunden pro Woche arbeitet man?"],
  "3zzbsn": ["İlk görüşmede eğitim verilip verilmediğini dolaylı bir soruyla öğren.", "Könnten Sie mir sagen, ob es am Anfang eine Schulung gibt?"],
  "1vcsjk": ["Bir mağaza müdürü telefonda hafta içi vardiyalarını anlattı. Cumartesi çalışmanın da gerekli olup olmadığını kibarca öğren."],
  // İş ilanı hakkında bilgi verme
  "1cqywxi": ["Kafeyi sen işletiyorsun. Aday kasiyer ilanının hâlâ geçerli olup olmadığını sordu. Yanıtla.", "Ja, die Stelle an der Kasse ist noch frei."],
  "23hlt5": ["Bir otel resepsiyonu için arayan adayın müşteriyle çalışma deneyimini öğren.", "Haben Sie schon Erfahrung im Umgang mit Gästen?"],
  "1ierrs7": ["Adayın başvurusunu okudun. Salı öğleden sonrayı görüşme için öner.", "Wir würden Sie gern kennenlernen. Hätten Sie am Dienstagnachmittag Zeit?"],
  "z0w1jw": ["Atölyede işe başvuran adayla telefonda görüştün. Cuma günü kendisini atölyeye davet et.", "Könnten Sie am Freitag bei uns in der Werkstatt zu einem Gespräch vorbeikommen?"],
  "1wbaylv": ["Bir aday yaz işiyle ilgileniyor. Özgeçmişini hangi yolla iletmesini istediğini söyle.", "Bitte schicken Sie uns Ihren Lebenslauf per E-Mail."],
  // Görüş bildirme
  "f5de9o": ["Okul plastik bardakları kaldırmayı düşünüyor. Sınıf toplantısında görüşünü belirt.", "Ich finde es sinnvoll, auf Plastikbecher zu verzichten. Jeder kann eine eigene Tasse mitbringen."],
  "1th4jnb": ["Mahallene yeni bir bisiklet yolu önerildi. Yolun nereden geçmesi gerektiğini kendi bakışından anlat.", "Meiner Meinung nach sollte der Radweg an der Schule vorbeiführen."],
  "19tiyno": ["Ev sahibi apartmana ortak çamaşır makinesi almayı öneriyor. Tercihini bir sebeple savun.", "Ich bin dafür, weil wir dann nicht in jeder Wohnung ein eigenes Gerät brauchen."],
  "13n4d10": ["Parkta yalnızca bir yeni çöp kutusu konacak. Bunun yeterli olacağına inanıp inanmadığını söyle.", "Ich bezweifle, dass eine Tonne für den ganzen Park reicht."],
  // Aynı fikirde olma
  "p3da5t": ["Arkadaşın mahalle şenliğinde cam bardak kullanmayı öneriyor. Katıldığını bir gerekçeyle söyle.", "Da bin ich deiner Meinung. Die Gläser können wir nächstes Jahr wieder benutzen."],
  "y3tfu3": ["Bir sınıf arkadaşı muslukların teneffüste açık bırakıldığını söylüyor. Gözleminle onu destekle.", "Das stimmt. Gestern ist im Waschraum auch Wasser gelaufen, obwohl niemand mehr dort war."],
  "hfyd12": ["Komşular ortak bir alet dolabı istiyor. Sen de aynı fikirdesin. Matkabı örnek ver.", "Das sehe ich genauso. Nicht jeder braucht eine eigene Bohrmaschine."],
  "s4bh87": ["Arkadaşının trene binmeyi uçmaya tercih etmesine katılıyorsun. Kendi yolculuğundan söz et.", "Da stimme ich dir zu. Nach Hamburg bin ich dieses Jahr auch mit dem Zug gefahren."],
  // Karşı görüş bildirme
  "ta51c2": ["Bir komşu tüm ağaçların otopark için kesilmesini istiyor. Bir gerekçeyle karşı çık.", "Da bin ich anderer Meinung. Im Sommer brauchen wir den Schatten dieser Bäume."],
  "1xm2wv1": ["Bir arkadaşın şehirde kimsenin arabaya ihtiyacı olmadığını söylüyor. Nazik bir karşı örnek ver.", "Ich verstehe deinen Punkt, aber für manche Menschen mit Gehproblemen ist ein Auto wichtig."],
  "1xd3vlp": ["Bir aile üyesi ikinci el eşyanın hep kötü durumda olduğunu düşünüyor. Kendi deneyiminle itiraz et.", "Ganz so sehe ich das nicht. Mein gebrauchter Tisch ist noch in sehr gutem Zustand."],
  "1vxapdb": ["Pazarın kapatılmasını isteyen bir komşunun yalnızca gürültü konusundaki yargısına itiraz et.", "Bei der Lautstärke sehe ich das anders. Nach zwölf Uhr ist es dort schon wieder ruhig."],
  // Bir çevre etkinliğini tanıtma
  "706c16": ["Sınıfta kullanılmış eşyaları onaran gönüllülerden bahsediliyor. Tanıdığın yerel bir girişimi kısaca tanıt.", "Ich kenne ein Reparaturcafé in unserem Viertel. Dort helfen Freiwillige beim Reparieren."],
  "ktuxsq": ["Şehrindeki tohum takası etkinliğini nerede ve ne zaman yapıldığını söyleyerek tanıt.", "Bei uns gibt es im April eine Tauschbörse für Samen. Sie findet im Schulgarten statt."],
  "14lr884": ["Nehir kıyısında toplanan insanların amacı soruldu. Gönüllülerin ne yaptığını ve nedenini açıkla.", "Sie sammeln Müll am Ufer, damit weniger Plastik ins Wasser gelangt."],
  "e99qr8": ["Yeni bir kıyafet değişim gününü okul radyosunda duyur. Öğrencilerin ne getireceğini söyle.", "Am Freitag tauschen wir gut erhaltene Kleidung. Bringt ein sauberes Kleidungsstück mit."],
  "1yevjpe": ["İki etkinliği karşılaştır: Geçen yıl çöp toplandı, bu yıl birlikte ağaç dikilecek.", "Letztes Jahr haben wir den Park sauber gemacht. Diesmal pflanzen wir dort junge Bäume."],
  // Tahminde bulunma
  "1g7mpfy": ["Yeni öğrenci yurdu tren istasyonunun yanında açılıyor. Öğrencilerin sabahları hangi ulaşım aracını kullanabileceğini tahmin et.", "Ich vermute, dass morgens mehr Studierende mit der Bahn fahren werden."],
  "j2xsk1": ["Mahalle kitapçısı artık internetten sipariş alıyor. Gelecek aylara dair bir olasılık söyle.", "Vielleicht erreicht die Buchhandlung dadurch auch Kunden außerhalb des Viertels."],
  "1f1t8p5": ["Bir firma cuma günleri evden çalışma deniyor. Ofisin cuma günkü durumunu tahmin et.", "Am Freitag wird das Büro wahrscheinlich ruhiger sein."],
  // Değişimi anlatma
  "1m9idhs": ["Kasabana yeni bir tren hattı gelecek. İşe ulaşımın bugünden nasıl farklı olacağını söyle.", "In Zukunft komme ich ohne Auto zur Arbeit. Heute muss ich noch jeden Tag fahren."],
  "znwyb2": ["Alışveriş caddesinin bir kısmı parka dönüşecek. Bugünkü görüntüyle geleceği karşılaştır.", "Heute sieht man dort nur Asphalt. Bald können die Leute im Grünen sitzen."],
  "d4g4eq": ["Kursun yeni binasında asansör olacak. Değişimin hareket kısıtlılığı olan kişiler için anlamını anlat.", "Mit dem Aufzug werden auch Menschen im Rollstuhl den Kursraum erreichen können."],
  // Dilek bildirme
  "1e9sjo5": ["Bisikletle işe giderken karanlık bir altgeçitten geçiyorsun. Belediye toplantısında dileğini belirt.", "Ich wünsche mir, dass die Unterführung besser beleuchtet wird."],
  "1i1o47n": ["Çocuğun okuldan sonra spor yapacak yer bulamıyor. Mahallen için bir isteğini söyle.", "Es wäre schön, wenn es bei uns einen offenen Sportplatz für Kinder gäbe."],
  "6rq8s1": ["Akşam kursu sana erken geliyor. Öğretmenine gelecekteki ders saatiyle ilgili dileğini ilet.", "Ich würde mir wünschen, dass der Abendkurs etwas später anfängt."],
  // Şarkı veya metni değerlendirme
  "ka659p": ["Kursun dinlediği şarkının nakaratı aklında kaldı. Bunun neden hoşuna gittiğini anlat.", "Mir gefällt der Refrain, weil ich ihn sofort mitsingen konnte."],
  "fxv0px": ["Okuduğun öykünün sonunu fazla ani buldun. Görüşünü bir cümleyle destekle.", "Das Ende hat mich überrascht. Ich hätte gern erfahren, was danach mit der Familie passiert."],
  "fjfamo": ["Bir şiirde sürekli tekrarlanan tren görüntüsü sende ne uyandırdı? Arkadaşına anlat.", "Bei dem Zug musste ich an einen Abschied denken. Das Bild fand ich traurig."],
  "3nbhjb": ["İki yorumdan birinde şarkıcı yavaş, diğerinde hareketli söylüyor. Tercihini açıkla.", "Die langsame Version gefällt mir besser, weil man den Text gut versteht."],
  "451xz7": ["Öyküde en çok beğendiğin kişi yolunu kaybeden bir çocuğa yardım etti. Bu seçimi gerekçelendir.", "Besonders sympathisch fand ich die Nachbarin. Sie blieb bei dem Kind, bis seine Mutter kam."],
  "4c1ekt": ["Dinlediğin şarkının sözleri hüzünlü, müziği neşeli. Bu ikisinin sende bıraktığı izlenimi söyle.", "Die Melodie klingt fröhlich, obwohl der Text traurig ist. Diesen Gegensatz finde ich spannend."],
  "5gk1rc": ["Her dizesi aşkla ilgili bir şarkı dinlediniz. Sözlerini niçin fazla duygusal bulduğunu belirt."],
  "1iscvwt": ["Konserde enstrümanlar şarkıcının sesini bastırdı. Bunun sözleri anlamanı nasıl etkilediğini anlat."],
  "68k7dw": ["Kız kardeşin bir şarkıyı sürekli dinliyor. Senin zevkinin onunkinden ne kadar farklı olduğunu söyle."],
  // Önemli bir noktayı vurgulama
  "xqxqh1": ["Grubun arkadaşlıkta sık buluşmayı şart görüyor. Senin için daha değerli olan şeyi belirt.", "Mir ist etwas anderes wichtiger: Ich möchte mich auf meine Freunde verlassen können."],
  "neu9gh": ["Bir arkadaşın zor bir günde sana uzun süre kulak verdi. En çok hangi yönünü takdir ettiğini söyle.", "An dir schätze ich besonders, dass du mir wirklich zuhörst."],
  "1czb866": ["Yeni ev arkadaşınla ev kurallarını konuşuyorsun. İkiniz için en önemli kuralını belirt.", "Besonders wichtig ist mir, dass wir Besuch vorher ankündigen."],
  "jdgev3": ["Kulübe gönüllü seçeceksiniz. Deneyimden önce güvene neden önem verdiğini açıkla.", "Für mich kommt Zuverlässigkeit an erster Stelle, weil wir die Kinder gemeinsam betreuen."],
  "brdrse": ["Bir gezi grubuna katılma kararı vereceksin. Fiyat, rota ve hız arasından belirleyici ölçütü söyle.", "Für mich ist das Tempo entscheidend. Ich möchte ohne Stress mitgehen können."],
  // Anlaşmazlığı yatıştırma
  "1mgn5h": ["Arkadaşın mesajına cevap vermediğin için kırgın. Bunu fark ettiğini söyle ve konuşmayı öner.", "Ich merke, dass dich das verletzt hat. Können wir in Ruhe darüber reden?"],
  "bgfiwl": ["Ev arkadaşınla temizlik üzerine tartışırken sesler yükseldi. Konuşmayı sakinleştir.", "Lass uns kurz eine Pause machen und danach ruhiger weiterreden."],
  "153k9jv": ["Grubun iki farklı yere gezi istiyor. Herkesi dinledikten sonra bir uzlaşma öner.", "Wie wäre es, wenn wir diesmal an den See fahren und beim nächsten Mal ins Museum gehen?"],
  "fqw34w": ["Arkadaşın bekletildiği için sinirli. Onun bakışını anladığını ifade et.", "Ich kann verstehen, dass du wütend bist. Du hast lange im Regen gewartet."],
  "1t0h3jc": ["Oda arkadaşının gece yüksek sesle müzik dinlemesini konuş. Tartışmayı büyütmeden somut bir değişiklik iste.", "Könntest du nach zehn Uhr Kopfhörer benutzen? Dann kann ich schlafen."],
  // Anlaşmazlıkta sert tepki verme
  "33l5ds": ["Bir arkadaşın tek bir gecikmeni her zaman geç kalıyormuşsun gibi anlatıyor. Abartıya karşı çık.", "Jetzt übertreibst du! Heute war ich spät, aber sonst bin ich pünktlich."],
  "17ddlkq": ["Ev arkadaşın yine izinsiz bilgisayarını aldı. Tekrarlanan bu davranışa açıkça karşı çık.", "Es ärgert mich, dass du meinen Laptop schon wieder ohne zu fragen benutzt hast."],
  "ddio4c": ["Arkadaşın sana ait konser biletini sattığını söyledi. Şaşkınlığını ve öfkeni dile getir.", "Das kann doch nicht dein Ernst sein! Das war mein Ticket."],
  "1oufs8t": ["Takım arkadaşın küçük bir hata yüzünden herkese bağırdı. Tepkisinin aşırı olduğunu söyle.", "Wegen eines Fehlers musst du nicht die ganze Mannschaft anschreien!"],
  "85z6xf": ["Bir arkadaşın özel mesajını gruba gösterdi. Hangi sınırın aşıldığını açıkça anlat.", "Ich finde es überhaupt nicht in Ordnung, dass du meine private Nachricht gezeigt hast."],
  // Yardım teklif etme
  "zgbzof": ["Yeni komşun merdiven başında ağır bir koliyle bekliyor. Koliyi birlikte taşımayı teklif et.", "Soll ich Ihnen helfen, die Kiste nach oben zu tragen?"],
  "5kfvx1": ["Arkadaşın bir iş başvurusunu Almanca yazmış. Göndermeden önce okumayı teklif et.", "Wenn du möchtest, lese ich deine Bewerbung noch einmal durch."],
  "yqu3a0": ["Bir yolcu istasyondaki bilet makinesini kullanamıyor. Nazikçe yardım öner.", "Darf ich Ihnen zeigen, wie der Automat funktioniert?"],
  "yg76z6": ["Ders kaçıran arkadaşın ödevi bilmiyor. Notlarını ona yollamayı teklif et.", "Ich kann dir meine Notizen schicken, wenn dir das hilft."],
  "1bk6mqa": ["Okul pikniğinde öğretmen bardak arıyor. Bu işi üstlenebileceğini söyle.", "Soll ich die Becher aus der Küche holen?"],
  // Yardımı kabul etme
  "1r2mtt2": ["Markette kasiyer ağır poşetleri arabana götürmeyi teklif ediyor. Teşekkür edip arabayı tarif et.", "Ja, vielen Dank! Mein Auto steht gleich neben dem Eingang."],
  "3s5iq9": ["Ekran paylaşımını bulamıyorsun. Kurs arkadaşın göstermeyi öneriyor. Teklifini kabul et.", "Ja, gern! Zeig mir bitte, wo ich klicken muss."],
  "1p24dbf": ["Komşun tatildeyken çiçeklerini sulayabileceğini söylüyor. Teklifi kabul et ve anahtarı ne zaman vereceğini belirt.", "Das ist sehr nett von dir. Ich bringe dir den Schlüssel heute Abend."],
  // Yardımı geri çevirme
  "zrj4rk": ["Trende biri küçük çantanı rafa kaldırmayı öneriyor. Nazikçe kendin yapacağını söyle.", "Danke, das ist nett, aber die Tasche ist leicht. Das schaffe ich allein."],
  "s9pgts": ["Arkadaşın sunum metnini senin yerine yazmak istiyor. Neden kendin yazmak istediğini söyle.", "Danke für das Angebot, aber ich möchte das Schreiben selbst üben."],
  // Kuvvetli tavsiye veya uyarı
  "12qjg7m": ["Bisiklet yolunda ileride kırık cam gördün. Yanında süren arkadaşını hemen uyar.", "Pass auf! Vor uns liegen Scherben auf dem Radweg."],
  "14h15u": ["Mutfakta bir misafir fırından yeni çıkan tepsiyi çıplak elle tutacak. Ona seslen.", "Vorsicht, das Blech ist noch heiß! Nimm bitte die Topflappen."],
  "1v0rjjh": ["Arkadaşın sınava eski adresin yazılı olduğu kâğıtla gidecek. Yola çıkmadan ne yapması gerektiğini söyle.", "Überprüf unbedingt die Adresse in der neuen Einladung!"],
  "18bx68l": ["Yağmurdan sonra merdiven çok kaygan. Yaşlı bir ziyaretçiyi nazikçe uyar.", "Seien Sie bitte vorsichtig! Die Stufen sind nass und rutschig."],
  "yyb2wv": ["Kardeşin dosyasını kaydetmeden dizüstü bilgisayarı kapatacak. Önemli bir öneride bulun.", "Speichere die Datei unbedingt, bevor du den Computer ausschaltest!"],
  "156oop8": ["Koşu parkurunda bir dal yere düşmüş. Arkandan gelen koşuculara uyarı yap.", "Achtung, auf dem Weg liegt ein Ast! Lauft bitte links daran vorbei."],
  // Bir metinden bilgi aktarma
  "gmzfnp": ["Spor salonunun kapısında şu duyuru var. „Sonntags ab 10 Uhr geöffnet. Erste Kursstunde gratis!“ Arkadaşına iki bilgiyi de kendi cümlelerinle aktar.", "Laut Aushang öffnet das Studio sonntags um zehn. Die erste Stunde ist kostenlos."],
  "1q2p53": ["Okul bülteninde şu satırı gördün. „Sporttag wegen Regen verschoben – neuer Termin 14. Mai.“ Sınıf arkadaşlarına değişikliği ve nedenini anlat.", "Im Schulbrief steht, dass der Sporttag wegen des Regens auf den 14. Mai verschoben wurde."],
  "19946at": ["Koşu afişinde „Anmeldung bis Freitag“ yazıyor. Koşuya katılmayı düşünen arkadaşına zamanında haber ver.", "Auf dem Plakat steht, dass man sich nur bis Freitag für den Lauf anmelden kann."],
  "7ub0bg": ["Bir yüzücü röportajda „Ich trainiere montags, mittwochs und freitags vor der Schule“ diyor. Grubuna ne sıklıkta ve ne zaman çalıştığını aktar.", "Die Schwimmerin erzählt im Interview, dass sie dreimal pro Woche morgens trainiert."],
  // Ayrıntı sorma
  "1bnjv8v": ["Rehber bu tablonun daha önce başka bir yerde asılı olduğunu söyledi. Tam olarak nerede olduğunu sor.", "Könnten Sie mir sagen, wo das Bild früher hing?"],
  "sn3u18": ["Bir heykelin iki malzemeyle yapıldığını duydun. İkinci malzemenin adını kaçırdın. Rehbere sor.", "Wie hieß das zweite Material noch einmal?"],
  "v9h4s2": ["Müze görevlisi çocuk atölyesinin kısa sürdüğünü söylüyor. Dakika olarak süresini öğren.", "Wie lange dauert der Workshop ungefähr? Sind es eher zwanzig oder vierzig Minuten?"],
  "eu77j1": ["Rehber sergi açıldığında bazı eserlerin henüz gelmediğini anlattı. Hangi eserleri kastettiğini sor.", "Welche Werke meinen Sie genau?"],
  // Bir değerlendirmeyi güçlendirme
  "1aylokp": ["Bir sergide gece çekilen fotoğraftaki renkler seni çok etkiledi. Tepkini bir arkadaşına güçlü biçimde anlat.", "Die Farben auf diesem Nachtfoto finde ich unglaublich eindrucksvoll!"],
  "112osnb": ["Yeni müzenin maketini inceledin. Küçük ayrıntılara hayranlığını anlat.", "Ich bin wirklich begeistert davon, wie genau jedes Fenster nachgebaut wurde."],
  "1wqn3es": ["Beklediğinden çok daha sıkıcı bir sesli rehber dinledin. Hayal kırıklığının derecesini açıkça belirt.", "Der Audioguide war für mich unglaublich langweilig. Ich habe ihn nach zwei Minuten ausgeschaltet."],
  "vhu0h8": ["Bir oyuncunun tek başına üç rol canlandırdığı gösteriden çıktın. Güçlü bir övgü dile getir.", "Wie sie alle drei Rollen gespielt hat, war einfach großartig!"],
  // Bir değerlendirmeyi yumuşatma
  "1m64gsh": ["Arkadaşın çizdiği afişi çok beğeniyor. Başlığı okumakta biraz zorlandığını kırmadan söyle.", "Der Titel ist für mich ein bisschen schwer zu lesen."],
  "s1z1zi": ["Gezdiğin serginin ışığı gözünü hafifçe rahatsız etti. Görevliye ölçülü bir yorum yap.", "Für meinen Geschmack war das Licht in diesem Raum etwas zu hell."],
  "ytkx7l": ["Kursta bir filmi tartışıyorsunuz. Sonunu tam ikna edici bulmadığını nazikçe söyle.", "Das Ende hat mich nicht ganz überzeugt."],
  "1b3ey7f": ["Arkadaşının ilk kısa filmini izledin. Müziğin bazı yerlerde konuşmaları bastırdığını yumuşak bir dille belirt.", "An manchen Stellen war die Musik für mich ein wenig zu laut."],
  // Seçim yapma
  "n1b2xw": ["Cumartesi yaşlılar evinde kitap okuma ve park temizliği aynı saatte. Birini seçip nedenini açıkla.", "Ich entscheide mich für das Vorlesen, weil ich gern Geschichten mit anderen teile."],
  "1r2zrrp": ["Gönüllüler kulübünde afiş hazırlayabilir veya kayıt masasını yönetebilirsin. Tercihini koordinatöre bildir.", "Ich würde lieber die Plakate gestalten. Mit Grafikprogrammen kenne ich mich gut aus."],
  "9isuk0": ["Kütüphane iki vardiya sunuyor. Akşam dersin olduğu için uygun olanı seç.", "Ich nehme die Frühschicht, weil ich abends Unterricht habe."],
  "1bvwa0r": ["Bağış için kitap ya da kıyafet toplama seçenekleri sunuluyor. Elindeki malzemeye göre bir karar ver.", "Ich wähle die Kleidersammlung. Zu Hause habe ich zwei Taschen mit Winterkleidung."],
  "zpwwap": ["Grubun huzurevinde müzik dinletisi ya da oyun gecesi planlıyor. İki seçenekten hangisini üstlenmek istersin?", "Mir wäre der Spieleabend lieber, denn ich kann mehrere Kartenspiele erklären."],
  "4xjin8": ["Çocuklara ders desteği vereceksin. Matematik ve Almanca arasında bir seçim yap, güçlü yönünü açıkla.", "Ich entscheide mich für Mathematik, weil ich Aufgaben gut Schritt für Schritt erklären kann."],
  // Sunumu açma
  "1a20zsl": ["Yeni sınıfına mahalledeki bir kitap paylaşım dolabını tanıtacaksın. Dinleyicileri selamla ve konunu belirt.", "Hallo zusammen! Heute möchte ich euch den Bücherschrank in unserem Viertel vorstellen."],
  "pxf8hf": ["Okul toplantısında gönüllü ödev desteği hakkında konuşacaksın. Dinleyicilere resmî bir açılış yap.", "Guten Abend, meine Damen und Herren. Mein Thema ist heute die ehrenamtliche Hausaufgabenhilfe."],
  "1n9d3za": ["Geri dönüşüm sunumuna dinleyicileri düşündürecek bir soruyla başla.", "Was passiert eigentlich mit unseren alten Handys? Darum geht es heute in meinem Vortrag."],
  "19vfy4c": ["Sınıfa hayvan barınağındaki ilk gününü anlatacaksın. Konuyu seçme nedeninle giriş yap.", "Ich möchte euch von meinem ersten Tag im Tierheim erzählen, weil mich diese Erfahrung überrascht hat."],
  "1h901u3": ["İşyerinde bisikletle işe gelme önerini sunacaksın. Konunu ve konuşmanın iki bölümünü tanıt.", "Heute geht es um den Arbeitsweg mit dem Fahrrad. Zuerst stelle ich die Vorteile vor, danach einen Vorschlag für sichere Stellplätze."],
  // Sunumun ana bölümü
  "107bmq7": ["Mahalle projesinin amacını anlattın. Şimdi ekibin iş bölümüne geçeceğini söyle.", "Damit komme ich zum nächsten Punkt. Wer übernimmt welche Aufgabe in unserem Team?"],
  "1bvywjj": ["Gönüllüler hakkında konuşurken insanların küçük işlerle katkıda bulunabildiğini söylüyorsun. Somut bir örnek ver.", "Ein Beispiel dafür ist unser Nachbar. Er bringt jeden Freitag Lebensmittel zum Treffpunkt."],
  "s70vm3": ["Spor kulübünü tanıtırken duvardaki grafiği göster. Geçen yıl 30, bu yıl 50 genç üye olduğunu açıkla.", "Wie ihr hier sehen könnt, ist die Zahl der jungen Mitglieder von dreißig auf fünfzig gestiegen."],
  "27m93i": ["Görme engelliler için kitap okumayı anlattın. Bu çalışmanın neden önemli olduğunu vurgula.", "Besonders wichtig ist dabei, dass so mehr Menschen Zugang zu neuen Geschichten bekommen."],
  "18mohq2": ["Okul bahçesini yenilemenin iki yararını sayacaksın. Bunları sıralayarak açıkla.", "Erstens bekommen wir mehr Schatten. Zweitens entsteht Platz für Unterricht im Freien."],
  "bikt8l": ["Almanya'daki takas pazarını anlattın. Kendi mahallendeki benzer uygulamayla karşılaştır.", "In meinem Viertel gibt es etwas Ähnliches. Dort tauschen wir Bücher statt Kleidung."],
  "waymue": ["Bir gezi sırasında sınıfça daha kolay öğrendiğinizi fark ettin. Sunumunda bu kişisel deneyime yer ver."],
  "1oizkty": ["Dinleyicilere mutfak gönüllülerinin bir yerde sabit görev aldığını anlattın. Kendi grubunda herkesin sırayla yemek yaptığını söyle."],
  // Sunumu kapatma
  "184x6tk": ["Mahalle bahçesini anlattığın sunumu bitir. Ana fikrini özetle ve dinleyicilere teşekkür et.", "Zum Schluss möchte ich noch einmal sagen, dass unser Garten Menschen zusammenbringt. Vielen Dank fürs Zuhören!"],
  "2c0cet": ["Gıda bağışı hakkındaki resmî sunumunu bitirdin. Dinleyicileri soru sormaya davet et.", "Damit bin ich am Ende meines Vortrags. Welche Fragen haben Sie noch?"],
  "mmde00": ["Gönüllü kitap okuma çalışmasını tanıttın. Arkadaşlarını cumartesi günkü ilk buluşmaya davet ederek konuşmanı tamamla.", "Zum Abschluss lade ich euch zu unserem ersten Treffen am Samstag ein. Ich würde mich freuen, euch dort zu sehen!"],
  "wzeupf": ["Okul projen hakkında konuşmanın sonuna geldin. Tek bir önemli öneriyi hatırlatıp kapat.", "Mein wichtigster Vorschlag ist also, dass jede Klasse einen Baum pflanzt. Vielen Dank für eure Aufmerksamkeit!"],
};

const additionalPhraseCases = [
  ["Özre karşılık verme", "Kardeşin sana sormadan bisikletini almış ve özür diliyor. Özrünü kabul edip bir sonraki sefer için ricada bulun.", "Danke für deine Entschuldigung. Bitte frag mich nächstes Mal vorher."],
  ["İş ilanı hakkında bilgi verme", "Aday vardiyaların başlangıç saatini sordu. Sabah vardiyası yedide başlıyor. Yanıt verip bunun ona uyup uymadığını öğren.", "Die Frühschicht beginnt um sieben Uhr. Passt das für Sie?"],
  ["Görüş bildirme", "Kantin haftada bir gün etsiz menü denemek istiyor. Bir öğrenci olarak düşünceni paylaş.", "Ich würde das ausprobieren. Einmal pro Woche kann man gut vegetarisch essen."],
  ["Görüş bildirme", "Mahalle toplantısında cuma akşamları merkezin araçlara kapatılması konuşuluyor. Bir görüş ve örnek ver.", "Ich halte das für eine gute Idee. Dann könnten Kinder zum Beispiel vor der Bücherei spielen."],
  ["Aynı fikirde olma", "Bir takım arkadaşı antrenmana ortak arabayla gitmek istiyor. Önerisini destekleyip katkını söyle.", "Gute Idee, ich bin dabei. Nächste Woche kann ich fahren."],
  ["Aynı fikirde olma", "Kantin çalışanı porsiyon seçeneğinin israfı azaltacağını söyledi. Bu görüşü destekle.", "Da haben Sie recht. Wer wenig Hunger hat, kann dann eine kleine Portion bestellen."],
  ["Karşı görüş bildirme", "Sınıf bütünüyle kâğıtsız ders istiyor. Bir durumda basılı malzemenin yararını savun.", "Da möchte ich widersprechen. Beim Lesen langer Texte hilft mir eine gedruckte Seite."],
  ["Karşı görüş bildirme", "Toplantıda yeni otobüs hattının gereksiz olduğu söyleniyor. Kendi sokağından örnekle karşılık ver.", "Das überzeugt mich nicht. Von unserer Straße läuft man fast eine halbe Stunde zur nächsten Haltestelle."],
  ["Bir çevre etkinliğini tanıtma", "Bir arkadaşını evde enerji tasarrufu atölyesine çağır. Orada ne öğrenebileceğine örnek ver.", "Komm am Samstag zum Energieworkshop. Dort lernen wir zum Beispiel, welche Geräte viel Strom verbrauchen."],
  ["Tahminde bulunma", "Köyün tek fırını istasyonun yanına taşınıyor. İşe gidip gelenlerin alışkanlığı hakkında tahmin yap.", "Vermutlich werden viele Pendler dort morgens ihr Brot kaufen."],
  ["Tahminde bulunma", "Hava raporu yarın kuvvetli yağmur gösteriyor. Açık hava konserine ne olabileceğini arkadaşına söyle.", "Es kann sein, dass das Konzert in die Halle verlegt wird."],
  ["Tahminde bulunma", "Gelecek yıl kütüphanede oyun odası açılması bekleniyor. Kimlerin daha sık gelebileceğini tahmin et.", "Ich könnte mir vorstellen, dass mehr Familien mit Kindern kommen."],
  ["Değişimi anlatma", "Şirket çalışma saatlerini esnek yapacak. Kendi sabahını eski düzenle karşılaştır.", "Bisher musste ich um acht am Schreibtisch sein. Künftig kann ich erst mein Kind zur Schule bringen."],
  ["Değişimi anlatma", "Müze akşamları da açık olacak. Ziyaret planında ne değişeceğini söyle.", "Jetzt schaffe ich es nur am Wochenende. Bald kann ich das Museum nach der Arbeit besuchen."],
  ["Değişimi anlatma", "Mahalleye dağıtım dolapları kurulacak. Paket tesliminin nasıl değişeceğini bir komşuna anlat.", "Dann müssen wir nicht mehr zu Hause auf den Boten warten. Wir holen das Paket selbst ab."],
  ["Dilek bildirme", "Yabancı dil öğrenmek isteyen ama çekinen bir arkadaşın var. Onun için bir dileğini paylaş.", "Ich wünsche dir, dass du bald eine nette Gesprächsgruppe findest."],
  ["Dilek bildirme", "Mahalle korosu prova yeri arıyor. Toplantıda istediğin çözümü dile getir.", "Es wäre toll, wenn wir den Musikraum am Freitagabend nutzen könnten."],
  ["Dilek bildirme", "Arkadaşın ileride nasıl bir ev istediğini soruyor. Evde yapabilmek istediğin bir işi belirt.", "Ich hätte gern eine Wohnung mit Balkon, damit ich selbst Gemüse anbauen kann."],
  ["Önemli bir noktayı vurgulama", "Dostluk hakkında kısa bir konuşmayı tek düşünceyi vurgulayarak bitir.", "Am wichtigsten ist für mich, dass man auch bei einem Streit ehrlich miteinander bleibt."],
  ["Anlaşmazlığı yatıştırma", "Bir arkadaşın grup işinde dışlandığını düşünüyor. Yanlış anlaşılmayı çözmek için ilk adımı at.", "Es tut mir leid, dass du dich ausgeschlossen fühlst. Welche Aufgabe möchtest du übernehmen?"],
  ["Anlaşmazlıkta sert tepki verme", "Toplantıda aynı kişi sözünü üçüncü kez kesiyor. Kendini duyur ve somut bir sınır koy.", "Jetzt lass mich bitte ausreden! Du hast mich schon dreimal unterbrochen."],
  ["Yardım teklif etme", "Arkadaşının bisikletinin lastiği inmiş. Yanında bir pompa var. Nasıl yardımcı olabileceğini söyle.", "Ich habe eine Pumpe dabei. Soll ich deinen Reifen aufpumpen?"],
  ["Yardımı kabul etme", "Danışmadaki görevli formu beraber doldurmayı öneriyor. Hangi bölümde yardıma ihtiyacın olduğunu söyle.", "Ja, gerne. Beim letzten Abschnitt brauche ich wirklich Hilfe."],
  ["Yardımı kabul etme", "Kardeşin yemekten sonra sofrayı toplamak istiyor. Yardımı kabul et ve bir iş paylaşımı öner.", "Danke, das hilft mir sehr! Nimm du die Teller, dann räume ich die Gläser weg."],
  ["Yardımı kabul etme", "Bir iş arkadaşın hasta olduğun için vardiyanı değiştirmeyi teklif ediyor. Cevap ver.", "Das Angebot nehme ich gern an. Vielen Dank fürs Einspringen!"],
  ["Yardımı geri çevirme", "Büroda görevli bir formu açıklamayı teklif ediyor. Formu daha önce doldurduğunu söyle.", "Vielen Dank, aber ich kenne das Formular schon."],
  ["Yardımı geri çevirme", "Bir komşu seni istasyona bırakmayı öneriyor. Başka ulaşım ayarladığını söyle.", "Das ist lieb von dir, aber mein Bruder holt mich schon ab."],
  ["Yardımı geri çevirme", "Bir öğrenci topladığın kitapları taşımak istiyor. İşin bittiğini söyleyerek karşılık ver.", "Danke, aber ich bin schon fertig. Das war der letzte Stapel."],
  ["Yardımı geri çevirme", "Kafede garson sana başka bir sandalye getirmeyi öneriyor. Oturduğun yerin uygun olduğunu söyle.", "Vielen Dank, aber dieser Platz ist für mich in Ordnung."],
  ["Bir metinden bilgi aktarma", "Kütüphane duyurusunda „Diesen Sommer vier Wochen Leihfrist für Bücher“ yazıyor. Ev arkadaşına bunun kitap ödünç almak isteyenler için ne anlama geldiğini anlat.", "Nach der Mitteilung der Bibliothek dürfen wir die Bücher im Sommer vier Wochen behalten."],
  ["Bir metinden bilgi aktarma", "Okul bülteninde „Zwei neue Tischtennisplatten für den Schulhof geplant“ başlığını gördün. Haberi spor kulübünde kendi cümlenle aktar.", "Im Newsletter wird berichtet, dass der Schulhof zwei Tischtennisplatten bekommt."],
  ["Ayrıntı sorma", "Arkadaşın bu fotoğraf serisini bir yolculuk sırasında çektiğini söyledi. Hangi şehirde başladığını öğren.", "In welcher Stadt hast du denn das erste Foto aufgenommen?"],
  ["Ayrıntı sorma", "Sesli rehber bir yapının iki kez yenilendiğini söylüyor. İkinci yenilemenin tarihini görevliye sor.", "Wissen Sie, wann das Gebäude zum zweiten Mal renoviert wurde?"],
  ["Bir değerlendirmeyi güçlendirme", "Afişteki beyaz yazılar açık renk zeminde kayboluyor. Okumakta ne kadar zorlandığını vurgula.", "Der Text ist wirklich extrem schwer zu lesen, besonders aus der Ferne."],
  ["Bir değerlendirmeyi güçlendirme", "Müzede kocaman bir ağaç heykeli gördün. Büyüklüğünün sende yarattığı etkiyi vurgula.", "Die Skulptur ist riesig! Direkt davor habe ich mich richtig klein gefühlt."],
  ["Bir değerlendirmeyi yumuşatma", "Rehber senden turun temposu hakkında geri bildirim istiyor. Bazı duraklarda biraz daha zaman istediğini belirt.", "Für mich ging es an ein paar Stellen etwas schnell."],
  ["Bir değerlendirmeyi yumuşatma", "Arkadaşının sergisi için seçtiği salon sana küçük görünüyor. Görüşünü kesin bir yargı vermeden ifade et.", "Ich könnte mir vorstellen, dass der Raum für so viele Bilder etwas klein ist."],
  ["Sunumu açma", "Kültür kulübünde tiyatro gezisi sunumu yapacaksın. Dinleyicilere hitap edip ilk olarak ne anlatacağını söyle.", "Herzlich willkommen! Heute stelle ich Ihnen unseren Theaterausflug vor. Zuerst geht es um das Stück."],
  ["Sunumu kapatma", "Kültür kulübüne ücretsiz müze günlerini anlattın. Son cümlende yararlı bir bilgiyi nereden alacaklarını belirt.", "Zum Schluss noch ein Hinweis: Die Termine finden Sie am Eingang. Vielen Dank fürs Zuhören!"],
  ["Sunumu kapatma", "Mahalle şenliği bütçesini sundun. Sonraki adımı söyleyerek konuşmayı tamamla.", "Damit komme ich zum Ende. Als Nächstes stimmen wir über das Budget ab. Vielen Dank!"],
];

function addPhraseRecall(topic, id, prompt, model) {
  const criteria = ["Durumun gerektirdiği bilgiyi veya isteği ilettim.", "Muhatabıma uygun bir hitap ve kalıp seçtim."];
  addCourseTask(topic, openTask(topic.title, prompt, model, criteria,
    { promptLang: "tr", detail: "Bir veya iki Almanca cümle yaz.", phraseRecall: true }), id);
}

// Use concrete expressions with a different purpose. A different chapter alone does not distinguish synonyms.
const phraseContrasts = [
  { phrase: "Wo liegt das Hotel?", exclude: [1, 4, 9] },
  { phrase: "Was kostet die Reise?", exclude: [1, 4, 9] },
  { phrase: "Ich habe die Quittung noch.", exclude: [2, 3] },
  { phrase: "Möchten Sie ein neues Gerät oder das Geld zurück?", exclude: [2, 8, 10] },
  { phrase: "Haben Sie den Kassenzettel noch?", exclude: [2, 4, 9] },
  { phrase: "Ja, die Stelle ist noch nicht besetzt.", exclude: [4] },
  { phrase: "Ich rufe wegen Ihrer Anzeige an.", exclude: [4] },
  { phrase: "Schicken Sie uns doch bitte Ihre Bewerbungsunterlagen.", exclude: [4, 8] },
  { phrase: "Sei mir nicht böse, bitte.", exclude: [4, 7] },
  { phrase: "Ich mag das Lied überhaupt nicht.", exclude: [1, 2, 5, 6, 9, 10] },
  { phrase: "Der Text ist gut/leicht verständlich.", exclude: [2, 5, 6, 8, 9, 10] },
  { phrase: "Seien Sie / Sei vorsichtig!", exclude: [7, 8] },
  { phrase: "Vielen/Herzlichen Dank für eure/Ihre Aufmerksamkeit.", exclude: [8, 10] },
  { phrase: "Haben Sie noch Garantie?", exclude: [2, 4, 9] }
];

function phraseOptions(ref, id) {
  const contrasts = phraseContrasts.filter(item => !item.exclude.includes(ref.chapter));
  const offset = parseInt(id, 36) % contrasts.length;
  const wrong = [0, 1, 2].map(step => contrasts[(offset + step) % contrasts.length].phrase);
  return shuffledWords([ref.phrase, ...wrong]);
}

function addCommunicationContrasts() {
  for (const { key, chapter, de, tr, items } of communicationContrasts) {
    const id = "Redemittel-" + chapter + "-karma-" + key;
    const topic = { id, chapter, title: de, caption: { de, tr }, group: "Redemittel",
      contrast: true, tasks: [], references: [] };
    courseTopics.set(id, topic);
    for (const [prompt, options, correct, reason] of items) {
      addCourseTask(topic, { topic: de, prompt, promptLang: "tr", options: shuffledWords(options),
        fields: [field("Duruma uygun karşılığı seç", options[correct])], hint: reason, explanation: reason
      }, "rm-karma-" + key + "-" + courseId(prompt));
    }
  }
}

function buildCourseCatalog() {
  addKasusPractice();
  addCommunicationContrasts();
  addSourceVocabulary();
  for (const [route, module] of Object.entries(exerciseModules)) {
    for (const task of module.tasks || []) {
      let chapter = task.chapter || 0;
      if (task.mail) chapter = { "Ürün değişimi": 2, "İş ilanı": 4 }[task.topic] || 0;
      if (route === "eposta-atolyesi") chapter = { "Ürün değişimi": 2, "İş ilanı": 4 }[task.topic] || 0;
      const group = route === "kelimeyi-kullan" ? "Kelime kullanımı" : route.startsWith("cumleyi") ? "Grammatik" : "Beceri";
      const topic = grammarTopics[grammarLinks[task.topic]] || topicFor(group, chapter, task.topic);
      if (task.topic === identityTitle) topic.caption = {de:identityTitle, tr:"Eşitlik ve aynılık · Kapitel 7–9 tekrarı"};
      if (task.topic === "Adjektive auf -ig und -lich") topic.caption = {de:task.topic, tr:"Sıfat türetme ve çekimi"};
      if (task.topic === "Wortstellung mit nicht") topic.caption = {de:task.topic, tr:"Olumsuz cümlede sözcük sırası"};
      const signature = [route, task.topic, task.prompt, task.fields?.map(f => f.answers[0]).join("|")].join("/");
      addCourseTask(topic, task, task.sourceTaskId || "ex-" + courseId(signature), route);
    }
  }
  grammarPrompts.forEach((lines, i) => {
    for (const line of lines) {
      addGrammarPrompt(grammarTopics[i], line, grammarTopics[i].rule);
    }
  });
  for (const ref of phraseReferences) {
    const topic = topicFor("Redemittel", ref.chapter, ref.title);
    topic.references.push(ref);
    const id = courseId([ref.chapter, ref.title, ref.phrase, ref.example].join("/"));
    const situation = phraseSituations[ref.title];
    addCourseTask(topic, { topic: ref.title, prompt: ref.purpose + " için hangi kalıbı kullanırsın?", promptLang: "tr",
      detail: situation + " " + ref.register, options: phraseOptions(ref, id), fields: [field("Kalıp", ref.phrase)], hint: ref.syntax }, "rm-select-" + id);
    addCourseTask(topic, openTask(ref.title, ref.purpose + " için kendi durumuna uygun bir Almanca cümle yaz.", ref.example,
      ["İletişim amacını karşıladım.", "Hitabı ve söz dizimini bağlama uygun kullandım."], { promptLang: "tr", detail: ref.register + " · " + ref.phrase }), "rm-use-" + id);
    const [prompt, model] = phraseRecallCases[id] || [situation];
    addPhraseRecall(topic, "rm-recall-" + id, prompt, model || ref.example);
  }
  for (const [title, prompt, model] of additionalPhraseCases) {
    const ref = phraseReferences.find(item => item.title === title);
    const topic = topicFor("Redemittel", ref.chapter, title);
    addPhraseRecall(topic, "rm-situation-" + courseId(title + "/" + prompt), prompt, model);
  }
  const declineHelp = topicFor("Redemittel", 8, "Yardımı geri çevirme");
  const politeRefusal = "Danke, das ist sehr nett von Ihnen. Ich komme allein zurecht.";
  addCourseTask(declineHelp, { topic: declineHelp.title, promptLang: "tr",
    prompt: "İstasyonda tanımadığın biri valizini taşımayı teklif ediyor. Yardıma ihtiyacın yok. Hangi yanıt hem kibar bir ret hem de uygun bir hitap içerir?",
    options: shuffledWords([politeRefusal, "Ja, sehr gern. Vielen Dank für Ihre Hilfe!", "Nein, lass mich in Ruhe!", "Kann ich Ihnen den Koffer abnehmen?"]),
    fields: [field("Yanıt", politeRefusal)], hint: "Teşekkürün ardından işi kendin yapabildiğini söyle." }, "rm-situation-guided-decline-stranger");
  addCourseTask(declineHelp, openTask(declineHelp.title,
    "Bir müşteri sana masa hazırlarken yardım etmek istiyor. Arkadaşına söylediğin cümleyi müşteriye uygun biçimde yeniden yaz.",
    "Danke, das ist nett von Ihnen, aber ich schaffe das allein.",
    ["Teklife teşekkür edip yardımı geri çevirdim.", "Müşteriye Sie veya Ihnen ile hitap ettim."],
    { promptLang: "tr", detail: "Arkadaşına söylediğin cümle · Danke, das ist nett von dir, aber ich schaffe das allein." }),
    "rm-situation-guided-decline-register");
  for (const verb of verbs) {
    for (const [column, label] of columns) {
      const topic = topicFor("Grammatik", 0, "Fiil çekimi · " + label);
      topic.caption = { de: label, tr: {
        present: "Şimdiki zaman çekimi", past: "Präteritum çekimi", perfect: "Perfekt çekimi",
        subjunctive: "Şimdiki zamanda dilek ve varsayım"
      }[column] };
      persons.forEach((person, row) => {
        if (!verb[column][row]) return;
        const id = verbReviewId(verb.name, column, row);
        const part = field("Fiil biçimi", ...verb[column][row].split("/"));
        part.reviewId = id;
        addCourseTask(topic, { topic: topic.title, prompt: [verb.name, verbPersonLabel(verb, row), label].join(" · "), fields: [part] }, id, "fiil-tablosu");
      });
    }
  }
}

