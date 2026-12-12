// Kaynak: lernwortschatz.md · Üretim: scripts/kelime-destesi.py
const wordChapters = [
 {
  "title": "Gute Reise!",
  "words": [
   {
    "de": "faulenzen",
    "tag": "konu",
    "tr": "tembellik etmek",
    "id": "47ba057626e385"
   },
   {
    "de": "giftig",
    "tag": "konu",
    "tr": "zehirli",
    "id": "5474ae32544045"
   },
   {
    "de": "der Himmel",
    "tag": "aktif",
    "tr": "gökyüzü",
    "plural": "die Himmel",
    "example": "Heute ist der Himmel ganz klar.",
    "id": "e572442363668f"
   },
   {
    "de": "im Freien",
    "tag": "konu",
    "tr": "açık havada",
    "id": "89b44e48470a20"
   },
   {
    "de": "das Insekt",
    "tag": "konu",
    "tr": "böcek",
    "plural": "die Insekten",
    "id": "e9d2acf25c894b"
   },
   {
    "de": "das Netz",
    "tag": "konu",
    "tr": "ağ, file",
    "plural": "die Netze",
    "example": "Er hat nachts ein Netz vor dem Zelt.",
    "id": "3dd275941f7c89"
   },
   {
    "de": "der Pilz",
    "tag": "konu",
    "tr": "mantar",
    "plural": "die Pilze",
    "id": "97f1a5754fe1d1"
   },
   {
    "de": "der Schutz",
    "tag": "aktif",
    "tr": "koruma",
    "plural": "Bu kullanımda tekil.",
    "example": "Diese Jacke bietet guten Schutz vor dem Wind.",
    "id": "e71f68a6c767c1"
   },
   {
    "de": "zelten",
    "tag": "konu",
    "tr": "çadırda kalmak",
    "id": "4b8b3532f919a2"
   },
   {
    "de": "angenehm",
    "tag": "aktif",
    "tr": "hoş, rahat",
    "example": "Im Schatten ist es angenehm.",
    "id": "f3405b6ee88168"
   },
   {
    "de": "die Aussicht",
    "tag": "konu",
    "tr": "manzara",
    "plural": "die Aussichten",
    "id": "20f76d08d4b46a"
   },
   {
    "de": "dabei sein",
    "tag": "aktif",
    "cue": "für + A.",
    "tr": "birine uygun bir seçenek bulunmak",
    "pattern": "für jemanden (Akkusativ) ist etwas dabei",
    "example": "Im Urlaub am Meer ist für jeden etwas dabei.",
    "id": "01b638038df896"
   },
   {
    "de": "drüben",
    "tag": "aktif",
    "tr": "karşı tarafta",
    "example": "Die Bushaltestelle ist dort drüben.",
    "id": "9930e7d5e48b6d"
   },
   {
    "de": "das Erlebnis",
    "tag": "aktif",
    "tr": "yaşanan olay, deneyim",
    "plural": "die Erlebnisse",
    "example": "Die Reise war ein besonderes Erlebnis für mich.",
    "id": "3d6dad8f5aff43"
   },
   {
    "de": "der Genuss",
    "tag": "konu",
    "tr": "keyif, haz",
    "plural": "die Genüsse (ünitede tekil kullanılır).",
    "id": "fc1caa74682324"
   },
   {
    "de": "herrlich",
    "tag": "aktif",
    "tr": "harika",
    "example": "Von hier oben ist die Aussicht herrlich.",
    "id": "008972fedeac9d"
   },
   {
    "de": "die Küste",
    "tag": "konu",
    "tr": "kıyı",
    "plural": "die Küsten",
    "id": "ecf02fb5fc2b0c"
   },
   {
    "de": "reif",
    "tag": "konu",
    "tr": "olgun",
    "id": "b2d4f665b33f6a"
   },
   {
    "de": "der Sand",
    "tag": "konu",
    "tr": "kum",
    "plural": "die Sande (kum türleri). Ünitede tekil kullanılır.",
    "id": "29379ab1492cba"
   },
   {
    "de": "die Traube",
    "tag": "konu",
    "tr": "üzüm salkımı",
    "plural": "die Trauben",
    "id": "cc5f2b88321a2d"
   },
   {
    "de": "der Urlaubsgruß",
    "tag": "konu",
    "tr": "tatilden gönderilen selam",
    "plural": "die Urlaubsgrüße",
    "id": "b0b56d207c4e8c"
   },
   {
    "de": "derselbe",
    "tag": "aktif",
    "accept": [
     "dasselbe",
     "dieselbe"
    ],
    "tr": "aynı",
    "example": "Wir fahren mit demselben Zug zurück.",
    "id": "2ecb01c8aaa798"
   },
   {
    "de": "die Entfernung",
    "tag": "aktif",
    "tr": "mesafe",
    "plural": "die Entfernungen",
    "example": "Die Entfernung zum Bahnhof beträgt zwei Kilometer.",
    "id": "1afbc033170559"
   },
   {
    "de": "das Ferienhaus",
    "tag": "konu",
    "tr": "tatil evi",
    "plural": "die Ferienhäuser",
    "id": "fdfce5722a6d7e"
   },
   {
    "de": "gründlich",
    "tag": "aktif",
    "tr": "iyice, titizlikle",
    "example": "Lies den Vertrag bitte gründlich.",
    "id": "c56b63dbc48fbf"
   },
   {
    "de": "rechtzeitig",
    "tag": "aktif",
    "tr": "vaktinde",
    "example": "Wir sind rechtzeitig am Bahnhof angekommen.",
    "id": "7461531ef46cc8"
   },
   {
    "de": "schick",
    "tag": "aktif",
    "tr": "şık",
    "example": "Deine neue Jacke sieht schick aus.",
    "id": "27c4a5d73572d3"
   },
   {
    "de": "der Typ",
    "tag": "aktif",
    "tr": "tip, kişi türü",
    "plural": "die Typen",
    "example": "Ich bin eher der sportliche Typ.",
    "id": "5f438d06bf1d3a"
   },
   {
    "de": "der Urlaubstyp",
    "tag": "tani",
    "tr": "tatilci tipi",
    "plural": "die Urlaubstypen",
    "id": "956a33a514fdeb"
   },
   {
    "de": "das Urlaubsziel",
    "tag": "konu",
    "tr": "tatil yeri",
    "plural": "die Urlaubsziele",
    "id": "d561c9fecaafd9"
   },
   {
    "de": "der Chat",
    "tag": "aktif",
    "tr": "yazılı sohbet",
    "plural": "die Chats",
    "example": "Ich schicke dir die Adresse im Chat.",
    "id": "350ef334726a89"
   },
   {
    "de": "sich erholen",
    "tag": "aktif",
    "tr": "dinlenip kendine gelmek",
    "pattern": "sich von etwas (Dativ) erholen",
    "example": "Am Wochenende habe ich mich gut erholt.",
    "id": "49119c2123c827"
   },
   {
    "de": "der Kompromiss",
    "tag": "aktif",
    "tr": "uzlaşma, orta yol",
    "plural": "die Kompromisse",
    "example": "Wir haben endlich einen Kompromiss gefunden.",
    "id": "26bb75a2002eb9"
   },
   {
    "de": "meinetwegen",
    "tag": "aktif",
    "tr": "bana uyar",
    "example": "Meinetwegen können wir morgen früher losfahren.",
    "id": "66e601dbb25443"
   },
   {
    "de": "sorry",
    "tag": "aktif",
    "tr": "kusura bakma",
    "example": "Sorry, ich habe deine Nachricht erst jetzt gesehen.",
    "id": "abe74b17b685e9"
   },
   {
    "de": "die Urlaubsplanung",
    "tag": "konu",
    "tr": "tatil planlaması",
    "plural": "die Urlaubsplanungen",
    "id": "86995d727b9cd5"
   },
   {
    "de": "wieso",
    "tag": "aktif",
    "tr": "neden, nasıl olur da",
    "example": "Wieso fährt der Bus heute nicht?",
    "id": "cb94ecc08c7e1e"
   },
   {
    "de": "zu",
    "tag": "aktif",
    "tr": "mastar yapısında fiilden önce kullanılan sözcük",
    "pattern": "Lust haben, etwas zu tun",
    "example": "Ich habe keine Lust, lange nach einer Ferienwohnung zu suchen.",
    "id": "4bcf8f463d9c7d"
   },
   {
    "de": "entspannend",
    "tag": "aktif",
    "tr": "rahatlatıcı",
    "example": "Der Spaziergang am See war sehr entspannend.",
    "id": "fbc5291d4db143"
   },
   {
    "de": "erfahren",
    "tag": "aktif",
    "tr": "öğrenmek, haber almak",
    "example": "Wann hast du von dem Termin erfahren?",
    "id": "26f2a9f73d95ed"
   },
   {
    "de": "die Schifffahrt",
    "tag": "konu",
    "tr": "gemi yolculuğu",
    "plural": "die Schifffahrten",
    "id": "f886d22f31d329"
   },
   {
    "de": "das Wellnesshotel",
    "tag": "konu",
    "tr": "spa ve dinlenme oteli",
    "plural": "die Wellnesshotels",
    "id": "5dc9e3ff00b722"
   },
   {
    "de": "ca.",
    "tag": "aktif",
    "tr": "yaklaşık",
    "example": "Die Fahrt dauert ca. zwei Stunden.",
    "id": "8726e69f1e7c28"
   },
   {
    "de": "enthalten sein",
    "tag": "aktif",
    "cue": "in + D.",
    "tr": "içinde bulunmak, dahil olmak",
    "pattern": "in etwas (Dativ) enthalten sein",
    "example": "Das Frühstück ist im Preis enthalten.",
    "id": "6cf5af27e3fc3c"
   },
   {
    "de": "die Fahrtzeit",
    "tag": "aktif",
    "tr": "yolculuk süresi",
    "plural": "die Fahrtzeiten",
    "example": "Die Fahrtzeit zur Arbeit beträgt vierzig Minuten.",
    "id": "ac023ac5908ca1"
   },
   {
    "de": "das Gästehaus",
    "tag": "konu",
    "tr": "konukevi",
    "plural": "die Gästehäuser",
    "id": "36a30d6092e9e9"
   },
   {
    "de": "die Halbpension",
    "tag": "konu",
    "tr": "yarım pansiyon",
    "plural": "Bu kullanımda tekil.",
    "id": "cd3c53fd7adef8"
   },
   {
    "de": "höchstens",
    "tag": "aktif",
    "tr": "en fazla",
    "example": "Ich kann höchstens eine Stunde bleiben.",
    "id": "2e40584f603ed6"
   },
   {
    "de": "der Reisebüro-Mitarbeiter",
    "tag": "tani",
    "tr": "seyahat acentesi çalışanı (erkek)",
    "plural": "die Reisebüro-Mitarbeiter",
    "id": "b648d0d67215fb"
   },
   {
    "de": "die Reisebüro-Mitarbeiterin",
    "tag": "tani",
    "tr": "seyahat acentesi çalışanı (kadın)",
    "plural": "die Reisebüro-Mitarbeiterinnen",
    "id": "995f143d244c0e"
   },
   {
    "de": "der Skibus",
    "tag": "konu",
    "tr": "kayak servisi",
    "plural": "die Skibusse",
    "id": "e2db70ca427bef"
   },
   {
    "de": "das Skigebiet",
    "tag": "konu",
    "tr": "kayak bölgesi",
    "plural": "die Skigebiete",
    "id": "132c78970c14b1"
   },
   {
    "de": "der Skilift",
    "tag": "konu",
    "tr": "kayak lifti",
    "plural": "die Skilifte",
    "id": "5141d6d4b7c15b"
   },
   {
    "de": "die Vollpension",
    "tag": "konu",
    "tr": "tam pansiyon",
    "plural": "Bu kullanımda tekil.",
    "id": "887724c9785f17"
   },
   {
    "de": "der Wellness-Bereich",
    "tag": "konu",
    "tr": "spa ve dinlenme alanı",
    "plural": "die Wellness-Bereiche",
    "id": "a66a06de5aa982"
   },
   {
    "de": "der Winterurlaub",
    "tag": "konu",
    "tr": "kış tatili",
    "plural": "die Winterurlaube",
    "id": "fcb05675b75a01"
   },
   {
    "de": "die Badewanne",
    "tag": "konu",
    "tr": "küvet",
    "plural": "die Badewannen",
    "id": "b8af5d88375adc"
   },
   {
    "de": "das Boot",
    "tag": "konu",
    "tr": "tekne",
    "plural": "die Boote",
    "id": "17611f0447f327"
   },
   {
    "de": "da",
    "tag": "aktif",
    "tr": "çünkü, -dığı için",
    "pattern": "da + Nebensatz (Verb am Ende)",
    "example": "Da Rothenburg so bekannt ist, kommen viele Touristen in die Stadt.",
    "id": "0636e189947992"
   },
   {
    "de": "der Einfall",
    "tag": "aktif",
    "tr": "akla gelen fikir",
    "plural": "die Einfälle",
    "example": "Ich hatte gerade einen guten Einfall.",
    "id": "3394b67e3814c4"
   },
   {
    "de": "enttäuscht",
    "tag": "aktif",
    "tr": "hayal kırıklığına uğramış",
    "example": "Über die Absage war ich enttäuscht.",
    "id": "a421035e745cff"
   },
   {
    "de": "der Forumstext",
    "tag": "tani",
    "tr": "forum yazısı",
    "plural": "die Forumstexte",
    "id": "11d6405cade83f"
   },
   {
    "de": "jedenfalls",
    "tag": "aktif",
    "tr": "her hâlükârda",
    "example": "Ich komme jedenfalls mit, auch wenn es regnet.",
    "id": "461ebdc84a6a30"
   },
   {
    "de": "liegen",
    "tag": "aktif",
    "tr": "bir sıralamada yer almak",
    "pattern": "in einer Umfrage vorne liegen",
    "example": "In Umfragen liegen meistens große Städte vorn.",
    "id": "c23c64fde14535"
   },
   {
    "de": "obwohl",
    "tag": "aktif",
    "tr": "her ne kadar, -mesine rağmen",
    "pattern": "obwohl + Nebensatz (Verb am Ende)",
    "example": "Obwohl es regnet, gehen wir spazieren.",
    "id": "d308ee8d3f4ee6"
   },
   {
    "de": "offenbar",
    "tag": "aktif",
    "tr": "görünüşe göre",
    "example": "Offenbar ist der letzte Bus schon weg.",
    "id": "e8b66ebe4f2333"
   },
   {
    "de": "solche",
    "tag": "aktif",
    "accept": [
     "solchen"
    ],
    "tr": "böyle, bu tür",
    "example": "Solche Angebote finde ich praktisch.",
    "id": "dbe686238b83d1"
   },
   {
    "de": "spazieren",
    "tag": "aktif",
    "tr": "gezintiye çıkmak",
    "example": "Am Sonntag spazieren wir durch die Altstadt.",
    "id": "1a3aa54311499e"
   },
   {
    "de": "die Stadtatmosphäre",
    "tag": "tani",
    "tr": "şehrin havası",
    "plural": "Bu kullanımda tekil.",
    "id": "92c65baf6af5cb"
   },
   {
    "de": "die Strandpromenade",
    "tag": "konu",
    "tr": "sahil gezinti yolu",
    "plural": "die Strandpromenaden",
    "id": "99b9bc83bae1f6"
   },
   {
    "de": "weg sein",
    "tag": "aktif",
    "tr": "gitmiş olmak, yerinde olmamak",
    "example": "Mein Schlüssel ist weg.",
    "id": "52c1ee4f569adc"
   },
   {
    "de": "der Strandurlaub",
    "tag": "konu",
    "tr": "plaj tatili",
    "plural": "die Strandurlaube",
    "id": "b4ca4abd807857"
   },
   {
    "de": "das Abenteuer",
    "tag": "konu",
    "tr": "macera",
    "plural": "die Abenteuer",
    "id": "a4386029a962f9"
   },
   {
    "de": "aufbauen",
    "tag": "aktif",
    "tr": "kurmak",
    "pattern": "etwas aufbauen (ich baue … auf)",
    "example": "Kannst du mir helfen, das Zelt aufzubauen?",
    "id": "15fd1dead6ee16"
   },
   {
    "de": "die Bild-Geschichte",
    "tag": "tani",
    "tr": "resimli hikâye",
    "plural": "die Bild-Geschichten",
    "id": "92729db2ce0fd3"
   },
   {
    "de": "Bock",
    "tag": "aktif",
    "tr": "canı isteme, heves",
    "plural": "“Lust” anlamında tekil.",
    "pattern": "(keinen) Bock auf etwas (Akkusativ) haben",
    "example": "Ich habe heute keinen Bock auf Kochen.",
    "id": "9e258e1086263c"
   },
   {
    "de": "brennen",
    "tag": "aktif",
    "tr": "yanmak",
    "example": "Draußen brennt ein kleines Feuer.",
    "id": "b78738d9f6398b"
   },
   {
    "de": "der Eimer",
    "tag": "tani",
    "tr": "kova (im Eimer sein deyiminde “mahvolmuş olmak”)",
    "plural": "die Eimer",
    "pattern": "im Eimer sein",
    "example": "Es regnet! Der ganze Ausflug ist im Eimer!",
    "id": "7ed082d2d92945"
   },
   {
    "de": "der Kofferraum",
    "tag": "konu",
    "tr": "bagaj (aracın bölmesi)",
    "plural": "die Kofferräume",
    "id": "4a51f539512523"
   },
   {
    "de": "mehrfach",
    "tag": "aktif",
    "tr": "birden fazla kez",
    "example": "Ich habe mehrfach versucht, dich anzurufen.",
    "id": "27a339f2ba5037"
   },
   {
    "de": "schiefgehen",
    "tag": "aktif",
    "tr": "ters gitmek",
    "example": "Beim Umzug ist einiges schiefgegangen.",
    "id": "ee9381eb9532ed"
   },
   {
    "de": "tragen",
    "tag": "aktif",
    "tr": "taşımak",
    "example": "Kannst du meinen Koffer zum Auto tragen?",
    "id": "c38f3bb1680af3"
   },
   {
    "de": "verzweifelt",
    "tag": "aktif",
    "tr": "çaresiz",
    "example": "Als mein Pass weg war, war ich völlig verzweifelt.",
    "id": "a2432940ebdb77"
   },
   {
    "de": "die Wiese",
    "tag": "konu",
    "tr": "çayır",
    "plural": "die Wiesen",
    "id": "a3b8532eb2fd00"
   },
   {
    "de": "das Zeug",
    "tag": "aktif",
    "tr": "eşya, ıvır zıvır",
    "plural": "Bu kullanımda tekil.",
    "example": "Pack dein Zeug bitte in die Tasche.",
    "id": "88b4bb51323266"
   },
   {
    "de": "festmachen",
    "tag": "aktif",
    "tr": "sabitlemek, sıkıca bağlamak",
    "pattern": "etwas an etwas (Dativ) festmachen",
    "example": "Mach das Seil bitte am Baum fest.",
    "id": "dddfee8fc9ef92"
   },
   {
    "de": "die Perspektive",
    "tag": "aktif",
    "tr": "bakış açısı",
    "plural": "die Perspektiven",
    "example": "Aus ihrer Perspektive sieht die Sache anders aus.",
    "id": "400aabab7ea24a"
   },
   {
    "de": "diktieren",
    "tag": "konu",
    "tr": "yazdırmak, dikte etmek",
    "id": "38c01dd0ed4337"
   },
   {
    "de": "auf",
    "tag": "aktif",
    "tr": "açın (kısa komutlarda)",
    "example": "Mach die Augen auf, wenn du über die Straße gehst!",
    "id": "e7941e9a8a8953"
   },
   {
    "de": "der ICE",
    "tag": "konu",
    "tr": "Alman hızlı treni",
    "plural": "die ICEs",
    "id": "f40d528d78c0b8"
   },
   {
    "de": "die Zugnummer",
    "tag": "konu",
    "tr": "tren numarası",
    "plural": "die Zugnummern",
    "id": "7292326682cb6d"
   },
   {
    "de": "die Bushaltestelle",
    "tag": "aktif",
    "tr": "otobüs durağı",
    "plural": "die Bushaltestellen",
    "example": "Wir treffen uns an der Bushaltestelle.",
    "id": "746de1fb00670b"
   },
   {
    "de": "das Gepäckband",
    "tag": "konu",
    "tr": "bagaj bandı",
    "plural": "die Gepäckbänder",
    "id": "7eaaf142653304"
   },
   {
    "de": "der Tiergarten",
    "tag": "konu",
    "tr": "hayvanat bahçesi",
    "plural": "die Tiergärten",
    "id": "fff006c1e643c2"
   },
   {
    "de": "der Hauptbahnhof",
    "tag": "aktif",
    "tr": "merkez tren istasyonu",
    "plural": "die Hauptbahnhöfe",
    "example": "Am Hauptbahnhof steigen wir um.",
    "id": "94e9e7efba48bd"
   },
   {
    "de": "die Alm",
    "tag": "konu",
    "tr": "Alp yaylası",
    "plural": "die Almen",
    "id": "65aab5696ae02f"
   },
   {
    "de": "der Almsommer",
    "tag": "tani",
    "tr": "Alp yaylasında geçirilen yaz",
    "plural": "die Almsommer",
    "id": "eef9e7e0ad2e57"
   },
   {
    "de": "der Almurlaub",
    "tag": "tani",
    "tr": "yayla tatili",
    "plural": "die Almurlaube",
    "id": "76dfed508dec76"
   },
   {
    "de": "begeistert",
    "tag": "aktif",
    "tr": "çok etkilenmiş, coşkulu",
    "pattern": "von etwas (Dativ) begeistert sein",
    "example": "Meine Kinder waren vom Ausflug begeistert.",
    "id": "b8d9be17af3532"
   },
   {
    "de": "beinahe",
    "tag": "aktif",
    "tr": "neredeyse",
    "example": "Beinahe hätte ich den Zug verpasst.",
    "id": "10c25fd1826bed"
   },
   {
    "de": "eher",
    "tag": "aktif",
    "tr": "daha çok, nispeten",
    "example": "Insgesamt ist es eher einsam hier auf der Alm.",
    "id": "917e0bd93cbef3"
   },
   {
    "de": "die Einsamkeit",
    "tag": "konu",
    "tr": "yalnızlık",
    "plural": "die Einsamkeiten (ünitede tekil kullanılır).",
    "id": "1df011516f82e7"
   },
   {
    "de": "der Empfang",
    "tag": "aktif",
    "tr": "telefonun çekmesi, sinyal",
    "plural": "die Empfänge (ör. karşılama törenleri). Ünitede tekil kullanılır.",
    "example": "Hier auf dem Berg gibt es keinen Empfang für Handys.",
    "id": "7c3ff4f1a6e344"
   },
   {
    "de": "sich entschließen",
    "tag": "aktif",
    "cue": "zu + D.",
    "tr": "bir şeye karar vermek",
    "pattern": "sich zu etwas (Dativ) entschließen",
    "example": "Wir haben uns zu einer kürzeren Reise entschlossen.",
    "id": "bfebda37fd36cf"
   },
   {
    "de": "erholt",
    "tag": "aktif",
    "tr": "dinlenmiş",
    "example": "Nach dem Urlaub fühle ich mich gut erholt.",
    "id": "c178c0b0652b08"
   },
   {
    "de": "sich erkälten",
    "tag": "aktif",
    "tr": "soğuk almak",
    "pattern": "sich erkälten (ich erkälte mich)",
    "example": "Ich habe mich auf der Reise erkältet.",
    "id": "6fd89434ecf9db"
   },
   {
    "de": "falls",
    "tag": "aktif",
    "tr": "eğer, olur da",
    "pattern": "falls + Nebensatz (Verb am Ende)",
    "example": "Falls du später kommst, ruf bitte an.",
    "id": "749fea041c04b7"
   },
   {
    "de": "das Gebirge",
    "tag": "konu",
    "tr": "sıradağlar",
    "plural": "die Gebirge",
    "id": "71be1e067c71f6"
   },
   {
    "de": "gegen",
    "tag": "aktif",
    "tr": "saat civarında",
    "pattern": "gegen + Uhrzeit",
    "example": "Wir treffen uns gegen 8 Uhr, okay?",
    "id": "addddf1a181356"
   },
   {
    "de": "heimfahren",
    "tag": "aktif",
    "tr": "araçla eve dönmek",
    "example": "Nach dem Konzert fahren wir zusammen heim.",
    "id": "fd0016bddd61d7"
   },
   {
    "de": "das Heimweh",
    "tag": "konu",
    "tr": "memleket veya ev özlemi",
    "plural": "Bu kullanımda tekil.",
    "id": "8d014b19439d1a"
   },
   {
    "de": "hierher",
    "tag": "aktif",
    "tr": "buraya",
    "example": "Wie bist du hierher gekommen?",
    "id": "fc96674d48adfd"
   },
   {
    "de": "die Hütte",
    "tag": "konu",
    "tr": "kulübe, dağ evi",
    "plural": "die Hütten",
    "id": "78526377ec1f00"
   },
   {
    "de": "die Käserei",
    "tag": "tani",
    "tr": "peynir imalathanesi",
    "plural": "die Käsereien",
    "id": "d9fcddd2336308"
   },
   {
    "de": "melken",
    "tag": "konu",
    "tr": "süt sağmak",
    "id": "3ab1ef4ebc7d87"
   },
   {
    "de": "momentan",
    "tag": "aktif",
    "tr": "şu anda",
    "example": "Momentan arbeite ich nur vormittags.",
    "id": "0d3c4c40054e76"
   },
   {
    "de": "die Neuigkeit",
    "tag": "aktif",
    "tr": "yeni haber",
    "plural": "die Neuigkeiten",
    "example": "Hast du die Neuigkeit schon gehört?",
    "id": "6997f42b4bb6d5"
   },
   {
    "de": "der Rückblick",
    "tag": "konu",
    "tr": "geçmişe bakış",
    "plural": "die Rückblicke",
    "id": "a85b5e4608f86c"
   },
   {
    "de": "der Sonnenaufgang",
    "tag": "konu",
    "tr": "güneşin doğuşu",
    "plural": "die Sonnenaufgänge",
    "id": "b2e3151fac2249"
   },
   {
    "de": "der Terminkalender",
    "tag": "aktif",
    "tr": "randevu ajandası",
    "plural": "die Terminkalender",
    "example": "Ich trage den Arztbesuch in meinen Terminkalender ein.",
    "id": "7df6489d96dfc1"
   },
   {
    "de": "vorbei sein",
    "tag": "aktif",
    "tr": "bitmiş olmak",
    "example": "Die Ferien sind leider schon vorbei.",
    "id": "6257c1e13d2f26"
   },
   {
    "de": "der Zeitpunkt",
    "tag": "aktif",
    "tr": "zaman, an",
    "plural": "die Zeitpunkte",
    "example": "Jetzt ist ein guter Zeitpunkt für eine Pause.",
    "id": "d1b991e9c3ed51"
   },
   {
    "de": "der Almaufenthalt",
    "tag": "tani",
    "tr": "Alp yaylasında konaklama",
    "plural": "die Almaufenthalte",
    "id": "2490f48ed0f061"
   },
   {
    "de": "mitarbeiten",
    "tag": "aktif",
    "tr": "birlikte çalışmak, katkıda bulunmak",
    "pattern": "an etwas (Dativ) mitarbeiten",
    "example": "Möchtest du bei unserem Projekt mitarbeiten?",
    "id": "f3a210fbcad9bf"
   },
   {
    "de": "der Ferienclub",
    "tag": "konu",
    "tr": "tatil kulübü",
    "plural": "die Ferienclubs",
    "id": "74df422dee3a63"
   },
   {
    "de": "der Olivenbaum",
    "tag": "konu",
    "tr": "zeytin ağacı",
    "plural": "die Olivenbäume",
    "id": "d5caab16a001f3"
   },
   {
    "de": "die Weihnachtsferien",
    "tag": "konu",
    "tr": "Noel tatili",
    "plural": "die Weihnachtsferien (madde zaten çoğul).",
    "id": "cc21ba1f883294"
   },
   {
    "de": "die Abneigung",
    "tag": "tani",
    "tr": "hoşlanmama, antipati",
    "plural": "die Abneigungen",
    "id": "261e40b8dfec0e"
   },
   {
    "de": "der Kausalsatz",
    "tag": "tani",
    "tr": "sebep bildiren yan cümle",
    "plural": "die Kausalsätze",
    "id": "6e0f0979310470"
   },
   {
    "de": "der Konzessivsatz",
    "tag": "tani",
    "tr": "karşıtlık bildiren yan cümle",
    "plural": "die Konzessivsätze",
    "id": "1190b53885d74a"
   },
   {
    "de": "buchen",
    "tag": "aktif",
    "tr": "rezervasyon yapmak",
    "example": "Wir möchten ein Doppelzimmer für zwei Nächte buchen.",
    "id": "f50a3f91974896"
   },
   {
    "de": "einpacken",
    "tag": "aktif",
    "tr": "çantaya veya valize koymak",
    "example": "Pack bitte auch einen Pullover ein.",
    "id": "cd6907114e9806"
   },
   {
    "de": "auspacken",
    "tag": "aktif",
    "tr": "çantadan veya valizden çıkarmak",
    "example": "Ich packe den Koffer erst morgen aus.",
    "id": "76809742422b8c"
   },
   {
    "de": "der Mitarbeiter",
    "tag": "aktif",
    "tr": "çalışan (erkek)",
    "plural": "die Mitarbeiter",
    "example": "Ein Mitarbeiter hat mir den Weg gezeigt.",
    "id": "87bbf3478d932e"
   },
   {
    "de": "die Mitarbeiterin",
    "tag": "aktif",
    "tr": "çalışan (kadın)",
    "plural": "die Mitarbeiterinnen",
    "example": "Die Mitarbeiterin am Empfang hilft uns weiter.",
    "id": "949dfc089006e8"
   },
   {
    "de": "im Freien übernachten",
    "tag": "konu",
    "tr": "açık havada gecelemek",
    "id": "6181f55d642bf1"
   },
   {
    "de": "der Ausblick",
    "tag": "konu",
    "tr": "manzara",
    "plural": "die Ausblicke",
    "id": "1a9f952521d431"
   },
   {
    "de": "der Aufenthalt",
    "tag": "aktif",
    "tr": "kalış, konaklama",
    "plural": "die Aufenthalte",
    "example": "Wir haben unseren Aufenthalt um zwei Tage verlängert.",
    "id": "d05efde2b84636"
   },
   {
    "de": "die Kuh",
    "tag": "konu",
    "tr": "inek",
    "plural": "die Kühe",
    "id": "d226d33233aa76"
   },
   {
    "de": "der Wanderer",
    "tag": "konu",
    "tr": "doğa yürüyüşçüsü",
    "plural": "die Wanderer",
    "id": "144f75efdedb28"
   },
   {
    "de": "einsam",
    "tag": "aktif",
    "tr": "yalnız, ıssız",
    "example": "Nach dem Umzug fühlte ich mich zuerst einsam.",
    "id": "62a0171c41b121"
   },
   {
    "de": "vorbeikommen",
    "tag": "aktif",
    "tr": "uğramak",
    "example": "Kommst du nach der Arbeit kurz vorbei?",
    "id": "9462d5c78b3ffa"
   },
   {
    "de": "begeistert sein",
    "tag": "aktif",
    "tr": "çok beğenmek, hayran kalmak",
    "pattern": "von etwas (Dativ) begeistert sein",
    "example": "Ich bin von deinem Vorschlag begeistert.",
    "id": "24b30d201802c4"
   },
   {
    "de": "gut/schlecht gelaunt sein",
    "tag": "aktif",
    "accept": [
     "gut gelaunt sein",
     "schlecht gelaunt sein"
    ],
    "tr": "keyfi yerinde veya keyifsiz olmak",
    "example": "Nach dem Frühstück ist sie meistens gut gelaunt.",
    "id": "59f2a0b6cbb5af"
   },
   {
    "de": "zufrieden sein",
    "tag": "aktif",
    "tr": "memnun olmak",
    "pattern": "mit etwas (Dativ) zufrieden sein",
    "example": "Mit dem Zimmer sind wir sehr zufrieden.",
    "id": "86e916ab0467a0"
   },
   {
    "de": "genervt sein",
    "tag": "aktif",
    "tr": "bir şeyden bıkmış olmak",
    "pattern": "von etwas (Dativ) genervt sein",
    "example": "Vom Lärm vor dem Hotel bin ich langsam genervt.",
    "id": "f1ea0e196e6a87"
   },
   {
    "de": "enttäuscht sein",
    "tag": "aktif",
    "tr": "hayal kırıklığına uğramış olmak",
    "pattern": "von jemandem / etwas (Dativ) enttäuscht sein",
    "example": "Wir sind enttäuscht, weil das Konzert ausfällt.",
    "id": "fc1cfb86d003c0"
   },
   {
    "de": "verzweifelt sein",
    "tag": "aktif",
    "tr": "çaresiz hissetmek",
    "example": "Sie war verzweifelt, weil sie ihre Tasche nicht finden konnte.",
    "id": "8c9cf86530c9f8"
   },
   {
    "de": "vorne liegen",
    "tag": "aktif",
    "tr": "sıralamada önde olmak",
    "example": "Berlin liegt in dieser Liste ganz vorne.",
    "id": "f3bbcca0ee6585"
   }
  ]
 },
 {
  "title": "Das ist ja praktisch!",
  "words": [
   {
    "de": "benötigen",
    "tag": "aktif",
    "tr": "ihtiyaç duymak",
    "example": "Für den Kurs benötige ich einen Laptop.",
    "id": "b8f0069616bdbe"
   },
   {
    "de": "der Fingerabdruck",
    "tag": "konu",
    "tr": "parmak izi",
    "plural": "die Fingerabdrücke",
    "id": "aef2ef2c5bcbbd"
   },
   {
    "de": "der Funkkopfhörer",
    "tag": "konu",
    "tr": "kablosuz kulaklık",
    "plural": "die Funkkopfhörer",
    "id": "ece5ee24c15cf3"
   },
   {
    "de": "das Lastenfahrrad",
    "tag": "konu",
    "tr": "yük bisikleti",
    "plural": "die Lastenfahrräder",
    "id": "b3a64d1c89e6f0"
   },
   {
    "de": "der Sprachassistent",
    "tag": "konu",
    "tr": "sesli asistan",
    "plural": "die Sprachassistenten",
    "id": "8a85851095e182"
   },
   {
    "de": "der Steh-Sitz-Tisch",
    "tag": "tani",
    "tr": "yüksekliği ayarlanabilir çalışma masası",
    "plural": "die Steh-Sitz-Tische",
    "id": "88a06eeaa1204e"
   },
   {
    "de": "der Türöffner",
    "tag": "konu",
    "tr": "kapı açma düzeneği",
    "plural": "die Türöffner",
    "id": "544c0dfee190ed"
   },
   {
    "de": "der Slogan",
    "tag": "konu",
    "tr": "slogan",
    "plural": "die Slogans",
    "id": "1fede946af1e91"
   },
   {
    "de": "die Taste",
    "tag": "aktif",
    "tr": "tuş",
    "plural": "die Tasten",
    "example": "Drück bitte die grüne Taste.",
    "id": "206f9926a6bf2d"
   },
   {
    "de": "der Transport",
    "tag": "aktif",
    "tr": "taşıma, nakliye",
    "plural": "die Transporte",
    "example": "Wer übernimmt den Transport der Möbel?",
    "id": "5a235572f42fe2"
   },
   {
    "de": "anschließen",
    "tag": "aktif",
    "tr": "bir cihaza bağlamak",
    "pattern": "etwas an etwas (Akkusativ) anschließen",
    "example": "Er schließt den Lautsprecher an den Laptop an.",
    "id": "5cbd284b3284a5"
   },
   {
    "de": "aufladen",
    "tag": "aktif",
    "tr": "şarj etmek",
    "example": "Ich muss mein Handy aufladen.",
    "id": "fdcb32dbbcc57b"
   },
   {
    "de": "bedienen",
    "tag": "aktif",
    "tr": "kullanmak, çalıştırmak",
    "pattern": "ein Gerät bedienen",
    "example": "Wie bedient man diesen Drucker?",
    "id": "79ed032990583c"
   },
   {
    "de": "einsetzen",
    "tag": "konu",
    "tr": "yerleştirmek, takmak",
    "pattern": "etwas in etwas (Akkusativ) einsetzen",
    "example": "eine Batterie ins Handy einsetzen",
    "id": "b4eb48beb162e6"
   },
   {
    "de": "einstecken",
    "tag": "aktif",
    "tr": "takmak, fişe sokmak",
    "example": "Steck das Kabel bitte hier ein.",
    "id": "effd39b8e37966"
   },
   {
    "de": "installieren",
    "tag": "aktif",
    "tr": "kurmak, yüklemek",
    "example": "Ich installiere die App auf meinem Handy.",
    "id": "208837118f5ebd"
   },
   {
    "de": "schalten",
    "tag": "aktif",
    "tr": "bir ayara almak",
    "pattern": "ein Gerät stumm schalten",
    "example": "Vor dem Film schalte ich mein Handy stumm.",
    "id": "8aea7ccbe8f2e3"
   },
   {
    "de": "stumm",
    "tag": "aktif",
    "tr": "sessiz",
    "example": "Mein Handy bleibt im Unterricht stumm.",
    "id": "bee073924a22b2"
   },
   {
    "de": "die Anleitung",
    "tag": "aktif",
    "tr": "kılavuz, talimat",
    "plural": "die Anleitungen",
    "example": "In der Anleitung steht, wie das Gerät funktioniert.",
    "id": "438fd9c3fda7dc"
   },
   {
    "de": "sich anschaffen",
    "tag": "aktif",
    "tr": "kendine satın almak",
    "pattern": "sich (Dativ) etwas anschaffen",
    "example": "Wir wollen uns einen neuen Kühlschrank anschaffen.",
    "id": "58da5afc1443aa"
   },
   {
    "de": "bloß",
    "tag": "aktif",
    "tr": "sadece",
    "example": "Ich wollte bloß kurz nachfragen.",
    "id": "a3b91d202034a7"
   },
   {
    "de": "die Frage",
    "tag": "aktif",
    "tr": "soru, üzerinde karar verilecek konu",
    "plural": "die Fragen",
    "pattern": "vor einer Frage (Dativ) stehen",
    "example": "Wir stehen vor der Frage, ob wir das Gerät ersetzen sollen.",
    "id": "0ee5420720e331"
   },
   {
    "de": "der Handyladen",
    "tag": "konu",
    "tr": "cep telefonu dükkânı",
    "plural": "die Handyläden",
    "id": "b70cdc13d099cc"
   },
   {
    "de": "herunterfallen",
    "tag": "aktif",
    "tr": "yukarıdan düşmek",
    "example": "Mein Handy ist vom Tisch heruntergefallen.",
    "id": "1d8b7a03034fa9"
   },
   {
    "de": "irgendetwas",
    "tag": "aktif",
    "tr": "herhangi bir şey",
    "example": "Hast du irgendetwas gehört?",
    "id": "c007b1562eaa93"
   },
   {
    "de": "kaputtgehen",
    "tag": "aktif",
    "tr": "bozulmak, kırılmak",
    "example": "Leider ist meine Kamera kaputtgegangen.",
    "id": "953867c69f0b8e"
   },
   {
    "de": "kommen",
    "tag": "konu",
    "tr": "piyasaya çıkmak",
    "pattern": "auf den Markt kommen",
    "id": "ea57d331a5d1a9"
   },
   {
    "de": "sich lohnen",
    "tag": "aktif",
    "tr": "değmek",
    "pattern": "es lohnt sich, etwas zu tun",
    "example": "Die Reparatur lohnt sich noch.",
    "id": "2d8f7069715fb1"
   },
   {
    "de": "das Sonderangebot",
    "tag": "aktif",
    "tr": "özel indirimli ürün veya teklif",
    "plural": "die Sonderangebote",
    "example": "Die Kopfhörer sind heute im Sonderangebot.",
    "id": "5d698e233802da"
   },
   {
    "de": "der Staubsauger",
    "tag": "konu",
    "tr": "elektrikli süpürge",
    "plural": "die Staubsauger",
    "id": "31f7c0bee9d5f6"
   },
   {
    "de": "stehen",
    "tag": "aktif",
    "tr": "karşı karşıya olmak",
    "pattern": "vor etwas (Dativ) stehen",
    "example": "Wir stehen vor einer schwierigen Frage.",
    "id": "739496d7be0c2b"
   },
   {
    "de": "technisch",
    "tag": "aktif",
    "tr": "teknik",
    "example": "Bei technischen Fragen hilft dir der Kundendienst.",
    "id": "ab4a7f40fcc780"
   },
   {
    "de": "der Knopf",
    "tag": "aktif",
    "tr": "düğme",
    "plural": "die Knöpfe",
    "example": "An meiner Jacke fehlt ein Knopf.",
    "id": "aec640f9b488db"
   },
   {
    "de": "nähen",
    "tag": "konu",
    "tr": "dikiş dikmek",
    "id": "5ee569aa1026fe"
   },
   {
    "de": "reinigen",
    "tag": "aktif",
    "tr": "temizlemek",
    "example": "Wie oft muss ich den Filter reinigen?",
    "id": "6b098e6c2a080f"
   },
   {
    "de": "streichen",
    "tag": "aktif",
    "tr": "boyamak",
    "example": "Am Samstag streichen wir die Küche.",
    "id": "78c7c9d69a3ff0"
   },
   {
    "de": "der Kopfhörer",
    "tag": "aktif",
    "tr": "kulaklık",
    "plural": "die Kopfhörer",
    "example": "Im Zug höre ich Musik mit Kopfhörern.",
    "id": "fb645e217150f6"
   },
   {
    "de": "das Ladekabel",
    "tag": "aktif",
    "tr": "şarj kablosu",
    "plural": "die Ladekabel",
    "example": "Hast du ein Ladekabel für mein Handy?",
    "id": "e6989109da01b5"
   },
   {
    "de": "die Powerbank",
    "tag": "konu",
    "tr": "taşınabilir şarj cihazı",
    "plural": "die Powerbanks",
    "id": "04474dd659cbdc"
   },
   {
    "de": "daher",
    "tag": "aktif",
    "tr": "bu yüzden",
    "pattern": "daher + Verb + Subjekt",
    "example": "Mein Akku ist leer, daher rufe ich später an.",
    "id": "01ac59179be196"
   },
   {
    "de": "darum",
    "tag": "aktif",
    "tr": "bu yüzden",
    "pattern": "darum + Verb + Subjekt",
    "example": "Max' Lautsprecher geht nicht, darum lässt er ihn reparieren.",
    "id": "0154a8b502f8e2"
   },
   {
    "de": "deswegen",
    "tag": "aktif",
    "tr": "bu nedenle",
    "pattern": "deswegen + Verb + Subjekt",
    "example": "Der Zug fällt aus, deswegen nehme ich den Bus.",
    "id": "fbd4ba32d283ad"
   },
   {
    "de": "der Handyakku",
    "tag": "konu",
    "tr": "telefon bataryası",
    "plural": "die Handyakkus",
    "id": "7f6db182af140f"
   },
   {
    "de": "sodass",
    "tag": "aktif",
    "tr": "öyle ki, bunun sonucunda",
    "pattern": "sodass + Nebensatz (Verb am Ende)",
    "example": "Der Bildschirm ist kaputt, sodass ich nichts lesen kann.",
    "id": "b54fe283dad088"
   },
   {
    "de": "der Stick",
    "tag": "konu",
    "tr": "USB bellek",
    "plural": "die Sticks",
    "id": "6246757557087b"
   },
   {
    "de": "anhaben",
    "tag": "aktif",
    "tr": "üstünde giymiş olmak",
    "example": "Was hattest du bei dem Treffen an?",
    "id": "bee3cd9031b910"
   },
   {
    "de": "anschalten",
    "tag": "aktif",
    "tr": "çalıştırmak, açmak",
    "example": "Kannst du bitte das Licht anschalten?",
    "id": "aa28027d15cefe"
   },
   {
    "de": "dabeihaben",
    "tag": "aktif",
    "tr": "yanında bulundurmak",
    "pattern": "etwas dabeihaben (ich habe … dabei)",
    "example": "Ich habe heute meinen Ausweis dabei.",
    "id": "ecd40410a8e804"
   },
   {
    "de": "diesmal",
    "tag": "aktif",
    "tr": "bu sefer",
    "example": "Diesmal nehme ich das Ladekabel mit.",
    "id": "ca5a7e18744437"
   },
   {
    "de": "die EC-Karte",
    "tag": "konu",
    "tr": "banka kartı",
    "plural": "die EC-Karten",
    "id": "c27b26e62d49a5"
   },
   {
    "de": "die Gebrauchsanweisung",
    "tag": "aktif",
    "tr": "kullanım kılavuzu",
    "plural": "die Gebrauchsanweisungen",
    "example": "Ich finde die Gebrauchsanweisung für den Ofen nicht.",
    "id": "4ce025624f6e41"
   },
   {
    "de": "die Geheimzahl",
    "tag": "konu",
    "tr": "gizli şifre, PIN",
    "plural": "die Geheimzahlen",
    "id": "98c3d5e7bd66b3"
   },
   {
    "de": "der Geldautomat",
    "tag": "konu",
    "tr": "bankamatik",
    "plural": "die Geldautomaten",
    "id": "97f9fa48a96e92"
   },
   {
    "de": "das Girokonto",
    "tag": "konu",
    "tr": "vadesiz banka hesabı",
    "plural": "die Girokonten",
    "id": "3e2bf119633836"
   },
   {
    "de": "gratis",
    "tag": "aktif",
    "tr": "ücretsiz",
    "example": "Die Lieferung ist heute gratis.",
    "id": "0a744012113b0f"
   },
   {
    "de": "nachsehen",
    "tag": "aktif",
    "tr": "bakıp kontrol etmek",
    "example": "Ich sehe kurz nach, ob noch Plätze frei sind.",
    "id": "0d111ec3f2b681"
   },
   {
    "de": "das Portemonnaie",
    "tag": "aktif",
    "tr": "cüzdan",
    "plural": "die Portemonnaies",
    "example": "Mein Portemonnaie liegt noch zu Hause.",
    "id": "5f7a22049d0e3d"
   },
   {
    "de": "der Rabatt",
    "tag": "aktif",
    "tr": "indirim",
    "plural": "die Rabatte",
    "example": "Bekomme ich als Student einen Rabatt?",
    "id": "e13243abac1f2a"
   },
   {
    "de": "rein",
    "tag": "aktif",
    "tr": "tamamen, düpedüz",
    "example": "Es war reines Glück, dass ich mein Handy wiedergefunden habe.",
    "id": "f1bf193151c62a"
   },
   {
    "de": "verraten",
    "tag": "aktif",
    "tr": "söylemek, açığa vurmak",
    "pattern": "jemandem (Dativ) etwas verraten",
    "example": "Verrätst du mir dein Rezept?",
    "id": "7c5e8434098470"
   },
   {
    "de": "zurückgehen",
    "tag": "aktif",
    "tr": "geri dönmek",
    "example": "Ich muss noch einmal zum Laden zurückgehen.",
    "id": "b0085e88f6f662"
   },
   {
    "de": "zurückzahlen",
    "tag": "aktif",
    "tr": "parayı geri ödemek",
    "pattern": "jemandem (Dativ) etwas zurückzahlen",
    "example": "Ich zahle dir die zehn Euro morgen zurück.",
    "id": "934cc48956d7d4"
   },
   {
    "de": "die Garantie",
    "tag": "konu",
    "tr": "garanti",
    "plural": "die Garantien",
    "id": "0b688974e0a8c7"
   },
   {
    "de": "laden",
    "tag": "aktif",
    "tr": "şarj etmek",
    "example": "Mein Handy ist fast leer, ich muss es laden.",
    "id": "d1d02a9766ce3a"
   },
   {
    "de": "die Quittung",
    "tag": "konu",
    "tr": "ödeme makbuzu",
    "plural": "die Quittungen",
    "id": "9de76b8b2a3398"
   },
   {
    "de": "reklamieren",
    "tag": "konu",
    "tr": "ayıplı ürünü şikâyet etmek, iade talep etmek",
    "id": "151caf3dc1fb1e"
   },
   {
    "de": "testen",
    "tag": "aktif",
    "tr": "denemek, test etmek",
    "example": "Darf ich das Gerät vor dem Kauf testen?",
    "id": "cb2a3a3ed5b3f0"
   },
   {
    "de": "die Technologie",
    "tag": "konu",
    "tr": "teknoloji",
    "plural": "die Technologien",
    "id": "4a41ffcb88df84"
   },
   {
    "de": "die Vorstellung",
    "tag": "aktif",
    "tr": "bir şey hakkında fikir, zihinsel tasarım",
    "plural": "die Vorstellungen",
    "pattern": "eine Vorstellung von etwas (Dativ) haben",
    "example": "Hast du eine Vorstellung, wie eine smarte Wohnung aussieht?",
    "id": "43226da4b6095a"
   },
   {
    "de": "die Alarmanlage",
    "tag": "konu",
    "tr": "alarm sistemi",
    "plural": "die Alarmanlagen",
    "id": "eb609f019406d7"
   },
   {
    "de": "die Ausnahme",
    "tag": "aktif",
    "tr": "istisna",
    "plural": "die Ausnahmen",
    "example": "Können Sie heute eine Ausnahme machen?",
    "id": "ef43f3c214166c"
   },
   {
    "de": "bemerken",
    "tag": "aktif",
    "tr": "fark etmek",
    "example": "Ich habe den Fehler erst später bemerkt.",
    "id": "59aa5b787f0ae1"
   },
   {
    "de": "bereits",
    "tag": "aktif",
    "tr": "çoktan, zaten",
    "example": "Die Rechnung ist bereits bezahlt.",
    "id": "02ba524f0c7caa"
   },
   {
    "de": "berühren",
    "tag": "aktif",
    "tr": "dokunmak",
    "example": "Berühren Sie den Bildschirm mit einem Finger.",
    "id": "36af1f3348bd02"
   },
   {
    "de": "der Einbruch",
    "tag": "konu",
    "tr": "bir yere zorla girme, hırsızlık",
    "plural": "die Einbrüche",
    "id": "2cfb77ac7860b0"
   },
   {
    "de": "gleichzeitig",
    "tag": "aktif",
    "tr": "aynı anda",
    "example": "Wir können nicht beide gleichzeitig telefonieren.",
    "id": "c0a6da4515d948"
   },
   {
    "de": "die Haustür",
    "tag": "aktif",
    "tr": "bina veya evin giriş kapısı",
    "plural": "die Haustüren",
    "example": "Die Haustür schließt nicht richtig.",
    "id": "8abc6826c227ba"
   },
   {
    "de": "hinsehen",
    "tag": "aktif",
    "tr": "dikkatlice bakmak",
    "example": "Wenn du genau hinsiehst, erkennst du den Kratzer.",
    "id": "5132c9c2b59632"
   },
   {
    "de": "die Jalousie",
    "tag": "konu",
    "tr": "jaluzi",
    "plural": "die Jalousien",
    "id": "47f68274f42bdc"
   },
   {
    "de": "machen",
    "tag": "aktif",
    "cue": "zu + D.",
    "tr": "bir şeyi başka bir şeye dönüştürmek",
    "pattern": "etwas zu etwas (Dativ) machen",
    "example": "Wir haben die Wohnung zu einem Smart Home gemacht.",
    "id": "ec8e8f6ec64414"
   },
   {
    "de": "das Magazin",
    "tag": "aktif",
    "tr": "dergi",
    "plural": "die Magazine",
    "example": "In diesem Magazin steht ein Artikel über neue Technik.",
    "id": "ede97bb37694b8"
   },
   {
    "de": "der Monitor",
    "tag": "konu",
    "tr": "monitör",
    "plural": "die Monitore / die Monitoren",
    "id": "7513993f254242"
   },
   {
    "de": "der Neubau",
    "tag": "konu",
    "tr": "yeni inşa edilmiş bina",
    "plural": "die Neubauten",
    "id": "73c0f35ba59af0"
   },
   {
    "de": "die Nutzung",
    "tag": "aktif",
    "tr": "kullanım",
    "plural": "die Nutzungen",
    "example": "Die Nutzung des WLANs ist kostenlos.",
    "id": "0850864ced412e"
   },
   {
    "de": "sicher",
    "tag": "aktif",
    "tr": "güvende",
    "example": "Durch die Alarmanlage fühlen sich die Bewohner sicher.",
    "id": "7e20ba53f15174"
   },
   {
    "de": "smart",
    "tag": "konu",
    "tr": "akıllı (cihaz)",
    "id": "95d33da8089af5"
   },
   {
    "de": "das Smart Home",
    "tag": "konu",
    "tr": "akıllı ev",
    "plural": "die Smart Homes",
    "id": "32db86ea8dbcfd"
   },
   {
    "de": "steuern",
    "tag": "konu",
    "tr": "kontrol etmek, yönetmek",
    "id": "5828ac3183397b"
   },
   {
    "de": "der Tagesablauf",
    "tag": "aktif",
    "tr": "günlük düzen",
    "plural": "die Tagesabläufe",
    "example": "Wie sieht dein Tagesablauf während des Kurses aus?",
    "id": "852c39662607fc"
   },
   {
    "de": "die Videonachricht",
    "tag": "konu",
    "tr": "görüntülü mesaj",
    "plural": "die Videonachrichten",
    "id": "7d4ce5c968d6ab"
   },
   {
    "de": "die Wand",
    "tag": "aktif",
    "tr": "duvar",
    "plural": "die Wände",
    "example": "Das Regal steht an der Wand.",
    "id": "f7580f43473129"
   },
   {
    "de": "die Zentrale",
    "tag": "konu",
    "tr": "merkez, kontrol merkezi",
    "plural": "die Zentralen",
    "id": "35f03650a9a354"
   },
   {
    "de": "kommen",
    "tag": "aktif",
    "tr": "ziyarete gelmek",
    "pattern": "zu Besuch kommen",
    "example": "Meine Eltern kommen am Sonntag zu Besuch.",
    "id": "0e0771632ca60e"
   },
   {
    "de": "wessen",
    "tag": "aktif",
    "tr": "kimin",
    "example": "Wessen Handy liegt auf dem Tisch?",
    "id": "af24ea8f477677"
   },
   {
    "de": "zu Besuch kommen",
    "tag": "aktif",
    "tr": "ziyarete gelmek",
    "example": "Möchtest du am Wochenende zu Besuch kommen?",
    "id": "32da2dd5ceb803"
   },
   {
    "de": "anpassen",
    "tag": "aktif",
    "cue": "an + A.",
    "tr": "uyarlamak",
    "pattern": "etwas an etwas (Akkusativ) anpassen",
    "example": "Ich passe die Schriftgröße an meine Augen an.",
    "id": "2ef2997766c26d"
   },
   {
    "de": "einschalten",
    "tag": "aktif",
    "tr": "açmak, çalıştırmak",
    "example": "Schalte bitte den Computer ein.",
    "id": "7866e5a9f8285b"
   },
   {
    "de": "Hightech",
    "tag": "konu",
    "tr": "ileri teknoloji",
    "plural": "Bu kullanımda tekil.",
    "id": "70bcdd2c85da94"
   },
   {
    "de": "geschehen",
    "tag": "aktif",
    "tr": "olmak, meydana gelmek",
    "example": "Was ist mit deinem Fahrrad geschehen?",
    "id": "0a19d0025446dd"
   },
   {
    "de": "sich leisten",
    "tag": "aktif",
    "tr": "maddi gücü yetmek",
    "pattern": "sich (Dativ) etwas leisten können",
    "example": "Ein neues Auto kann ich mir im Moment nicht leisten.",
    "id": "150578f71f9f5d"
   },
   {
    "de": "die Sorge",
    "tag": "aktif",
    "tr": "kaygı, endişe",
    "plural": "die Sorgen",
    "pattern": "sich (Dativ) Sorgen um jemanden / etwas (Akkusativ) machen",
    "example": "Ich mache mir so viele Sorgen um meine Kinder.",
    "id": "1a5f33a30ca6fd"
   },
   {
    "de": "trotz",
    "tag": "aktif",
    "cue": "+ G.",
    "tr": "rağmen",
    "pattern": "trotz + Genitiv",
    "example": "Trotz des Regens sind wir spazieren gegangen.",
    "id": "42efa25fcabf36"
   },
   {
    "de": "wegen",
    "tag": "aktif",
    "cue": "+ G.",
    "tr": "yüzünden, nedeniyle",
    "pattern": "wegen + Genitiv",
    "example": "Wegen des Streiks fährt heute kein Bus.",
    "id": "402ced69ee0908"
   },
   {
    "de": "entsprechen",
    "tag": "aktif",
    "tr": "uymak, karşılamak",
    "pattern": "jemandem / etwas (Dativ) entsprechen",
    "example": "Das Angebot entspricht meinen Erwartungen.",
    "id": "617db8fddffba0"
   },
   {
    "de": "die Einkaufsliste",
    "tag": "aktif",
    "tr": "alışveriş listesi",
    "plural": "die Einkaufslisten",
    "example": "Schreib bitte Milch auf die Einkaufsliste.",
    "id": "5b2eb937a8ffd5"
   },
   {
    "de": "sparsam",
    "tag": "aktif",
    "tr": "tutumlu, tasarruflu",
    "example": "Diese Lampe ist besonders sparsam.",
    "id": "911073d88bdcaf"
   },
   {
    "de": "von Hand",
    "tag": "aktif",
    "tr": "elle",
    "example": "Den Pullover wasche ich von Hand.",
    "id": "c5d27120348f70"
   },
   {
    "de": "die Gefahr",
    "tag": "aktif",
    "tr": "tehlike",
    "plural": "die Gefahren",
    "example": "Bei Glatteis besteht die Gefahr, dass man ausrutscht.",
    "id": "0175543b3ded7d"
   },
   {
    "de": "die Werbeanzeige",
    "tag": "konu",
    "tr": "reklam ilanı",
    "plural": "die Werbeanzeigen",
    "id": "004a3ecc7a310c"
   },
   {
    "de": "ansprechend",
    "tag": "aktif",
    "tr": "çekici",
    "example": "Die neue Verpackung finde ich ansprechend.",
    "id": "a64c8a9a8a6a5c"
   },
   {
    "de": "unmodern",
    "tag": "aktif",
    "tr": "modası geçmiş",
    "example": "Die Küche sieht etwas unmodern aus.",
    "id": "09ca2283e604bf"
   },
   {
    "de": "unverständlich",
    "tag": "aktif",
    "tr": "anlaşılmaz",
    "example": "Dieser Satz ist für mich unverständlich.",
    "id": "3986d710bc0c60"
   },
   {
    "de": "ausgezeichnet",
    "tag": "aktif",
    "tr": "mükemmel",
    "example": "Der Kuchen schmeckt ausgezeichnet.",
    "id": "3798cb5945d56c"
   },
   {
    "de": "frech",
    "tag": "aktif",
    "tr": "küstah, saygısız",
    "example": "Seine Antwort fand ich ziemlich frech.",
    "id": "34d467cff12717"
   },
   {
    "de": "merkwürdig",
    "tag": "aktif",
    "tr": "tuhaf",
    "example": "Mein Handy macht seit gestern merkwürdige Geräusche.",
    "id": "ad82a721eed638"
   },
   {
    "de": "seltsam",
    "tag": "aktif",
    "tr": "garip",
    "example": "Die Nachricht kam mir seltsam vor.",
    "id": "8ca6d62e03a4fe"
   },
   {
    "de": "wirken",
    "tag": "aktif",
    "cue": "auf + A.",
    "tr": "bir izlenim bırakmak",
    "pattern": "auf jemanden (Akkusativ) wirken",
    "example": "Die Anzeige wirkt auf mich freundlich.",
    "id": "06ce318bb52ab7"
   },
   {
    "de": "davon",
    "tag": "aktif",
    "tr": "ondan, onun hakkında",
    "example": "Was hältst du davon?",
    "id": "35258ccc70353d"
   },
   {
    "de": "der Klebefilm",
    "tag": "konu",
    "tr": "şeffaf yapışkan bant",
    "plural": "die Klebefilme",
    "id": "278458a47ec056"
   },
   {
    "de": "der Markenname",
    "tag": "konu",
    "tr": "marka adı",
    "plural": "die Markennamen",
    "id": "d6ce51ea40556f"
   },
   {
    "de": "die Schmerztablette",
    "tag": "konu",
    "tr": "ağrı kesici tablet",
    "plural": "die Schmerztabletten",
    "id": "03934bc1396bd5"
   },
   {
    "de": "der Süßstoff",
    "tag": "konu",
    "tr": "tatlandırıcı",
    "plural": "die Süßstoffe",
    "id": "3c79adc11f2173"
   },
   {
    "de": "das Taschentuch",
    "tag": "aktif",
    "tr": "mendil",
    "plural": "die Taschentücher",
    "example": "Kannst du mir bitte ein Taschentuch geben?",
    "id": "2a37357a9fbe1f"
   },
   {
    "de": "ansprechen",
    "tag": "konu",
    "tr": "hitap etmek, duygulara seslenmek",
    "pattern": "jemanden / etwas (Akkusativ) ansprechen",
    "example": "Werbung spricht sehr oft Gefühle an.",
    "id": "5339282d186eda"
   },
   {
    "de": "aufmerksam",
    "tag": "aktif",
    "tr": "dikkatli, ilgili",
    "example": "Bitte hör beim Gespräch aufmerksam zu.",
    "id": "64b2f09b714f9a"
   },
   {
    "de": "automatisch",
    "tag": "aktif",
    "tr": "otomatik olarak",
    "example": "Die Tür öffnet sich automatisch.",
    "id": "eda32d40c0495a"
   },
   {
    "de": "beeinflussen",
    "tag": "aktif",
    "tr": "etkilemek",
    "example": "Bewertungen beeinflussen oft meine Entscheidung.",
    "id": "f0689a8c143327"
   },
   {
    "de": "dabei",
    "tag": "aktif",
    "tr": "bunu yaparken, bu konuda",
    "pattern": "jemandem (Dativ) dabei helfen, etwas zu tun",
    "example": "Werbung hilft dabei, dass Kunden bestimmte Produkte kaufen.",
    "id": "d0b8200852f755"
   },
   {
    "de": "ebenfalls",
    "tag": "aktif",
    "tr": "ayrıca, o da",
    "example": "Meine Schwester kommt ebenfalls mit.",
    "id": "15f9f4fb72c232"
   },
   {
    "de": "die Erinnerung",
    "tag": "aktif",
    "tr": "anı, hatıra",
    "plural": "die Erinnerungen",
    "pattern": "in Erinnerung bleiben",
    "example": "Dieses Fest wird mir lange in Erinnerung bleiben.",
    "id": "0adaae0f69907d"
   },
   {
    "de": "genügen",
    "tag": "aktif",
    "tr": "yeterli olmak",
    "pattern": "jemandem (Dativ) genügen",
    "example": "Eine kurze Nachricht genügt.",
    "id": "d6916a67cabee5"
   },
   {
    "de": "interessiert",
    "tag": "aktif",
    "tr": "ilgili, meraklı",
    "pattern": "an etwas (Dativ) interessiert sein",
    "example": "Ich bin an dem Sprachkurs interessiert.",
    "id": "56157805de7f6d"
   },
   {
    "de": "das Kaufverhalten",
    "tag": "konu",
    "tr": "satın alma davranışı",
    "plural": "Bu kullanımda tekil.",
    "id": "36e08428a14a41"
   },
   {
    "de": "reichen",
    "tag": "aktif",
    "tr": "yetmek",
    "example": "Das reicht schon.",
    "id": "177f8eb66036d6"
   },
   {
    "de": "der Spruch",
    "tag": "aktif",
    "tr": "söz, kısa slogan",
    "plural": "die Sprüche",
    "example": "Den Spruch auf deiner Tasche finde ich lustig.",
    "id": "436fda40ee944a"
   },
   {
    "de": "überrascht",
    "tag": "aktif",
    "tr": "şaşırmış",
    "example": "Vom niedrigen Preis war ich überrascht.",
    "id": "16093197cb8c54"
   },
   {
    "de": "das Unternehmen",
    "tag": "aktif",
    "tr": "şirket",
    "plural": "die Unternehmen",
    "example": "Das Unternehmen sucht neue Mitarbeiter.",
    "id": "b674fe3be16e9d"
   },
   {
    "de": "das Verhalten",
    "tag": "aktif",
    "tr": "davranış",
    "plural": "die Verhalten (uzmanlık dilinde, günlük dilde genellikle tekil).",
    "example": "Ihr Verhalten im Gespräch war sehr freundlich.",
    "id": "a2f134019161ca"
   },
   {
    "de": "vertrauen",
    "tag": "aktif",
    "tr": "güvenmek",
    "pattern": "jemandem (Dativ) vertrauen",
    "example": "Ich vertraue meiner Kollegin.",
    "id": "0d16c70ad02f89"
   },
   {
    "de": "die Werbesprache",
    "tag": "konu",
    "tr": "reklam dili",
    "plural": "die Werbesprachen (ünitede tekil kullanılır).",
    "id": "2d43c02bca3880"
   },
   {
    "de": "der Werbetrick",
    "tag": "konu",
    "tr": "reklam taktiği",
    "plural": "die Werbetricks",
    "id": "9e34e69a73d996"
   },
   {
    "de": "das Wortspiel",
    "tag": "konu",
    "tr": "kelime oyunu",
    "plural": "die Wortspiele",
    "id": "6a2e6ec3542297"
   },
   {
    "de": "das Merkmal",
    "tag": "aktif",
    "tr": "ayırt edici özellik",
    "plural": "die Merkmale",
    "example": "Ein wichtiges Merkmal dieser Tasche ist ihr geringes Gewicht.",
    "id": "ce8bc8dcc7fa2a"
   },
   {
    "de": "Finnland",
    "tag": "tani",
    "tr": "Finlandiya",
    "plural": "Özel ad, bu kullanımda tekil.",
    "id": "268331e827abba"
   },
   {
    "de": "italienisch",
    "tag": "konu",
    "tr": "İtalyan, İtalya’ya özgü",
    "id": "d7df7841e8ee2c"
   },
   {
    "de": "das Kinderprodukt",
    "tag": "tani",
    "tr": "çocuklara yönelik ürün",
    "plural": "die Kinderprodukte",
    "id": "b71d7075a2822b"
   },
   {
    "de": "ungesund",
    "tag": "aktif",
    "tr": "sağlıksız",
    "example": "Zu viel Zucker ist ungesund.",
    "id": "20bfabfbb14362"
   },
   {
    "de": "verbieten",
    "tag": "aktif",
    "tr": "yasaklamak",
    "pattern": "jemandem (Dativ) etwas verbieten",
    "example": "Die Hausordnung verbietet das Rauchen im Flur.",
    "id": "90286240431a51"
   },
   {
    "de": "das Adverb",
    "tag": "konu",
    "tr": "zarf (dilbilgisi)",
    "plural": "die Adverbien",
    "id": "8a7df84633b552"
   },
   {
    "de": "davor",
    "tag": "aktif",
    "tr": "ondan önce, onun önünde",
    "example": "Der Kurs beginnt um neun, davor trinke ich einen Kaffee.",
    "id": "df513ccfbbfe7e"
   },
   {
    "de": "der Konsekutivsatz",
    "tag": "tani",
    "tr": "sonuç bildiren yan cümle",
    "plural": "die Konsekutivsätze",
    "id": "8299ac4b39fe7c"
   },
   {
    "de": "die Silbe",
    "tag": "konu",
    "tr": "hece",
    "plural": "die Silben",
    "id": "2549311a0f4bc1"
   },
   {
    "de": "die Waschmaschine",
    "tag": "aktif",
    "tr": "çamaşır makinesi",
    "plural": "die Waschmaschinen",
    "example": "Die Waschmaschine ist seit gestern kaputt.",
    "id": "74398595d9ecf9"
   },
   {
    "de": "der USB-Stick",
    "tag": "konu",
    "tr": "USB bellek",
    "plural": "die USB-Sticks",
    "id": "c7e587c7dc5308"
   },
   {
    "de": "stumm schalten",
    "tag": "aktif",
    "tr": "sessize almak",
    "example": "Bitte schalten Sie Ihr Handy während des Films stumm.",
    "id": "fb8e16bbf4a6af"
   },
   {
    "de": "umtauschen",
    "tag": "aktif",
    "tr": "değiştirmek (satın alınan ürünü)",
    "pattern": "etwas gegen etwas (Akkusativ) umtauschen",
    "example": "Kann ich die Jacke gegen eine größere umtauschen?",
    "id": "e76e0472820f8f"
   },
   {
    "de": "zurückgeben",
    "tag": "aktif",
    "tr": "geri vermek",
    "pattern": "jemandem (Dativ) etwas zurückgeben",
    "example": "Ich gebe dir das Buch morgen zurück.",
    "id": "5707ad4a375ee3"
   },
   {
    "de": "reparieren",
    "tag": "aktif",
    "tr": "onarmak",
    "example": "Kann jemand hier mein Fahrrad reparieren?",
    "id": "2bf9fae651ae76"
   },
   {
    "de": "zufrieden",
    "tag": "aktif",
    "tr": "memnun",
    "example": "Mit dem neuen Handy bin ich zufrieden.",
    "id": "edbf1fc5c47674"
   },
   {
    "de": "aufnehmen",
    "tag": "aktif",
    "tr": "kaydetmek",
    "example": "Darf ich unser Gespräch aufnehmen?",
    "id": "7a2d4eedb956e1"
   },
   {
    "de": "das Produkt",
    "tag": "aktif",
    "tr": "ürün",
    "plural": "die Produkte",
    "example": "Dieses Produkt gibt es auch ohne Zucker.",
    "id": "d40e895f5a688d"
   },
   {
    "de": "auf den Markt kommen",
    "tag": "konu",
    "tr": "piyasaya çıkmak",
    "id": "895e37143507b4"
   },
   {
    "de": "auffallen",
    "tag": "aktif",
    "tr": "dikkatini çekmek",
    "pattern": "jemandem (Dativ) auffallen",
    "example": "Mir ist aufgefallen, dass das Kabel fehlt.",
    "id": "a3a9b926bdd128"
   },
   {
    "de": "wecken",
    "tag": "aktif",
    "tr": "uyandırmak, istek doğurmak",
    "pattern": "Wünsche wecken",
    "example": "Die Werbung weckt bei mir den Wunsch zu reisen.",
    "id": "b24e08ac0691a7"
   },
   {
    "de": "vor einer Frage stehen",
    "tag": "aktif",
    "tr": "bir soruyla karşı karşıya olmak",
    "pattern": "vor einer Frage (Dativ) stehen",
    "example": "Wir stehen vor der Frage, wie wir die Reparatur bezahlen.",
    "id": "d9b54856e816be"
   },
   {
    "de": "sich Sorgen machen",
    "tag": "aktif",
    "tr": "endişelenmek",
    "pattern": "sich (Dativ) Sorgen um jemanden / etwas (Akkusativ) machen",
    "example": "Ich mache mir Sorgen um meinen Bruder.",
    "id": "f83464937baf5c"
   }
  ]
 },
 {
  "title": "Veränderungen",
  "words": [
   {
    "de": "der Arbeiter",
    "tag": "konu",
    "tr": "işçi (erkek)",
    "plural": "die Arbeiter",
    "id": "96fa0798cc41b8"
   },
   {
    "de": "die Arbeiterin",
    "tag": "konu",
    "tr": "işçi (kadın)",
    "plural": "die Arbeiterinnen",
    "id": "1ae11c5dbf0a28"
   },
   {
    "de": "automatisiert",
    "tag": "konu",
    "tr": "otomatikleştirilmiş",
    "id": "e51a93e9a3804a"
   },
   {
    "de": "die Bedingung",
    "tag": "aktif",
    "tr": "koşul, şart",
    "plural": "die Bedingungen",
    "example": "Unter welchen Bedingungen kann ich den Kurs wechseln?",
    "id": "f06ac31a54494c"
   },
   {
    "de": "die Behandlung",
    "tag": "konu",
    "tr": "tedavi",
    "plural": "die Behandlungen",
    "id": "8332905c6dc1f1"
   },
   {
    "de": "die Diagnose",
    "tag": "konu",
    "tr": "teşhis",
    "plural": "die Diagnosen",
    "id": "b2a1bb9e78e7da"
   },
   {
    "de": "die Gruppenarbeit",
    "tag": "konu",
    "tr": "grup çalışması",
    "plural": "die Gruppenarbeiten",
    "id": "da24333a911548"
   },
   {
    "de": "die Handarbeit",
    "tag": "konu",
    "tr": "el işi",
    "plural": "die Handarbeiten",
    "id": "5a9b8a74237f1f"
   },
   {
    "de": "die Hygiene",
    "tag": "konu",
    "tr": "hijyen",
    "plural": "Bu kullanımda tekil.",
    "id": "1ec209afb79b6a"
   },
   {
    "de": "die Konkurrenz",
    "tag": "konu",
    "tr": "rekabet, rakipler",
    "plural": "die Konkurrenzen (ünitede tekil kullanılır).",
    "id": "9a8b92e80b0179"
   },
   {
    "de": "medizinisch",
    "tag": "konu",
    "tr": "tıbbi",
    "id": "2c587d1fe2b10a"
   },
   {
    "de": "monoton",
    "tag": "konu",
    "tr": "tekdüze",
    "id": "64aecbac1622f9"
   },
   {
    "de": "operieren",
    "tag": "konu",
    "tr": "ameliyat etmek",
    "id": "19ac0aee4fa063"
   },
   {
    "de": "die Pflegekraft",
    "tag": "konu",
    "tr": "bakım personeli",
    "plural": "die Pflegekräfte",
    "id": "3b67694809eae6"
   },
   {
    "de": "die Schulbildung",
    "tag": "konu",
    "tr": "okul eğitimi",
    "plural": "die Schulbildungen (ünitede tekil kullanılır).",
    "id": "e6b6fb202ce45f"
   },
   {
    "de": "die Strafe",
    "tag": "aktif",
    "tr": "ceza",
    "plural": "die Strafen",
    "example": "Ohne Fahrkarte muss man eine Strafe zahlen.",
    "id": "c88bb514da3564"
   },
   {
    "de": "tolerant",
    "tag": "aktif",
    "tr": "hoşgörülü",
    "example": "Meine Nachbarn sind anderen Kulturen gegenüber tolerant.",
    "id": "d5d8928794f712"
   },
   {
    "de": "die Unterrichtsform",
    "tag": "konu",
    "tr": "öğretim biçimi",
    "plural": "die Unterrichtsformen",
    "id": "c3f22c9fafe81a"
   },
   {
    "de": "der Gegensatz",
    "tag": "aktif",
    "tr": "karşıtlık",
    "plural": "die Gegensätze",
    "example": "Im Gegensatz zu meinem Bruder stehe ich gern früh auf.",
    "id": "aadae6ff9ed300"
   },
   {
    "de": "minimal",
    "tag": "aktif",
    "tr": "çok küçük, asgari",
    "example": "Der Preisunterschied ist minimal.",
    "id": "7f219d0cdd9083"
   },
   {
    "de": "ausschließlich",
    "tag": "aktif",
    "tr": "yalnızca",
    "example": "Dieses Angebot gilt ausschließlich für Mitglieder.",
    "id": "dd0c32183bed7e"
   },
   {
    "de": "bewusst",
    "tag": "aktif",
    "tr": "bilinçli olarak",
    "example": "Ich habe mich bewusst für diesen Beruf entschieden.",
    "id": "177ad43706fe7f"
   },
   {
    "de": "biologisch",
    "tag": "konu",
    "tr": "organik, biyolojik",
    "id": "500f3504a0b995"
   },
   {
    "de": "die Diät",
    "tag": "konu",
    "tr": "diyet",
    "plural": "die Diäten",
    "id": "4d3b0f8b4ad669"
   },
   {
    "de": "sich ernähren",
    "tag": "konu",
    "tr": "beslenmek",
    "pattern": "sich gesund / vegetarisch ernähren",
    "id": "efae40e322388a"
   },
   {
    "de": "die Ernährung",
    "tag": "konu",
    "tr": "beslenme",
    "plural": "die Ernährungen (ünitede tekil kullanılır).",
    "id": "0c8cfd7ab32d0d"
   },
   {
    "de": "die Fitness",
    "tag": "konu",
    "tr": "fiziksel zindelik",
    "plural": "Bu kullanımda tekil.",
    "id": "57c2d7ba9ea513"
   },
   {
    "de": "die Form",
    "tag": "aktif",
    "tr": "biçim, form",
    "plural": "die Formen",
    "example": "Durch das Training bin ich wieder in Form.",
    "id": "696c6ee7687e5f"
   },
   {
    "de": "die Frucht",
    "tag": "konu",
    "tr": "meyve",
    "plural": "die Früchte",
    "id": "d5498d30dfd113"
   },
   {
    "de": "halten",
    "tag": "konu",
    "tr": "uygulamak (diyet yapmak)",
    "pattern": "Diät halten",
    "id": "78cb6795fdbe8c"
   },
   {
    "de": "die Karotte",
    "tag": "konu",
    "tr": "havuç",
    "plural": "die Karotten",
    "id": "8d84108ba5422a"
   },
   {
    "de": "das Nahrungsmittel",
    "tag": "konu",
    "tr": "gıda maddesi",
    "plural": "die Nahrungsmittel",
    "id": "4b216e0d6f8f93"
   },
   {
    "de": "produziert",
    "tag": "konu",
    "tr": "üretilmiş",
    "example": "ökologisch produzierte Ware",
    "id": "dc65524571cc39"
   },
   {
    "de": "die Speise",
    "tag": "konu",
    "tr": "yemek, yiyecek",
    "plural": "die Speisen",
    "id": "9ae956fa159f3a"
   },
   {
    "de": "der Trend",
    "tag": "aktif",
    "tr": "eğilim, trend",
    "plural": "die Trends",
    "example": "Bei uns gibt es einen Trend zu regionalen Produkten.",
    "id": "79bfd490030939"
   },
   {
    "de": "vegan",
    "tag": "konu",
    "tr": "vegan",
    "id": "7da669ba82d581"
   },
   {
    "de": "vegetarisch",
    "tag": "konu",
    "tr": "vejetaryen",
    "id": "2405b38b2b04cb"
   },
   {
    "de": "das Vitamin",
    "tag": "konu",
    "tr": "vitamin",
    "plural": "die Vitamine",
    "id": "4e1221e7545a71"
   },
   {
    "de": "das Workout",
    "tag": "konu",
    "tr": "antrenman",
    "plural": "die Workouts",
    "id": "e44107c19c43b1"
   },
   {
    "de": "erben",
    "tag": "konu",
    "tr": "miras almak",
    "id": "1d4c9f57ad5528"
   },
   {
    "de": "weshalb",
    "tag": "aktif",
    "tr": "neden, niçin",
    "example": "Weshalb hast du deinen Beruf gewechselt?",
    "id": "a878c1d8c8630a"
   },
   {
    "de": "führen",
    "tag": "aktif",
    "cue": "zu + D.",
    "tr": "yol açmak",
    "pattern": "zu etwas (Dativ) führen",
    "example": "Welche Ereignisse können zu Veränderungen führen?",
    "id": "2614a48fe26f85"
   },
   {
    "de": "gewohnt",
    "tag": "aktif",
    "tr": "alışkın",
    "pattern": "es gewohnt sein, etwas zu tun",
    "example": "Ich bin es gewohnt, früh aufzustehen.",
    "id": "2b16b70c8d827f"
   },
   {
    "de": "die Krisensituation",
    "tag": "konu",
    "tr": "kriz durumu",
    "plural": "die Krisensituationen",
    "id": "d7a06afe1b344d"
   },
   {
    "de": "die Lebensgeschichte",
    "tag": "konu",
    "tr": "yaşam öyküsü",
    "plural": "die Lebensgeschichten",
    "id": "fa4724a9db8c27"
   },
   {
    "de": "der Lebensweg",
    "tag": "konu",
    "tr": "hayat yolu",
    "plural": "die Lebenswege",
    "id": "eab20a3e3acc66"
   },
   {
    "de": "der Prozess",
    "tag": "aktif",
    "tr": "süreç",
    "plural": "die Prozesse",
    "example": "Eine neue Sprache zu lernen ist ein langer Prozess.",
    "id": "1974e136ff3443"
   },
   {
    "de": "raus",
    "tag": "aktif",
    "tr": "dışarı",
    "example": "Kommst du kurz mit raus?",
    "id": "95c482333ecb39"
   },
   {
    "de": "der Todesfall",
    "tag": "konu",
    "tr": "ölüm olayı",
    "plural": "die Todesfälle",
    "id": "9d00b0fdf1f4b7"
   },
   {
    "de": "die Trennung",
    "tag": "konu",
    "tr": "ayrılık",
    "plural": "die Trennungen",
    "id": "9ed530f5f2ec23"
   },
   {
    "de": "der Wendepunkt",
    "tag": "konu",
    "tr": "dönüm noktası",
    "plural": "die Wendepunkte",
    "id": "018577ee941ff3"
   },
   {
    "de": "der Zeitschriftenartikel",
    "tag": "konu",
    "tr": "dergi makalesi",
    "plural": "die Zeitschriftenartikel",
    "id": "805e67f7703e70"
   },
   {
    "de": "Afrika",
    "tag": "konu",
    "tr": "Afrika",
    "plural": "Özel ad, bu kullanımda tekil.",
    "id": "83e8e2c85a3777"
   },
   {
    "de": "das Anliegen",
    "tag": "aktif",
    "tr": "talep, iletilmek istenen konu",
    "plural": "die Anliegen",
    "example": "Ich möchte mein Anliegen kurz erklären.",
    "id": "c9f77b081709c5"
   },
   {
    "de": "der Berufssoldat",
    "tag": "tani",
    "tr": "meslekten asker (erkek)",
    "plural": "die Berufssoldaten",
    "id": "44ae75aa4fb9a3"
   },
   {
    "de": "die Berufssoldatin",
    "tag": "tani",
    "tr": "meslekten asker (kadın)",
    "plural": "die Berufssoldatinnen",
    "id": "ba9f8b32c830b6"
   },
   {
    "de": "der Buchautor",
    "tag": "konu",
    "tr": "kitap yazarı (erkek)",
    "plural": "die Buchautoren",
    "id": "922ebb529666ab"
   },
   {
    "de": "die Buchautorin",
    "tag": "konu",
    "tr": "kitap yazarı (kadın)",
    "plural": "die Buchautorinnen",
    "id": "d90d3b609754c8"
   },
   {
    "de": "die Bundeswehrzeit",
    "tag": "tani",
    "tr": "Alman ordusunda geçirilen süre",
    "plural": "die Bundeswehrzeiten",
    "id": "4c1d457e8344f5"
   },
   {
    "de": "sich einsetzen",
    "tag": "aktif",
    "cue": "für/gegen + A.",
    "tr": "bir amaç uğruna çaba göstermek",
    "pattern": "sich für / gegen etwas (Akkusativ) einsetzen",
    "example": "Sie setzt sich für bessere Schulen ein.",
    "id": "574238b5339db1"
   },
   {
    "de": "die Herausforderung",
    "tag": "aktif",
    "tr": "üstesinden gelinmesi gereken zorluk",
    "plural": "die Herausforderungen",
    "example": "Der erste Arbeitstag war eine Herausforderung für mich.",
    "id": "a2d5f6f9dcac95"
   },
   {
    "de": "die Lebenswende",
    "tag": "konu",
    "tr": "hayatta köklü değişim",
    "plural": "die Lebenswenden",
    "id": "e0e7757d2fa4ae"
   },
   {
    "de": "der Mut",
    "tag": "aktif",
    "tr": "cesaret",
    "plural": "Bu kullanımda tekil.",
    "pattern": "jemandem (Dativ) Mut machen",
    "example": "Mark möchte anderen Mut machen, für ihre Ziele zu kämpfen.",
    "id": "7e9ca9764b5a1d"
   },
   {
    "de": "Namibia",
    "tag": "tani",
    "tr": "Namibya",
    "plural": "Özel ad, bu kullanımda tekil.",
    "id": "8425add20910a1"
   },
   {
    "de": "die Rückkehr",
    "tag": "konu",
    "tr": "geri dönüş",
    "plural": "Bu kullanımda tekil.",
    "id": "23e5a232ae6366"
   },
   {
    "de": "sammeln",
    "tag": "aktif",
    "tr": "biriktirmek, deneyim kazanmak",
    "pattern": "Erfahrung sammeln",
    "example": "Als Fotograf hat er schon viel Erfahrung gesammelt.",
    "id": "eeea7a97e6d641"
   },
   {
    "de": "schließlich",
    "tag": "aktif",
    "tr": "sonunda, nihayet",
    "example": "Nach langer Suche fand sie schließlich eine Wohnung.",
    "id": "9ea5fbffed55a1"
   },
   {
    "de": "das Schutzprojekt",
    "tag": "konu",
    "tr": "koruma projesi",
    "plural": "die Schutzprojekte",
    "id": "ff0fe65041f250"
   },
   {
    "de": "die Sehnsucht",
    "tag": "konu",
    "tr": "hasret",
    "plural": "die Sehnsüchte",
    "pattern": "Sehnsucht nach jemandem / etwas (Dativ) haben",
    "id": "54a7e2e0d0dc1c"
   },
   {
    "de": "verursachen",
    "tag": "aktif",
    "tr": "sebep olmak",
    "example": "Die Baustelle verursacht viel Lärm.",
    "id": "bac14fe648d224"
   },
   {
    "de": "wesentlich",
    "tag": "aktif",
    "tr": "önemli, belirgin ölçüde",
    "example": "Mit dem Fahrrad bin ich wesentlich schneller.",
    "id": "a889ee698fe565"
   },
   {
    "de": "der Wildhüter",
    "tag": "tani",
    "tr": "yaban hayatı koruma görevlisi (erkek)",
    "plural": "die Wildhüter",
    "id": "5a2f46a42f81df"
   },
   {
    "de": "die Wildhüterin",
    "tag": "tani",
    "tr": "yaban hayatı koruma görevlisi (kadın)",
    "plural": "die Wildhüterinnen",
    "id": "6980d6c096b522"
   },
   {
    "de": "das Wildtier",
    "tag": "konu",
    "tr": "yaban hayvanı",
    "plural": "die Wildtiere",
    "id": "0fd76c2476305b"
   },
   {
    "de": "die Wildtierstation",
    "tag": "tani",
    "tr": "yaban hayvanı bakım merkezi",
    "plural": "die Wildtierstationen",
    "id": "cacdff6e94726a"
   },
   {
    "de": "zufällig",
    "tag": "aktif",
    "tr": "tesadüfen",
    "example": "Wir haben uns zufällig im Zug getroffen.",
    "id": "2b0d976091c23f"
   },
   {
    "de": "zweimonatig",
    "tag": "konu",
    "tr": "iki ay süren",
    "id": "de3457e2a0e8a9"
   },
   {
    "de": "abwärts",
    "tag": "konu",
    "tr": "aşağı doğru",
    "id": "a95c4ee1007cec"
   },
   {
    "de": "der Bahnradfahrer",
    "tag": "tani",
    "tr": "pist bisikletçisi (erkek)",
    "plural": "die Bahnradfahrer",
    "id": "3f0b93c193a004"
   },
   {
    "de": "die Bahnradfahrerin",
    "tag": "tani",
    "tr": "pist bisikletçisi (kadın)",
    "plural": "die Bahnradfahrerinnen",
    "id": "3d0ca788772ef8"
   },
   {
    "de": "ehren",
    "tag": "tani",
    "tr": "onurlandırmak",
    "id": "2d2d8a77908b91"
   },
   {
    "de": "engagiert sein",
    "tag": "aktif",
    "tr": "özveriyle çalışmak",
    "pattern": "in einem Verein engagiert sein",
    "example": "Meine Schwester ist im Sportverein sehr engagiert.",
    "id": "f48dd2fd1bec4a"
   },
   {
    "de": "sich ereignen",
    "tag": "aktif",
    "tr": "meydana gelmek",
    "pattern": "sich ereignen (etwas ereignet sich)",
    "example": "Der Unfall hat sich am Morgen ereignet.",
    "id": "839da0551d4178"
   },
   {
    "de": "-fach",
    "tag": "tani",
    "tr": "kat (ör. on kat)",
    "id": "fa77d0ce6a45ac"
   },
   {
    "de": "gelähmt",
    "tag": "konu",
    "tr": "felçli",
    "id": "6e41c8dbc54209"
   },
   {
    "de": "der Held",
    "tag": "konu",
    "tr": "kahraman (erkek)",
    "plural": "die Helden",
    "id": "c51a6b7a1cfd9f"
   },
   {
    "de": "die Heldin",
    "tag": "konu",
    "tr": "kahraman (kadın)",
    "plural": "die Heldinnen",
    "id": "36f121b9b4f312"
   },
   {
    "de": "der Höhepunkt",
    "tag": "konu",
    "tr": "en önemli an, doruk noktası",
    "plural": "die Höhepunkte",
    "id": "8a4b5c2915b179"
   },
   {
    "de": "kämpfen",
    "tag": "aktif",
    "cue": "für/gegen + A.",
    "tr": "mücadele etmek",
    "pattern": "für / gegen etwas (Akkusativ) kämpfen",
    "example": "Die Nachbarn kämpfen für den Erhalt des Spielplatzes.",
    "id": "e863721ff69295"
   },
   {
    "de": "lokal",
    "tag": "konu",
    "tr": "yerel",
    "id": "e4515bcb79dc0f"
   },
   {
    "de": "mittlerweile",
    "tag": "aktif",
    "tr": "bu arada, artık",
    "example": "Am Anfang war alles neu, mittlerweile kenne ich mich gut aus.",
    "id": "c1bbab013cd5c8"
   },
   {
    "de": "der Oberkörper",
    "tag": "konu",
    "tr": "vücudun üst kısmı",
    "plural": "die Oberkörper",
    "id": "cb6228719c7dee"
   },
   {
    "de": "der Olympiasieger",
    "tag": "konu",
    "tr": "olimpiyat şampiyonu (erkek)",
    "plural": "die Olympiasieger",
    "id": "8537d7a61d38c7"
   },
   {
    "de": "die Olympiasiegerin",
    "tag": "konu",
    "tr": "olimpiyat şampiyonu (kadın)",
    "plural": "die Olympiasiegerinnen",
    "id": "26410d7fbd2365"
   },
   {
    "de": "der Optimismus",
    "tag": "aktif",
    "tr": "iyimserlik",
    "plural": "Bu kullanımda tekil.",
    "example": "Ihr Optimismus macht mir Mut.",
    "id": "36e472c5e77e67"
   },
   {
    "de": "politisch",
    "tag": "konu",
    "tr": "siyasi",
    "id": "86a165c538cfdf"
   },
   {
    "de": "die Powerfrau",
    "tag": "tani",
    "tr": "güçlü ve enerjik kadın",
    "plural": "die Powerfrauen",
    "id": "d919e31431bfcb"
   },
   {
    "de": "das Privatleben",
    "tag": "aktif",
    "tr": "özel hayat",
    "plural": "die Privatleben (ünitede tekil kullanılır).",
    "example": "Am Arbeitsplatz spreche ich selten über mein Privatleben.",
    "id": "31e0a918de7fb6"
   },
   {
    "de": "radikal",
    "tag": "konu",
    "tr": "köklü, radikal",
    "id": "4c7109057c195f"
   },
   {
    "de": "seitdem",
    "tag": "aktif",
    "tr": "o zamandan beri",
    "example": "Sie hatte einen Unfall. Seitdem ist sie gelähmt.",
    "id": "2798b5cd30a732"
   },
   {
    "de": "die Selbstständigkeit",
    "tag": "konu",
    "tr": "bağımsızlık, kendi işini yürütme",
    "plural": "die Selbstständigkeiten (ünitede tekil kullanılır).",
    "id": "b01c265d0f1fef"
   },
   {
    "de": "der Stadtrat",
    "tag": "konu",
    "tr": "belediye meclisi",
    "plural": "die Stadträte",
    "example": "Sie ist Mitglied im Stadtrat.",
    "id": "425536f3343607"
   },
   {
    "de": "stürzen",
    "tag": "konu",
    "tr": "düşmek",
    "id": "abf33cf6d6dca3"
   },
   {
    "de": "tätig sein",
    "tag": "aktif",
    "tr": "bir işte çalışmak",
    "pattern": "als … / in einem Bereich tätig sein",
    "example": "Seit Mai bin ich in einer Klinik tätig.",
    "id": "0d894bf235d39b"
   },
   {
    "de": "unverändert",
    "tag": "aktif",
    "tr": "değişmeden",
    "example": "Die Öffnungszeiten bleiben unverändert.",
    "id": "95c01fb37934bf"
   },
   {
    "de": "von ... auf",
    "tag": "aktif",
    "tr": "bir günden diğerine, aniden",
    "pattern": "von einem Tag auf den anderen",
    "example": "Von einem Tag auf den anderen veränderte sich ihr Leben radikal.",
    "id": "e932065d78edb9"
   },
   {
    "de": "die Wahl",
    "tag": "konu",
    "tr": "seçim (oylama)",
    "plural": "die Wahlen",
    "example": "Sie gewann eine lokale Wahl und ist nun im Stadtrat aktiv.",
    "id": "375301ac30aee8"
   },
   {
    "de": "der Weltmeister",
    "tag": "konu",
    "tr": "dünya şampiyonu (erkek)",
    "plural": "die Weltmeister",
    "id": "22d94dfff3be77"
   },
   {
    "de": "die Weltmeisterin",
    "tag": "konu",
    "tr": "dünya şampiyonu (kadın)",
    "plural": "die Weltmeisterinnen",
    "id": "976e5645fae317"
   },
   {
    "de": "die Wirbelsäule",
    "tag": "tani",
    "tr": "omurga",
    "plural": "die Wirbelsäulen",
    "id": "342d1b5c9dabf0"
   },
   {
    "de": "literarisch",
    "tag": "konu",
    "tr": "edebî",
    "id": "ea3aff0183317a"
   },
   {
    "de": "das Vergangene",
    "tag": "konu",
    "tr": "geçmişte kalanlar",
    "plural": "Bu kullanımda tekil.",
    "id": "db75f487c75cbd"
   },
   {
    "de": "die Vergangenheitsform",
    "tag": "konu",
    "tr": "geçmiş zaman biçimi",
    "plural": "die Vergangenheitsformen",
    "id": "b74995f93f5157"
   },
   {
    "de": "der Zeitungsartikel",
    "tag": "konu",
    "tr": "gazete yazısı",
    "plural": "die Zeitungsartikel",
    "id": "1caa605c60d994"
   },
   {
    "de": "begeistern",
    "tag": "aktif",
    "tr": "heyecanlandırmak, hayran bırakmak",
    "pattern": "jemanden für etwas (Akkusativ) begeistern",
    "example": "Die Reise hat mich für die Fotografie begeistert.",
    "id": "fc07955a01f72b"
   },
   {
    "de": "historisch",
    "tag": "konu",
    "tr": "tarihî",
    "id": "6d9746192c2452"
   },
   {
    "de": "das Stadtfest",
    "tag": "konu",
    "tr": "şehir şenliği",
    "plural": "die Stadtfeste",
    "id": "a43a5d7e214b03"
   },
   {
    "de": "erstellen",
    "tag": "aktif",
    "tr": "hazırlamak, oluşturmak",
    "example": "Ich erstelle eine Liste mit allen Terminen.",
    "id": "84670d90dffdcd"
   },
   {
    "de": "der/die Alte",
    "tag": "aktif",
    "accept": [
     "der Alte",
     "die Alte"
    ],
    "tr": "eski hâlindeki kişi",
    "plural": "die Alten",
    "pattern": "wieder der / die Alte sein",
    "example": "Nach meiner Krankheit bin ich endlich wieder die Alte.",
    "id": "5e38532010d79c"
   },
   {
    "de": "aufwachen",
    "tag": "aktif",
    "tr": "uyanmak",
    "example": "Heute bin ich vor dem Wecker aufgewacht.",
    "id": "8513a9fc3ce496"
   },
   {
    "de": "außerhalb",
    "tag": "aktif",
    "cue": "+ G.",
    "tr": "dışında",
    "pattern": "außerhalb + Genitiv",
    "example": "Meine Eltern wohnen außerhalb der Stadt.",
    "id": "8b684fb3d02f16"
   },
   {
    "de": "frisch",
    "tag": "konu",
    "tr": "henüz, yeni",
    "example": "Ich bin frisch verliebt.",
    "id": "795a4833b272d2"
   },
   {
    "de": "gemacht sein",
    "tag": "aktif",
    "cue": "für + A.",
    "tr": "bir şeye çok uygun olmak",
    "pattern": "für jemanden / etwas (Akkusativ) gemacht sein",
    "example": "Ich freue mich, wenn ich Klamotten finde, die wie für mich gemacht sind.",
    "id": "58d442e1480cec"
   },
   {
    "de": "innerhalb",
    "tag": "aktif",
    "cue": "+ G.",
    "tr": "içinde, içerisinde",
    "pattern": "innerhalb + Genitiv",
    "example": "Sie bekommen innerhalb einer Woche eine Antwort.",
    "id": "b052c72eded709"
   },
   {
    "de": "liebevoll",
    "tag": "aktif",
    "tr": "şefkatli, özenli",
    "example": "Meine Tante kümmert sich liebevoll um die Kinder.",
    "id": "5a282da9fa9a90"
   },
   {
    "de": "der Nachtisch",
    "tag": "konu",
    "tr": "tatlı (yemek sonrası)",
    "plural": "die Nachtische",
    "id": "a174c23f946e00"
   },
   {
    "de": "schwach",
    "tag": "aktif",
    "tr": "güçsüz, zayıf",
    "example": "Nach der Grippe fühle ich mich noch schwach.",
    "id": "d0db3e787d5cf2"
   },
   {
    "de": "die Schwiegereltern",
    "tag": "konu",
    "tr": "eşin anne ve babası",
    "plural": "die Schwiegereltern (madde zaten çoğul).",
    "id": "ac15e75dda21d0"
   },
   {
    "de": "der Sonnabend",
    "tag": "tani",
    "tr": "cumartesi",
    "plural": "die Sonnabende",
    "id": "d41307a8607db8"
   },
   {
    "de": "sich verlieben",
    "tag": "aktif",
    "cue": "in + A.",
    "tr": "âşık olmak",
    "pattern": "sich in jemanden (Akkusativ) verlieben",
    "example": "Er hat sich in eine Kollegin verliebt.",
    "id": "8cb148a2bd7ec3"
   },
   {
    "de": "verschwinden",
    "tag": "aktif",
    "tr": "kaybolmak",
    "example": "Mein Schlüssel ist plötzlich verschwunden.",
    "id": "37b2a3f896eb98"
   },
   {
    "de": "während",
    "tag": "aktif",
    "cue": "+ G.",
    "tr": "sırasında, boyunca",
    "pattern": "während + Genitiv",
    "example": "Während der Arbeit lachen mein Team und ich oft.",
    "id": "447f48b418062e"
   },
   {
    "de": "der Regentag",
    "tag": "konu",
    "tr": "yağmurlu gün",
    "plural": "die Regentage",
    "id": "7301c887953015"
   },
   {
    "de": "jetzig",
    "tag": "aktif",
    "tr": "şimdiki, mevcut",
    "example": "In meiner jetzigen Wohnung habe ich mehr Platz.",
    "id": "1f73acdc3d8180"
   },
   {
    "de": "das Klinikum",
    "tag": "tani",
    "tr": "büyük hastane, klinik merkezi",
    "plural": "die Kliniken",
    "id": "e6d21c89d0b4c6"
   },
   {
    "de": "die Krise",
    "tag": "aktif",
    "tr": "kriz",
    "plural": "die Krisen",
    "example": "In dieser Krise haben mir meine Freunde geholfen.",
    "id": "9dd4e2de47be90"
   },
   {
    "de": "lieb haben",
    "tag": "aktif",
    "tr": "sevmek, sevgi duymak",
    "pattern": "jemanden (Akkusativ) lieb haben",
    "example": "Ich habe meine kleine Schwester sehr lieb.",
    "id": "f23dd86d4013f3"
   },
   {
    "de": "das Verhältnis",
    "tag": "aktif",
    "tr": "ilişki",
    "plural": "die Verhältnisse",
    "pattern": "ein gutes Verhältnis zu jemandem (Dativ) haben",
    "example": "Ich habe ein gutes Verhältnis zu meinen Nachbarn.",
    "id": "360960e1c9078b"
   },
   {
    "de": "die Zuneigung",
    "tag": "konu",
    "tr": "sevgi, yakınlık",
    "plural": "die Zuneigungen (ünitede tekil kullanılır).",
    "id": "0762d283ad9c10"
   },
   {
    "de": "die Botschaft",
    "tag": "konu",
    "tr": "büyükelçilik",
    "plural": "die Botschaften",
    "id": "b7ea558d1e873d"
   },
   {
    "de": "das Konsulat",
    "tag": "konu",
    "tr": "konsolosluk",
    "plural": "die Konsulate",
    "id": "071e068eb0369a"
   },
   {
    "de": "der Reisepass",
    "tag": "konu",
    "tr": "pasaport",
    "plural": "die Reisepässe",
    "id": "dc72231001955e"
   },
   {
    "de": "überqueren",
    "tag": "aktif",
    "tr": "bir yerden karşıya geçmek",
    "example": "Wir überqueren die Straße an der Ampel.",
    "id": "b148fb1a505960"
   },
   {
    "de": "der Zoll",
    "tag": "konu",
    "tr": "gümrük",
    "plural": "die Zölle",
    "id": "8407c4dbfa7c2f"
   },
   {
    "de": "aufgeben",
    "tag": "aktif",
    "tr": "vazgeçmek, bırakmak",
    "example": "Auch nach dem zweiten Versuch gab sie nicht auf.",
    "id": "9e72de50cfa317"
   },
   {
    "de": "die Liebesgeschichte",
    "tag": "konu",
    "tr": "aşk hikâyesi",
    "plural": "die Liebesgeschichten",
    "id": "15bfbeeae178b2"
   },
   {
    "de": "niemals",
    "tag": "aktif",
    "tr": "asla",
    "example": "Diesen Tag werde ich niemals vergessen.",
    "id": "a8b67720d5e314"
   },
   {
    "de": "wegziehen",
    "tag": "aktif",
    "tr": "başka yere taşınmak",
    "example": "Unsere Freunde ziehen im Sommer aus Berlin weg.",
    "id": "5f49909b8bdd1e"
   },
   {
    "de": "der/die Büroangestellte",
    "tag": "konu",
    "accept": [
     "der Büroangestellte",
     "die Büroangestellte"
    ],
    "tr": "büro çalışanı",
    "plural": "die Büroangestellten",
    "id": "694e17b709928e"
   },
   {
    "de": "das Camping",
    "tag": "konu",
    "tr": "kampçılık",
    "plural": "Bu kullanımda tekil.",
    "id": "49d49d6230355b"
   },
   {
    "de": "die Espresso-Kanne",
    "tag": "tani",
    "tr": "espresso demliği",
    "plural": "die Espresso-Kannen",
    "id": "a65b95b74b33a6"
   },
   {
    "de": "der Aspekt",
    "tag": "aktif",
    "tr": "yön, boyut",
    "plural": "die Aspekte",
    "example": "Ein wichtiger Aspekt ist für mich die Arbeitszeit.",
    "id": "ec53675287d866"
   },
   {
    "de": "der Blogeintrag",
    "tag": "konu",
    "tr": "blog yazısı",
    "plural": "die Blogeinträge",
    "id": "44b302776e7b83"
   },
   {
    "de": "das Fach",
    "tag": "aktif",
    "tr": "bölme, göz",
    "plural": "die Fächer",
    "example": "Meine Tasche hat viele kleine Fächer.",
    "id": "e07b0333563c85"
   },
   {
    "de": "gucken",
    "tag": "aktif",
    "tr": "bakmak (günlük dil)",
    "example": "Guck mal, da kommt unser Bus!",
    "id": "964ff5a12cc4b0"
   },
   {
    "de": "jahrelang",
    "tag": "aktif",
    "tr": "yıllarca",
    "example": "Sie hat jahrelang im Ausland gelebt.",
    "id": "d0fd2418328cb4"
   },
   {
    "de": "der Lehrling",
    "tag": "konu",
    "tr": "çırak",
    "plural": "die Lehrlinge",
    "id": "15e9a4939adafb"
   },
   {
    "de": "die Mark",
    "tag": "tani",
    "tr": "mark (eski Alman para birimi)",
    "plural": "die Mark",
    "example": "Vor dem Euro war die Deutsche Mark die Währung in Deutschland.",
    "id": "859a799621ec94"
   },
   {
    "de": "der Pfennig",
    "tag": "tani",
    "tr": "fenik (markın yüzde biri)",
    "plural": "die Pfennige",
    "example": "Eine Deutsche Mark hatte hundert Pfennig.",
    "id": "8c93ca87a019de"
   },
   {
    "de": "relativ",
    "tag": "aktif",
    "tr": "nispeten",
    "example": "Der neue Kurs ist relativ günstig.",
    "id": "f0df2395d0726d"
   },
   {
    "de": "veröffentlichen",
    "tag": "konu",
    "tr": "yayımlamak",
    "id": "5d80979afc7f58"
   },
   {
    "de": "der Baustein",
    "tag": "konu",
    "tr": "yapı taşı, temel parça",
    "plural": "die Bausteine",
    "id": "a84fc4dd2db5bd"
   },
   {
    "de": "das Muster",
    "tag": "konu",
    "tr": "örüntü, örnek model",
    "plural": "die Muster",
    "id": "c09b26dee0c5b4"
   },
   {
    "de": "die Struktur",
    "tag": "konu",
    "tr": "yapı",
    "plural": "die Strukturen",
    "id": "c21c4dd6c49082"
   },
   {
    "de": "die Tempusform",
    "tag": "tani",
    "tr": "fiilin zaman biçimi",
    "plural": "die Tempusformen",
    "id": "0b9c642eff78aa"
   },
   {
    "de": "aussuchen",
    "tag": "aktif",
    "tr": "seçmek",
    "example": "Such dir einen Platz am Fenster aus.",
    "id": "d79a49ca44cca0"
   },
   {
    "de": "nachher",
    "tag": "aktif",
    "tr": "sonra, birazdan",
    "example": "Ich rufe dich nachher an.",
    "id": "0131196fb3609a"
   },
   {
    "de": "begrüßen",
    "tag": "aktif",
    "tr": "selamlamak, karşılamak",
    "example": "Die Lehrerin begrüßt die neuen Schüler.",
    "id": "f176e03b660b98"
   },
   {
    "de": "das Benehmen",
    "tag": "konu",
    "tr": "görgü, davranış biçimi",
    "plural": "Bu kullanımda tekil.",
    "id": "16da43140494d3"
   },
   {
    "de": "anwesend",
    "tag": "aktif",
    "tr": "hazır bulunan",
    "example": "Beim Gespräch waren beide Eltern anwesend.",
    "id": "433be7e649780c"
   },
   {
    "de": "aufhalten",
    "tag": "aktif",
    "tr": "açık tutmak (kapıyı)",
    "pattern": "jemandem (Dativ) die Tür aufhalten",
    "example": "Es ist höflich, anderen Menschen die Tür aufzuhalten.",
    "id": "c47e4ad7cee40d"
   },
   {
    "de": "die Begrüßung",
    "tag": "aktif",
    "tr": "selamlama",
    "plural": "die Begrüßungen",
    "example": "Zur Begrüßung gab sie mir die Hand.",
    "id": "60242115a52905"
   },
   {
    "de": "das Benimmbuch",
    "tag": "tani",
    "tr": "görgü kuralları kitabı",
    "plural": "die Benimmbücher",
    "id": "f37fceb52e198b"
   },
   {
    "de": "die Beziehung",
    "tag": "aktif",
    "tr": "ilişki",
    "plural": "die Beziehungen",
    "example": "Vertrauen ist für mich in einer Beziehung wichtig.",
    "id": "10f22012667751"
   },
   {
    "de": "beziehungsweise",
    "tag": "aktif",
    "accept": [
     "bzw."
    ],
    "tr": "veya daha doğrusu, sırasıyla",
    "example": "Meine Brüder sind zwölf beziehungsweise fünfzehn Jahre alt.",
    "id": "15919c2a4ac1fd"
   },
   {
    "de": "duzen",
    "tag": "konu",
    "tr": "sen diye hitap etmek",
    "pattern": "jemanden (Akkusativ) duzen",
    "id": "db9849bf8b4e28"
   },
   {
    "de": "der Gastgeber",
    "tag": "konu",
    "tr": "ev sahibi (erkek)",
    "plural": "die Gastgeber",
    "id": "39ed5bceebdba4"
   },
   {
    "de": "die Gastgeberin",
    "tag": "konu",
    "tr": "ev sahibi (kadın)",
    "plural": "die Gastgeberinnen",
    "id": "904909b3b55b0b"
   },
   {
    "de": "die Geschäftsfrau",
    "tag": "konu",
    "tr": "iş kadını",
    "plural": "die Geschäftsfrauen",
    "id": "1ea7bc9195f8ab"
   },
   {
    "de": "der Geschäftsmann",
    "tag": "konu",
    "tr": "iş insanı (erkek)",
    "plural": "die Geschäftsmänner",
    "id": "17b0875e8bdb9f"
   },
   {
    "de": "die Gewohnheit",
    "tag": "aktif",
    "tr": "alışkanlık",
    "plural": "die Gewohnheiten",
    "example": "Vor dem Schlafen zu lesen ist eine alte Gewohnheit von mir.",
    "id": "ded0e65b35d94b"
   },
   {
    "de": "hierarchisch",
    "tag": "tani",
    "tr": "hiyerarşik",
    "id": "5c65f28aca5b16"
   },
   {
    "de": "ignorieren",
    "tag": "aktif",
    "tr": "görmezden gelmek",
    "example": "Bitte ignoriere die Warnung nicht.",
    "id": "0d1197b93f4f2c"
   },
   {
    "de": "klagen",
    "tag": "aktif",
    "tr": "yakınmak",
    "pattern": "über etwas (Akkusativ) klagen",
    "example": "Viele Fahrgäste klagen über die Verspätungen.",
    "id": "99f7e21cb9e4a0"
   },
   {
    "de": "der Kuss",
    "tag": "konu",
    "tr": "öpücük",
    "plural": "die Küsse",
    "id": "7b7562fee50ed0"
   },
   {
    "de": "der Lift",
    "tag": "aktif",
    "tr": "asansör",
    "plural": "die Lifte",
    "example": "Mit dem Kinderwagen nehme ich lieber den Lift.",
    "id": "6cbd667ef5c02f"
   },
   {
    "de": "niesen",
    "tag": "konu",
    "tr": "hapşırmak",
    "id": "d6bd5729d45193"
   },
   {
    "de": "das Personal",
    "tag": "aktif",
    "tr": "personel",
    "plural": "Bu kullanımda tekil.",
    "example": "Das Personal an der Rezeption war sehr freundlich.",
    "id": "b74cb77b89245b"
   },
   {
    "de": "die Reihe",
    "tag": "aktif",
    "tr": "sıra",
    "plural": "die Reihen",
    "pattern": "der Reihe nach",
    "example": "Bitte erzählt der Reihe nach, was passiert ist.",
    "id": "1dfaf1a00bdcdc"
   },
   {
    "de": "siezen",
    "tag": "konu",
    "tr": "siz diye hitap etmek",
    "pattern": "jemanden (Akkusativ) siezen",
    "id": "f4b30051f49589"
   },
   {
    "de": "theoretisch",
    "tag": "aktif",
    "tr": "teorik olarak",
    "example": "Theoretisch kann ich morgen früher anfangen.",
    "id": "9cc63a70975e0c"
   },
   {
    "de": "üblich",
    "tag": "aktif",
    "tr": "alışılagelmiş",
    "example": "Bei uns ist es üblich, sich die Hand zu geben.",
    "id": "01377b954a564b"
   },
   {
    "de": "umarmen",
    "tag": "aktif",
    "tr": "sarılmak",
    "example": "Zur Begrüßung umarmte sie ihre Freundin.",
    "id": "7855733731308e"
   },
   {
    "de": "umgekehrt",
    "tag": "aktif",
    "tr": "tersine",
    "example": "Ich bringe dich heute hin, morgen machen wir es umgekehrt.",
    "id": "e65c2b2f5548ae"
   },
   {
    "de": "unsicher",
    "tag": "aktif",
    "tr": "emin olmayan, güvensiz",
    "example": "Bei der Aussprache bin ich noch unsicher.",
    "id": "3f95c0aba928b7"
   },
   {
    "de": "unter",
    "tag": "aktif",
    "cue": "+ D.",
    "tr": "arasında (bir grup içinde)",
    "pattern": "unter + Dativ (innerhalb einer Gruppe)",
    "example": "Unter Studierenden gibt es eigentlich kein Siezen mehr.",
    "id": "d39fc3f6f30215"
   },
   {
    "de": "sich verhalten",
    "tag": "aktif",
    "tr": "davranmak",
    "pattern": "sich verhalten (ich verhalte mich)",
    "example": "Wie sollte ich mich beim ersten Besuch verhalten?",
    "id": "17c0f9e667f33f"
   },
   {
    "de": "verkehrt",
    "tag": "aktif",
    "tr": "yanlış",
    "example": "Entschuldigung, hier sind Sie verkehrt.",
    "id": "3e81937103afd1"
   },
   {
    "de": "vertraut",
    "tag": "aktif",
    "tr": "tanıdık, aşina",
    "example": "Seine Stimme kommt mir vertraut vor.",
    "id": "c0b0df69ab55c4"
   },
   {
    "de": "der/die Vorgesetzte",
    "tag": "konu",
    "accept": [
     "der Vorgesetzte",
     "die Vorgesetzte"
    ],
    "tr": "amir, yönetici",
    "plural": "die Vorgesetzten",
    "id": "6412289534614d"
   },
   {
    "de": "die Wange",
    "tag": "konu",
    "tr": "yanak",
    "plural": "die Wangen",
    "id": "6375c567ce0269"
   },
   {
    "de": "die Vokaländerung",
    "tag": "tani",
    "tr": "ünlü değişimi",
    "plural": "die Vokaländerungen",
    "id": "28e5f8054faa28"
   },
   {
    "de": "die Disziplin",
    "tag": "konu",
    "tr": "disiplin",
    "plural": "die Disziplinen (ör. spor veya bilim dalları). Ünitede tekil kullanılır.",
    "id": "7c26492dd3c26e"
   },
   {
    "de": "das Visum",
    "tag": "konu",
    "tr": "vize",
    "plural": "die Visa",
    "id": "e9de9c7a9ec4b6"
   }
  ]
 },
 {
  "title": "Arbeitswelt",
  "words": [
   {
    "de": "die Akte",
    "tag": "konu",
    "tr": "dosya, evrak dosyası",
    "plural": "die Akten",
    "id": "c36e77511fa1e2"
   },
   {
    "de": "anbauen",
    "tag": "konu",
    "tr": "yetiştirmek (tarım ürünü)",
    "id": "3957cb1f11c912"
   },
   {
    "de": "der/die Angeklagte",
    "tag": "konu",
    "accept": [
     "der Angeklagte",
     "die Angeklagte"
    ],
    "tr": "sanık",
    "plural": "die Angeklagten",
    "id": "e7930807c45942"
   },
   {
    "de": "die Anlage",
    "tag": "konu",
    "tr": "tesis, düzenek",
    "plural": "die Anlagen",
    "id": "aef3229712e3ab"
   },
   {
    "de": "sich beschäftigen",
    "tag": "aktif",
    "cue": "mit + D.",
    "tr": "bir konuyla ilgilenmek",
    "pattern": "sich mit etwas (Dativ) beschäftigen",
    "example": "Im Kurs beschäftigen wir uns mit neuen Berufen.",
    "id": "9a64535ba78a47"
   },
   {
    "de": "das Einkommen",
    "tag": "aktif",
    "tr": "gelir",
    "plural": "die Einkommen",
    "example": "Mein Einkommen reicht für die Miete und den Alltag.",
    "id": "1ce510be10bfd5"
   },
   {
    "de": "der Elektroingenieur",
    "tag": "konu",
    "tr": "elektrik mühendisi (erkek)",
    "plural": "die Elektroingenieure",
    "id": "9720605403adb2"
   },
   {
    "de": "die Elektroingenieurin",
    "tag": "konu",
    "tr": "elektrik mühendisi (kadın)",
    "plural": "die Elektroingenieurinnen",
    "id": "2201dbe0aa13ee"
   },
   {
    "de": "fair",
    "tag": "aktif",
    "tr": "adil, hakkaniyetli",
    "example": "Ich finde diese Lösung fair.",
    "id": "223748b47cc611"
   },
   {
    "de": "der Fernsehsender",
    "tag": "konu",
    "tr": "televizyon kanalı",
    "plural": "die Fernsehsender",
    "id": "6dd667666c5b8c"
   },
   {
    "de": "gerecht",
    "tag": "aktif",
    "tr": "adil",
    "example": "Die Arbeit soll gerecht verteilt werden.",
    "id": "709777c73001ad"
   },
   {
    "de": "das Gericht",
    "tag": "konu",
    "tr": "mahkeme",
    "plural": "die Gerichte",
    "example": "Ich bin Anwältin und oft am Gericht.",
    "id": "e11b068e9abae3"
   },
   {
    "de": "die Gerichtsverhandlung",
    "tag": "tani",
    "tr": "duruşma",
    "plural": "die Gerichtsverhandlungen",
    "id": "0eb896d0bb6136"
   },
   {
    "de": "herstellen",
    "tag": "aktif",
    "tr": "üretmek",
    "example": "Die Firma stellt Möbel aus Holz her.",
    "id": "cfef757ebed2af"
   },
   {
    "de": "die Industrie",
    "tag": "konu",
    "tr": "sanayi",
    "plural": "die Industrien",
    "id": "09892572c6beec"
   },
   {
    "de": "die Landwirtschaft",
    "tag": "konu",
    "tr": "tarım",
    "plural": "die Landwirtschaften (ünitede tekil kullanılır).",
    "id": "b6a7f4f853332a"
   },
   {
    "de": "die Menschenkenntnis",
    "tag": "konu",
    "tr": "insanları tanıma becerisi",
    "plural": "Bu kullanımda tekil.",
    "id": "de8b11b3770e78"
   },
   {
    "de": "die Öffentlichkeit",
    "tag": "aktif",
    "tr": "kamuoyu, halk",
    "plural": "die Öffentlichkeiten (ünitede tekil kullanılır).",
    "example": "Die Öffentlichkeit wurde über den Plan informiert.",
    "id": "40298cdeecc511"
   },
   {
    "de": "die Partei",
    "tag": "konu",
    "tr": "siyasi parti",
    "plural": "die Parteien",
    "id": "d149000f671a1e"
   },
   {
    "de": "der Rechtsanwalt",
    "tag": "konu",
    "tr": "avukat (erkek)",
    "plural": "die Rechtsanwälte",
    "id": "94639ff27aca0e"
   },
   {
    "de": "die Rechtsanwältin",
    "tag": "konu",
    "tr": "avukat (kadın)",
    "plural": "die Rechtsanwältinnen",
    "id": "3fbd6afdefb22a"
   },
   {
    "de": "die Reportage",
    "tag": "konu",
    "tr": "röportaj, haber dosyası",
    "plural": "die Reportagen",
    "id": "ac76e7b826c755"
   },
   {
    "de": "der Reporter",
    "tag": "konu",
    "tr": "muhabir (erkek)",
    "plural": "die Reporter",
    "id": "2ce1c8d74fac04"
   },
   {
    "de": "die Reporterin",
    "tag": "konu",
    "tr": "muhabir (kadın)",
    "plural": "die Reporterinnen",
    "id": "a90156e1c982a9"
   },
   {
    "de": "der Richter",
    "tag": "konu",
    "tr": "hâkim (erkek)",
    "plural": "die Richter",
    "id": "b687b8d919d909"
   },
   {
    "de": "die Richterin",
    "tag": "konu",
    "tr": "hâkim (kadın)",
    "plural": "die Richterinnen",
    "id": "b3b2a258799f2f"
   },
   {
    "de": "der Schreiner",
    "tag": "konu",
    "tr": "marangoz (erkek)",
    "plural": "die Schreiner",
    "id": "b4d2cf18acfc8a"
   },
   {
    "de": "die Schreinerin",
    "tag": "konu",
    "tr": "marangoz (kadın)",
    "plural": "die Schreinerinnen",
    "id": "968a64010c3f9e"
   },
   {
    "de": "der Spezialist",
    "tag": "konu",
    "tr": "uzman (erkek)",
    "plural": "die Spezialisten",
    "id": "9c02750f9b961b"
   },
   {
    "de": "die Spezialistin",
    "tag": "konu",
    "tr": "uzman (kadın)",
    "plural": "die Spezialistinnen",
    "id": "0965bdb42c7300"
   },
   {
    "de": "das Urteil",
    "tag": "konu",
    "tr": "hüküm, mahkeme kararı",
    "plural": "die Urteile",
    "id": "22c478558b5325"
   },
   {
    "de": "das Verbrechen",
    "tag": "konu",
    "tr": "suç",
    "plural": "die Verbrechen",
    "id": "fa16bc83fea7e9"
   },
   {
    "de": "die Analyse",
    "tag": "aktif",
    "tr": "analiz, inceleme",
    "plural": "die Analysen",
    "example": "Die Analyse zeigt, warum die Kosten gestiegen sind.",
    "id": "71c0739fa9b275"
   },
   {
    "de": "austragen",
    "tag": "konu",
    "tr": "dağıtmak (postayı)",
    "pattern": "Post / Zeitungen austragen",
    "example": "Post austragen",
    "id": "7c9d71c3d2cfb0"
   },
   {
    "de": "der Briefträger",
    "tag": "konu",
    "tr": "postacı (erkek)",
    "plural": "die Briefträger",
    "id": "b507abad9f92fa"
   },
   {
    "de": "die Briefträgerin",
    "tag": "konu",
    "tr": "postacı (kadın)",
    "plural": "die Briefträgerinnen",
    "id": "211a25b34494cf"
   },
   {
    "de": "der Chemiker",
    "tag": "konu",
    "tr": "kimyager (erkek)",
    "plural": "die Chemiker",
    "id": "8de44f0bbfa057"
   },
   {
    "de": "die Chemikerin",
    "tag": "konu",
    "tr": "kimyager (kadın)",
    "plural": "die Chemikerinnen",
    "id": "25c84407a6ee4b"
   },
   {
    "de": "die Elektronik",
    "tag": "konu",
    "tr": "elektronik",
    "plural": "die Elektroniken (elektronik devreler veya sistemler). Ünitede tekil kullanılır.",
    "id": "f5f5c1434d708a"
   },
   {
    "de": "exakt",
    "tag": "aktif",
    "tr": "tam, eksiksiz",
    "example": "Die Fahrt dauert exakt eine Stunde.",
    "id": "24261439714a57"
   },
   {
    "de": "geregelt",
    "tag": "aktif",
    "tr": "düzenli, kurallara bağlanmış",
    "example": "In meinem neuen Job habe ich geregelte Arbeitszeiten.",
    "id": "594416b032190c"
   },
   {
    "de": "der Mechatroniker",
    "tag": "konu",
    "tr": "mekatronik teknisyeni (erkek)",
    "plural": "die Mechatroniker",
    "id": "63ccc0369116a3"
   },
   {
    "de": "die Mechatronikerin",
    "tag": "konu",
    "tr": "mekatronik teknisyeni (kadın)",
    "plural": "die Mechatronikerinnen",
    "id": "92097b0d768e74"
   },
   {
    "de": "das Metall",
    "tag": "konu",
    "tr": "metal",
    "plural": "die Metalle",
    "id": "523844ab7512de"
   },
   {
    "de": "zustellen",
    "tag": "konu",
    "tr": "teslim etmek",
    "id": "54d1691e89f02a"
   },
   {
    "de": "ursprünglich",
    "tag": "aktif",
    "tr": "başlangıçta, aslında",
    "example": "Ursprünglich wollte ich Lehrerin werden.",
    "id": "14a408f9fa5f0f"
   },
   {
    "de": "der Augenblick",
    "tag": "aktif",
    "tr": "an",
    "plural": "die Augenblicke",
    "example": "Haben Sie einen Augenblick Zeit?",
    "id": "1b0e14731abb2e"
   },
   {
    "de": "daran",
    "tag": "aktif",
    "tr": "ona, onu (an edatıyla)",
    "example": "Denk bitte daran, die Tür abzuschließen.",
    "id": "7920b50473f4da"
   },
   {
    "de": "die Entwicklung",
    "tag": "aktif",
    "tr": "gelişim, gelişme",
    "plural": "die Entwicklungen",
    "example": "Wir beobachten die Entwicklung der Preise.",
    "id": "0c6230ddab45da"
   },
   {
    "de": "ernst nehmen",
    "tag": "aktif",
    "tr": "ciddiye almak",
    "pattern": "jemanden / etwas ernst nehmen",
    "example": "Die Chefin nimmt unsere Vorschläge ernst.",
    "id": "05950b742a4056"
   },
   {
    "de": "aushalten",
    "tag": "aktif",
    "tr": "dayanmak, katlanmak",
    "example": "Ich halte den Lärm kaum noch aus.",
    "id": "c1e077ac224b2f"
   },
   {
    "de": "der Wunschberuf",
    "tag": "konu",
    "tr": "hayal edilen meslek",
    "plural": "die Wunschberufe",
    "id": "49d55f44946e51"
   },
   {
    "de": "die Konjunktivform",
    "tag": "tani",
    "tr": "Konjunktiv kipi biçimi",
    "plural": "die Konjunktivformen",
    "id": "f8eee46b14adc6"
   },
   {
    "de": "der Bedingungssatz",
    "tag": "tani",
    "tr": "koşul cümlesi",
    "plural": "die Bedingungssätze",
    "id": "e81e64a5fb0c75"
   },
   {
    "de": "freinehmen",
    "tag": "aktif",
    "tr": "izin almak",
    "pattern": "sich (Dativ) einen Tag freinehmen",
    "example": "Für den Umzug nehme ich mir einen Tag frei.",
    "id": "680a3cdd6d719e"
   },
   {
    "de": "irreal",
    "tag": "tani",
    "tr": "gerçek dışı",
    "id": "2182510cea303b"
   },
   {
    "de": "das Besteck",
    "tag": "konu",
    "tr": "çatal bıçak takımı",
    "plural": "die Bestecke",
    "id": "fe58a06e9e1a15"
   },
   {
    "de": "die Bürste",
    "tag": "konu",
    "tr": "fırça",
    "plural": "die Bürsten",
    "id": "ce4221a4ad962f"
   },
   {
    "de": "färben",
    "tag": "konu",
    "tr": "boyamak (saç vb.)",
    "id": "7a12c20d60a75e"
   },
   {
    "de": "föhnen",
    "tag": "konu",
    "tr": "saç kurutma makinesiyle kurutmak",
    "id": "e688299660e0f0"
   },
   {
    "de": "die Gaststätte",
    "tag": "konu",
    "tr": "lokanta",
    "plural": "die Gaststätten",
    "id": "d31ae74c2b6928"
   },
   {
    "de": "der Hammer",
    "tag": "konu",
    "tr": "çekiç",
    "plural": "die Hämmer",
    "id": "defa2e1bb90286"
   },
   {
    "de": "der Imbiss",
    "tag": "konu",
    "tr": "büfe, atıştırmalık",
    "plural": "die Imbisse",
    "id": "ff7fa5d65bf051"
   },
   {
    "de": "der Kamm",
    "tag": "konu",
    "tr": "tarak",
    "plural": "die Kämme",
    "id": "9fe403c3c8ad27"
   },
   {
    "de": "der Karton",
    "tag": "aktif",
    "tr": "karton kutu",
    "plural": "die Kartons",
    "example": "Die Bücher passen in diesen Karton.",
    "id": "1f0da1889cd2df"
   },
   {
    "de": "der Rechner",
    "tag": "konu",
    "tr": "bilgisayar",
    "plural": "die Rechner",
    "id": "9bb0a6512e1e55"
   },
   {
    "de": "die Schere",
    "tag": "aktif",
    "tr": "makas",
    "plural": "die Scheren",
    "example": "Hast du eine Schere für mich?",
    "id": "dedb22f40ed2ad"
   },
   {
    "de": "der Umschlag",
    "tag": "aktif",
    "tr": "zarf",
    "plural": "die Umschläge",
    "example": "Bitte stecken Sie das Formular in den Umschlag.",
    "id": "4ff063a9e43660"
   },
   {
    "de": "sich irren",
    "tag": "aktif",
    "cue": "in + D.",
    "tr": "yanılmak",
    "pattern": "sich in jemandem / etwas (Dativ) irren",
    "example": "Ich habe mich im Datum geirrt.",
    "id": "74eb1baaaac3a5"
   },
   {
    "de": "schütten",
    "tag": "aktif",
    "tr": "dökmek",
    "example": "Peinlich, heute habe ich einem Kollegen aus Versehen Kaffee über das Hemd geschüttet.",
    "id": "c82596f9ca403d"
   },
   {
    "de": "das Versehen",
    "tag": "aktif",
    "tr": "dalgınlıkla yapılan hata",
    "plural": "die Versehen",
    "pattern": "aus Versehen",
    "example": "Ich habe aus Versehen die falsche Nummer gewählt.",
    "id": "fcdf7ab2b434da"
   },
   {
    "de": "verwechseln",
    "tag": "aktif",
    "tr": "karıştırmak",
    "pattern": "jemanden / etwas mit jemandem / etwas (Dativ) verwechseln",
    "example": "Ich habe die beiden Termine verwechselt.",
    "id": "2aaf0bbbe7cd97"
   },
   {
    "de": "zusammensitzen",
    "tag": "aktif",
    "tr": "birlikte oturmak",
    "example": "Nach der Arbeit sitzen wir manchmal noch zusammen.",
    "id": "b8d1159a6ec3e9"
   },
   {
    "de": "die Absicht",
    "tag": "aktif",
    "tr": "niyet",
    "plural": "die Absichten",
    "example": "Es war nicht meine Absicht, dich zu stören.",
    "id": "206e17dfef3414"
   },
   {
    "de": "schrecklich",
    "tag": "aktif",
    "tr": "çok, fena hâlde",
    "example": "Es tut mir schrecklich leid!",
    "id": "09ecf21fd486ee"
   },
   {
    "de": "verzeihen",
    "tag": "aktif",
    "tr": "affetmek",
    "pattern": "jemandem (Dativ) etwas verzeihen",
    "example": "Bitte verzeih mir die Verspätung.",
    "id": "0be3ad1ae61929"
   },
   {
    "de": "kürzlich",
    "tag": "aktif",
    "tr": "kısa süre önce",
    "example": "Ich bin erst kürzlich hierhergezogen.",
    "id": "1b3610e6ecae89"
   },
   {
    "de": "unfreundlich",
    "tag": "aktif",
    "tr": "kaba, soğuk davranan",
    "example": "Die Antwort am Telefon war unfreundlich.",
    "id": "e7bd01430bbdd2"
   },
   {
    "de": "die Variante",
    "tag": "aktif",
    "tr": "seçenek, farklı biçim",
    "plural": "die Varianten",
    "example": "Die zweite Variante gefällt mir besser.",
    "id": "b15994eb19b23b"
   },
   {
    "de": "abschreiben",
    "tag": "aktif",
    "tr": "bakarak yazmak, kopyalamak",
    "example": "Bitte schreib die Adresse von der Tafel ab.",
    "id": "0a914df08e0891"
   },
   {
    "de": "der Anhang",
    "tag": "aktif",
    "tr": "e-posta eki",
    "plural": "die Anhänge",
    "example": "Im Anhang finden Sie meinen Lebenslauf.",
    "id": "8a7a2c32acc88e"
   },
   {
    "de": "ankommen",
    "tag": "aktif",
    "cue": "auf + A.",
    "tr": "önemli olmak, bir şeye bağlı olmak",
    "pattern": "es kommt auf jemanden / etwas (Akkusativ) an",
    "example": "Bei dieser Arbeit kommt es auf Genauigkeit an.",
    "id": "1db240a1f92494"
   },
   {
    "de": "aussagekräftig",
    "tag": "konu",
    "tr": "bilgi verici, etkili",
    "id": "5fe648efb7bf74"
   },
   {
    "de": "die Bescheinigung",
    "tag": "aktif",
    "tr": "belge",
    "plural": "die Bescheinigungen",
    "example": "Für die Anmeldung brauche ich eine Bescheinigung.",
    "id": "9533e41009522f"
   },
   {
    "de": "das Bewerbungsfoto",
    "tag": "konu",
    "tr": "iş başvurusu fotoğrafı",
    "plural": "die Bewerbungsfotos",
    "id": "9439d45af91216"
   },
   {
    "de": "das Bewerbungsportal",
    "tag": "konu",
    "tr": "iş başvurusu portalı",
    "plural": "die Bewerbungsportale",
    "id": "16450834a8805e"
   },
   {
    "de": "das Bewerbungsschreiben",
    "tag": "konu",
    "tr": "iş başvuru mektubu",
    "plural": "die Bewerbungsschreiben",
    "id": "e871000b9e7c98"
   },
   {
    "de": "das Bewerbungstraining",
    "tag": "konu",
    "tr": "iş başvurusuna hazırlık eğitimi",
    "plural": "die Bewerbungstrainings",
    "id": "0ab087c19ad055"
   },
   {
    "de": "darum",
    "tag": "aktif",
    "tr": "onunla, o işle (sich darum kümmern)",
    "pattern": "sich um jemanden / etwas (Akkusativ) kümmern",
    "example": "Könntest du dich darum kümmern, dass unser Kunde pünktlich zum Flughafen kommt?",
    "id": "d07e5cbb3f06dd"
   },
   {
    "de": "der Download",
    "tag": "aktif",
    "tr": "dosya indirme",
    "plural": "die Downloads",
    "example": "Der Download dauert nur eine Minute.",
    "id": "057f26efcd6600"
   },
   {
    "de": "sich eignen",
    "tag": "aktif",
    "cue": "für + A.",
    "tr": "uygun olmak",
    "pattern": "sich für etwas (Akkusativ) eignen",
    "example": "Der Kurs eignet sich für Anfänger.",
    "id": "08d92d6bc4b9c9"
   },
   {
    "de": "enthalten",
    "tag": "aktif",
    "tr": "içermek",
    "example": "Das Schreiben enthält alle wichtigen Angaben.",
    "id": "94d6625ec5c3d7"
   },
   {
    "de": "sich erkundigen",
    "tag": "aktif",
    "cue": "nach + D.",
    "tr": "bilgi almak, sormak",
    "pattern": "sich bei jemandem (Dativ) nach etwas (Dativ) erkundigen",
    "example": "Ich möchte mich nach den Kurszeiten erkundigen.",
    "id": "20f071ce679b11"
   },
   {
    "de": "die Fortbildung",
    "tag": "konu",
    "tr": "meslek içi eğitim",
    "plural": "die Fortbildungen",
    "id": "1ae4ee70ec6832"
   },
   {
    "de": "frühere",
    "tag": "aktif",
    "tr": "önceki, eski",
    "example": "Meine frühere Kollegin arbeitet jetzt in Hamburg.",
    "id": "8677d7374345f2"
   },
   {
    "de": "die Geduld",
    "tag": "aktif",
    "tr": "sabır",
    "plural": "Bu kullanımda tekil.",
    "example": "Vielen Dank für Ihre Geduld.",
    "id": "cddbd34d4ead35"
   },
   {
    "de": "die Institution",
    "tag": "konu",
    "tr": "kurum",
    "plural": "die Institutionen",
    "id": "08fd704a8b535f"
   },
   {
    "de": "jedoch",
    "tag": "aktif",
    "tr": "ancak, fakat",
    "example": "Die Stelle gefällt mir, der Arbeitsweg ist jedoch lang.",
    "id": "26932c40a614e3"
   },
   {
    "de": "die Jobsuche",
    "tag": "konu",
    "tr": "iş arama",
    "plural": "die Jobsuchen",
    "id": "53a313d148826b"
   },
   {
    "de": "der Lebenslauf",
    "tag": "konu",
    "tr": "özgeçmiş",
    "plural": "die Lebensläufe",
    "id": "86a4e3baa7e278"
   },
   {
    "de": "mitschicken",
    "tag": "aktif",
    "tr": "birlikte göndermek",
    "pattern": "etwas mitschicken (ich schicke … mit)",
    "example": "Soll ich eine Kopie meines Ausweises mitschicken?",
    "id": "055527bddd34a6"
   },
   {
    "de": "das PDF-Dokument",
    "tag": "konu",
    "tr": "PDF belgesi",
    "plural": "die PDF-Dokumente",
    "id": "cc4612ad4d98f7"
   },
   {
    "de": "die Personalabteilung",
    "tag": "konu",
    "tr": "insan kaynakları bölümü",
    "plural": "die Personalabteilungen",
    "id": "5a1dbaf8a60bbf"
   },
   {
    "de": "der Personalchef",
    "tag": "konu",
    "tr": "insan kaynakları müdürü (erkek)",
    "plural": "die Personalchefs",
    "id": "6c8f419ed0b3cb"
   },
   {
    "de": "die Personalchefin",
    "tag": "konu",
    "tr": "insan kaynakları müdürü (kadın)",
    "plural": "die Personalchefinnen",
    "id": "75b203b9134d12"
   },
   {
    "de": "die Personalien",
    "tag": "konu",
    "tr": "kimlik bilgileri",
    "plural": "die Personalien (madde zaten çoğul).",
    "id": "056de368084746"
   },
   {
    "de": "der Profi",
    "tag": "aktif",
    "tr": "profesyonel, usta",
    "plural": "die Profis",
    "example": "Bei solchen Reparaturen ist mein Bruder ein Profi.",
    "id": "5e75566f8aa642"
   },
   {
    "de": "der Ratgeber",
    "tag": "konu",
    "tr": "rehber, danışma kitabı",
    "plural": "die Ratgeber",
    "id": "3620df5fd88d69"
   },
   {
    "de": "relevant",
    "tag": "aktif",
    "tr": "ilgili, önem taşıyan",
    "example": "Welche Erfahrungen sind für diese Stelle relevant?",
    "id": "86a748db1749c9"
   },
   {
    "de": "sämtlich",
    "tag": "aktif",
    "tr": "tüm, bütün",
    "example": "Bitte bringen Sie sämtliche Unterlagen mit.",
    "id": "5863cedd8947a0"
   },
   {
    "de": "selbstverständlich",
    "tag": "aktif",
    "tr": "elbette, doğal olarak",
    "example": "Selbstverständlich können Sie den Termin verschieben.",
    "id": "6526989547d547"
   },
   {
    "de": "seriös",
    "tag": "aktif",
    "tr": "güvenilir, ciddi",
    "example": "Die Firma macht einen seriösen Eindruck.",
    "id": "8222865a53a953"
   },
   {
    "de": "der Stand",
    "tag": "aktif",
    "tr": "mevcut durum, gelinen aşama",
    "plural": "die Stände (ör. satış tezgâhları). Ünitede tekil kullanılır.",
    "pattern": "nach dem Stand der Dinge fragen",
    "example": "Der Chef fragt mich oft nach dem Stand der Dinge in meinem Projekt.",
    "id": "df874e3d5dbc0c"
   },
   {
    "de": "die Voraussetzung",
    "tag": "aktif",
    "tr": "ön koşul",
    "plural": "die Voraussetzungen",
    "example": "Ein Führerschein ist Voraussetzung für die Stelle.",
    "id": "5542bfdd800ef6"
   },
   {
    "de": "die Vorlage",
    "tag": "aktif",
    "tr": "şablon, örnek belge",
    "plural": "die Vorlagen",
    "example": "Für den Brief nutze ich eine Vorlage.",
    "id": "1cf593c96d1429"
   },
   {
    "de": "zukünftig",
    "tag": "aktif",
    "tr": "gelecekte",
    "example": "Zukünftig möchte ich näher an meinem Arbeitsplatz wohnen.",
    "id": "9619eaf4b14e7f"
   },
   {
    "de": "der Zweck",
    "tag": "aktif",
    "tr": "amaç",
    "plural": "die Zwecke",
    "example": "Welchen Zweck hat dieses Formular?",
    "id": "4cae96c010b44f"
   },
   {
    "de": "darüber",
    "tag": "aktif",
    "tr": "bunun hakkında",
    "example": "Darüber möchte ich mit Ihnen sprechen.",
    "id": "baa28c2adc02be"
   },
   {
    "de": "das Pronominaladverb",
    "tag": "tani",
    "tr": "zamir zarfı (ör. darüber)",
    "plural": "die Pronominaladverbien",
    "id": "04659a40190a7d"
   },
   {
    "de": "befriedigend",
    "tag": "konu",
    "tr": "tatmin edici, orta düzeyde",
    "id": "f1091a0e73ed08"
   },
   {
    "de": "sich beziehen",
    "tag": "aktif",
    "cue": "auf + A.",
    "tr": "atıfta bulunmak",
    "pattern": "sich auf jemanden / etwas (Akkusativ) beziehen",
    "example": "Meine Frage bezieht sich auf Ihre Anzeige.",
    "id": "3c0c00411b4035"
   },
   {
    "de": "danach",
    "tag": "aktif",
    "tr": "onun hakkında (nach edatıyla)",
    "pattern": "sich nach etwas (Dativ) erkundigen",
    "example": "Die freie Stelle? Ja, Frau Markovic hat sich danach erkundigt.",
    "id": "c3ff4560d29a2e"
   },
   {
    "de": "der Arbeitnehmer",
    "tag": "konu",
    "tr": "ücretli çalışan (erkek)",
    "plural": "die Arbeitnehmer",
    "id": "ada89b5adde5c1"
   },
   {
    "de": "die Arbeitnehmerin",
    "tag": "konu",
    "tr": "ücretli çalışan (kadın)",
    "plural": "die Arbeitnehmerinnen",
    "id": "500a0a1ccfc957"
   },
   {
    "de": "der Eindruck",
    "tag": "aktif",
    "tr": "izlenim",
    "plural": "die Eindrücke",
    "pattern": "einen Eindruck auf jemanden (Akkusativ) machen",
    "example": "Mach einen guten Eindruck auf den Arbeitgeber.",
    "id": "872e35969717ef"
   },
   {
    "de": "kleinmachen",
    "tag": "tani",
    "tr": "küçümsemek, değersiz göstermek",
    "id": "5d257e6f4ed40b"
   },
   {
    "de": "überzeugen",
    "tag": "aktif",
    "cue": "von + D.",
    "tr": "ikna etmek",
    "pattern": "jemanden von etwas (Dativ) überzeugen",
    "example": "Ich konnte das Team von meinem Vorschlag überzeugen.",
    "id": "89cd283e077c0e"
   },
   {
    "de": "qualifiziert",
    "tag": "konu",
    "tr": "nitelikli",
    "id": "0f9cd93cdcc421"
   },
   {
    "de": "die Absprache",
    "tag": "aktif",
    "tr": "anlaşma, önceden kararlaştırma",
    "plural": "die Absprachen",
    "example": "Nach Absprache kann ich auch samstags arbeiten.",
    "id": "dcfd1bbb385542"
   },
   {
    "de": "gesucht",
    "tag": "aktif",
    "tr": "aranan",
    "example": "Erfahrene Pflegekräfte sind hier sehr gesucht.",
    "id": "78cab9bd65455f"
   },
   {
    "de": "das Inserat",
    "tag": "konu",
    "tr": "ilan",
    "plural": "die Inserate",
    "id": "c6c08ea0367988"
   },
   {
    "de": "kommunikativ",
    "tag": "konu",
    "tr": "iletişime açık",
    "id": "7acdae5ef15049"
   },
   {
    "de": "der Nachtportier",
    "tag": "tani",
    "tr": "gece resepsiyon görevlisi",
    "plural": "die Nachtportiers / die Nachtportiere",
    "id": "99e201e68b9f31"
   },
   {
    "de": "der Stundenlohn",
    "tag": "konu",
    "tr": "saatlik ücret",
    "plural": "die Stundenlöhne",
    "id": "cace96ead5a105"
   },
   {
    "de": "der Teilzeitjob",
    "tag": "konu",
    "tr": "yarı zamanlı iş",
    "plural": "die Teilzeitjobs",
    "id": "76c68f82037e8c"
   },
   {
    "de": "das Vergnügen",
    "tag": "aktif",
    "tr": "keyif, zevk",
    "plural": "die Vergnügen",
    "example": "Die Zusammenarbeit war mir ein Vergnügen.",
    "id": "496dfc7f91f611"
   },
   {
    "de": "die Zeiteinteilung",
    "tag": "konu",
    "tr": "zamanı planlama",
    "plural": "die Zeiteinteilungen",
    "id": "8f70eb69f8e327"
   },
   {
    "de": "der Bereich",
    "tag": "aktif",
    "tr": "alan, bölüm",
    "plural": "die Bereiche",
    "example": "In welchem Bereich möchten Sie arbeiten?",
    "id": "3e856e3c436a81"
   },
   {
    "de": "die Bewerbungsunterlagen",
    "tag": "konu",
    "tr": "iş başvurusu belgeleri",
    "plural": "die Bewerbungsunterlagen (madde zaten çoğul).",
    "id": "02ffa502c30ce4"
   },
   {
    "de": "der Interessent",
    "tag": "konu",
    "tr": "ilgilenen kişi (erkek)",
    "plural": "die Interessenten",
    "id": "ae48d98869a224"
   },
   {
    "de": "die Interessentin",
    "tag": "konu",
    "tr": "ilgilenen kişi (kadın)",
    "plural": "die Interessentinnen",
    "id": "25a59563e94a28"
   },
   {
    "de": "vorbeikommen",
    "tag": "aktif",
    "tr": "uğramak",
    "example": "Kann ich morgen mit meinen Unterlagen vorbeikommen?",
    "id": "f596b7f74e399d"
   },
   {
    "de": "absolut",
    "tag": "aktif",
    "tr": "kesinlikle, tamamen",
    "example": "Mit dem Ergebnis bin ich absolut zufrieden.",
    "id": "deb1dd69b90dff"
   },
   {
    "de": "aggressiv",
    "tag": "aktif",
    "tr": "saldırgan",
    "example": "Sein Ton wurde plötzlich aggressiv.",
    "id": "5b615a376d1cfa"
   },
   {
    "de": "die Anfahrt",
    "tag": "aktif",
    "tr": "ulaşım, oraya gidiş",
    "plural": "die Anfahrten",
    "example": "Die Anfahrt mit dem Bus dauert zwanzig Minuten.",
    "id": "1cb74cb1f55046"
   },
   {
    "de": "die Aufmerksamkeit",
    "tag": "aktif",
    "tr": "dikkat",
    "plural": "die Aufmerksamkeiten (ör. küçük hediyeler veya incelikler). Ünitede tekil kullanılır.",
    "example": "Vielen Dank für Ihre Aufmerksamkeit.",
    "id": "3362c136c46f80"
   },
   {
    "de": "die Aufregung",
    "tag": "aktif",
    "tr": "heyecan, telaş",
    "plural": "die Aufregungen (ünitede tekil kullanılır).",
    "example": "Vor dem Gespräch war meine Aufregung groß.",
    "id": "586e4d7ec63f2c"
   },
   {
    "de": "der Auftritt",
    "tag": "konu",
    "tr": "sahneye çıkış, kişinin kendini sunuşu",
    "plural": "die Auftritte",
    "id": "3861387c2c86ae"
   },
   {
    "de": "die Beurteilung",
    "tag": "konu",
    "tr": "değerlendirme",
    "plural": "die Beurteilungen",
    "id": "557c1b23505377"
   },
   {
    "de": "der Bewerber",
    "tag": "konu",
    "tr": "başvuru sahibi (erkek)",
    "plural": "die Bewerber",
    "id": "bf3d5813ab4589"
   },
   {
    "de": "die Bewerberin",
    "tag": "konu",
    "tr": "başvuru sahibi (kadın)",
    "plural": "die Bewerberinnen",
    "id": "3f75ca8692482c"
   },
   {
    "de": "die Branche",
    "tag": "konu",
    "tr": "sektör",
    "plural": "die Branchen",
    "id": "e28ef484c09312"
   },
   {
    "de": "die Einstellung",
    "tag": "konu",
    "tr": "işe alma, işe karşı tutum",
    "plural": "die Einstellungen",
    "id": "be17134ece4f73"
   },
   {
    "de": "entspannt",
    "tag": "aktif",
    "tr": "rahat, gergin olmayan",
    "example": "Nach dem Gespräch war ich wieder entspannt.",
    "id": "5ab9d5d038c57a"
   },
   {
    "de": "die Fähigkeit",
    "tag": "aktif",
    "tr": "beceri",
    "plural": "die Fähigkeiten",
    "example": "Zuhören ist in meinem Beruf eine wichtige Fähigkeit.",
    "id": "18bbb75c45eeac"
   },
   {
    "de": "der Faktor",
    "tag": "aktif",
    "tr": "etken",
    "plural": "die Faktoren",
    "example": "Bei der Jobsuche ist der Arbeitsweg ein wichtiger Faktor.",
    "id": "37d0ca5b030cbe"
   },
   {
    "de": "gesamt",
    "tag": "aktif",
    "tr": "tüm, toplam",
    "example": "Das gesamte Team hilft beim Umzug.",
    "id": "4f0e7479290e3f"
   },
   {
    "de": "heraussuchen",
    "tag": "aktif",
    "tr": "bulup seçmek",
    "example": "Ich suche dir die Telefonnummer heraus.",
    "id": "f789760a7fbf3e"
   },
   {
    "de": "konservativ",
    "tag": "konu",
    "tr": "muhafazakâr",
    "id": "1a468d60f336ab"
   },
   {
    "de": "die Körperhaltung",
    "tag": "konu",
    "tr": "beden duruşu",
    "plural": "die Körperhaltungen",
    "id": "31b41a873d2655"
   },
   {
    "de": "die Körpersprache",
    "tag": "konu",
    "tr": "beden dili",
    "plural": "die Körpersprachen (ünitede tekil kullanılır).",
    "id": "7bbc4b498eed58"
   },
   {
    "de": "lauter",
    "tag": "aktif",
    "tr": "bir duygu öylesine yoğun ki, sırf o yüzden",
    "pattern": "vor lauter + Nomen",
    "example": "Vor lauter Aufregung habe ich die Frage der Prüferin nicht verstanden.",
    "id": "eed1684a314157"
   },
   {
    "de": "locker",
    "tag": "aktif",
    "tr": "rahat, doğal",
    "example": "Beim zweiten Gespräch war die Stimmung lockerer.",
    "id": "4c0e92213add94"
   },
   {
    "de": "menschlich",
    "tag": "aktif",
    "tr": "insani",
    "example": "Fehler zu machen ist menschlich.",
    "id": "76f342a845053e"
   },
   {
    "de": "möglichst",
    "tag": "aktif",
    "tr": "mümkün olduğunca",
    "example": "Bitte antworten Sie möglichst bald.",
    "id": "a7b35fc71864d6"
   },
   {
    "de": "offen",
    "tag": "aktif",
    "tr": "açık fikirli",
    "example": "Jeder Arbeitgeber freut sich über offene und engagierte Mitarbeiter.",
    "id": "83ec0cf3750758"
   },
   {
    "de": "optimistisch",
    "tag": "aktif",
    "tr": "iyimser",
    "example": "Trotz der Absage bleibe ich optimistisch.",
    "id": "a9caec495b65e0"
   },
   {
    "de": "das Outfit",
    "tag": "konu",
    "tr": "kıyafet, giyim tarzı",
    "plural": "die Outfits",
    "id": "9fff75a79aa405"
   },
   {
    "de": "die Persönlichkeit",
    "tag": "aktif",
    "tr": "kişilik",
    "plural": "die Persönlichkeiten",
    "example": "Bei uns zählt auch die Persönlichkeit.",
    "id": "44e67d4eb7c357"
   },
   {
    "de": "die Planung",
    "tag": "aktif",
    "tr": "planlama",
    "plural": "die Planungen",
    "example": "Die Planung für den neuen Kurs beginnt im Mai.",
    "id": "65c381ba7efe24"
   },
   {
    "de": "ruhig",
    "tag": "aktif",
    "tr": "çekinmeden, rahatça",
    "example": "Sagen Sie ruhig, wenn Sie etwas nicht verstanden haben.",
    "id": "f73f679bc7d211"
   },
   {
    "de": "signalisieren",
    "tag": "konu",
    "tr": "işaret etmek, belli etmek",
    "id": "89aaf6c85872cf"
   },
   {
    "de": "steif",
    "tag": "konu",
    "tr": "katı, kasılmış",
    "id": "52ae340832bc65"
   },
   {
    "de": "stellen",
    "tag": "aktif",
    "tr": "ayarlamak (saati, alarmı)",
    "pattern": "den Wecker auf eine Uhrzeit stellen",
    "example": "Ich stelle den Wecker auf sechs Uhr.",
    "id": "c7dedc1be6d0f7"
   },
   {
    "de": "der Unternehmer",
    "tag": "konu",
    "tr": "girişimci (erkek)",
    "plural": "die Unternehmer",
    "id": "8dc28dba397080"
   },
   {
    "de": "die Unternehmerin",
    "tag": "konu",
    "tr": "girişimci (kadın)",
    "plural": "die Unternehmerinnen",
    "id": "315be7c1ca7f8c"
   },
   {
    "de": "die Verbindung",
    "tag": "aktif",
    "tr": "bağlantı, ulaşım bağlantısı",
    "plural": "die Verbindungen",
    "example": "Gibt es eine direkte Verbindung zum Bahnhof?",
    "id": "6f97cd7f6c65e0"
   },
   {
    "de": "vorziehen",
    "tag": "aktif",
    "tr": "tercih etmek",
    "pattern": "jemanden / etwas (Akkusativ) jemandem / etwas (Dativ) vorziehen",
    "example": "Ich ziehe den Zug dem Auto vor.",
    "id": "33b74067c5d6a1"
   },
   {
    "de": "der Wecker",
    "tag": "aktif",
    "tr": "çalar saat",
    "plural": "die Wecker",
    "example": "Mein Wecker hat heute nicht geklingelt.",
    "id": "1482783196e868"
   },
   {
    "de": "zählen",
    "tag": "aktif",
    "cue": "zu + D.",
    "tr": "arasında yer almak",
    "pattern": "zu etwas (Dativ) zählen",
    "example": "Pünktlichkeit zählt zu den wichtigsten Eigenschaften eines Bewerbers.",
    "id": "93ae16bf803285"
   },
   {
    "de": "zahlreich",
    "tag": "aktif",
    "tr": "çok sayıda",
    "example": "Auf die Anzeige kamen zahlreiche Antworten.",
    "id": "cf5a6bdc1c413c"
   },
   {
    "de": "zornig",
    "tag": "konu",
    "tr": "öfkeli",
    "id": "13ee01647d33f8"
   },
   {
    "de": "zusammenstellen",
    "tag": "aktif",
    "tr": "bir araya getirmek, derlemek",
    "example": "Ich stelle die Unterlagen für die Bewerbung zusammen.",
    "id": "980f267b0a1ead"
   },
   {
    "de": "der Zweifel",
    "tag": "aktif",
    "tr": "şüphe",
    "plural": "die Zweifel",
    "example": "Ich habe noch Zweifel, ob die Stelle zu mir passt.",
    "id": "168146a2f7e7f4"
   },
   {
    "de": "inhaltlich",
    "tag": "aktif",
    "tr": "içerik bakımından",
    "example": "Inhaltlich passt der Kurs gut zu meiner Arbeit.",
    "id": "88a635d7a1af7d"
   },
   {
    "de": "speziell",
    "tag": "aktif",
    "tr": "özel, belirli",
    "example": "Für diese Aufgabe brauchen wir ein spezielles Werkzeug.",
    "id": "87722554e3c9d3"
   },
   {
    "de": "zweifeln",
    "tag": "aktif",
    "cue": "an + D.",
    "tr": "kuşku duymak",
    "pattern": "an etwas (Dativ) zweifeln",
    "example": "Ich zweifle nicht an deiner Erfahrung.",
    "id": "9a731c9af5c81b"
   }
  ]
 },
 {
  "title": "Umweltfreundlich?",
  "words": [
   {
    "de": "der Abfall",
    "tag": "konu",
    "tr": "atık, çöp",
    "plural": "die Abfälle",
    "id": "eaddd610590c5f"
   },
   {
    "de": "der Autofahrer",
    "tag": "konu",
    "tr": "otomobil sürücüsü (erkek)",
    "plural": "die Autofahrer",
    "id": "cef395d9dfeb11"
   },
   {
    "de": "die Autofahrerin",
    "tag": "konu",
    "tr": "otomobil sürücüsü (kadın)",
    "plural": "die Autofahrerinnen",
    "id": "89a8eb7626f19a"
   },
   {
    "de": "Bio-",
    "tag": "konu",
    "tr": "organik (birleşik kelimelerde)",
    "id": "d164a3a1a00970"
   },
   {
    "de": "digital",
    "tag": "aktif",
    "tr": "dijital",
    "example": "Die Rechnung bekomme ich nur noch digital.",
    "id": "daf3f91a3682f1"
   },
   {
    "de": "der Durchschnitt",
    "tag": "aktif",
    "tr": "ortalama",
    "plural": "die Durchschnitte (ünitede tekil kullanılır).",
    "example": "Im Durchschnitt fahre ich dreimal pro Woche mit dem Rad.",
    "id": "d1292d46fefe41"
   },
   {
    "de": "europäisch",
    "tag": "aktif",
    "tr": "Avrupa’ya ait",
    "example": "Viele europäische Städte bauen neue Radwege.",
    "id": "3b8e3f9afd78dc"
   },
   {
    "de": "der Fleischkonsum",
    "tag": "konu",
    "tr": "et tüketimi",
    "plural": "Bu kullanımda tekil.",
    "id": "43411bd8c9adf4"
   },
   {
    "de": "das Huhn",
    "tag": "konu",
    "tr": "tavuk",
    "plural": "die Hühner",
    "id": "dd16a824095545"
   },
   {
    "de": "liegen",
    "tag": "aktif",
    "tr": "bir değerde veya düzeyde olmak",
    "pattern": "bei einem Wert (Dativ) liegen",
    "example": "Der Marktanteil von Bio-Fleisch liegt nur bei zwei Prozent.",
    "id": "be8521d4687d7d"
   },
   {
    "de": "der Marktanteil",
    "tag": "tani",
    "tr": "pazar payı",
    "plural": "die Marktanteile",
    "id": "e5b8d301a7692d"
   },
   {
    "de": "mitrechnen",
    "tag": "aktif",
    "tr": "hesaba katmak",
    "example": "Hast du die Fahrtkosten mitgerechnet?",
    "id": "22a03d4fa473e8"
   },
   {
    "de": "der Papierverbrauch",
    "tag": "konu",
    "tr": "kâğıt tüketimi",
    "plural": "Bu kullanımda tekil.",
    "id": "182f91b673f01a"
   },
   {
    "de": "der Rekord",
    "tag": "konu",
    "tr": "rekor",
    "plural": "die Rekorde",
    "id": "f03843937dc6c7"
   },
   {
    "de": "das Rind",
    "tag": "konu",
    "tr": "sığır",
    "plural": "die Rinder",
    "id": "88ce1f560c8eea"
   },
   {
    "de": "das Trinkwasser",
    "tag": "konu",
    "tr": "içme suyu",
    "plural": "die Trinkwässer (içme suyu türleri). Ünitede tekil kullanılır.",
    "id": "318cccd5544e67"
   },
   {
    "de": "verbrauchen",
    "tag": "aktif",
    "tr": "tüketmek",
    "example": "Unser neuer Kühlschrank verbraucht weniger Strom.",
    "id": "9f09668831f0d9"
   },
   {
    "de": "der Verpackungsmüll",
    "tag": "konu",
    "tr": "ambalaj atığı",
    "plural": "Bu kullanımda tekil.",
    "id": "1b2483d2acbb6b"
   },
   {
    "de": "das Bioprodukt",
    "tag": "konu",
    "tr": "organik ürün",
    "plural": "die Bioprodukte",
    "id": "3e5fb758858d0d"
   },
   {
    "de": "das Recycling",
    "tag": "konu",
    "tr": "geri dönüşüm",
    "plural": "Bu kullanımda tekil.",
    "id": "41d43d9e2eb7b4"
   },
   {
    "de": "die Region",
    "tag": "aktif",
    "tr": "bölge",
    "plural": "die Regionen",
    "example": "In unserer Region wachsen viele Äpfel.",
    "id": "9a1b9474fc04d2"
   },
   {
    "de": "regional",
    "tag": "aktif",
    "tr": "bölgesel, yöresel",
    "example": "Auf dem Markt kaufe ich gern regionale Produkte.",
    "id": "84fd46d2ce44ec"
   },
   {
    "de": "schützen",
    "tag": "aktif",
    "cue": "vor + D.",
    "tr": "korumak",
    "pattern": "jemanden / etwas vor etwas (Dativ) schützen",
    "example": "Die Bäume schützen uns vor der Hitze.",
    "id": "6d0264164567f6"
   },
   {
    "de": "der Transportweg",
    "tag": "konu",
    "tr": "taşıma güzergâhı",
    "plural": "die Transportwege",
    "id": "f51e4202582d74"
   },
   {
    "de": "Bio",
    "tag": "konu",
    "tr": "organik üretim veya organik ürünler",
    "plural": "Bu kullanımda tekil.",
    "id": "cff85a67b68355"
   },
   {
    "de": "extrem",
    "tag": "aktif",
    "tr": "aşırı, son derece",
    "example": "Der Sommer war dieses Jahr extrem trocken.",
    "id": "0660cc95f9d6b6"
   },
   {
    "de": "die Herkunft",
    "tag": "aktif",
    "tr": "köken, menşe",
    "plural": "die Herkünfte",
    "example": "Auf der Packung steht die Herkunft der Äpfel.",
    "id": "8aa41804d8b52c"
   },
   {
    "de": "die Marke",
    "tag": "aktif",
    "tr": "marka",
    "plural": "die Marken",
    "example": "Welche Marke kaufst du am liebsten?",
    "id": "76686238bf1443"
   },
   {
    "de": "das Abgas",
    "tag": "konu",
    "tr": "egzoz gazı",
    "plural": "die Abgase",
    "id": "543c109c36af9a"
   },
   {
    "de": "aufhalten",
    "tag": "aktif",
    "tr": "durdurmak",
    "example": "Wir müssen die Klimaerwärmung aufhalten!",
    "id": "7cc544e101c2e4"
   },
   {
    "de": "bekämpfen",
    "tag": "aktif",
    "tr": "mücadele etmek",
    "example": "Die Stadt will die Luftverschmutzung bekämpfen.",
    "id": "0cd3fa368c1889"
   },
   {
    "de": "beobachten",
    "tag": "aktif",
    "tr": "gözlemlemek",
    "example": "Vom Fenster aus können wir die Vögel beobachten.",
    "id": "079791ddd3fd36"
   },
   {
    "de": "durchsetzen",
    "tag": "aktif",
    "tr": "kabul ettirmek",
    "example": "Die Gruppe konnte ihren Vorschlag durchsetzen.",
    "id": "9dd7f62c1287d2"
   },
   {
    "de": "durchstreichen",
    "tag": "aktif",
    "tr": "üstünü çizmek",
    "example": "Streich bitte das falsche Wort durch.",
    "id": "ca702dfe8f6891"
   },
   {
    "de": "die Erde",
    "tag": "konu",
    "tr": "dünya, yeryüzü",
    "plural": "die Erden (toprak türleri). Ünitede tekil kullanılır.",
    "id": "789c51d0412b45"
   },
   {
    "de": "erforschen",
    "tag": "konu",
    "tr": "araştırmak",
    "id": "8e6a9157971780"
   },
   {
    "de": "ergreifen",
    "tag": "aktif",
    "tr": "almak (önlem)",
    "pattern": "Maßnahmen ergreifen",
    "example": "Wir müssen Maßnahmen gegen den Lärm ergreifen.",
    "id": "3f0eddcbee1b33"
   },
   {
    "de": "die Ernte",
    "tag": "konu",
    "tr": "hasat",
    "plural": "die Ernten",
    "id": "27fd91113fabfd"
   },
   {
    "de": "ernten",
    "tag": "konu",
    "tr": "hasat etmek",
    "id": "b6d823420efae8"
   },
   {
    "de": "fördern",
    "tag": "aktif",
    "tr": "desteklemek, teşvik etmek",
    "pattern": "jemanden / etwas fördern",
    "example": "Die Stadt fördert den Bau neuer Radwege.",
    "id": "a35d81e5761db6"
   },
   {
    "de": "der Fortschritt",
    "tag": "aktif",
    "tr": "ilerleme",
    "plural": "die Fortschritte",
    "example": "Beim Deutschlernen mache ich gute Fortschritte.",
    "id": "3790afd523ac25"
   },
   {
    "de": "die Klimaerwärmung",
    "tag": "konu",
    "tr": "küresel ısınma",
    "plural": "die Klimaerwärmungen (ünitede tekil kullanılır).",
    "id": "187b786f330784"
   },
   {
    "de": "der Klimawandel",
    "tag": "konu",
    "tr": "iklim değişikliği",
    "plural": "Bu kullanımda tekil.",
    "id": "ac3a273a964c7a"
   },
   {
    "de": "die Maßnahme",
    "tag": "aktif",
    "tr": "önlem",
    "plural": "die Maßnahmen",
    "example": "Welche Maßnahmen helfen gegen den Verkehrslärm?",
    "id": "7e96a6b8190150"
   },
   {
    "de": "messen",
    "tag": "aktif",
    "tr": "ölçmek",
    "example": "Wir messen jeden Monat unseren Stromverbrauch.",
    "id": "c285e1c3fcefdf"
   },
   {
    "de": "ökologisch",
    "tag": "konu",
    "tr": "ekolojik",
    "id": "59647eaccf6bbe"
   },
   {
    "de": "die Ressource",
    "tag": "konu",
    "tr": "kaynak",
    "plural": "die Ressourcen",
    "id": "36959db6ee7746"
   },
   {
    "de": "schädlich",
    "tag": "aktif",
    "tr": "zararlı",
    "pattern": "für jemanden / etwas (Akkusativ) schädlich sein",
    "example": "Zu viel Plastik ist schädlich für die Umwelt.",
    "id": "04c58af99f1a62"
   },
   {
    "de": "stoppen",
    "tag": "aktif",
    "tr": "durdurmak",
    "example": "Wie können wir diese Entwicklung stoppen?",
    "id": "02a643f5156b9d"
   },
   {
    "de": "der Umweltschutz",
    "tag": "konu",
    "tr": "çevre koruma",
    "plural": "Bu kullanımda tekil.",
    "id": "717cb09d234f5f"
   },
   {
    "de": "die Umweltverschmutzung",
    "tag": "konu",
    "tr": "çevre kirliliği",
    "plural": "die Umweltverschmutzungen (ünitede tekil kullanılır).",
    "id": "7a6c9f3a056f14"
   },
   {
    "de": "unterstützen",
    "tag": "aktif",
    "tr": "desteklemek",
    "example": "Ich unterstütze den Vorschlag meiner Nachbarin.",
    "id": "9be739de86cd76"
   },
   {
    "de": "die Ursache",
    "tag": "aktif",
    "tr": "sebep, neden",
    "plural": "die Ursachen",
    "example": "Die Ursache des Problems ist noch unklar.",
    "id": "2c8668fd171906"
   },
   {
    "de": "vernichten",
    "tag": "konu",
    "tr": "yok etmek",
    "id": "e2c0e976adce56"
   },
   {
    "de": "verringern",
    "tag": "aktif",
    "tr": "azaltmak",
    "example": "Wir möchten unseren Wasserverbrauch verringern.",
    "id": "f02aa4a5cc9c14"
   },
   {
    "de": "verschwenden",
    "tag": "aktif",
    "tr": "israf etmek",
    "example": "Beim Duschen möchte ich weniger Wasser verschwenden.",
    "id": "0ce5e2fbc231e6"
   },
   {
    "de": "zerstören",
    "tag": "aktif",
    "tr": "tahrip etmek",
    "example": "Der Sturm hat das Dach zerstört.",
    "id": "5055a94f8e1b66"
   },
   {
    "de": "der Begriff",
    "tag": "aktif",
    "tr": "kavram, terim",
    "plural": "die Begriffe",
    "example": "Kannst du mir diesen Begriff erklären?",
    "id": "78d0a26851de89"
   },
   {
    "de": "berechnen",
    "tag": "aktif",
    "tr": "hesaplamak",
    "example": "Wie berechnet man die Kosten pro Person?",
    "id": "feea484109362c"
   },
   {
    "de": "der Fußabdruck",
    "tag": "konu",
    "tr": "ayak izi (burada çevresel etki)",
    "plural": "die Fußabdrücke",
    "id": "e981f4ee57faaa"
   },
   {
    "de": "der Geschirrspüler",
    "tag": "konu",
    "tr": "bulaşık makinesi",
    "plural": "die Geschirrspüler",
    "id": "7796b8f7bb2742"
   },
   {
    "de": "die Glasflasche",
    "tag": "konu",
    "tr": "cam şişe",
    "plural": "die Glasflaschen",
    "id": "01cc728ebce48c"
   },
   {
    "de": "das Öko-Duell",
    "tag": "tani",
    "tr": "çevre etkisi açısından iki seçeneğin karşılaştırılması",
    "plural": "die Öko-Duelle",
    "id": "b3b11bbd459787"
   },
   {
    "de": "die Plastikflasche",
    "tag": "konu",
    "tr": "plastik şişe",
    "plural": "die Plastikflaschen",
    "id": "7a6c2f11a1d683"
   },
   {
    "de": "allerdings",
    "tag": "aktif",
    "tr": "ancak, gelgelelim",
    "example": "Das Fahrrad ist günstig, allerdings braucht es neue Reifen.",
    "id": "b4cd664e2362ca"
   },
   {
    "de": "der Bedarf",
    "tag": "aktif",
    "tr": "ihtiyaç",
    "plural": "die Bedarfe (ekonomi ve planlama dilinde ihtiyaçlar). Ünitede tekil kullanılır.",
    "example": "Der Bedarf an kleinen Wohnungen steigt.",
    "id": "10860c12bfa76d"
   },
   {
    "de": "die Duschzeit",
    "tag": "tani",
    "tr": "duş süresi",
    "plural": "die Duschzeiten",
    "id": "c2fcb28ad447b5"
   },
   {
    "de": "effizient",
    "tag": "aktif",
    "tr": "verimli",
    "example": "Mit einer Einkaufsliste kaufe ich effizienter ein.",
    "id": "300ee2800d804e"
   },
   {
    "de": "die Einwegflasche",
    "tag": "konu",
    "tr": "tek kullanımlık şişe",
    "plural": "die Einwegflaschen",
    "id": "3efb8cbc40bcc0"
   },
   {
    "de": "erwärmen",
    "tag": "konu",
    "tr": "ısıtmak",
    "id": "e6cfd20bf3141d"
   },
   {
    "de": "der Fall",
    "tag": "aktif",
    "tr": "durum, hâl",
    "plural": "die Fälle",
    "pattern": "in jedem Fall",
    "example": "Ich komme in jedem Fall zur Besprechung.",
    "id": "ae5a9348f8a073"
   },
   {
    "de": "gedruckt",
    "tag": "aktif",
    "tr": "basılı",
    "example": "Gibt es den Plan auch in gedruckter Form?",
    "id": "3b65d775b26f65"
   },
   {
    "de": "kommen",
    "tag": "aktif",
    "cue": "zu + D.",
    "tr": "bir sonuca varmak",
    "pattern": "zu einem Ergebnis (Dativ) kommen",
    "example": "Die Diskussion kam leider zu keinem Ergebnis.",
    "id": "05bee8e4a5c738"
   },
   {
    "de": "korrekt",
    "tag": "aktif",
    "tr": "doğru",
    "example": "Ist die Adresse auf der Rechnung korrekt?",
    "id": "07cd3f2e6915ab"
   },
   {
    "de": "die Mehrwegflasche",
    "tag": "konu",
    "tr": "tekrar kullanılabilen şişe",
    "plural": "die Mehrwegflaschen",
    "id": "1d51d18afb9910"
   },
   {
    "de": "die Ökobilanz",
    "tag": "tani",
    "tr": "çevresel etki bilançosu",
    "plural": "die Ökobilanzen",
    "id": "de331a5a81f386"
   },
   {
    "de": "das Resultat",
    "tag": "aktif",
    "tr": "sonuç",
    "plural": "die Resultate",
    "example": "Das Resultat der Umfrage hat uns überrascht.",
    "id": "d8a4a99f62668c"
   },
   {
    "de": "die Seite",
    "tag": "aktif",
    "tr": "taraf, yan (güvenli tarafta olmak)",
    "plural": "die Seiten",
    "pattern": "auf der sicheren Seite sein",
    "example": "Mit einer Spülmaschine sind Sie ökologisch auf der sicheren Seite.",
    "id": "c6974dba1182e6"
   },
   {
    "de": "treffen",
    "tag": "aktif",
    "tr": "yapmak (seçim yapmak)",
    "pattern": "eine Wahl treffen",
    "example": "Bis morgen müssen wir eine Wahl treffen.",
    "id": "340d09245bb246"
   },
   {
    "de": "unterscheiden",
    "tag": "aktif",
    "tr": "ayırt etmek",
    "pattern": "etwas von etwas (Dativ) unterscheiden",
    "example": "Wie kann ich diese beiden Stoffe unterscheiden?",
    "id": "29702bf52bd17f"
   },
   {
    "de": "die Wahl",
    "tag": "aktif",
    "tr": "seçim, tercih",
    "plural": "die Wahlen",
    "pattern": "eine Wahl treffen",
    "example": "Die Wahl zwischen Bus und Bahn fällt mir leicht.",
    "id": "3cf63bdb408ddf"
   },
   {
    "de": "der Ökovergleich",
    "tag": "tani",
    "tr": "çevresel etkilerin karşılaştırılması",
    "plural": "die Ökovergleiche",
    "id": "a8790ee34b939b"
   },
   {
    "de": "die Alternative",
    "tag": "aktif",
    "tr": "alternatif",
    "plural": "die Alternativen",
    "example": "Das Fahrrad ist für mich eine gute Alternative zum Auto.",
    "id": "f45e224cae7cc4"
   },
   {
    "de": "die Pfandflasche",
    "tag": "konu",
    "tr": "depozitolu şişe",
    "plural": "die Pfandflaschen",
    "id": "7b840fb0439623"
   },
   {
    "de": "die Energiekosten",
    "tag": "konu",
    "tr": "enerji giderleri",
    "plural": "die Energiekosten (madde zaten çoğul).",
    "id": "c6db591a6ae0c6"
   },
   {
    "de": "das Satzzeichen",
    "tag": "konu",
    "tr": "noktalama işareti",
    "plural": "die Satzzeichen",
    "id": "460879fd1a9771"
   },
   {
    "de": "das Müllproblem",
    "tag": "konu",
    "tr": "atık sorunu",
    "plural": "die Müllprobleme",
    "id": "83e95b425fab4b"
   },
   {
    "de": "der Absatz",
    "tag": "konu",
    "tr": "paragraf",
    "plural": "die Absätze",
    "id": "a558cad93d18c4"
   },
   {
    "de": "allein",
    "tag": "aktif",
    "tr": "tek başına, yalnızca",
    "example": "18 Millionen Tonnen Lebensmittel werfen wir allein in Deutschland jährlich weg.",
    "id": "a275d9ab46db0a"
   },
   {
    "de": "die Außenseite",
    "tag": "konu",
    "tr": "dış yüzey",
    "plural": "die Außenseiten",
    "id": "0e9913b5ccdff6"
   },
   {
    "de": "beschädigt",
    "tag": "aktif",
    "tr": "hasarlı",
    "example": "Das Paket kam beschädigt an.",
    "id": "fc5f0ad63cd8f5"
   },
   {
    "de": "dagegen",
    "tag": "aktif",
    "tr": "buna karşı",
    "pattern": "für / gegen etwas (Akkusativ) sein",
    "example": "Ich bin dagegen, den Park zu schließen.",
    "id": "a28c2e48b543a6"
   },
   {
    "de": "damit",
    "tag": "aktif",
    "tr": "-mesi için (amaç)",
    "pattern": "damit + Nebensatz (Verb am Ende)",
    "example": "Damit nicht so viel Müll entsteht, gibt es Pfandbecher.",
    "id": "6aae23a9ff5a80"
   },
   {
    "de": "entstehen",
    "tag": "aktif",
    "tr": "meydana gelmek",
    "example": "Beim Kochen entsteht viel Dampf.",
    "id": "126792f0c8894f"
   },
   {
    "de": "erhältlich",
    "tag": "aktif",
    "tr": "temin edilebilir",
    "example": "Die Flaschen sind auch einzeln erhältlich.",
    "id": "8e4a2a5d3ca231"
   },
   {
    "de": "die Gegend",
    "tag": "aktif",
    "tr": "çevre, yöre",
    "plural": "die Gegenden",
    "example": "Gibt es in dieser Gegend einen Wochenmarkt?",
    "id": "aad212901a5d8b"
   },
   {
    "de": "die Geschäftsidee",
    "tag": "konu",
    "tr": "iş fikri",
    "plural": "die Geschäftsideen",
    "id": "570a12e304aee9"
   },
   {
    "de": "haltbar",
    "tag": "konu",
    "tr": "dayanıklı, uzun süre bozulmadan kalan",
    "id": "3f746f6a049040"
   },
   {
    "de": "jederzeit",
    "tag": "aktif",
    "tr": "her zaman",
    "example": "Du kannst mich jederzeit anrufen.",
    "id": "236962f047db45"
   },
   {
    "de": "der Kaffeebecher",
    "tag": "konu",
    "tr": "kahve bardağı",
    "plural": "die Kaffeebecher",
    "id": "61ff2d219c18d1"
   },
   {
    "de": "krumm",
    "tag": "konu",
    "tr": "eğri",
    "id": "234076cb6a916d"
   },
   {
    "de": "der Kunststoff",
    "tag": "konu",
    "tr": "plastik malzeme",
    "plural": "die Kunststoffe",
    "id": "ac20864d3c2258"
   },
   {
    "de": "landen",
    "tag": "aktif",
    "tr": "sonunda bir yere gitmek, atılmak",
    "example": "Es landen viel zu viele Kaffeebecher im Abfall.",
    "id": "09ee16779b71dd"
   },
   {
    "de": "liefern",
    "tag": "aktif",
    "tr": "teslim etmek",
    "example": "Der Laden liefert die Einkäufe nach Hause.",
    "id": "f4adf03a9f6de9"
   },
   {
    "de": "der Müllberg",
    "tag": "konu",
    "tr": "çöp yığını",
    "plural": "die Müllberge",
    "id": "abc9ee6430d002"
   },
   {
    "de": "der Mülleimer",
    "tag": "aktif",
    "tr": "çöp kutusu",
    "plural": "die Mülleimer",
    "example": "Der Mülleimer steht unter der Spüle.",
    "id": "8f3cdca10954b5"
   },
   {
    "de": "nachhaltig",
    "tag": "konu",
    "tr": "sürdürülebilir",
    "id": "2288c1801a3d85"
   },
   {
    "de": "die Neugründung",
    "tag": "tani",
    "tr": "yeni şirket kuruluşu",
    "plural": "die Neugründungen",
    "id": "559337af11dd88"
   },
   {
    "de": "der Ökostrom",
    "tag": "konu",
    "tr": "yenilenebilir kaynaklardan elektrik",
    "plural": "Bu kullanımda tekil.",
    "id": "77ad3708b75ec8"
   },
   {
    "de": "der Online-Shop",
    "tag": "aktif",
    "tr": "çevrim içi mağaza",
    "plural": "die Online-Shops",
    "example": "Im Online-Shop kann ich die Preise vergleichen.",
    "id": "93c47c7ced43b4"
   },
   {
    "de": "das Pfand",
    "tag": "konu",
    "tr": "depozito",
    "plural": "die Pfänder (rehin bırakılan şeyler). Ünitede tekil kullanılır.",
    "id": "12cfa7f8503c99"
   },
   {
    "de": "recycelbar",
    "tag": "konu",
    "tr": "geri dönüştürülebilir",
    "id": "23f3a46ac9bf81"
   },
   {
    "de": "sogenannt",
    "tag": "aktif",
    "tr": "adı verilen, denen",
    "example": "Wir nutzen eine sogenannte Mitfahrbank.",
    "id": "f463ae6bac151c"
   },
   {
    "de": "das Solarpanel",
    "tag": "konu",
    "tr": "güneş paneli",
    "plural": "die Solarpanels",
    "id": "536a3626348847"
   },
   {
    "de": "die Sonnenenergie",
    "tag": "konu",
    "tr": "güneş enerjisi",
    "plural": "die Sonnenenergien (ünitede tekil kullanılır).",
    "id": "6f2419cfe5abde"
   },
   {
    "de": "das Start-up",
    "tag": "konu",
    "tr": "yeni kurulmuş girişim",
    "plural": "die Start-ups",
    "id": "a0bef31ddee1d7"
   },
   {
    "de": "die Steckdose",
    "tag": "aktif",
    "tr": "priz",
    "plural": "die Steckdosen",
    "example": "Ist in der Nähe des Tisches eine Steckdose frei?",
    "id": "601f6ebc721f28"
   },
   {
    "de": "die Tonne",
    "tag": "konu",
    "tr": "ton (ağırlık birimi), büyük atık kutusu",
    "plural": "die Tonnen",
    "id": "6111edb2502663"
   },
   {
    "de": "um ... zu",
    "tag": "aktif",
    "tr": "amacıyla, -mek için",
    "pattern": "um … zu + Infinitiv",
    "example": "Ich gehe zu Fuß, um Benzin zu sparen.",
    "id": "ff359f3f70b1c8"
   },
   {
    "de": "verleihen",
    "tag": "aktif",
    "tr": "ödünç vermek, kiraya vermek",
    "pattern": "jemandem (Dativ) etwas verleihen",
    "example": "Die Stadtbibliothek verleiht auch Spiele.",
    "id": "208253b9bd4de2"
   },
   {
    "de": "vermeiden",
    "tag": "aktif",
    "tr": "önlemek, kaçınmak",
    "example": "Beim Einkaufen versuche ich, Plastik zu vermeiden.",
    "id": "b7011ebadab72f"
   },
   {
    "de": "die Verschwendung",
    "tag": "konu",
    "tr": "israf",
    "plural": "die Verschwendungen (ünitede tekil kullanılır).",
    "id": "0e0ce1924accb9"
   },
   {
    "de": "zu tun haben",
    "tag": "aktif",
    "cue": "mit + D.",
    "tr": "bir şeyle ilgisi olmak",
    "pattern": "mit etwas (Dativ) zu tun haben",
    "example": "Was haben diese Ideen mit der Umwelt zu tun?",
    "id": "37f6acb28b64da"
   },
   {
    "de": "zurückbekommen",
    "tag": "aktif",
    "tr": "geri almak",
    "pattern": "etwas zurückbekommen (ich bekomme … zurück)",
    "example": "Bei der Rückgabe bekomme ich mein Pfand zurück.",
    "id": "abbdb168376bd0"
   },
   {
    "de": "zurückbringen",
    "tag": "aktif",
    "tr": "geri götürmek",
    "example": "Ich bringe die leeren Flaschen morgen zurück.",
    "id": "88d64f3b8d956e"
   },
   {
    "de": "der Pfandbecher",
    "tag": "konu",
    "tr": "depozitolu bardak",
    "plural": "die Pfandbecher",
    "id": "54fb89ffb833ea"
   },
   {
    "de": "retten",
    "tag": "aktif",
    "tr": "kurtarmak",
    "example": "Wir konnten die alten Fotos vor dem Wasser retten.",
    "id": "d08ed8986d83c8"
   },
   {
    "de": "verlangen",
    "tag": "aktif",
    "tr": "talep etmek, ücret istemek",
    "pattern": "von jemandem (Dativ) etwas verlangen",
    "example": "Der Laden verlangt einen Euro Pfand.",
    "id": "8715cccd2eeabf"
   },
   {
    "de": "der Wegwerfbecher",
    "tag": "konu",
    "tr": "tek kullanımlık bardak",
    "plural": "die Wegwerfbecher",
    "id": "b3956f71069f07"
   },
   {
    "de": "die Aktion",
    "tag": "aktif",
    "tr": "kampanya, etkinlik",
    "plural": "die Aktionen",
    "example": "Unsere Schule plant eine Aktion gegen Müll.",
    "id": "557967179e7cdc"
   },
   {
    "de": "elektronisch",
    "tag": "aktif",
    "tr": "elektronik",
    "example": "Bitte schicken Sie mir die Unterlagen elektronisch.",
    "id": "f2c62ba05cf21b"
   },
   {
    "de": "der Stromverbrauch",
    "tag": "konu",
    "tr": "elektrik tüketimi",
    "plural": "Bu kullanımda tekil.",
    "id": "a89fbceee20a58"
   },
   {
    "de": "der Umwelttipp",
    "tag": "konu",
    "tr": "çevreyi koruma önerisi",
    "plural": "die Umwelttipps",
    "id": "0946770fa18726"
   },
   {
    "de": "verschmutzen",
    "tag": "konu",
    "tr": "kirletmek",
    "id": "a24df173cbcdaf"
   },
   {
    "de": "der Satzanfang",
    "tag": "konu",
    "tr": "cümle başı",
    "plural": "die Satzanfänge",
    "id": "0ef1fc546209a8"
   },
   {
    "de": "die Ansicht",
    "tag": "aktif",
    "tr": "görüş, kanaat",
    "plural": "die Ansichten",
    "pattern": "Ich bin der Ansicht, dass ...",
    "example": "Ich bin der Ansicht, dass wir weniger Plastik brauchen.",
    "id": "9a2bdc0227485e"
   },
   {
    "de": "das Argument",
    "tag": "aktif",
    "tr": "gerekçe, argüman",
    "plural": "die Argumente",
    "example": "Für diesen Vorschlag spricht ein gutes Argument.",
    "id": "67604334cc1b56"
   },
   {
    "de": "der Standpunkt",
    "tag": "aktif",
    "tr": "bakış açısı, görüş",
    "plural": "die Standpunkte",
    "pattern": "einen Standpunkt vertreten",
    "example": "Ich verstehe deinen Standpunkt gut.",
    "id": "8958db7b64485f"
   },
   {
    "de": "stehen",
    "tag": "aktif",
    "tr": "bir görüşü savunmak",
    "pattern": "Ich stehe auf dem Standpunkt, dass ...",
    "example": "Ich stehe auf dem Standpunkt, dass Busfahren günstiger werden muss.",
    "id": "8dd9cb49f36c80"
   },
   {
    "de": "überzeugt sein",
    "tag": "aktif",
    "cue": "von + D.",
    "tr": "bir şeye inanmış olmak",
    "pattern": "von etwas (Dativ) überzeugt sein",
    "example": "Ich bin von den Vorteilen der Mehrwegflasche überzeugt.",
    "id": "85faa894b298b1"
   },
   {
    "de": "umsonst",
    "tag": "aktif",
    "tr": "bedava, boşuna",
    "example": "Die Teilnahme an der Aktion ist umsonst.",
    "id": "c42d8a13f9f807"
   },
   {
    "de": "die Uni-Mensa",
    "tag": "konu",
    "tr": "üniversite yemekhanesi",
    "plural": "die Uni-Mensen",
    "id": "ae478a6bec757b"
   },
   {
    "de": "völlig",
    "tag": "aktif",
    "tr": "tamamen",
    "example": "Nach dem Sturm war die Straße völlig leer.",
    "id": "380dc1e75daa9d"
   },
   {
    "de": "widersprechen",
    "tag": "aktif",
    "tr": "karşı çıkmak, aksini söylemek",
    "pattern": "jemandem / etwas (Dativ) widersprechen",
    "example": "Da muss ich dir widersprechen.",
    "id": "aedc8a73d5d14d"
   },
   {
    "de": "der Blitz",
    "tag": "konu",
    "tr": "şimşek",
    "plural": "die Blitze",
    "id": "37586a1c85e6d5"
   },
   {
    "de": "blitzen",
    "tag": "konu",
    "tr": "şimşek çakmak",
    "id": "0928cab110224c"
   },
   {
    "de": "der Donner",
    "tag": "konu",
    "tr": "gök gürültüsü",
    "plural": "die Donner",
    "id": "fddc6e124fe29a"
   },
   {
    "de": "donnern",
    "tag": "konu",
    "tr": "gök gürlemek",
    "id": "4f6a584b687d73"
   },
   {
    "de": "feucht",
    "tag": "aktif",
    "tr": "nemli",
    "example": "Die Wäsche ist noch feucht.",
    "id": "4b39ae3fd455fd"
   },
   {
    "de": "hageln",
    "tag": "konu",
    "tr": "dolu yağmak",
    "id": "8ff76fd9b77874"
   },
   {
    "de": "mild",
    "tag": "konu",
    "tr": "ılıman",
    "id": "edd0428b5f5d23"
   },
   {
    "de": "neblig",
    "tag": "konu",
    "tr": "sisli",
    "id": "be50a5691849f7"
   },
   {
    "de": "nieseln",
    "tag": "konu",
    "tr": "çiselemek",
    "id": "5dd6f535ec6b82"
   },
   {
    "de": "regnerisch",
    "tag": "konu",
    "tr": "yağmurlu",
    "id": "d249da3c147c21"
   },
   {
    "de": "schwül",
    "tag": "konu",
    "tr": "bunaltıcı derecede sıcak ve nemli",
    "id": "7bc48870b0f2ce"
   },
   {
    "de": "stürmisch",
    "tag": "konu",
    "tr": "fırtınalı",
    "id": "1cec5ab4884813"
   },
   {
    "de": "das Traumwetter",
    "tag": "konu",
    "tr": "çok güzel hava",
    "plural": "Bu kullanımda tekil.",
    "id": "62366e7d4b78cd"
   },
   {
    "de": "wolkig",
    "tag": "konu",
    "tr": "bulutlu",
    "id": "c5e834fe0e7441"
   },
   {
    "de": "die Wettervorhersage",
    "tag": "konu",
    "tr": "hava tahmini",
    "plural": "die Wettervorhersagen",
    "id": "50f885dd706776"
   },
   {
    "de": "die Vorhersage",
    "tag": "konu",
    "tr": "tahmin",
    "plural": "die Vorhersagen",
    "id": "35db8993e001ef"
   },
   {
    "de": "die Wetterbesserung",
    "tag": "tani",
    "tr": "havanın düzelmesi",
    "plural": "die Wetterbesserungen (ünitede tekil kullanılır).",
    "id": "12bde7b9a3a54a"
   },
   {
    "de": "das Gedächtnis",
    "tag": "aktif",
    "tr": "hafıza",
    "plural": "die Gedächtnisse (ünitede tekil kullanılır).",
    "example": "Meine Oma hat ein gutes Gedächtnis für Namen.",
    "id": "6a94f89dab3f12"
   },
   {
    "de": "der Herbststurm",
    "tag": "konu",
    "tr": "sonbahar fırtınası",
    "plural": "die Herbststürme",
    "id": "1348a99823998a"
   },
   {
    "de": "der Schneesturm",
    "tag": "konu",
    "tr": "kar fırtınası",
    "plural": "die Schneestürme",
    "id": "7d3063cb2e24d4"
   },
   {
    "de": "der Sturm",
    "tag": "konu",
    "tr": "fırtına",
    "plural": "die Stürme",
    "id": "d49ffba9bfdee7"
   },
   {
    "de": "stürmen",
    "tag": "konu",
    "tr": "fırtına çıkmak",
    "id": "77e55f3b540afb"
   },
   {
    "de": "aufklären",
    "tag": "aktif",
    "tr": "bilgilendirmek, aydınlatmak",
    "pattern": "jemanden über etwas (Akkusativ) aufklären",
    "example": "Die Schule klärt die Kinder über Mülltrennung auf.",
    "id": "21bdf49bd07cbb"
   },
   {
    "de": "sich beteiligen",
    "tag": "aktif",
    "cue": "an + D.",
    "tr": "katılmak, katkıda bulunmak",
    "pattern": "sich an etwas (Dativ) beteiligen",
    "example": "Viele Nachbarn beteiligen sich an der Aktion.",
    "id": "38a8da1c65735e"
   },
   {
    "de": "die Bevölkerung",
    "tag": "konu",
    "tr": "nüfus, halk",
    "plural": "die Bevölkerungen",
    "id": "4cbda775b6e80f"
   },
   {
    "de": "der Bürger",
    "tag": "konu",
    "tr": "vatandaş (erkek)",
    "plural": "die Bürger",
    "id": "2cc477b69642c5"
   },
   {
    "de": "die Bürgerin",
    "tag": "konu",
    "tr": "vatandaş (kadın)",
    "plural": "die Bürgerinnen",
    "id": "2d115297e155f3"
   },
   {
    "de": "dienen",
    "tag": "aktif",
    "cue": "als + N.",
    "tr": "olarak kullanılmak",
    "pattern": "als etwas (Nominativ) dienen",
    "example": "Die Bank dient als Treffpunkt für das Dorf.",
    "id": "7987d15811f9ca"
   },
   {
    "de": "drehen",
    "tag": "aktif",
    "tr": "çevirmek, film çekmek",
    "example": "Unsere Klasse dreht einen Film über den Stadtpark.",
    "id": "82d2c6be16c5e4"
   },
   {
    "de": "das Engagement",
    "tag": "aktif",
    "tr": "gönüllü çaba, bağlılık",
    "plural": "die Engagements",
    "example": "Vielen Dank für Ihr Engagement im Verein.",
    "id": "7bff2a03dbc8fc"
   },
   {
    "de": "extra",
    "tag": "aktif",
    "tr": "özellikle, ayrıca",
    "example": "Ich bin extra früher gekommen, um zu helfen.",
    "id": "0dc1ea87480488"
   },
   {
    "de": "geschützt",
    "tag": "aktif",
    "tr": "koruma altında",
    "example": "Diese Tiere sind gesetzlich geschützt.",
    "id": "31e5a4c4af9276"
   },
   {
    "de": "die Hauskatze",
    "tag": "konu",
    "tr": "ev kedisi",
    "plural": "die Hauskatzen",
    "id": "83ac3cbc363aee"
   },
   {
    "de": "hilflos",
    "tag": "aktif",
    "tr": "çaresiz, yardımsız",
    "example": "Ohne mein Handy fühlte ich mich zuerst hilflos.",
    "id": "ff338a7e7eb0bc"
   },
   {
    "de": "die Idee",
    "tag": "aktif",
    "tr": "fikir",
    "plural": "die Ideen",
    "pattern": "auf eine Idee kommen",
    "example": "Wie bist du auf diese Idee gekommen?",
    "id": "edbb975d3a3665"
   },
   {
    "de": "immer wieder",
    "tag": "aktif",
    "tr": "tekrar tekrar",
    "example": "Im Park finden wir immer wieder leere Flaschen.",
    "id": "935dc2bb5ec165"
   },
   {
    "de": "das Infomaterial",
    "tag": "konu",
    "tr": "bilgilendirme malzemesi",
    "plural": "die Infomaterialien",
    "id": "e22eea152c4747"
   },
   {
    "de": "der Katzenfreund",
    "tag": "tani",
    "tr": "kedi seven kişi (erkek)",
    "plural": "die Katzenfreunde",
    "id": "0326d9f00ee262"
   },
   {
    "de": "die Katzenfreundin",
    "tag": "tani",
    "tr": "kedi seven kişi (kadın)",
    "plural": "die Katzenfreundinnen",
    "id": "bf37479bdf9882"
   },
   {
    "de": "das Klima",
    "tag": "konu",
    "tr": "iklim",
    "plural": "die Klimata (ünitede tekil kullanılır).",
    "id": "511a5c4cbc3a64"
   },
   {
    "de": "ländlich",
    "tag": "konu",
    "tr": "kırsal",
    "id": "8b57c21ee8cfe2"
   },
   {
    "de": "die Mitfahrbank",
    "tag": "tani",
    "tr": "araçla alınmayı beklemek için kullanılan bank",
    "plural": "die Mitfahrbänke",
    "id": "444f8e51098273"
   },
   {
    "de": "das Nachbardorf",
    "tag": "konu",
    "tr": "komşu köy",
    "plural": "die Nachbardörfer",
    "id": "848f8f8d04aafe"
   },
   {
    "de": "der Naturfreund",
    "tag": "konu",
    "tr": "doğasever (erkek)",
    "plural": "die Naturfreunde",
    "id": "8e77e931db25c8"
   },
   {
    "de": "die Naturfreundin",
    "tag": "konu",
    "tr": "doğasever (kadın)",
    "plural": "die Naturfreundinnen",
    "id": "999bd9a45fe82d"
   },
   {
    "de": "pflanzen",
    "tag": "konu",
    "tr": "dikmek",
    "id": "93a7864c37f671"
   },
   {
    "de": "schaden",
    "tag": "aktif",
    "tr": "zarar vermek",
    "pattern": "jemandem / etwas (Dativ) schaden",
    "example": "Zu viel Dünger schadet dem Boden.",
    "id": "bf9a7cf2ddd926"
   },
   {
    "de": "die Schwierigkeit",
    "tag": "aktif",
    "tr": "zorluk",
    "plural": "die Schwierigkeiten",
    "example": "Bei der Anmeldung gab es einige Schwierigkeiten.",
    "id": "7eef794fa44c0c"
   },
   {
    "de": "der Strauch",
    "tag": "konu",
    "tr": "çalı",
    "plural": "die Sträucher",
    "id": "2052fc0f46bbb4"
   },
   {
    "de": "die Themenwoche",
    "tag": "konu",
    "tr": "belirli bir konuya ayrılan hafta",
    "plural": "die Themenwochen",
    "id": "3f5e986caadfc0"
   },
   {
    "de": "verteilen",
    "tag": "aktif",
    "tr": "dağıtmak",
    "example": "Am Eingang verteilen wir Stofftaschen.",
    "id": "29faf0b0df749e"
   },
   {
    "de": "der Vorort",
    "tag": "konu",
    "tr": "banliyö",
    "plural": "die Vororte",
    "id": "b4c77e78ada6d3"
   },
   {
    "de": "die Wildkatze",
    "tag": "konu",
    "tr": "yaban kedisi",
    "plural": "die Wildkatzen",
    "id": "b20239a2704788"
   },
   {
    "de": "zählen",
    "tag": "aktif",
    "tr": "saymak",
    "example": "Kannst du auf Arabisch bis zehn zählen?",
    "id": "cdd80662d10eb4"
   },
   {
    "de": "das Zeichen",
    "tag": "aktif",
    "tr": "işaret",
    "plural": "die Zeichen",
    "example": "Ein grüner Punkt ist das Zeichen für unseren Treffpunkt.",
    "id": "187ef1286869ec"
   },
   {
    "de": "sich anschließen",
    "tag": "aktif",
    "tr": "bir gruba katılmak",
    "pattern": "sich jemandem / einer Gruppe (Dativ) anschließen",
    "example": "Beim Plogging kann man sich einer Gruppe anschließen.",
    "id": "b062a19f9fe495"
   },
   {
    "de": "aufheben",
    "tag": "aktif",
    "tr": "yerden almak",
    "example": "Kannst du bitte das Papier vom Boden aufheben?",
    "id": "1ef1bd36054a1e"
   },
   {
    "de": "aufwändig",
    "tag": "aktif",
    "tr": "uğraştırıcı, zahmetli",
    "example": "Die Reparatur ist ziemlich aufwändig.",
    "id": "28e70bdc723e80"
   },
   {
    "de": "die Geschwindigkeit",
    "tag": "aktif",
    "tr": "hız",
    "plural": "die Geschwindigkeiten",
    "example": "Bitte verringern Sie hier die Geschwindigkeit.",
    "id": "b3cdf4c762acfa"
   },
   {
    "de": "das Plogging",
    "tag": "tani",
    "tr": "koşarken çöp toplama",
    "plural": "Bu kullanımda tekil.",
    "id": "bd88049799ca79"
   },
   {
    "de": "sich engagieren",
    "tag": "aktif",
    "cue": "für/gegen + A.",
    "tr": "bir amaç için çalışmak",
    "pattern": "sich für / gegen etwas (Akkusativ) engagieren",
    "example": "Meine Freundin engagiert sich für den Tierschutz.",
    "id": "b3c665dd0886b5"
   },
   {
    "de": "der Teilnehmer",
    "tag": "aktif",
    "tr": "katılımcı (erkek)",
    "plural": "die Teilnehmer",
    "example": "Jeder Teilnehmer bekommt einen Becher.",
    "id": "290b1b781cc05f"
   },
   {
    "de": "die Teilnehmerin",
    "tag": "aktif",
    "tr": "katılımcı (kadın)",
    "plural": "die Teilnehmerinnen",
    "example": "Eine Teilnehmerin hat einen guten Vorschlag gemacht.",
    "id": "354f9288a294a8"
   },
   {
    "de": "deklinieren",
    "tag": "konu",
    "tr": "isim veya sıfatı hâllere göre çekmek",
    "id": "6500a7da58e3b4"
   },
   {
    "de": "entfallen",
    "tag": "aktif",
    "tr": "düşmek, kullanılmamak (ör. bir ek)",
    "example": "In dieser Form entfällt die Endung.",
    "id": "f9300217430267"
   },
   {
    "de": "der Finalsatz",
    "tag": "tani",
    "tr": "amaç bildiren yan cümle",
    "plural": "die Finalsätze",
    "id": "588f99886c9d18"
   },
   {
    "de": "die Umweltaktion",
    "tag": "konu",
    "tr": "çevre kampanyası",
    "plural": "die Umweltaktionen",
    "id": "6f502383a985fd"
   },
   {
    "de": "Öko-",
    "tag": "konu",
    "tr": "eko-, çevreyle ilgili",
    "id": "a5aa8b33d87cfc"
   },
   {
    "de": "auf eine Idee kommen",
    "tag": "aktif",
    "tr": "aklına bir fikir gelmek",
    "example": "Beim Spaziergang bin ich auf eine Idee gekommen.",
    "id": "037e332f1f9574"
   },
   {
    "de": "auf der sicheren Seite sein",
    "tag": "aktif",
    "tr": "güvende olmak, işi sağlama almak",
    "example": "Mit einem zweiten Schlüssel bist du auf der sicheren Seite.",
    "id": "638731b9a94900"
   },
   {
    "de": "die richtige Wahl treffen",
    "tag": "aktif",
    "tr": "doğru seçimi yapmak",
    "pattern": "eine Wahl treffen",
    "example": "Mit diesem Kurs hast du die richtige Wahl getroffen.",
    "id": "b370783994aa2f"
   }
  ]
 },
 {
  "title": "Blick nach vorn",
  "words": [
   {
    "de": "die Bildunterschrift",
    "tag": "konu",
    "tr": "görsel altı açıklaması",
    "plural": "die Bildunterschriften",
    "id": "e3eeeac9cfc133"
   },
   {
    "de": "der Chip",
    "tag": "konu",
    "tr": "çip",
    "plural": "die Chips",
    "id": "2617c35f0cfde9"
   },
   {
    "de": "der Daten-Chip",
    "tag": "tani",
    "tr": "veri çipi",
    "plural": "die Daten-Chips",
    "id": "1b0a6c34afd707"
   },
   {
    "de": "die Drohne",
    "tag": "konu",
    "tr": "insansız hava aracı",
    "plural": "die Drohnen",
    "id": "7d0d9f68c3e524"
   },
   {
    "de": "die Haut",
    "tag": "konu",
    "tr": "cilt",
    "plural": "die Häute",
    "id": "6e9ebb1f3046d9"
   },
   {
    "de": "irgendwann",
    "tag": "aktif",
    "tr": "günün birinde, belirsiz bir zamanda",
    "example": "Irgendwann möchte ich am Meer wohnen.",
    "id": "45f1744e0dfcfc"
   },
   {
    "de": "der Mars",
    "tag": "konu",
    "tr": "Mars",
    "plural": "Özel ad, bu kullanımda tekil.",
    "id": "7f53b35b02ab07"
   },
   {
    "de": "die Mobilität",
    "tag": "konu",
    "tr": "hareketlilik, ulaşım imkânı",
    "plural": "Bu kullanımda tekil.",
    "id": "aa4420257603f0"
   },
   {
    "de": "der Passagier",
    "tag": "konu",
    "tr": "yolcu (erkek)",
    "plural": "die Passagiere",
    "id": "9fbea145f857bc"
   },
   {
    "de": "die Passagierin",
    "tag": "konu",
    "tr": "yolcu (kadın)",
    "plural": "die Passagierinnen",
    "id": "7b0a19abbcd60c"
   },
   {
    "de": "der Planet",
    "tag": "konu",
    "tr": "gezegen",
    "plural": "die Planeten",
    "id": "6ffce08055fdf6"
   },
   {
    "de": "staubsaugen",
    "tag": "aktif",
    "tr": "elektrikli süpürgeyle süpürmek",
    "example": "Am Samstag muss ich die Wohnung staubsaugen.",
    "id": "f5c876bcf919da"
   },
   {
    "de": "übernehmen",
    "tag": "aktif",
    "tr": "üstlenmek, devralmak",
    "example": "Wer übernimmt morgen meine Schicht?",
    "id": "71cc2600771630"
   },
   {
    "de": "die Wohnanlage",
    "tag": "konu",
    "tr": "konut sitesi",
    "plural": "die Wohnanlagen",
    "id": "ed312a90f029b3"
   },
   {
    "de": "die Prognose",
    "tag": "konu",
    "tr": "öngörü, tahmin",
    "plural": "die Prognosen",
    "id": "3dfe1336fd87d2"
   },
   {
    "de": "von ... aus",
    "tag": "aktif",
    "tr": "bir yerden, bir yeri üs alarak",
    "pattern": "von einem Ort (Dativ) aus",
    "example": "Ich arbeite viel von zu Hause aus.",
    "id": "9b07219e458291"
   },
   {
    "de": "der Anlass",
    "tag": "aktif",
    "tr": "vesile, sebep",
    "plural": "die Anlässe",
    "example": "Gibt es einen besonderen Anlass für das Essen?",
    "id": "3d14a4cbf492a9"
   },
   {
    "de": "Silvester",
    "tag": "konu",
    "tr": "yılbaşı gecesi",
    "plural": "die Silvester",
    "id": "e0487530b5daad"
   },
   {
    "de": "sich vornehmen",
    "tag": "aktif",
    "tr": "bir şeyi yapmaya karar vermek",
    "pattern": "sich (Dativ) etwas vornehmen",
    "example": "Ich habe mir vorgenommen, öfter zu Fuß zu gehen.",
    "id": "a978f4de1439bc"
   },
   {
    "de": "die Ausrede",
    "tag": "aktif",
    "tr": "bahane",
    "plural": "die Ausreden",
    "example": "Ich wollte keine Ausrede erfinden.",
    "id": "591a308ce84c14"
   },
   {
    "de": "befragen",
    "tag": "aktif",
    "tr": "soru sormak, görüşünü almak",
    "pattern": "jemanden zu etwas (Dativ) befragen",
    "example": "Für das Projekt befragen wir die Bewohner des Viertels.",
    "id": "81b2e1d2256cb5"
   },
   {
    "de": "dauernd",
    "tag": "aktif",
    "tr": "sürekli",
    "example": "Mein Nachbar hört dauernd laute Musik.",
    "id": "eb3df188d8f6e1"
   },
   {
    "de": "einfach so",
    "tag": "aktif",
    "tr": "öylesine, sebepsiz yere",
    "example": "Ich habe dir die Blumen einfach so mitgebracht.",
    "id": "aabbe62f41c56d"
   },
   {
    "de": "fassen",
    "tag": "konu",
    "tr": "almak (karar almak)",
    "pattern": "einen Vorsatz fassen",
    "id": "ebb9a9139b8872"
   },
   {
    "de": "frisch",
    "tag": "aktif",
    "tr": "taze, temiz",
    "example": "Ich genieße die Ruhe und die frische Luft.",
    "id": "bfd18b20fad465"
   },
   {
    "de": "der Leser",
    "tag": "aktif",
    "tr": "okur (erkek)",
    "plural": "die Leser",
    "example": "Ein Leser hat der Zeitung einen Brief geschrieben.",
    "id": "e433a92e228515"
   },
   {
    "de": "die Leserin",
    "tag": "aktif",
    "tr": "okur (kadın)",
    "plural": "die Leserinnen",
    "example": "Als Leserin möchte ich mehr über das Thema erfahren.",
    "id": "62455fcb108b00"
   },
   {
    "de": "Süßes",
    "tag": "aktif",
    "tr": "tatlı bir şey",
    "plural": "Bu kullanımda tekil (tatlı bir şey).",
    "example": "Papa, bringst du uns was Süßes aus dem Supermarkt mit?",
    "id": "146460f440a652"
   },
   {
    "de": "der Vorsatz",
    "tag": "konu",
    "tr": "kişinin kendisi için aldığı karar",
    "plural": "die Vorsätze",
    "pattern": "einen Vorsatz fassen",
    "id": "204c9630dacbe5"
   },
   {
    "de": "werden",
    "tag": "aktif",
    "tr": "gelecek zaman kuran yardımcı fiil",
    "pattern": "werden + Infinitiv (Futur I)",
    "example": "Was wird sich in der Zukunft ändern?",
    "id": "9d95fc54070451"
   },
   {
    "de": "das Futur",
    "tag": "tani",
    "tr": "gelecek zaman",
    "plural": "die Future (ünitede tekil kullanılır).",
    "id": "a9ef44176a6d99"
   },
   {
    "de": "die Wahrheit",
    "tag": "aktif",
    "tr": "gerçek, doğru",
    "plural": "die Wahrheiten",
    "example": "Bitte sag mir die Wahrheit.",
    "id": "2e9b52e36071db"
   },
   {
    "de": "gelingen",
    "tag": "aktif",
    "tr": "başarılı olmak, yolunda gitmek",
    "pattern": "etwas gelingt jemandem (Dativ)",
    "example": "Beim zweiten Versuch ist mir der Kuchen gelungen.",
    "id": "84d879864583d6"
   },
   {
    "de": "realisieren",
    "tag": "aktif",
    "tr": "gerçekleştirmek",
    "example": "Wir möchten diese Idee im Herbst realisieren.",
    "id": "eac054bcb35057"
   },
   {
    "de": "das Hauptproblem",
    "tag": "aktif",
    "tr": "temel sorun",
    "plural": "die Hauptprobleme",
    "example": "Das Hauptproblem ist der lange Arbeitsweg.",
    "id": "f2627d57a714e0"
   },
   {
    "de": "konkret",
    "tag": "aktif",
    "tr": "somut, belirgin",
    "example": "Hast du schon einen konkreten Plan?",
    "id": "4890f869079a6d"
   },
   {
    "de": "eventuell",
    "tag": "aktif",
    "tr": "belki, muhtemelen",
    "example": "Eventuell kann ich am Freitag früher kommen.",
    "id": "e1b374319838ba"
   },
   {
    "de": "die n-Deklination",
    "tag": "tani",
    "tr": "n çekimi (bazı eril isimlerin çekimi)",
    "plural": "die n-Deklinationen",
    "id": "eb7a36207eb2db"
   },
   {
    "de": "der Praktikant",
    "tag": "konu",
    "tr": "stajyer (erkek)",
    "plural": "die Praktikanten",
    "id": "14fb50ab28552d"
   },
   {
    "de": "die Praktikantin",
    "tag": "konu",
    "tr": "stajyer (kadın)",
    "plural": "die Praktikantinnen",
    "id": "a34af9abf70326"
   },
   {
    "de": "das Zitat",
    "tag": "konu",
    "tr": "alıntı",
    "plural": "die Zitate",
    "id": "f3864858b4834c"
   },
   {
    "de": "der Affe",
    "tag": "konu",
    "tr": "maymun",
    "plural": "die Affen",
    "id": "3e4b5bc6019803"
   },
   {
    "de": "der Elefant",
    "tag": "konu",
    "tr": "fil",
    "plural": "die Elefanten",
    "id": "6ec9cdbfba96b7"
   },
   {
    "de": "der Löwe",
    "tag": "konu",
    "tr": "aslan",
    "plural": "die Löwen",
    "id": "679627dcc2ede5"
   },
   {
    "de": "der Pädagoge",
    "tag": "konu",
    "tr": "eğitimci (erkek)",
    "plural": "die Pädagogen",
    "id": "bc50e44dc3f75d"
   },
   {
    "de": "die Pädagogin",
    "tag": "konu",
    "tr": "eğitimci (kadın)",
    "plural": "die Pädagoginnen",
    "id": "3e267b3bfde216"
   },
   {
    "de": "die Vokallänge",
    "tag": "tani",
    "tr": "ünlü sesin uzunluğu",
    "plural": "die Vokallängen",
    "id": "a82a8cf3833d74"
   },
   {
    "de": "anonym",
    "tag": "aktif",
    "tr": "anonim, isimsiz",
    "example": "Die Antworten auf die Umfrage bleiben anonym.",
    "id": "d58853467cbcd8"
   },
   {
    "de": "der Arbeitsort",
    "tag": "konu",
    "tr": "çalışılan yer",
    "plural": "die Arbeitsorte",
    "id": "15ea3a12a1a704"
   },
   {
    "de": "sich aufhalten",
    "tag": "aktif",
    "tr": "bir yerde bulunmak, vakit geçirmek",
    "pattern": "sich an einem Ort (Dativ) aufhalten",
    "example": "Sie hält sich viel in der Küche der WG auf.",
    "id": "411e419d692b5d"
   },
   {
    "de": "ausgehen",
    "tag": "aktif",
    "cue": "von + D.",
    "tr": "varsaymak",
    "pattern": "von etwas (Dativ) ausgehen · Experten gehen davon aus, dass ...",
    "example": "Wir gehen davon aus, dass der Bus pünktlich kommt.",
    "id": "7aa120c2b56bd2"
   },
   {
    "de": "autonom",
    "tag": "konu",
    "tr": "özerk, kendi kendine çalışan",
    "id": "1b15930eae207e"
   },
   {
    "de": "sich befinden",
    "tag": "aktif",
    "tr": "bulunmak",
    "pattern": "sich an einem Ort (Dativ) befinden",
    "example": "Die nächste Apotheke befindet sich am Marktplatz.",
    "id": "0eb48cfeb629ad"
   },
   {
    "de": "begegnen",
    "tag": "aktif",
    "tr": "karşılaşmak",
    "pattern": "jemandem (Dativ) begegnen",
    "example": "Gestern bin ich im Bus meiner Nachbarin begegnet.",
    "id": "50b4be6f02d1d7"
   },
   {
    "de": "der Dienstleistungsbereich",
    "tag": "tani",
    "tr": "hizmet sektörü",
    "plural": "die Dienstleistungsbereiche",
    "id": "4b6bea6a7f1791"
   },
   {
    "de": "die Erholungsmöglichkeit",
    "tag": "konu",
    "tr": "dinlenme olanağı",
    "plural": "die Erholungsmöglichkeiten",
    "id": "b71f9ca6722762"
   },
   {
    "de": "das Fünftel",
    "tag": "konu",
    "tr": "beşte bir",
    "plural": "die Fünftel",
    "id": "08a5a58915d9ff"
   },
   {
    "de": "der Fußweg",
    "tag": "aktif",
    "tr": "yaya yolu, yürüme mesafesi",
    "plural": "die Fußwege",
    "example": "Von der Haltestelle sind es zehn Minuten Fußweg.",
    "id": "d9afb58dc72a7e"
   },
   {
    "de": "die Grünfläche",
    "tag": "konu",
    "tr": "yeşil alan",
    "plural": "die Grünflächen",
    "id": "4ef2fe74721e28"
   },
   {
    "de": "der Hausbewohner",
    "tag": "konu",
    "tr": "bina sakini (erkek)",
    "plural": "die Hausbewohner",
    "id": "9725e98645ea87"
   },
   {
    "de": "die Hausbewohnerin",
    "tag": "konu",
    "tr": "bina sakini (kadın)",
    "plural": "die Hausbewohnerinnen",
    "id": "f1ee0d4f897ecc"
   },
   {
    "de": "die Hausfassade",
    "tag": "tani",
    "tr": "binanın dış cephesi",
    "plural": "die Hausfassaden",
    "id": "6943a523988afd"
   },
   {
    "de": "heutig",
    "tag": "aktif",
    "tr": "günümüzdeki",
    "example": "Heutige Fahrzeuge können noch nicht fliegen.",
    "id": "2644df32147851"
   },
   {
    "de": "das Homeoffice",
    "tag": "konu",
    "tr": "evden çalışma",
    "plural": "die Homeoffices (evdeki çalışma alanları). Ünitede tekil kullanılır.",
    "id": "70781d091c51f1"
   },
   {
    "de": "längst",
    "tag": "aktif",
    "tr": "çoktan",
    "example": "Der Bus ist längst abgefahren.",
    "id": "c5b511bdc5cf19"
   },
   {
    "de": "lauten",
    "tag": "aktif",
    "tr": "şöyle olmak (ad, soru veya adres için)",
    "pattern": "Wie lautet …?",
    "example": "Wie lautet Ihre neue Adresse?",
    "id": "7f5634434e058a"
   },
   {
    "de": "die Lebensqualität",
    "tag": "aktif",
    "tr": "yaşam kalitesi",
    "plural": "die Lebensqualitäten (ünitede tekil kullanılır).",
    "example": "Weniger Verkehr würde unsere Lebensqualität verbessern.",
    "id": "2c3e47b36dfd2b"
   },
   {
    "de": "lebenswert",
    "tag": "konu",
    "tr": "yaşanmaya değer",
    "id": "542b23d5a905ea"
   },
   {
    "de": "das Mikro-Wohnen",
    "tag": "tani",
    "tr": "çok küçük bir konutta yaşama",
    "plural": "Bu kullanımda tekil.",
    "id": "1eb8a35944fa53"
   },
   {
    "de": "miteinander",
    "tag": "aktif",
    "tr": "birbirleriyle",
    "example": "Wir reden oft miteinander über unsere Pläne.",
    "id": "0f2cc5954bb650"
   },
   {
    "de": "das Prinzip",
    "tag": "aktif",
    "tr": "ilke, prensip",
    "plural": "die Prinzipien",
    "example": "Wir arbeiten nach dem Prinzip, dass jeder mitreden darf.",
    "id": "0761d6430a77be"
   },
   {
    "de": "das Privatauto",
    "tag": "konu",
    "tr": "özel otomobil",
    "plural": "die Privatautos",
    "id": "d4790998a27e46"
   },
   {
    "de": "die Rolle",
    "tag": "aktif",
    "tr": "rol, önem",
    "plural": "die Rollen",
    "pattern": "eine Rolle spielen",
    "example": "Geld spielt für viele eine wichtige Rolle im Leben.",
    "id": "8b715930c8d89a"
   },
   {
    "de": "die Solarzelle",
    "tag": "konu",
    "tr": "güneş hücresi",
    "plural": "die Solarzellen",
    "id": "b6b6b6781c3bb9"
   },
   {
    "de": "spielen",
    "tag": "aktif",
    "tr": "rol oynamak",
    "pattern": "eine wichtige Rolle spielen",
    "example": "Geld spielt für viele eine wichtige Rolle im Leben.",
    "id": "e25b7c30cca5ca"
   },
   {
    "de": "das Stadtviertel",
    "tag": "konu",
    "tr": "semt",
    "plural": "die Stadtviertel",
    "id": "05b224215ad475"
   },
   {
    "de": "vergrößern",
    "tag": "aktif",
    "tr": "büyütmek",
    "example": "Kannst du die Schrift auf dem Bildschirm vergrößern?",
    "id": "9f16ec0f9ab155"
   },
   {
    "de": "voraussichtlich",
    "tag": "aktif",
    "tr": "tahminen, büyük olasılıkla",
    "example": "Der Zug kommt voraussichtlich um zehn Uhr an.",
    "id": "173bbde3212f0e"
   },
   {
    "de": "wachsen",
    "tag": "aktif",
    "tr": "büyümek",
    "example": "Unsere Stadt wächst seit einigen Jahren.",
    "id": "41a18a46c702bb"
   },
   {
    "de": "die Windturbine",
    "tag": "tani",
    "tr": "rüzgâr türbini",
    "plural": "die Windturbinen",
    "id": "2c1a0a7e37e1be"
   },
   {
    "de": "die Akademie",
    "tag": "konu",
    "tr": "akademi",
    "plural": "die Akademien",
    "id": "6a9ef3d2e4edce"
   },
   {
    "de": "das Altenheim",
    "tag": "konu",
    "tr": "huzurevi",
    "plural": "die Altenheime",
    "id": "a0f312c19e3c54"
   },
   {
    "de": "das Fundbüro",
    "tag": "konu",
    "tr": "kayıp eşya bürosu",
    "plural": "die Fundbüros",
    "id": "d5999add578c7a"
   },
   {
    "de": "die Fußgängerzone",
    "tag": "konu",
    "tr": "yayalara ayrılmış bölge",
    "plural": "die Fußgängerzonen",
    "id": "f0d770b16f175e"
   },
   {
    "de": "das Hallenbad",
    "tag": "konu",
    "tr": "kapalı yüzme havuzu",
    "plural": "die Hallenbäder",
    "id": "ebe80d7591c64c"
   },
   {
    "de": "die Kindertagesstätte",
    "tag": "konu",
    "tr": "gündüz çocuk bakım merkezi",
    "plural": "die Kindertagesstätten",
    "id": "562faff175748b"
   },
   {
    "de": "der Kiosk",
    "tag": "konu",
    "tr": "büfe",
    "plural": "die Kioske",
    "id": "7e2435b64f31d6"
   },
   {
    "de": "die Klinik",
    "tag": "konu",
    "tr": "klinik",
    "plural": "die Kliniken",
    "id": "668410be1b5468"
   },
   {
    "de": "der Tierpark",
    "tag": "konu",
    "tr": "hayvanat bahçesi",
    "plural": "die Tierparks",
    "id": "ff2d7104173545"
   },
   {
    "de": "die Volkshochschule",
    "tag": "konu",
    "tr": "halk eğitim merkezi",
    "plural": "die Volkshochschulen",
    "id": "3ee81149478cde"
   },
   {
    "de": "der Zirkus",
    "tag": "konu",
    "tr": "sirk",
    "plural": "die Zirkusse",
    "id": "98909f523bb83a"
   },
   {
    "de": "der Anteil",
    "tag": "aktif",
    "tr": "pay, oran",
    "plural": "die Anteile",
    "pattern": "der Anteil an etwas (Dativ)",
    "example": "Der Anteil der Radfahrer steigt jedes Jahr.",
    "id": "ab7d3841973c01"
   },
   {
    "de": "umformulieren",
    "tag": "aktif",
    "tr": "başka sözcüklerle ifade etmek",
    "example": "Kannst du die Frage bitte umformulieren?",
    "id": "11db0289dbf232"
   },
   {
    "de": "der Kasus",
    "tag": "tani",
    "tr": "ismin hâli",
    "plural": "die Kasus (ünitede tekil kullanılır).",
    "id": "31fa16590eec77"
   },
   {
    "de": "der Bürgermeister",
    "tag": "konu",
    "tr": "belediye başkanı (erkek)",
    "plural": "die Bürgermeister",
    "id": "a23ac52cc757e3"
   },
   {
    "de": "die Bürgermeisterin",
    "tag": "konu",
    "tr": "belediye başkanı (kadın)",
    "plural": "die Bürgermeisterinnen",
    "id": "7fd742ff7a0ac8"
   },
   {
    "de": "die Bildung",
    "tag": "konu",
    "tr": "eğitim",
    "plural": "die Bildungen (oluşumlar). Ünitede tekil kullanılır.",
    "id": "e8cc79d8377924"
   },
   {
    "de": "möglicherweise",
    "tag": "aktif",
    "tr": "belki, olasılıkla",
    "example": "Möglicherweise zieht sie nächstes Jahr nach Köln.",
    "id": "aef33fb64b8c10"
   },
   {
    "de": "die Verkehrssituation",
    "tag": "konu",
    "tr": "trafik ve ulaşım durumu",
    "plural": "die Verkehrssituationen",
    "id": "20d662df219887"
   },
   {
    "de": "der Wohnraum",
    "tag": "konu",
    "tr": "konut alanı",
    "plural": "die Wohnräume",
    "id": "cdff646650fe32"
   },
   {
    "de": "die Vorfreude",
    "tag": "aktif",
    "tr": "bir şeyi önceden heyecanla bekleme",
    "plural": "die Vorfreuden (ünitede tekil kullanılır).",
    "example": "Die Vorfreude auf unseren Urlaub ist groß.",
    "id": "c5836a569a8cd6"
   },
   {
    "de": "die Melodie",
    "tag": "konu",
    "tr": "melodi",
    "plural": "die Melodien",
    "id": "8c0c699497f0c9"
   },
   {
    "de": "der Rhythmus",
    "tag": "konu",
    "tr": "ritim",
    "plural": "die Rhythmen",
    "id": "e68ad1314e5b1e"
   },
   {
    "de": "der Stern",
    "tag": "konu",
    "tr": "yıldız",
    "plural": "die Sterne",
    "id": "d975571d5b4da4"
   },
   {
    "de": "dahin",
    "tag": "aktif",
    "tr": "oraya, o zamana kadar",
    "example": "Bis dahin haben wir noch drei Wochen Zeit.",
    "id": "5cc3cbe7f5d908"
   },
   {
    "de": "grad",
    "tag": "aktif",
    "tr": "şu anda, tam şimdi (günlük dil)",
    "example": "Ich bin grad im Bus und rufe später zurück.",
    "id": "e07764a1f392f2"
   },
   {
    "de": "die Hürde",
    "tag": "aktif",
    "tr": "engel",
    "plural": "die Hürden",
    "example": "Die Sprache war am Anfang die größte Hürde.",
    "id": "72699c298c2682"
   },
   {
    "de": "in der Lage sein",
    "tag": "aktif",
    "tr": "yapabilecek durumda olmak",
    "pattern": "in der Lage sein, etwas zu tun",
    "example": "Ich bin grade nicht in der Lage, mich zu bewegen.",
    "id": "c281fc421614ac"
   },
   {
    "de": "die Liedzeile",
    "tag": "konu",
    "tr": "şarkı dizesi",
    "plural": "die Liedzeilen",
    "id": "f0a3c583fd0f46"
   },
   {
    "de": "nachdenken",
    "tag": "aktif",
    "tr": "üzerinde düşünmek",
    "pattern": "über etwas (Akkusativ) nachdenken",
    "example": "Ich muss über deinen Vorschlag nachdenken.",
    "id": "dc2514c3db5359"
   },
   {
    "de": "schweben",
    "tag": "konu",
    "tr": "havada süzülmek",
    "id": "614fa7d2daf187"
   },
   {
    "de": "selber",
    "tag": "aktif",
    "tr": "kendisi, bizzat",
    "example": "Diese Tasche habe ich selber gemacht.",
    "id": "c48c11f80b56b0"
   },
   {
    "de": "stapeln",
    "tag": "aktif",
    "tr": "üst üste dizmek",
    "example": "Wir stapeln die Kisten an der Wand.",
    "id": "e5f1e25697f963"
   },
   {
    "de": "die Tiefe",
    "tag": "konu",
    "tr": "derinlik",
    "plural": "die Tiefen",
    "id": "a7f58c3302ddd8"
   },
   {
    "de": "die Umschreibung",
    "tag": "konu",
    "tr": "başka sözlerle anlatım",
    "plural": "die Umschreibungen",
    "id": "f200c16b2c00d3"
   },
   {
    "de": "bewerten",
    "tag": "aktif",
    "tr": "değerlendirmek",
    "example": "Wie bewerten Sie das Angebot?",
    "id": "0a769a9d1c07ff"
   },
   {
    "de": "kitschig",
    "tag": "konu",
    "tr": "aşırı süslü, zevksizce duygusal",
    "id": "e48396c211891a"
   },
   {
    "de": "verständlich",
    "tag": "aktif",
    "tr": "anlaşılır",
    "example": "Die Erklärung war auch für Anfänger verständlich.",
    "id": "61716ccbcd5a71"
   },
   {
    "de": "der Bass",
    "tag": "konu",
    "tr": "bas (ses veya çalgı)",
    "plural": "die Bässe",
    "id": "e26f6ed3dc3efb"
   },
   {
    "de": "die Flöte",
    "tag": "konu",
    "tr": "flüt",
    "plural": "die Flöten",
    "id": "c7c98d1516dec0"
   },
   {
    "de": "das Musikinstrument",
    "tag": "konu",
    "tr": "müzik aleti",
    "plural": "die Musikinstrumente",
    "id": "f96932cfe0cac8"
   },
   {
    "de": "das Piano",
    "tag": "konu",
    "tr": "piyano",
    "plural": "die Pianos",
    "id": "c29473426b99a2"
   },
   {
    "de": "das Schlagzeug",
    "tag": "konu",
    "tr": "bateri",
    "plural": "die Schlagzeuge",
    "id": "345bf0f371fb4f"
   },
   {
    "de": "die Violine",
    "tag": "konu",
    "tr": "keman",
    "plural": "die Violinen",
    "id": "e4b5b792cf12e4"
   },
   {
    "de": "die Auszeichnung",
    "tag": "konu",
    "tr": "ödül, onurlandırma",
    "plural": "die Auszeichnungen",
    "id": "8ba6bb26d461cc"
   },
   {
    "de": "die Biografie",
    "tag": "konu",
    "tr": "biyografi",
    "plural": "die Biografien",
    "id": "d419ff2e61390e"
   },
   {
    "de": "die Casting-Show",
    "tag": "konu",
    "tr": "yetenek seçme programı",
    "plural": "die Casting-Shows",
    "id": "769c5f7de6809f"
   },
   {
    "de": "die Charts",
    "tag": "konu",
    "tr": "müzik listeleri",
    "plural": "die Charts (madde zaten çoğul).",
    "id": "d4e5c427da4cf9"
   },
   {
    "de": "der Coversong",
    "tag": "tani",
    "tr": "başkasının şarkısının yeni yorumu",
    "plural": "die Coversongs",
    "id": "b84739de88354f"
   },
   {
    "de": "die Jury",
    "tag": "konu",
    "tr": "jüri",
    "plural": "die Jurys",
    "id": "b9e37108d17996"
   },
   {
    "de": "der Preis",
    "tag": "konu",
    "tr": "ödül",
    "plural": "die Preise",
    "id": "21e6836af603fa"
   },
   {
    "de": "der Songwriter",
    "tag": "konu",
    "tr": "şarkı yazarı (erkek)",
    "plural": "die Songwriter",
    "id": "cfc90b9f9d9d7a"
   },
   {
    "de": "die Songwriterin",
    "tag": "konu",
    "tr": "şarkı yazarı (kadın)",
    "plural": "die Songwriterinnen",
    "id": "f08dbfdceb46dc"
   },
   {
    "de": "mitsingen",
    "tag": "konu",
    "tr": "birlikte şarkı söylemek",
    "id": "b1a8a77ea4bd4f"
   },
   {
    "de": "der Song",
    "tag": "konu",
    "tr": "şarkı",
    "plural": "die Songs",
    "id": "83c6071c6c46e5"
   },
   {
    "de": "der Songtitel",
    "tag": "konu",
    "tr": "şarkı adı",
    "plural": "die Songtitel",
    "id": "883478ef0b9b4b"
   },
   {
    "de": "bezeichnen",
    "tag": "aktif",
    "tr": "adlandırmak, nitelendirmek",
    "pattern": "jemanden / etwas als … bezeichnen",
    "example": "Meine Freunde bezeichnen mich als geduldig.",
    "id": "82c4df86865ef6"
   },
   {
    "de": "die Bezeichnung",
    "tag": "aktif",
    "tr": "adlandırma, terim",
    "plural": "die Bezeichnungen",
    "example": "Was bedeutet diese Bezeichnung auf dem Formular?",
    "id": "c603240bf57f76"
   },
   {
    "de": "der Doktorand",
    "tag": "tani",
    "tr": "doktora öğrencisi (erkek)",
    "plural": "die Doktoranden",
    "id": "b8aac2c5099352"
   },
   {
    "de": "die Doktorandin",
    "tag": "tani",
    "tr": "doktora öğrencisi (kadın)",
    "plural": "die Doktorandinnen",
    "id": "ff7ccfe74127f8"
   },
   {
    "de": "der Internationalismus",
    "tag": "tani",
    "tr": "birçok dilde benzer biçimde kullanılan sözcük",
    "plural": "die Internationalismen",
    "id": "aa18d17f44c0b6"
   },
   {
    "de": "der Fortschritt",
    "tag": "aktif",
    "tr": "ilerleme",
    "plural": "die Fortschritte",
    "example": "Beim Klavierspielen merke ich langsam einen Fortschritt.",
    "id": "075ab4a6b22518"
   },
   {
    "de": "das Labor",
    "tag": "konu",
    "tr": "laboratuvar",
    "plural": "die Labore",
    "id": "d00b3fb59a98d6"
   },
   {
    "de": "die Gewohnheit",
    "tag": "aktif",
    "tr": "alışkanlık",
    "plural": "die Gewohnheiten",
    "example": "Welche Gewohnheit möchtest du im neuen Jahr ändern?",
    "id": "c1ede0ebe6a08a"
   },
   {
    "de": "eine Rolle spielen",
    "tag": "aktif",
    "tr": "rol oynamak, önemli olmak",
    "example": "Geld spielt für viele eine wichtige Rolle im Leben.",
    "id": "65da0b7e7f6039"
   },
   {
    "de": "etwas Süßes",
    "tag": "aktif",
    "tr": "tatlı bir şey",
    "plural": "Bu kullanımda tekil (tatlı bir şey).",
    "example": "Papa, bringst du uns was Süßes aus dem Supermarkt mit?",
    "id": "5100131aa84f2c"
   }
  ]
 },
 {
  "title": "Zwischenmenschliches",
  "words": [
   {
    "de": "zwischenmenschlich",
    "tag": "konu",
    "tr": "insanlar arası",
    "id": "e64b491d6aca90"
   },
   {
    "de": "decken",
    "tag": "aktif",
    "tr": "kurmak (sofrayı)",
    "pattern": "den Tisch decken",
    "example": "Ich decke den Tisch für unsere Gäste.",
    "id": "97465deb7088e8"
   },
   {
    "de": "die Erhöhung",
    "tag": "aktif",
    "tr": "artış, zam",
    "plural": "die Erhöhungen",
    "example": "Die Erhöhung der Miete trifft uns hart.",
    "id": "fe175d35cb8794"
   },
   {
    "de": "die Forderung",
    "tag": "aktif",
    "tr": "talep",
    "plural": "die Forderungen",
    "example": "Unsere wichtigste Forderung sind längere Öffnungszeiten.",
    "id": "3c547c1fdbdcd6"
   },
   {
    "de": "das Gelände",
    "tag": "konu",
    "tr": "arazi, saha",
    "plural": "die Gelände",
    "id": "f7d8e4539f0efd"
   },
   {
    "de": "die Gelegenheit",
    "tag": "aktif",
    "tr": "fırsat",
    "plural": "die Gelegenheiten",
    "example": "Beim Sommerfest hatte ich Gelegenheit, die Nachbarn kennenzulernen.",
    "id": "6ea0f7736d413c"
   },
   {
    "de": "der Grill",
    "tag": "konu",
    "tr": "mangal",
    "plural": "die Grills",
    "id": "4f52aa65c9538e"
   },
   {
    "de": "hassen",
    "tag": "aktif",
    "tr": "nefret etmek",
    "example": "Ich hasse es, wenn man mich beim Reden unterbricht.",
    "id": "c047bfd146eaae"
   },
   {
    "de": "das Institut",
    "tag": "konu",
    "tr": "enstitü",
    "plural": "die Institute",
    "id": "1048b8be78f78d"
   },
   {
    "de": "die Kabine",
    "tag": "konu",
    "tr": "kabin",
    "plural": "die Kabinen",
    "id": "78abb3e691ce62"
   },
   {
    "de": "klären",
    "tag": "aktif",
    "tr": "açıklığa kavuşturmak",
    "example": "Können wir das Missverständnis heute klären?",
    "id": "6e73d7ec824679"
   },
   {
    "de": "die Krankenkasse",
    "tag": "konu",
    "tr": "sağlık sigortası kurumu",
    "plural": "die Krankenkassen",
    "id": "65e17992aa9698"
   },
   {
    "de": "das Lagerfeuer",
    "tag": "konu",
    "tr": "kamp ateşi",
    "plural": "die Lagerfeuer",
    "id": "4a3bac65f4feb0"
   },
   {
    "de": "die Mahnung",
    "tag": "konu",
    "tr": "ödeme uyarısı, ihtar",
    "plural": "die Mahnungen",
    "id": "5396a34aad0a22"
   },
   {
    "de": "die Pflicht",
    "tag": "aktif",
    "tr": "görev, yükümlülük",
    "plural": "die Pflichten",
    "example": "Eltern haben die Pflicht, für ihre Kinder zu sorgen.",
    "id": "0ab35904c26e8e"
   },
   {
    "de": "der Präsident",
    "tag": "konu",
    "tr": "başkan (erkek)",
    "plural": "die Präsidenten",
    "id": "45bfc2d77ee98b"
   },
   {
    "de": "die Präsidentin",
    "tag": "konu",
    "tr": "başkan (kadın)",
    "plural": "die Präsidentinnen",
    "id": "8a279397376802"
   },
   {
    "de": "der Prof",
    "tag": "tani",
    "tr": "profesör (günlük dil)",
    "plural": "die Profs",
    "id": "66b1d43ec6fbb2"
   },
   {
    "de": "der Schatz",
    "tag": "aktif",
    "tr": "canım, sevgilim (hitap)",
    "plural": "die Schätze",
    "example": "Mein Schatz, hast du heute Abend Zeit?",
    "id": "6d4ace1d0e39f5"
   },
   {
    "de": "schätzen",
    "tag": "aktif",
    "tr": "tahmin etmek, sanmak",
    "pattern": "schätzen, dass …",
    "example": "Ich schätze, so tolle Nachbarn findet man selten.",
    "id": "a157060a45eafc"
   },
   {
    "de": "die Spätschicht",
    "tag": "konu",
    "tr": "geç vardiya",
    "plural": "die Spätschichten",
    "id": "9f9f7db0d1e2de"
   },
   {
    "de": "streiken",
    "tag": "konu",
    "tr": "grev yapmak",
    "id": "b78c9410a994db"
   },
   {
    "de": "die Teilnahme",
    "tag": "aktif",
    "tr": "katılım",
    "plural": "Bu kullanımda tekil.",
    "example": "Vielen Dank für Ihre Teilnahme an der Versammlung.",
    "id": "153e774a499f99"
   },
   {
    "de": "die Versammlung",
    "tag": "konu",
    "tr": "toplantı",
    "plural": "die Versammlungen",
    "id": "a467c0303ac96b"
   },
   {
    "de": "sich verspäten",
    "tag": "aktif",
    "tr": "gecikmek",
    "pattern": "sich um eine Zeitspanne (Akkusativ) verspäten",
    "example": "Ich verspäte mich um zehn Minuten.",
    "id": "2cb6d6061874fb"
   },
   {
    "de": "das Verständnis",
    "tag": "aktif",
    "cue": "Verständnis haben für + A.",
    "tr": "anlayış",
    "plural": "die Verständnisse (farklı anlayışlar). Ünitede tekil kullanılır.",
    "pattern": "Verständnis für jemanden / etwas (Akkusativ) haben",
    "example": "Vielen Dank für Ihr Verständnis.",
    "id": "ee0ad7dc3dc221"
   },
   {
    "de": "die Vorstellung",
    "tag": "konu",
    "tr": "tanıtım, bir kişinin takdim edilmesi",
    "plural": "die Vorstellungen",
    "example": "Kommst du zur Vorstellung der neuen Präsidentin?",
    "id": "6876fab5e811e1"
   },
   {
    "de": "hervorheben",
    "tag": "aktif",
    "tr": "vurgulamak",
    "example": "Ich möchte einen Punkt besonders hervorheben.",
    "id": "eacaa14a523585"
   },
   {
    "de": "schätzen",
    "tag": "aktif",
    "cue": "an + D.",
    "tr": "bir özelliğe değer vermek",
    "pattern": "etwas an jemandem (Dativ) schätzen",
    "example": "An meinem Chef schätze ich vor allem seine Ruhe und Freundlichkeit.",
    "id": "782f6e21947423"
   },
   {
    "de": "aus den Augen verlieren",
    "tag": "aktif",
    "tr": "görüşmez olmak, izini kaybetmek",
    "pattern": "jemanden aus den Augen verlieren",
    "example": "Meine Freunde aus der Kindheit habe ich leider aus den Augen verloren.",
    "id": "91fb931401a9d0"
   },
   {
    "de": "die Ausgabe",
    "tag": "konu",
    "tr": "sayı (derginin baskısı)",
    "plural": "die Ausgaben",
    "example": "Lesen Sie den spannenden Artikel in der Juli-Ausgabe.",
    "id": "ac9b212b73c6fa"
   },
   {
    "de": "beim Alten bleiben",
    "tag": "aktif",
    "tr": "eskisi gibi kalmak",
    "example": "Früher dachte ich, dass immer alles beim Alten bleibt.",
    "id": "bdec154a6811ea"
   },
   {
    "de": "berufstätig",
    "tag": "aktif",
    "tr": "bir işte çalışan",
    "example": "Seit Oktober bin ich wieder berufstätig.",
    "id": "99e0b774bf87d2"
   },
   {
    "de": "beschließen",
    "tag": "aktif",
    "tr": "karar vermek",
    "pattern": "beschließen, etwas zu tun",
    "example": "Wir haben beschlossen, öfter zusammen zu kochen.",
    "id": "170c8f78c0a4db"
   },
   {
    "de": "die Clique",
    "tag": "konu",
    "tr": "arkadaş grubu",
    "plural": "die Cliquen",
    "id": "4ade85504a2417"
   },
   {
    "de": "eingespannt sein",
    "tag": "aktif",
    "tr": "çok meşgul olmak",
    "example": "Meine Freunde und ich sind alle beruflich stark eingespannt.",
    "id": "54740a28aa9991"
   },
   {
    "de": "entgegen",
    "tag": "tani",
    "cue": "+ D.",
    "tr": "aksine, tersine",
    "pattern": "entgegen + Dativ",
    "id": "1c9790c593917f"
   },
   {
    "de": "die Erwartung",
    "tag": "aktif",
    "tr": "beklenti",
    "plural": "die Erwartungen",
    "example": "Welche Erwartungen hast du an den neuen Kurs?",
    "id": "819b4b755a6615"
   },
   {
    "de": "die Ewigkeit",
    "tag": "aktif",
    "tr": "çok uzun süre, sonsuzluk",
    "plural": "die Ewigkeiten",
    "example": "Wir haben uns ja eine Ewigkeit nicht gesehen!",
    "id": "d8790befd24194"
   },
   {
    "de": "feststellen",
    "tag": "aktif",
    "tr": "tespit etmek, fark etmek",
    "example": "Ich habe festgestellt, dass mir die Gruppenarbeit hilft.",
    "id": "e2ab3bf5f98a8c"
   },
   {
    "de": "die Freundschaftsgeschichte",
    "tag": "tani",
    "tr": "arkadaşlık öyküsü",
    "plural": "die Freundschaftsgeschichten",
    "id": "b2484b35748c40"
   },
   {
    "de": "das Gespräch",
    "tag": "aktif",
    "tr": "sohbet, konuşma",
    "plural": "die Gespräche",
    "pattern": "mit jemandem (Dativ) ins Gespräch kommen",
    "example": "Beim Kochen kamen wir schnell ins Gespräch.",
    "id": "34c9b96d86cc9d"
   },
   {
    "de": "guttun",
    "tag": "aktif",
    "tr": "iyi gelmek",
    "pattern": "jemandem (Dativ) guttun",
    "example": "Ein Spaziergang tut mir nach der Arbeit gut.",
    "id": "bfb9f0960bab1e"
   },
   {
    "de": "halten",
    "tag": "aktif",
    "tr": "sürmek, devam etmek",
    "example": "Unsere Freundschaft hält schon seit 20 Jahren.",
    "id": "e020f5cdc2b475"
   },
   {
    "de": "der Konflikt",
    "tag": "aktif",
    "tr": "anlaşmazlık",
    "plural": "die Konflikte",
    "example": "Wir möchten den Konflikt in Ruhe lösen.",
    "id": "7da177ca1a16af"
   },
   {
    "de": "kräftig",
    "tag": "aktif",
    "tr": "güçlü, kuvvetli",
    "example": "Der Wind war so kräftig, dass die Tür zufiel.",
    "id": "152443f22db24e"
   },
   {
    "de": "nachdem",
    "tag": "aktif",
    "tr": "-dikten sonra",
    "pattern": "nachdem + Nebensatz (Verb am Ende)",
    "example": "Nachdem wir gegessen hatten, gingen wir spazieren.",
    "id": "cf5251f0a92a71"
   },
   {
    "de": "selbe",
    "tag": "aktif",
    "tr": "aynı",
    "example": "Inga und ich wohnen im selben Haus.",
    "id": "951d17b56b850d"
   },
   {
    "de": "der Studienplatz",
    "tag": "konu",
    "tr": "üniversitede öğrenim kontenjanı",
    "plural": "die Studienplätze",
    "id": "e0cc9b35bf7346"
   },
   {
    "de": "verlieren",
    "tag": "aktif",
    "tr": "kaybetmek (kalıpta bağlantıyı kaybetmek)",
    "pattern": "jemanden aus den Augen verlieren",
    "example": "Nach dem Umzug haben wir uns aus den Augen verloren.",
    "id": "39fe423fc72676"
   },
   {
    "de": "sich verstehen",
    "tag": "aktif",
    "cue": "mit + D.",
    "tr": "birisiyle anlaşmak",
    "pattern": "sich mit jemandem (Dativ) verstehen",
    "example": "Ich verstehe mich nicht so gut mit meinem Mitbewohner.",
    "id": "04949b7c13af61"
   },
   {
    "de": "der Weg",
    "tag": "aktif",
    "tr": "yol (kalıpta tesadüfen karşılaşmak)",
    "plural": "die Wege",
    "pattern": "jemandem (Dativ) über den Weg laufen",
    "example": "Meiner besten Freundin bin ich zufällig über den Weg gelaufen.",
    "id": "5eef31d5519055"
   },
   {
    "de": "zusammenstoßen",
    "tag": "aktif",
    "tr": "çarpışmak",
    "pattern": "mit jemandem / etwas (Dativ) zusammenstoßen",
    "example": "Auf dem Radweg bin ich fast mit einem Hund zusammengestoßen.",
    "id": "d3630856c539bd"
   },
   {
    "de": "zusammenwohnen",
    "tag": "aktif",
    "tr": "birlikte oturmak, aynı evde yaşamak",
    "pattern": "mit jemandem (Dativ) zusammenwohnen",
    "example": "Wir wohnen seit zwei Jahren zusammen.",
    "id": "6a17f6fa1a7b55"
   },
   {
    "de": "die Bildung",
    "tag": "konu",
    "tr": "oluşturuluş, bir dilbilgisi biçimini kurma",
    "plural": "die Bildungen (oluşumlar). Ünitede tekil kullanılır.",
    "example": "Wie ist die Bildung des Plusquamperfekts?",
    "id": "41ea1838d9f373"
   },
   {
    "de": "die Gegenwart",
    "tag": "konu",
    "tr": "şimdiki zaman",
    "plural": "Bu kullanımda tekil.",
    "id": "0c87747771ecd0"
   },
   {
    "de": "das Plusquamperfekt",
    "tag": "tani",
    "tr": "geçmişin öncesini bildiren zaman",
    "plural": "die Plusquamperfekte (ünitede tekil kullanılır).",
    "id": "084ffa334f37b8"
   },
   {
    "de": "die Vorvergangenheit",
    "tag": "tani",
    "tr": "geçmişte başka bir olaydan önceki zaman",
    "plural": "Bu kullanımda tekil.",
    "id": "756fb78f104046"
   },
   {
    "de": "das Netzwerk",
    "tag": "konu",
    "tr": "iletişim ağı",
    "plural": "die Netzwerke",
    "id": "c5137ece00332e"
   },
   {
    "de": "die Konfliktsituation",
    "tag": "konu",
    "tr": "çatışma durumu",
    "plural": "die Konfliktsituationen",
    "id": "7459c5426e1b06"
   },
   {
    "de": "bevor",
    "tag": "aktif",
    "tr": "-meden önce",
    "pattern": "bevor + Nebensatz (Verb am Ende)",
    "example": "Bevor wir anfangen, schalte ich mein Handy aus.",
    "id": "6cfa64e4ab5142"
   },
   {
    "de": "erschöpft",
    "tag": "aktif",
    "tr": "bitkin",
    "example": "Nach der langen Fahrt war ich erschöpft.",
    "id": "1276e12191f409"
   },
   {
    "de": "seit",
    "tag": "aktif",
    "tr": "-den beri",
    "pattern": "seit + Nebensatz (Verb am Ende)",
    "example": "Seit ich dich kenne, bin ich glücklich.",
    "id": "64ebf95487a93f"
   },
   {
    "de": "seitdem",
    "tag": "aktif",
    "tr": "-diğinden beri",
    "pattern": "seitdem + Nebensatz (Verb am Ende)",
    "example": "Seitdem du den Job gewechselt hast, bist du immer gestresst.",
    "id": "7555032cf2d0d7"
   },
   {
    "de": "während",
    "tag": "aktif",
    "tr": "-iken, sırasında",
    "pattern": "während + Nebensatz (Verb am Ende)",
    "example": "Ich putze, während ich telefoniere.",
    "id": "ba469462847ffa"
   },
   {
    "de": "der Schülerjob",
    "tag": "konu",
    "tr": "okul öğrencisinin yaptığı iş",
    "plural": "die Schülerjobs",
    "id": "97efb2db0a13ad"
   },
   {
    "de": "akzeptieren",
    "tag": "aktif",
    "tr": "kabul etmek",
    "example": "Wir müssen ihre Entscheidung akzeptieren.",
    "id": "6298f825876fea"
   },
   {
    "de": "bereit sein",
    "tag": "aktif",
    "cue": "zu + D.",
    "tr": "hazır veya istekli olmak",
    "pattern": "zu etwas (Dativ) bereit sein",
    "example": "Ich bin zu einem Gespräch bereit.",
    "id": "f1364fa31ca295"
   },
   {
    "de": "diplomatisch",
    "tag": "konu",
    "tr": "diplomatik, incelikli",
    "id": "b0bb6df9d716ac"
   },
   {
    "de": "sich einigen",
    "tag": "aktif",
    "cue": "auf + A.",
    "tr": "uzlaşmak",
    "pattern": "sich mit jemandem (Dativ) auf etwas (Akkusativ) einigen",
    "example": "Wir haben uns auf einen neuen Termin geeinigt.",
    "id": "6052413fe59131"
   },
   {
    "de": "erleichtern",
    "tag": "aktif",
    "tr": "kolaylaştırmak",
    "pattern": "jemandem (Dativ) etwas erleichtern",
    "example": "Klare Regeln erleichtern das Zusammenleben.",
    "id": "343fd25214d60b"
   },
   {
    "de": "gehören",
    "tag": "aktif",
    "cue": "zu + D.",
    "tr": "bir şeye dahil olmak",
    "pattern": "zu etwas (Dativ) gehören",
    "example": "Zuhören gehört zu einer guten Freundschaft.",
    "id": "f92d8106c19b46"
   },
   {
    "de": "die Goldwaage",
    "tag": "tani",
    "tr": "hassas terazi (deyimde her sözü fazla ciddiye almak)",
    "plural": "die Goldwaagen",
    "pattern": "jedes Wort auf die Goldwaage legen",
    "example": "Leg doch nicht jedes Wort auf die Goldwaage!",
    "id": "f34b9fb7bf92d6"
   },
   {
    "de": "die Harmonie",
    "tag": "konu",
    "tr": "uyum",
    "plural": "die Harmonien",
    "id": "653c4436ec69f4"
   },
   {
    "de": "die Ich-Aussage",
    "tag": "tani",
    "tr": "ben diliyle kurulan ifade",
    "plural": "die Ich-Aussagen",
    "id": "47ff7f1c18ebfb"
   },
   {
    "de": "die Kritik",
    "tag": "aktif",
    "tr": "eleştiri",
    "plural": "die Kritiken",
    "example": "Ich nehme deine Kritik ernst.",
    "id": "248483b3c7e5fe"
   },
   {
    "de": "nachgeben",
    "tag": "aktif",
    "tr": "geri adım atmak",
    "example": "Nach einer langen Diskussion gab er nach.",
    "id": "1b118634aa1d20"
   },
   {
    "de": "schweigen",
    "tag": "aktif",
    "tr": "susmak",
    "example": "Sie schwieg einen Moment und dachte nach.",
    "id": "9a9d1bf1ee1570"
   },
   {
    "de": "der Streit",
    "tag": "aktif",
    "tr": "tartışma, kavga",
    "plural": "die Streite",
    "example": "Wegen der Musik gab es Streit mit dem Nachbarn.",
    "id": "cf469bb8263026"
   },
   {
    "de": "das Wort",
    "tag": "tani",
    "tr": "kelime, söz",
    "plural": "die Wörter",
    "pattern": "jedes Wort auf die Goldwaage legen",
    "example": "Leg doch nicht jedes Wort auf die Goldwaage!",
    "id": "f31314ae3a855e"
   },
   {
    "de": "zu Ende sein",
    "tag": "aktif",
    "tr": "sona ermiş olmak",
    "example": "Die Sitzung ist um vier Uhr zu Ende.",
    "id": "58805ba1fc535c"
   },
   {
    "de": "sich aufregen",
    "tag": "aktif",
    "cue": "über + A.",
    "tr": "sinirlenmek",
    "pattern": "sich über jemanden / etwas (Akkusativ) aufregen",
    "example": "Ich rege mich über den Lärm auf.",
    "id": "5b6667e4c150b8"
   },
   {
    "de": "das Streitgespräch",
    "tag": "konu",
    "tr": "karşıt görüşlerin tartışıldığı konuşma",
    "plural": "die Streitgespräche",
    "id": "7f1b3afbd4e02e"
   },
   {
    "de": "übertreiben",
    "tag": "aktif",
    "tr": "abartmak",
    "example": "Jetzt übertreibst du aber ein bisschen!",
    "id": "eeaed023c404b5"
   },
   {
    "de": "undiplomatisch",
    "tag": "konu",
    "tr": "patavatsız, diplomatik olmayan",
    "id": "be81fe27930b41"
   },
   {
    "de": "die Modalpartikel",
    "tag": "tani",
    "tr": "cümlenin tonunu belirten parçacık",
    "plural": "die Modalpartikeln",
    "id": "32c195e0bd7217"
   },
   {
    "de": "sich amüsieren",
    "tag": "aktif",
    "cue": "über + A.",
    "tr": "eğlenmek, bir şeye gülmek",
    "pattern": "sich über jemanden / etwas (Akkusativ) amüsieren",
    "example": "Wir haben uns über seine Geschichte amüsiert.",
    "id": "d85d990dc9170a"
   },
   {
    "de": "angeblich",
    "tag": "aktif",
    "tr": "söylendiğine göre",
    "example": "Angeblich soll der Laden nächste Woche schließen.",
    "id": "f246a620c52e3e"
   },
   {
    "de": "behaupten",
    "tag": "aktif",
    "tr": "iddia etmek",
    "pattern": "behaupten, dass …",
    "example": "Er behauptet, dass er die Nachricht nie bekommen hat.",
    "id": "2db010e5cd6665"
   },
   {
    "de": "die Behauptung",
    "tag": "aktif",
    "tr": "iddia",
    "plural": "die Behauptungen",
    "example": "Kannst du diese Behauptung beweisen?",
    "id": "b7f5f2c4aaaf5f"
   },
   {
    "de": "beschäftigt sein",
    "tag": "aktif",
    "cue": "mit + D.",
    "tr": "bir şeyle meşgul olmak",
    "pattern": "mit etwas (Dativ) beschäftigt sein",
    "example": "Ich bin gerade mit der Planung beschäftigt.",
    "id": "9a0e57db56793d"
   },
   {
    "de": "beweisen",
    "tag": "aktif",
    "tr": "kanıtlamak",
    "pattern": "jemandem (Dativ) etwas beweisen",
    "example": "Die Fotos beweisen, dass die Tür beschädigt war.",
    "id": "59352c79857c73"
   },
   {
    "de": "der Ehegatte",
    "tag": "tani",
    "tr": "eş (koca, resmî)",
    "plural": "die Ehegatten",
    "id": "2006f71b0d88e9"
   },
   {
    "de": "die Ehegattin",
    "tag": "tani",
    "tr": "eş (kadın, resmî)",
    "plural": "die Ehegattinnen",
    "id": "f3b0f807ccd4de"
   },
   {
    "de": "eigen",
    "tag": "aktif",
    "tr": "kendi, kendine ait",
    "example": "Jeder hat seine eigene Meinung.",
    "id": "d74887c16acda4"
   },
   {
    "de": "der Einfluss",
    "tag": "aktif",
    "tr": "etki",
    "plural": "die Einflüsse",
    "pattern": "Einfluss auf jemanden / etwas (Akkusativ) haben",
    "example": "Welche Medien haben Einfluss auf deine Meinung?",
    "id": "31c0cecfbfaba5"
   },
   {
    "de": "die Einzelheit",
    "tag": "aktif",
    "tr": "ayrıntı",
    "plural": "die Einzelheiten",
    "example": "Die Einzelheiten besprechen wir morgen.",
    "id": "3dab9388b593e5"
   },
   {
    "de": "der Ersatz",
    "tag": "aktif",
    "tr": "yerine geçen şey veya kişi",
    "plural": "Bu kullanımda tekil.",
    "example": "Für den kaputten Drucker brauchen wir Ersatz.",
    "id": "af3cad46cb340f"
   },
   {
    "de": "die Fake News",
    "tag": "konu",
    "tr": "sahte haberler",
    "plural": "die Fake News (madde zaten çoğul).",
    "id": "caa6bf72e7b324"
   },
   {
    "de": "das Familienleben",
    "tag": "konu",
    "tr": "aile hayatı",
    "plural": "Bu kullanımda tekil.",
    "id": "ba74cc73a79b38"
   },
   {
    "de": "fürchten",
    "tag": "aktif",
    "tr": "korkmak, endişe etmek",
    "example": "Ich fürchte, dass wir den Zug verpassen.",
    "id": "a99fa60c0bbe28"
   },
   {
    "de": "geheim",
    "tag": "aktif",
    "tr": "gizli",
    "example": "Der Plan für die Feier bleibt geheim.",
    "id": "ec2d065f475957"
   },
   {
    "de": "klicken",
    "tag": "aktif",
    "cue": "auf + A.",
    "tr": "tıklamak",
    "pattern": "auf etwas (Akkusativ) klicken",
    "example": "Klicken Sie bitte auf den Link.",
    "id": "85fbdc4122b38b"
   },
   {
    "de": "die Mehrheit",
    "tag": "aktif",
    "tr": "çoğunluk",
    "plural": "die Mehrheiten",
    "example": "Die Mehrheit der Klasse stimmt zu.",
    "id": "7ba34654834501"
   },
   {
    "de": "die Presse",
    "tag": "konu",
    "tr": "basın",
    "plural": "die Pressen (pres makineleri). Ünitede tekil kullanılır.",
    "id": "c46bb7c33a46fa"
   },
   {
    "de": "der/die Promi",
    "tag": "konu",
    "accept": [
     "der Promi",
     "die Promi"
    ],
    "tr": "ünlü kişi",
    "plural": "die Promis",
    "id": "58819ada5d6072"
   },
   {
    "de": "die Scheidung",
    "tag": "konu",
    "tr": "boşanma",
    "plural": "die Scheidungen",
    "id": "c0797880d90a8d"
   },
   {
    "de": "die Schlagzeile",
    "tag": "konu",
    "tr": "manşet",
    "plural": "die Schlagzeilen",
    "id": "de32d4448722ad"
   },
   {
    "de": "wundervoll",
    "tag": "aktif",
    "tr": "harika",
    "example": "Wir haben einen wundervollen Abend zusammen verbracht.",
    "id": "7990ce67770a6a"
   },
   {
    "de": "arm",
    "tag": "aktif",
    "tr": "yoksul",
    "example": "Der Verein sammelt Spenden für arme Familien.",
    "id": "35a824bb5b2b1d"
   },
   {
    "de": "die Fernsehkrimiserie",
    "tag": "tani",
    "tr": "televizyon polisiye dizisi",
    "plural": "die Fernsehkrimiserien",
    "id": "8060f47527b79e"
   },
   {
    "de": "das Gericht",
    "tag": "konu",
    "tr": "mahkeme",
    "plural": "die Gerichte",
    "pattern": "vor Gericht gehen",
    "id": "2a17ffa71daaf4"
   },
   {
    "de": "kommerziell",
    "tag": "konu",
    "tr": "ticari",
    "id": "4754855491487f"
   },
   {
    "de": "komponieren",
    "tag": "konu",
    "tr": "beste yapmak",
    "id": "4a13753506c54d"
   },
   {
    "de": "der Komponist",
    "tag": "konu",
    "tr": "besteci (erkek)",
    "plural": "die Komponisten",
    "id": "c998c367d432dc"
   },
   {
    "de": "die Komponistin",
    "tag": "konu",
    "tr": "besteci (kadın)",
    "plural": "die Komponistinnen",
    "id": "a36a9380f1fefa"
   },
   {
    "de": "leidenschaftlich",
    "tag": "aktif",
    "tr": "tutkulu",
    "example": "Sie ist eine leidenschaftliche Musikerin.",
    "id": "cd2ec9569497ee"
   },
   {
    "de": "die Musikgeschichte",
    "tag": "konu",
    "tr": "müzik tarihi",
    "plural": "die Musikgeschichten (müzik tarihi üzerine eserler). Ünitede tekil kullanılır.",
    "id": "23156cc4f522d9"
   },
   {
    "de": "der Pianist",
    "tag": "konu",
    "tr": "piyanist (erkek)",
    "plural": "die Pianisten",
    "id": "119584a03ce21b"
   },
   {
    "de": "die Pianistin",
    "tag": "konu",
    "tr": "piyanist (kadın)",
    "plural": "die Pianistinnen",
    "id": "6fc3c26db21e95"
   },
   {
    "de": "die Schauspielkarriere",
    "tag": "tani",
    "tr": "oyunculuk kariyeri",
    "plural": "die Schauspielkarrieren",
    "id": "c71b0a8e4edec8"
   },
   {
    "de": "verhindern",
    "tag": "aktif",
    "tr": "engellemek",
    "example": "Ein Gespräch kann manchmal einen Streit verhindern.",
    "id": "e262e91528878a"
   },
   {
    "de": "zwingen",
    "tag": "aktif",
    "tr": "zorlamak",
    "pattern": "jemanden zwingen, etwas zu tun",
    "example": "Niemand kann dich zwingen, an der Feier teilzunehmen.",
    "id": "cc801a70cad4b8"
   },
   {
    "de": "dokumentieren",
    "tag": "konu",
    "tr": "belgelemek",
    "id": "05f7c071d9d135"
   },
   {
    "de": "erhalten sein",
    "tag": "aktif",
    "tr": "korunmuş durumda olmak",
    "example": "Die Briefe sind alt, aber gut erhalten.",
    "id": "b384f52040b3a7"
   },
   {
    "de": "die Inspiration",
    "tag": "konu",
    "tr": "ilham",
    "plural": "die Inspirationen",
    "id": "8e88541d7a615b"
   },
   {
    "de": "die Konzentration",
    "tag": "aktif",
    "tr": "odaklanma",
    "plural": "die Konzentrationen (ör. bir maddenin yoğunlukları). Ünitede tekil kullanılır.",
    "example": "Bei so viel Lärm verliere ich die Konzentration.",
    "id": "3c60b9b3a13e99"
   },
   {
    "de": "die Konzertreise",
    "tag": "konu",
    "tr": "konser turnesi",
    "plural": "die Konzertreisen",
    "id": "e9a42c1e9aaf97"
   },
   {
    "de": "die Krimireihe",
    "tag": "konu",
    "tr": "polisiye serisi",
    "plural": "die Krimireihen",
    "id": "10111d2937b08e"
   },
   {
    "de": "die Parade-Rolle",
    "tag": "tani",
    "tr": "bir oyuncunun özellikle başarılı olduğu rol",
    "plural": "die Parade-Rollen",
    "id": "d09d3bfad38ff7"
   },
   {
    "de": "der Tod",
    "tag": "aktif",
    "tr": "ölüm",
    "plural": "die Tode",
    "example": "Nach dem Tod ihres Vaters zog sie nach Berlin.",
    "id": "622d3698fef9c3"
   },
   {
    "de": "um",
    "tag": "aktif",
    "cue": "+ A.",
    "tr": "çevresinde",
    "pattern": "um + Akkusativ",
    "example": "Die Gegend um Leipzig kenne ich gut.",
    "id": "48e0a0c1e87d03"
   },
   {
    "de": "die Sammlung",
    "tag": "konu",
    "tr": "koleksiyon, derleme",
    "plural": "die Sammlungen",
    "id": "58e72704c2e05d"
   },
   {
    "de": "der Fuchs",
    "tag": "konu",
    "tr": "tilki",
    "plural": "die Füchse",
    "id": "21e0371eb730a1"
   },
   {
    "de": "die Moral",
    "tag": "konu",
    "tr": "kıssadan hisse, çıkarılan ders",
    "plural": "die Moralen (ünitede tekil kullanılır).",
    "id": "5c61fa1c9d8e27"
   },
   {
    "de": "beißen",
    "tag": "aktif",
    "tr": "ısırmak",
    "example": "Der Hund hat mich in die Hand gebissen.",
    "id": "5239ba9869c4e8"
   },
   {
    "de": "die Beute",
    "tag": "konu",
    "tr": "av, ele geçirilen şey",
    "plural": "die Beuten (ünitede tekil kullanılır).",
    "id": "c753ba2f20c086"
   },
   {
    "de": "brüllen",
    "tag": "konu",
    "tr": "kükremek, bağırmak",
    "id": "3dfc5c16e18936"
   },
   {
    "de": "davongehen",
    "tag": "konu",
    "tr": "çekip gitmek",
    "id": "363d71bbd5a82c"
   },
   {
    "de": "die Fabel",
    "tag": "tani",
    "tr": "fabl, hayvan masalı",
    "plural": "die Fabeln",
    "id": "e60bdf7f794f1a"
   },
   {
    "de": "der Feind",
    "tag": "konu",
    "tr": "düşman (erkek)",
    "plural": "die Feinde",
    "id": "3ada10f4af5b16"
   },
   {
    "de": "die Feindin",
    "tag": "konu",
    "tr": "düşman (kadın)",
    "plural": "die Feindinnen",
    "id": "8c924706439843"
   },
   {
    "de": "der Hirsch",
    "tag": "konu",
    "tr": "geyik",
    "plural": "die Hirsche",
    "id": "771a782dcf29ce"
   },
   {
    "de": "die Jagd",
    "tag": "konu",
    "tr": "avlanma",
    "plural": "die Jagden",
    "id": "4363aaaccdd41d"
   },
   {
    "de": "kraftlos",
    "tag": "konu",
    "tr": "güçsüz",
    "id": "02f113d8a62529"
   },
   {
    "de": "die Lebensweisheit",
    "tag": "konu",
    "tr": "hayat dersi, özlü söz",
    "plural": "die Lebensweisheiten",
    "id": "3f503f7803e907"
   },
   {
    "de": "lügen",
    "tag": "aktif",
    "tr": "yalan söylemek",
    "example": "Ich möchte nicht lügen, nur um einen Streit zu vermeiden.",
    "id": "8a03f7133d3d77"
   },
   {
    "de": "scharf",
    "tag": "aktif",
    "tr": "keskin",
    "example": "Vorsicht, das Messer ist scharf.",
    "id": "121169384c3b1f"
   },
   {
    "de": "stecken",
    "tag": "aktif",
    "cue": "in + D.",
    "tr": "içinde bulunmak, sıkışmış olmak",
    "pattern": "in etwas (Dativ) stecken",
    "example": "Der Schlüssel steckt noch im Schloss.",
    "id": "05d49f565ef658"
   },
   {
    "de": "zurückbrüllen",
    "tag": "tani",
    "tr": "bağırarak karşılık vermek",
    "id": "5f7592f8fd85f4"
   },
   {
    "de": "fressen",
    "tag": "konu",
    "tr": "yemek (hayvanlar için)",
    "id": "05a39c2cf6261e"
   },
   {
    "de": "loben",
    "tag": "aktif",
    "tr": "övmek",
    "example": "Die Lehrerin lobt unsere gute Zusammenarbeit.",
    "id": "cf1a1c12bfb70d"
   },
   {
    "de": "der Rabe",
    "tag": "konu",
    "tr": "kuzgun",
    "plural": "die Raben",
    "id": "438edf0baf43cd"
   },
   {
    "de": "der Schnabel",
    "tag": "konu",
    "tr": "gaga",
    "plural": "die Schnäbel",
    "id": "11b021aea534c0"
   },
   {
    "de": "stehlen",
    "tag": "aktif",
    "tr": "çalmak",
    "pattern": "jemandem (Dativ) etwas stehlen",
    "example": "Jemand hat mein Fahrrad gestohlen.",
    "id": "84078eae9d6e46"
   },
   {
    "de": "vorsingen",
    "tag": "konu",
    "tr": "birine şarkı söylemek",
    "id": "b01865e484b9b0"
   },
   {
    "de": "die Ente",
    "tag": "konu",
    "tr": "ördek",
    "plural": "die Enten",
    "id": "dd47a3eafab47a"
   },
   {
    "de": "die Fliege",
    "tag": "konu",
    "tr": "sinek",
    "plural": "die Fliegen",
    "id": "330400c7bfbda9"
   },
   {
    "de": "die Giraffe",
    "tag": "konu",
    "tr": "zürafa",
    "plural": "die Giraffen",
    "id": "f9c03560a99539"
   },
   {
    "de": "das Krokodil",
    "tag": "konu",
    "tr": "timsah",
    "plural": "die Krokodile",
    "id": "a123855c23b40f"
   },
   {
    "de": "die Mücke",
    "tag": "konu",
    "tr": "sivrisinek",
    "plural": "die Mücken",
    "id": "04a5c0d543eadb"
   },
   {
    "de": "der Pinguin",
    "tag": "konu",
    "tr": "penguen",
    "plural": "die Pinguine",
    "id": "96deef7536248b"
   },
   {
    "de": "die Schildkröte",
    "tag": "konu",
    "tr": "kaplumbağa",
    "plural": "die Schildkröten",
    "id": "42bd79d8cc99c3"
   },
   {
    "de": "die Rede",
    "tag": "aktif",
    "tr": "konuşma, hitap",
    "plural": "die Reden",
    "example": "Bei der Feier hielt sie eine kurze Rede.",
    "id": "3fe55dba4af76c"
   },
   {
    "de": "der Satzteil",
    "tag": "konu",
    "tr": "cümlenin parçası",
    "plural": "die Satzteile",
    "id": "1cbed7aab1443a"
   },
   {
    "de": "die Markierung",
    "tag": "konu",
    "tr": "işaretleme",
    "plural": "die Markierungen",
    "id": "183057c8e0726c"
   },
   {
    "de": "das Konfliktgespräch",
    "tag": "konu",
    "tr": "anlaşmazlığı çözmek için yapılan görüşme",
    "plural": "die Konfliktgespräche",
    "id": "503e65336b5e48"
   },
   {
    "de": "der Temporalsatz",
    "tag": "tani",
    "tr": "zaman bildiren yan cümle",
    "plural": "die Temporalsätze",
    "id": "6b801d1dbe2fd1"
   },
   {
    "de": "das Tempus",
    "tag": "tani",
    "tr": "dilbilgisel zaman",
    "plural": "die Tempora",
    "id": "f6c176d2f77d0d"
   },
   {
    "de": "ins Gespräch kommen",
    "tag": "aktif",
    "cue": "mit + D.",
    "tr": "birisiyle sohbete başlamak",
    "pattern": "mit jemandem (Dativ) ins Gespräch kommen",
    "example": "Im Zug kam ich mit einer Studentin ins Gespräch.",
    "id": "f4800b258be024"
   },
   {
    "de": "über den Weg laufen",
    "tag": "aktif",
    "tr": "tesadüfen karşılaşmak",
    "pattern": "jemandem (Dativ) über den Weg laufen",
    "example": "Gestern ist mir mein alter Lehrer über den Weg gelaufen.",
    "id": "2091dd789f42f9"
   },
   {
    "de": "vor Gericht gehen",
    "tag": "konu",
    "tr": "mahkemeye başvurmak",
    "id": "0e6a29d9f50f2a"
   }
  ]
 },
 {
  "title": "Rund um Körper und Geist",
  "words": [
   {
    "de": "sich anstrengen",
    "tag": "aktif",
    "tr": "çaba göstermek",
    "pattern": "sich anstrengen (ich strenge mich an)",
    "example": "Für die Prüfung habe ich mich sehr angestrengt.",
    "id": "a42fe3c8a7e118"
   },
   {
    "de": "das Apfelmus",
    "tag": "konu",
    "tr": "elma püresi",
    "plural": "die Apfelmuse (elma püresi çeşitleri). Ünitede tekil kullanılır.",
    "id": "1add4a9f89ebd4"
   },
   {
    "de": "ausreichend",
    "tag": "aktif",
    "tr": "yeterli",
    "example": "Für diese Aufgabe haben wir ausreichend Zeit.",
    "id": "ffbd72a9a268c2"
   },
   {
    "de": "blutig",
    "tag": "konu",
    "tr": "kanlı",
    "id": "3032d500b3b366"
   },
   {
    "de": "einbauen",
    "tag": "aktif",
    "tr": "monte etmek",
    "example": "Die Werkstatt baut morgen die neue Batterie ein.",
    "id": "6d33e7073c049c"
   },
   {
    "de": "eincremen",
    "tag": "konu",
    "tr": "krem sürmek",
    "pattern": "jemanden / sich mit etwas (Dativ) eincremen",
    "id": "620274e208febc"
   },
   {
    "de": "eiskalt",
    "tag": "aktif",
    "tr": "buz gibi",
    "example": "Das Wasser im See ist eiskalt.",
    "id": "bfd5399bdb7cec"
   },
   {
    "de": "die Flüssigkeit",
    "tag": "konu",
    "tr": "sıvı",
    "plural": "die Flüssigkeiten",
    "id": "ea5c104b9d1575"
   },
   {
    "de": "der Fruchtsaft",
    "tag": "konu",
    "tr": "meyve suyu",
    "plural": "die Fruchtsäfte",
    "id": "0c174d51780c8a"
   },
   {
    "de": "das Gehirn",
    "tag": "konu",
    "tr": "beyin",
    "plural": "die Gehirne",
    "id": "d74ceb0b42e3d7"
   },
   {
    "de": "der Geist",
    "tag": "konu",
    "tr": "zihin",
    "plural": "die Geister",
    "id": "dc08caa08a5e04"
   },
   {
    "de": "die Gymnastik",
    "tag": "konu",
    "tr": "jimnastik, beden egzersizi",
    "plural": "die Gymnastiken (ünitede tekil kullanılır).",
    "id": "289d6413a2a5fc"
   },
   {
    "de": "der Knödel",
    "tag": "konu",
    "tr": "hamur veya patatesten yapılan yuvarlak köfte",
    "plural": "die Knödel",
    "id": "766167a89ae513"
   },
   {
    "de": "kühlen",
    "tag": "konu",
    "tr": "soğutmak",
    "id": "5244045c2116e8"
   },
   {
    "de": "der Pfannkuchen",
    "tag": "konu",
    "tr": "krep",
    "plural": "die Pfannkuchen",
    "id": "ebec3c514e831c"
   },
   {
    "de": "raten",
    "tag": "aktif",
    "cue": "zu + D.",
    "tr": "tavsiye etmek",
    "pattern": "jemandem (Dativ) zu etwas (Dativ) raten",
    "example": "Ich rate dir, auf deine Gesundheit zu achten.",
    "id": "1014590c456fe5"
   },
   {
    "de": "das Rätsel",
    "tag": "konu",
    "tr": "bulmaca",
    "plural": "die Rätsel",
    "id": "79b8e89afa70ab"
   },
   {
    "de": "roh",
    "tag": "konu",
    "tr": "çiğ",
    "id": "0e860eb1b66542"
   },
   {
    "de": "der Schatten",
    "tag": "aktif",
    "tr": "gölge",
    "plural": "die Schatten",
    "example": "In der Mittagspause sitze ich gern im Schatten.",
    "id": "4b50eb200cbb94"
   },
   {
    "de": "der Schweinebraten",
    "tag": "konu",
    "tr": "domuz rostosu",
    "plural": "die Schweinebraten",
    "id": "a8777cf1b34644"
   },
   {
    "de": "spüren",
    "tag": "aktif",
    "tr": "hissetmek",
    "example": "Nach dem langen Lauf spüre ich meine Beine.",
    "id": "31cce8853ccfbf"
   },
   {
    "de": "stärken",
    "tag": "aktif",
    "tr": "güçlendirmek",
    "example": "Gemeinsames Training stärkt unser Team.",
    "id": "8f1dc4d0ba328d"
   },
   {
    "de": "das Steak",
    "tag": "konu",
    "tr": "biftek",
    "plural": "die Steaks",
    "id": "bb2a1b500f0c6d"
   },
   {
    "de": "die Wasserflasche",
    "tag": "aktif",
    "tr": "su şişesi",
    "plural": "die Wasserflaschen",
    "example": "Meine Wasserflasche ist noch halb voll.",
    "id": "8713070e9ab8dc"
   },
   {
    "de": "zwischendurch",
    "tag": "aktif",
    "tr": "arada, ara sıra",
    "example": "Bei der Arbeit stehe ich zwischendurch kurz auf.",
    "id": "672bde0e811481"
   },
   {
    "de": "die Auswertung",
    "tag": "konu",
    "tr": "sonuçları değerlendirme",
    "plural": "die Auswertungen",
    "id": "2477661ba1ffd5"
   },
   {
    "de": "bisher",
    "tag": "aktif",
    "tr": "şimdiye kadar",
    "example": "Bisher hatte ich keine Probleme mit der Anmeldung.",
    "id": "aeaf85e2c0e55a"
   },
   {
    "de": "einigermaßen",
    "tag": "aktif",
    "tr": "nispeten, fena olmayacak kadar",
    "example": "Nach einer Woche geht es mir wieder einigermaßen gut.",
    "id": "31d2840e7066e1"
   },
   {
    "de": "das Signal",
    "tag": "aktif",
    "tr": "işaret, sinyal",
    "plural": "die Signale",
    "example": "Das rote Licht ist ein Signal zum Anhalten.",
    "id": "96444afc61aefc"
   },
   {
    "de": "zusammenzählen",
    "tag": "aktif",
    "tr": "toplamak (sayıları)",
    "example": "Zähl bitte die Punkte auf deinem Blatt zusammen.",
    "id": "22aa38d6c2939c"
   },
   {
    "de": "atmen",
    "tag": "aktif",
    "tr": "nefes almak",
    "example": "Nach dem Laufen atme ich schneller.",
    "id": "2bdfb5f779ac72"
   },
   {
    "de": "auflösen",
    "tag": "aktif",
    "tr": "eritmek, çözmek",
    "example": "Ich löse den Zucker in warmem Wasser auf.",
    "id": "21baab269aa870"
   },
   {
    "de": "blass",
    "tag": "konu",
    "tr": "solgun",
    "id": "2ea31cee742cf7"
   },
   {
    "de": "die Brust",
    "tag": "konu",
    "tr": "göğüs",
    "plural": "die Brüste",
    "id": "0b73755648e35b"
   },
   {
    "de": "einnehmen",
    "tag": "konu",
    "tr": "almak (ilaç)",
    "pattern": "Medikamente einnehmen",
    "id": "a97c5bbcaa882f"
   },
   {
    "de": "kleben",
    "tag": "aktif",
    "tr": "yapıştırmak",
    "example": "Ich klebe das Foto auf das Formular.",
    "id": "735198b2c3bf9e"
   },
   {
    "de": "der Krankenwagen",
    "tag": "konu",
    "tr": "ambulans",
    "plural": "die Krankenwagen",
    "id": "155c35bd61bb9e"
   },
   {
    "de": "krankschreiben",
    "tag": "konu",
    "tr": "istirahat raporu vermek",
    "pattern": "jemanden krankschreiben",
    "id": "c23e356ae79d33"
   },
   {
    "de": "die Notaufnahme",
    "tag": "konu",
    "tr": "acil servis",
    "plural": "die Notaufnahmen",
    "id": "7f5fa4d3b6d028"
   },
   {
    "de": "der Notruf",
    "tag": "konu",
    "tr": "acil çağrı",
    "plural": "die Notrufe",
    "id": "b02f2115030a3b"
   },
   {
    "de": "das Pulver",
    "tag": "konu",
    "tr": "toz",
    "plural": "die Pulver",
    "id": "e712a4a415b1bc"
   },
   {
    "de": "der Rest",
    "tag": "aktif",
    "tr": "geri kalan, kalan kısım",
    "plural": "die Reste",
    "example": "Den Rest der Suppe esse ich morgen.",
    "id": "9c897e92e07e77"
   },
   {
    "de": "das Schmerzmittel",
    "tag": "konu",
    "tr": "ağrı kesici",
    "plural": "die Schmerzmittel",
    "id": "e127eb1929912c"
   },
   {
    "de": "die Schulter",
    "tag": "konu",
    "tr": "omuz",
    "plural": "die Schultern",
    "id": "0535e2ff827443"
   },
   {
    "de": "verschreiben",
    "tag": "konu",
    "tr": "reçete etmek",
    "pattern": "jemandem (Dativ) etwas verschreiben",
    "id": "f2ecafc7cad9ea"
   },
   {
    "de": "die Versichertenkarte",
    "tag": "konu",
    "tr": "sağlık sigortası kartı",
    "plural": "die Versichertenkarten",
    "id": "45972c8ad719ab"
   },
   {
    "de": "das Krankenzimmer",
    "tag": "konu",
    "tr": "hasta odası",
    "plural": "die Krankenzimmer",
    "id": "5273699cdc3cd8"
   },
   {
    "de": "brauchen",
    "tag": "aktif",
    "tr": "gerek duymak (nur ile “yapmak yeterli”)",
    "pattern": "jemand braucht etwas nur zu tun",
    "example": "Sie brauchen mich nur zu rufen, wenn ich Ihnen helfen soll.",
    "id": "fa4f7c1ef8fd7b"
   },
   {
    "de": "warnen",
    "tag": "aktif",
    "cue": "vor + D.",
    "tr": "uyarmak",
    "pattern": "jemanden vor etwas (Dativ) warnen",
    "example": "Die Ärztin warnt uns vor der Hitze.",
    "id": "ab60df13e1b417"
   },
   {
    "de": "zu",
    "tag": "aktif",
    "tr": "brauchen ile mastarı kuran sözcük",
    "pattern": "jemand braucht etwas nicht zu tun",
    "example": "Danke, aber du brauchst mir nicht zu helfen.",
    "id": "29a48729a8c158"
   },
   {
    "de": "der Pfleger",
    "tag": "konu",
    "tr": "hasta bakım görevlisi (erkek)",
    "plural": "die Pfleger",
    "id": "67b6d3a72c3182"
   },
   {
    "de": "die Pflegerin",
    "tag": "konu",
    "tr": "hasta bakım görevlisi (kadın)",
    "plural": "die Pflegerinnen",
    "id": "ef6893646e996b"
   },
   {
    "de": "glatt",
    "tag": "aktif",
    "tr": "kaygan, pürüzsüz",
    "example": "Vorsicht, der Boden ist glatt.",
    "id": "ccb9275199234c"
   },
   {
    "de": "schwindelig / schwindlig",
    "tag": "konu",
    "accept": [
     "schwindelig",
     "schwindlig"
    ],
    "tr": "başı dönen",
    "pattern": "jemandem (Dativ) ist schwindelig",
    "id": "3e49a641e1f214"
   },
   {
    "de": "unbequem",
    "tag": "aktif",
    "tr": "rahatsız, konforsuz",
    "example": "Der Stuhl im Wartezimmer ist unbequem.",
    "id": "43f7a4a720a614"
   },
   {
    "de": "das Akkusativobjekt",
    "tag": "tani",
    "tr": "belirtme hâlindeki nesne",
    "plural": "die Akkusativobjekte",
    "id": "50ba2d2b48c11b"
   },
   {
    "de": "sich kämmen",
    "tag": "konu",
    "tr": "saçını taramak",
    "pattern": "sich kämmen (ich kämme mich)",
    "id": "fd7cc52c58a4f4"
   },
   {
    "de": "die Besuchszeit",
    "tag": "konu",
    "tr": "ziyaret saati",
    "plural": "die Besuchszeiten",
    "id": "18290c6c3030c9"
   },
   {
    "de": "die Wertsachen",
    "tag": "aktif",
    "tr": "değerli eşyalar",
    "plural": "die Wertsachen (madde zaten çoğul).",
    "example": "Ihre Wertsachen können Sie im Schließfach aufbewahren.",
    "id": "8a3e9a88d52437"
   },
   {
    "de": "der Alarmknopf",
    "tag": "konu",
    "tr": "alarm düğmesi",
    "plural": "die Alarmknöpfe",
    "id": "8930117915d9ea"
   },
   {
    "de": "der Apparat",
    "tag": "konu",
    "tr": "cihaz",
    "plural": "die Apparate",
    "id": "257ec972d6f7ba"
   },
   {
    "de": "aufbewahren",
    "tag": "aktif",
    "tr": "saklamak, muhafaza etmek",
    "example": "Wo soll ich die Unterlagen aufbewahren?",
    "id": "a974578638a5ca"
   },
   {
    "de": "aufteilen",
    "tag": "aktif",
    "tr": "paylaştırmak, bölüştürmek",
    "example": "Wir teilen die Aufgaben unter uns auf.",
    "id": "7fe14d13e4247b"
   },
   {
    "de": "der Bademantel",
    "tag": "konu",
    "tr": "bornoz",
    "plural": "die Bademäntel",
    "id": "31399d21dfe3ce"
   },
   {
    "de": "die Bedienungsanleitung",
    "tag": "aktif",
    "tr": "kullanım kılavuzu",
    "plural": "die Bedienungsanleitungen",
    "example": "In der Bedienungsanleitung steht, wie man das Gerät reinigt.",
    "id": "5e01b079e8de33"
   },
   {
    "de": "beschildert",
    "tag": "konu",
    "tr": "levhalarla işaretlenmiş",
    "id": "21869c860be984"
   },
   {
    "de": "betragen",
    "tag": "aktif",
    "tr": "tutarında olmak",
    "pattern": "der Preis / die Dauer beträgt …",
    "example": "Die Wartezeit beträgt etwa zwanzig Minuten.",
    "id": "956487828fa18d"
   },
   {
    "de": "der Brand",
    "tag": "konu",
    "tr": "yangın",
    "plural": "die Brände",
    "id": "0a92362aec6e05"
   },
   {
    "de": "die Chipkarte",
    "tag": "konu",
    "tr": "çipli kart",
    "plural": "die Chipkarten",
    "id": "8636b665ce6844"
   },
   {
    "de": "der Diät-Assistent",
    "tag": "tani",
    "tr": "diyet uzmanı (erkek)",
    "plural": "die Diät-Assistenten",
    "id": "74b695ec7206fe"
   },
   {
    "de": "die Diät-Assistentin",
    "tag": "tani",
    "tr": "diyet uzmanı (kadın)",
    "plural": "die Diät-Assistentinnen",
    "id": "4771b4199f8551"
   },
   {
    "de": "diätisch",
    "tag": "tani",
    "tr": "diyete uygun",
    "example": "diätische Ernährung",
    "id": "e0290a144edc06"
   },
   {
    "de": "die Drogerie",
    "tag": "aktif",
    "tr": "kişisel bakım ve temizlik ürünleri mağazası",
    "plural": "die Drogerien",
    "example": "Shampoo bekommst du in der Drogerie nebenan.",
    "id": "157200ec22784f"
   },
   {
    "de": "einschließlich",
    "tag": "aktif",
    "tr": "dahil",
    "example": "Der Preis beträgt einschließlich Frühstück siebzig Euro.",
    "id": "30cda7d7664d1b"
   },
   {
    "de": "die Entlassung",
    "tag": "konu",
    "tr": "taburcu edilme",
    "plural": "die Entlassungen",
    "id": "92bc28bb044675"
   },
   {
    "de": "die Fernbedienung",
    "tag": "aktif",
    "tr": "uzaktan kumanda",
    "plural": "die Fernbedienungen",
    "example": "Die Fernbedienung liegt neben dem Fernseher.",
    "id": "3bc344b43abf67"
   },
   {
    "de": "das Fernsehgerät",
    "tag": "tani",
    "tr": "televizyon cihazı",
    "plural": "die Fernsehgeräte",
    "id": "61c17733bebf3d"
   },
   {
    "de": "das Festnetz",
    "tag": "konu",
    "tr": "sabit telefon hattı",
    "plural": "die Festnetze (ünitede tekil kullanılır).",
    "id": "692c0b3da8f2f1"
   },
   {
    "de": "grundsätzlich",
    "tag": "aktif",
    "tr": "ilke olarak, genel olarak",
    "example": "Grundsätzlich können Sie hier jeden Tag Besuch empfangen.",
    "id": "4f5f0c28b9d572"
   },
   {
    "de": "der Haupteingang",
    "tag": "aktif",
    "tr": "ana giriş",
    "plural": "die Haupteingänge",
    "example": "Wir treffen uns vor dem Haupteingang.",
    "id": "104029f1c66c81"
   },
   {
    "de": "die Hauptmahlzeit",
    "tag": "konu",
    "tr": "ana öğün",
    "plural": "die Hauptmahlzeiten",
    "id": "4078a6e4fd850d"
   },
   {
    "de": "der Hausschuh",
    "tag": "konu",
    "tr": "ev terliği",
    "plural": "die Hausschuhe",
    "id": "ef904921c80001"
   },
   {
    "de": "das Infoblatt",
    "tag": "aktif",
    "tr": "bilgilendirme kâğıdı",
    "plural": "die Infoblätter",
    "example": "Die Besuchszeiten stehen auf dem Infoblatt.",
    "id": "1dfe9586b89036"
   },
   {
    "de": "der Klinikaufenthalt",
    "tag": "konu",
    "tr": "hastanede yatış",
    "plural": "die Klinikaufenthalte",
    "id": "47ad805c2bbe1e"
   },
   {
    "de": "das Küchenteam",
    "tag": "tani",
    "tr": "mutfak ekibi",
    "plural": "die Küchenteams",
    "id": "bff54bed6031cd"
   },
   {
    "de": "das Nachthemd",
    "tag": "konu",
    "tr": "gecelik",
    "plural": "die Nachthemden",
    "id": "09ae06bb4a034f"
   },
   {
    "de": "der Nachttisch",
    "tag": "konu",
    "tr": "komodin",
    "plural": "die Nachttische",
    "id": "de7e1756534e52"
   },
   {
    "de": "der Notausgang",
    "tag": "konu",
    "tr": "acil çıkış",
    "plural": "die Notausgänge",
    "id": "b186d1e777feb9"
   },
   {
    "de": "obere",
    "tag": "aktif",
    "tr": "üstteki",
    "example": "Die Handtücher liegen im oberen Fach.",
    "id": "f5a5fbc571166f"
   },
   {
    "de": "prinzipiell",
    "tag": "aktif",
    "tr": "ilke olarak",
    "example": "Prinzipiell bin ich mit dem Vorschlag einverstanden.",
    "id": "9668777691df27"
   },
   {
    "de": "die Rücksicht",
    "tag": "aktif",
    "tr": "başkalarını gözetme, düşünceli davranma",
    "plural": "die Rücksichten (gözetilen hususlar). Ünitede tekil kullanılır.",
    "pattern": "auf jemanden / etwas (Akkusativ) Rücksicht nehmen",
    "example": "Bitte nehmen Sie bei Partys Rücksicht auf Ihre Nachbarn.",
    "id": "71001a9fe51368"
   },
   {
    "de": "der Schlafanzug",
    "tag": "konu",
    "tr": "pijama",
    "plural": "die Schlafanzüge",
    "id": "67a84d31e9ee16"
   },
   {
    "de": "das Schließfach",
    "tag": "konu",
    "tr": "kilitli dolap",
    "plural": "die Schließfächer",
    "id": "b0a5ca86a9c6f0"
   },
   {
    "de": "das Shampoo",
    "tag": "aktif",
    "tr": "şampuan",
    "plural": "die Shampoos",
    "example": "Hast du dein Shampoo eingepackt?",
    "id": "225909a06b176b"
   },
   {
    "de": "sichtbar",
    "tag": "aktif",
    "tr": "görünür",
    "example": "Vom Eingang aus ist das Schild gut sichtbar.",
    "id": "e1d67df170e4a0"
   },
   {
    "de": "der Trainingsanzug",
    "tag": "konu",
    "tr": "eşofman",
    "plural": "die Trainingsanzüge",
    "id": "955a1871c03087"
   },
   {
    "de": "untersagt sein",
    "tag": "tani",
    "tr": "yasak olmak",
    "pattern": "jemandem (Dativ) ist etwas untersagt",
    "id": "8ba4030464ce1e"
   },
   {
    "de": "die Zahnbürste",
    "tag": "aktif",
    "tr": "diş fırçası",
    "plural": "die Zahnbürsten",
    "example": "Für die Reise brauche ich eine neue Zahnbürste.",
    "id": "41813d7737f741"
   },
   {
    "de": "die Zahnpasta",
    "tag": "aktif",
    "tr": "diş macunu",
    "plural": "die Zahnpasten",
    "example": "Die Zahnpasta ist fast leer.",
    "id": "92740cc6bbbc5a"
   },
   {
    "de": "der Zimmernachbar",
    "tag": "konu",
    "tr": "aynı odayı paylaşan kişi (erkek)",
    "plural": "die Zimmernachbarn",
    "id": "84f01eb8c43729"
   },
   {
    "de": "die Zimmernachbarin",
    "tag": "konu",
    "tr": "aynı odayı paylaşan kişi (kadın)",
    "plural": "die Zimmernachbarinnen",
    "id": "b9021d35c30db3"
   },
   {
    "de": "zur Verfügung stehen",
    "tag": "aktif",
    "tr": "kullanıma hazır olmak",
    "pattern": "jemandem (Dativ) zur Verfügung stehen",
    "example": "Für das Treffen steht uns ein Raum zur Verfügung.",
    "id": "e809e5b2cbf642"
   },
   {
    "de": "zuständig",
    "tag": "aktif",
    "cue": "für + A.",
    "tr": "sorumlu, yetkili",
    "pattern": "für jemanden / etwas (Akkusativ) zuständig sein",
    "example": "Wer ist hier für die Anmeldung zuständig?",
    "id": "4648579df42365"
   },
   {
    "de": "die Zwischenmahlzeit",
    "tag": "konu",
    "tr": "ara öğün",
    "plural": "die Zwischenmahlzeiten",
    "id": "17da6e4d0433fc"
   },
   {
    "de": "der Krankenbesuch",
    "tag": "konu",
    "tr": "hasta ziyareti",
    "plural": "die Krankenbesuche",
    "id": "364a1f91efef58"
   },
   {
    "de": "der Alzheimer",
    "tag": "tani",
    "tr": "Alzheimer hastalığı",
    "plural": "Bu kullanımda tekil.",
    "id": "5307c330e748e3"
   },
   {
    "de": "amerikanisch",
    "tag": "konu",
    "tr": "Amerikan, Amerika’ya ait",
    "id": "b8b60dd16f92a3"
   },
   {
    "de": "andererseits",
    "tag": "aktif",
    "tr": "öte yandan",
    "example": "Der Kurs ist teuer, andererseits lerne ich dort sehr viel.",
    "id": "a68cd6a6f87437"
   },
   {
    "de": "auslösen",
    "tag": "aktif",
    "tr": "tetiklemek, yol açmak",
    "example": "Dieses Lied löst bei mir schöne Erinnerungen aus.",
    "id": "41a02c9340054c"
   },
   {
    "de": "die Beerdigung",
    "tag": "konu",
    "tr": "cenaze töreni",
    "plural": "die Beerdigungen",
    "id": "327c13fd1053b8"
   },
   {
    "de": "beruhigend",
    "tag": "aktif",
    "tr": "sakinleştirici",
    "example": "Das Geräusch des Regens wirkt auf mich beruhigend.",
    "id": "bac0763d37bf55"
   },
   {
    "de": "das Dur",
    "tag": "tani",
    "tr": "majör ton",
    "plural": "Bu kullanımda tekil.",
    "id": "9c63a120655ec3"
   },
   {
    "de": "einerseits ..., andererseits ...",
    "tag": "aktif",
    "tr": "bir yandan … öte yandan …",
    "pattern": "einerseits …, andererseits …",
    "example": "Einerseits möchte ich ausgehen, andererseits bin ich müde.",
    "id": "f9de4fd3d506df"
   },
   {
    "de": "empfinden",
    "tag": "aktif",
    "tr": "hissetmek, algılamak",
    "pattern": "etwas als … empfinden",
    "example": "Ich empfinde die Musik als beruhigend.",
    "id": "df21ce4bb5be29"
   },
   {
    "de": "entweder ... oder ...",
    "tag": "aktif",
    "tr": "ya … ya da …",
    "example": "Entweder nehmen wir den Bus oder wir gehen zu Fuß.",
    "id": "ff9213e2f9bd43"
   },
   {
    "de": "feierlich",
    "tag": "konu",
    "tr": "törensel, görkemli",
    "id": "488ac1f0507b4a"
   },
   {
    "de": "die Filmbranche",
    "tag": "konu",
    "tr": "sinema sektörü",
    "plural": "die Filmbranchen",
    "id": "5287d5f89e0c8c"
   },
   {
    "de": "der Forscher",
    "tag": "konu",
    "tr": "araştırmacı (erkek)",
    "plural": "die Forscher",
    "id": "281c8d6237d0ac"
   },
   {
    "de": "die Forscherin",
    "tag": "konu",
    "tr": "araştırmacı (kadın)",
    "plural": "die Forscherinnen",
    "id": "767fc9cae409ee"
   },
   {
    "de": "gelangen",
    "tag": "aktif",
    "tr": "ulaşmak",
    "pattern": "an einen Ort (Akkusativ) gelangen",
    "example": "Wie gelange ich von hier zum Ausgang?",
    "id": "ea71816cbf02ea"
   },
   {
    "de": "Heavy Metal",
    "tag": "konu",
    "tr": "heavy metal müziği",
    "plural": "Bu kullanımda tekil.",
    "id": "c234747f08fad6"
   },
   {
    "de": "der Käsekuchen",
    "tag": "konu",
    "tr": "peynirli kek",
    "plural": "die Käsekuchen",
    "id": "430de291338a84"
   },
   {
    "de": "die Klassik",
    "tag": "konu",
    "tr": "klasik müzik",
    "plural": "Bu kullanımda tekil.",
    "id": "cc19a20d720312"
   },
   {
    "de": "leiden",
    "tag": "aktif",
    "cue": "an + D.",
    "tr": "bir hastalıktan muzdarip olmak",
    "pattern": "an etwas (Dativ) leiden",
    "example": "Mein Bruder leidet an einer Allergie.",
    "id": "0b62d748b69459"
   },
   {
    "de": "die Liebesszene",
    "tag": "konu",
    "tr": "aşk sahnesi",
    "plural": "die Liebesszenen",
    "id": "6f95e65042c1e7"
   },
   {
    "de": "die Medizin",
    "tag": "konu",
    "tr": "ilaç, deva",
    "plural": "die Medizinen (ilaçlar, seyrek kullanılır). Ünitede tekil kullanılır.",
    "example": "Musik kann wie Medizin wirken.",
    "id": "f687b49b170c4f"
   },
   {
    "de": "Metal",
    "tag": "konu",
    "tr": "metal müzik",
    "plural": "Bu kullanımda tekil.",
    "example": "Ich höre gern Metal.",
    "id": "311203fdad1695"
   },
   {
    "de": "mithilfe",
    "tag": "aktif",
    "cue": "von + D.",
    "tr": "yardımıyla",
    "pattern": "mithilfe von etwas (Dativ)",
    "example": "Mithilfe einer App übe ich die neuen Wörter.",
    "id": "a21c4cb9108f98"
   },
   {
    "de": "das Moll",
    "tag": "tani",
    "tr": "minör ton",
    "plural": "Bu kullanımda tekil.",
    "id": "1c697d6408d2c9"
   },
   {
    "de": "der Musikgeschmack",
    "tag": "konu",
    "tr": "müzik zevki",
    "plural": "Bu kullanımda tekil.",
    "id": "800fa62a222e87"
   },
   {
    "de": "das Musikstudium",
    "tag": "tani",
    "tr": "üniversitede müzik eğitimi",
    "plural": "die Musikstudien",
    "id": "79f6c84cee300c"
   },
   {
    "de": "nicht nur ..., sondern auch ...",
    "tag": "aktif",
    "tr": "yalnızca … değil, aynı zamanda …",
    "example": "Musik hilft mir nicht nur beim Lernen, sondern auch beim Entspannen.",
    "id": "17425b45a7be7b"
   },
   {
    "de": "der Puls",
    "tag": "konu",
    "tr": "nabız",
    "plural": "die Pulse (ünitede tekil kullanılır).",
    "id": "2e1be447b3d600"
   },
   {
    "de": "die Reklame",
    "tag": "konu",
    "tr": "reklam",
    "plural": "die Reklamen",
    "id": "65c82768e1ed2c"
   },
   {
    "de": "Salsa",
    "tag": "konu",
    "tr": "salsa müziği veya dansı",
    "plural": "die Salsas (tek tek danslar). Ünitede tekil kullanılır.",
    "id": "c5d4b943e4dd59"
   },
   {
    "de": "sinken",
    "tag": "aktif",
    "tr": "düşmek, azalmak",
    "example": "Am Abend sinkt die Temperatur.",
    "id": "9b82fc81a478ac"
   },
   {
    "de": "sowohl ... als auch ...",
    "tag": "aktif",
    "tr": "hem … hem de …",
    "example": "Ich höre sowohl Jazz als auch klassische Musik.",
    "id": "7e8d24c2829433"
   },
   {
    "de": "das Stück",
    "tag": "konu",
    "tr": "müzik eseri, parça",
    "plural": "die Stücke",
    "example": "Ich spiele ein Stück von Mozart am Klavier.",
    "id": "f559f7876459b5"
   },
   {
    "de": "der Ton",
    "tag": "konu",
    "tr": "ses, ton",
    "plural": "die Töne",
    "id": "f6a82b0f2ed1fe"
   },
   {
    "de": "die Tonart",
    "tag": "tani",
    "tr": "müzik tonu, tonalite",
    "plural": "die Tonarten",
    "id": "f7234c70871c40"
   },
   {
    "de": "tragisch",
    "tag": "aktif",
    "tr": "trajik",
    "example": "Der Film erzählt eine tragische Geschichte.",
    "id": "fbc37ff95c627a"
   },
   {
    "de": "verarbeiten",
    "tag": "aktif",
    "tr": "yaşananları zihninde işlemek, sindirmek",
    "example": "Beim Schreiben kann ich meine Erlebnisse besser verarbeiten.",
    "id": "e62e09a51a72c5"
   },
   {
    "de": "vermutlich",
    "tag": "aktif",
    "tr": "muhtemelen",
    "example": "Der Kurs fällt heute vermutlich aus.",
    "id": "cfd9c80e1964ba"
   },
   {
    "de": "weder ... noch ...",
    "tag": "aktif",
    "tr": "ne … ne de …",
    "example": "Ich habe weder Zeit noch Geld für eine Reise.",
    "id": "967881a12bf485"
   },
   {
    "de": "die Wirkung",
    "tag": "aktif",
    "tr": "etki",
    "plural": "die Wirkungen",
    "example": "Welche Wirkung hat diese Musik auf dich?",
    "id": "ea6e5500322972"
   },
   {
    "de": "würzig",
    "tag": "konu",
    "tr": "baharatlı, aromalı",
    "id": "c26016104b6740"
   },
   {
    "de": "zwar ..., aber ...",
    "tag": "aktif",
    "tr": "gerçi … ama …",
    "example": "Das Lied ist zwar alt, aber ich höre es gern.",
    "id": "67adb1923105a6"
   },
   {
    "de": "die Heilung",
    "tag": "konu",
    "tr": "iyileşme",
    "plural": "die Heilungen",
    "id": "6deb447041b804"
   },
   {
    "de": "das Wort",
    "tag": "aktif",
    "tr": "söz, ifade",
    "plural": "die Worte",
    "example": "Können Sie das mit einfachen Worten erklären?",
    "id": "9c790fbedbebc0"
   },
   {
    "de": "die Einschränkung",
    "tag": "aktif",
    "tr": "kısıtlama",
    "plural": "die Einschränkungen",
    "example": "Während des Umbaus gibt es einige Einschränkungen.",
    "id": "5fd44827cd80b8"
   },
   {
    "de": "der Konnektor",
    "tag": "tani",
    "tr": "bağlayıcı sözcük",
    "plural": "die Konnektoren",
    "id": "a534f82dfe7aeb"
   },
   {
    "de": "zweiteilig",
    "tag": "konu",
    "tr": "iki parçalı",
    "id": "a683eafde1b952"
   },
   {
    "de": "der Jazz",
    "tag": "konu",
    "tr": "caz",
    "plural": "Bu kullanımda tekil.",
    "id": "06d0a5204d347b"
   },
   {
    "de": "klassisch",
    "tag": "aktif",
    "tr": "klasik",
    "example": "Meine Mutter hört morgens gern klassische Musik.",
    "id": "c48bbd5723d7dc"
   },
   {
    "de": "der Kopf",
    "tag": "aktif",
    "tr": "baş, zihin",
    "plural": "die Köpfe",
    "pattern": "jemandem (Dativ) durch den Kopf gehen",
    "example": "Was geht dir durch den Kopf?",
    "id": "25eb53db55f5aa"
   },
   {
    "de": "die Nachfrage",
    "tag": "aktif",
    "tr": "talep, açıklama için sorulan ek soru",
    "plural": "die Nachfragen",
    "example": "Ich habe noch eine Nachfrage zu Ihrer Erklärung.",
    "id": "11d70f6dccab01"
   },
   {
    "de": "die Seite",
    "tag": "aktif",
    "tr": "yan, kenar",
    "plural": "die Seiten",
    "pattern": "zur Seite gehen",
    "example": "Geh mal zur Seite.",
    "id": "742da3032ec62f"
   },
   {
    "de": "die Unsicherheit",
    "tag": "aktif",
    "tr": "belirsizlik, güvensizlik",
    "plural": "die Unsicherheiten",
    "example": "Vor dem ersten Gespräch war meine Unsicherheit groß.",
    "id": "6c613ce02a2a99"
   },
   {
    "de": "die Gedächtnisleistung",
    "tag": "tani",
    "tr": "hafıza performansı",
    "plural": "die Gedächtnisleistungen",
    "id": "63899ca54ca9f3"
   },
   {
    "de": "kommen",
    "tag": "aktif",
    "cue": "auf + A.",
    "tr": "aklına gelmek, çözümü bulmak",
    "pattern": "auf etwas (Akkusativ) kommen",
    "example": "Ich komme gerade nicht auf die Lösung.",
    "id": "d47a0ebb2dd9c6"
   },
   {
    "de": "die Kursstunde",
    "tag": "konu",
    "tr": "ders saati",
    "plural": "die Kursstunden",
    "id": "a80722da0a9f6a"
   },
   {
    "de": "überfragt sein",
    "tag": "aktif",
    "tr": "cevabını bilememek",
    "example": "Bei dieser Frage bin ich überfragt.",
    "id": "4c2853be1c3b96"
   },
   {
    "de": "woran",
    "tag": "aktif",
    "tr": "neye, neyi (an edatıyla soru)",
    "example": "Woran denkst du gerade?",
    "id": "4865dfef00ea92"
   },
   {
    "de": "die Zunge",
    "tag": "aktif",
    "tr": "dil (deyimde dilinin ucunda olmak)",
    "plural": "die Zungen",
    "pattern": "jemandem (Dativ) auf der Zunge liegen",
    "example": "Wie heißt das Wort noch mal? Mir liegt es auf der Zunge.",
    "id": "1ed9a749206c81"
   },
   {
    "de": "der Lerncoach",
    "tag": "tani",
    "tr": "öğrenme koçu",
    "plural": "die Lerncoaches / die Lerncoachs",
    "id": "b82a3ab6b05e29"
   },
   {
    "de": "die Motivation",
    "tag": "aktif",
    "tr": "motivasyon",
    "plural": "die Motivationen (ünitede tekil kullanılır).",
    "example": "Ein kleines Ziel gibt mir Motivation zum Lernen.",
    "id": "47fccb79ce5aae"
   },
   {
    "de": "die Programmankündigung",
    "tag": "tani",
    "tr": "program duyurusu",
    "plural": "die Programmankündigungen",
    "id": "2393fbd22c1bc6"
   },
   {
    "de": "der Studiogast",
    "tag": "tani",
    "tr": "stüdyo konuğu",
    "plural": "die Studiogäste",
    "id": "f921df851f7003"
   },
   {
    "de": "vermitteln",
    "tag": "aktif",
    "tr": "aktarmak, öğretmek",
    "pattern": "jemandem (Dativ) etwas vermitteln",
    "example": "Es ist wichtig, in den Schulen auch Lerntechniken zu vermitteln.",
    "id": "9fa587246ffd03"
   },
   {
    "de": "der Lerntipp",
    "tag": "konu",
    "tr": "öğrenme önerisi",
    "plural": "die Lerntipps",
    "id": "47fc546a24fc9b"
   },
   {
    "de": "der Lerntyp",
    "tag": "konu",
    "tr": "öğrenme tipi",
    "plural": "die Lerntypen",
    "id": "526f5bdd55f231"
   },
   {
    "de": "die Lernzeit",
    "tag": "konu",
    "tr": "öğrenmeye ayrılan süre",
    "plural": "die Lernzeiten",
    "id": "4f23f86c06ded3"
   },
   {
    "de": "der Moderator",
    "tag": "konu",
    "tr": "sunucu (erkek)",
    "plural": "die Moderatoren",
    "id": "b2fec9f9d4bc46"
   },
   {
    "de": "die Moderatorin",
    "tag": "konu",
    "tr": "sunucu (kadın)",
    "plural": "die Moderatorinnen",
    "id": "92812dc574a6fe"
   },
   {
    "de": "motiviert",
    "tag": "aktif",
    "tr": "istekli, motive",
    "example": "Nach der ersten Stunde bin ich richtig motiviert.",
    "id": "61d08e73620d0d"
   },
   {
    "de": "sich ausdenken",
    "tag": "aktif",
    "tr": "aklından kurmak, bulmak",
    "pattern": "sich (Dativ) etwas ausdenken",
    "example": "Wir haben uns ein Spiel für die Kinder ausgedacht.",
    "id": "f26d7592ece769"
   },
   {
    "de": "fantasievoll",
    "tag": "aktif",
    "tr": "hayal gücü zengin",
    "example": "Die Kinder haben eine fantasievolle Geschichte geschrieben.",
    "id": "e29a3ce62bc06f"
   },
   {
    "de": "überprüfen",
    "tag": "aktif",
    "tr": "kontrol etmek",
    "example": "Bitte überprüfen Sie Ihre Angaben.",
    "id": "89649ea2eff1be"
   },
   {
    "de": "ungewöhnlich",
    "tag": "aktif",
    "tr": "alışılmadık",
    "example": "Für Dezember ist das Wetter ungewöhnlich warm.",
    "id": "151294f3df6fa0"
   },
   {
    "de": "alltäglich",
    "tag": "aktif",
    "tr": "gündelik, sıradan",
    "example": "Im Kurs sprechen wir über alltägliche Probleme.",
    "id": "2e065b8c13cdf3"
   },
   {
    "de": "die Altersgruppe",
    "tag": "konu",
    "tr": "yaş grubu",
    "plural": "die Altersgruppen",
    "id": "d17a356dfb19cc"
   },
   {
    "de": "sich ausbreiten",
    "tag": "aktif",
    "tr": "yayılmak",
    "pattern": "sich ausbreiten (etwas breitet sich aus)",
    "example": "Der Duft von frischem Brot breitet sich im Haus aus.",
    "id": "53174c127f63bd"
   },
   {
    "de": "der Ausflugstipp",
    "tag": "konu",
    "tr": "gezi önerisi",
    "plural": "die Ausflugstipps",
    "id": "a8918e9f6d469b"
   },
   {
    "de": "der Aussichtsturm",
    "tag": "konu",
    "tr": "seyir kulesi",
    "plural": "die Aussichtstürme",
    "id": "4882ba481ed756"
   },
   {
    "de": "barrierearm",
    "tag": "tani",
    "tr": "erişim engelleri azaltılmış",
    "id": "56da2b52769d6d"
   },
   {
    "de": "essbar",
    "tag": "konu",
    "tr": "yenilebilir",
    "id": "1c0f585269f268"
   },
   {
    "de": "familienfreundlich",
    "tag": "konu",
    "tr": "ailelere uygun",
    "id": "600919c1d2a824"
   },
   {
    "de": "die Ferne",
    "tag": "konu",
    "tr": "uzaklar",
    "plural": "die Fernen (ünitede tekil kullanılır).",
    "id": "938affa907bad9"
   },
   {
    "de": "formen",
    "tag": "konu",
    "tr": "şekillendirmek",
    "id": "883c8c0d54f3bd"
   },
   {
    "de": "das Freigelände",
    "tag": "konu",
    "tr": "açık alan",
    "plural": "die Freigelände",
    "id": "9c106ac79ce086"
   },
   {
    "de": "geeignet",
    "tag": "aktif",
    "cue": "für + A.",
    "tr": "uygun",
    "pattern": "für jemanden / etwas (Akkusativ) geeignet sein",
    "example": "Der Rundgang ist auch für kleine Kinder geeignet.",
    "id": "a7c26378eef4a5"
   },
   {
    "de": "interaktiv",
    "tag": "konu",
    "tr": "etkileşimli",
    "id": "2f611bdb244038"
   },
   {
    "de": "der Klang",
    "tag": "konu",
    "tr": "tını",
    "plural": "die Klänge",
    "id": "ae174af9b02b5f"
   },
   {
    "de": "der/die Musikinteressierte",
    "tag": "tani",
    "accept": [
     "der Musikinteressierte",
     "die Musikinteressierte"
    ],
    "tr": "müziğe ilgi duyan kişi",
    "plural": "die Musikinteressierten",
    "id": "3652499d766f6a"
   },
   {
    "de": "der Pfad",
    "tag": "konu",
    "tr": "patika",
    "plural": "die Pfade",
    "id": "fba6778075e542"
   },
   {
    "de": "Riesen-",
    "tag": "aktif",
    "tr": "dev, çok büyük (birleşik kelimelerde)",
    "example": "Ole und Valerie wohnen in einem Riesenhaus.",
    "id": "10b176ce1f4b2a"
   },
   {
    "de": "die Schönheit",
    "tag": "aktif",
    "tr": "güzellik",
    "plural": "die Schönheiten",
    "example": "Die Schönheit der Landschaft hat mich beeindruckt.",
    "id": "450e97ac1b68fe"
   },
   {
    "de": "traumhaft",
    "tag": "aktif",
    "tr": "rüya gibi",
    "example": "Der Blick vom Turm war traumhaft.",
    "id": "6fc4be91852ff8"
   },
   {
    "de": "die Villa",
    "tag": "konu",
    "tr": "villa",
    "plural": "die Villen",
    "id": "360e3a10a83218"
   },
   {
    "de": "visuell",
    "tag": "konu",
    "tr": "görsel",
    "id": "1f31a2fe481941"
   },
   {
    "de": "sich wundern",
    "tag": "aktif",
    "cue": "über + A.",
    "tr": "şaşırmak",
    "pattern": "sich über jemanden / etwas (Akkusativ) wundern",
    "example": "Ich wundere mich über die hohen Preise.",
    "id": "1f9ca6d0d705c2"
   },
   {
    "de": "durch den Kopf gehen",
    "tag": "aktif",
    "tr": "aklından geçmek",
    "pattern": "jemandem (Dativ) durch den Kopf gehen",
    "example": "Deine Frage geht mir noch immer durch den Kopf.",
    "id": "8b556a9391c296"
   },
   {
    "de": "zur Seite gehen",
    "tag": "aktif",
    "tr": "kenara çekilmek",
    "example": "Können Sie bitte kurz zur Seite gehen?",
    "id": "37507463415536"
   }
  ]
 },
 {
  "title": "Kunststücke",
  "words": [
   {
    "de": "das Kunststück",
    "tag": "konu",
    "tr": "ustalık gerektiren gösteri, hüner",
    "plural": "die Kunststücke",
    "id": "e66a0aa9a575d7"
   },
   {
    "de": "anregen",
    "tag": "aktif",
    "cue": "zu + D.",
    "tr": "teşvik etmek, yöneltmek",
    "pattern": "jemanden zu etwas (Dativ) anregen",
    "example": "Das Bild regt mich zum Nachdenken an.",
    "id": "d31982dd405f34"
   },
   {
    "de": "die Betonwand",
    "tag": "konu",
    "tr": "beton duvar",
    "plural": "die Betonwände",
    "id": "ad5ab009dbd857"
   },
   {
    "de": "der Brunnen",
    "tag": "konu",
    "tr": "çeşme, fıskiye",
    "plural": "die Brunnen",
    "id": "5370dea427b95e"
   },
   {
    "de": "die Espressokanne",
    "tag": "tani",
    "tr": "espresso demliği",
    "plural": "die Espressokannen",
    "id": "c30cbbe3460cbe"
   },
   {
    "de": "das Graffito",
    "tag": "konu",
    "tr": "duvar resmi veya yazısı, grafiti",
    "plural": "die Graffiti",
    "id": "e8c596140a0bc4"
   },
   {
    "de": "die Hauswand",
    "tag": "konu",
    "tr": "binanın dış duvarı",
    "plural": "die Hauswände",
    "id": "065a29242df9ae"
   },
   {
    "de": "hinauf",
    "tag": "aktif",
    "tr": "yukarı doğru",
    "example": "Vom Eingang führt eine Treppe zur Galerie hinauf.",
    "id": "004136cee9afd1"
   },
   {
    "de": "die Installation",
    "tag": "konu",
    "tr": "yerleştirme (sanat eseri)",
    "plural": "die Installationen",
    "id": "1a8de4958bc4e6"
   },
   {
    "de": "konsumieren",
    "tag": "konu",
    "tr": "tüketmek",
    "id": "227994b40334f7"
   },
   {
    "de": "der Kunstblog",
    "tag": "tani",
    "tr": "sanat blogu",
    "plural": "die Kunstblogs",
    "id": "92428233f15353"
   },
   {
    "de": "das Kunstwerk",
    "tag": "konu",
    "tr": "sanat eseri",
    "plural": "die Kunstwerke",
    "id": "321937c544ca06"
   },
   {
    "de": "rund",
    "tag": "aktif",
    "tr": "yuvarlak",
    "example": "Ein Ball ist rund.",
    "id": "295f2dacfd8efb"
   },
   {
    "de": "der Spieß",
    "tag": "konu",
    "tr": "şiş",
    "plural": "die Spieße",
    "id": "292bc47e87880d"
   },
   {
    "de": "der Stadtteil",
    "tag": "aktif",
    "tr": "semt",
    "plural": "die Stadtteile",
    "example": "In welchem Stadtteil findet die Ausstellung statt?",
    "id": "8e69dba8953790"
   },
   {
    "de": "die Statue",
    "tag": "konu",
    "tr": "heykel",
    "plural": "die Statuen",
    "id": "2db7b55da1fa85"
   },
   {
    "de": "weich",
    "tag": "aktif",
    "tr": "yumuşak",
    "example": "Der Stoff fühlt sich weich an.",
    "id": "6adb69e8aca818"
   },
   {
    "de": "weiterentwickeln",
    "tag": "aktif",
    "tr": "daha da geliştirmek",
    "example": "Im Kurs möchte ich meine Idee weiterentwickeln.",
    "id": "4ec50e72648024"
   },
   {
    "de": "steil",
    "tag": "aktif",
    "tr": "dik",
    "example": "Der Weg zur Burg ist ziemlich steil.",
    "id": "f5d36210c45f53"
   },
   {
    "de": "die Radioumfrage",
    "tag": "tani",
    "tr": "radyo anketi",
    "plural": "die Radioumfragen",
    "id": "d3feac1ec0429a"
   },
   {
    "de": "das Kunstobjekt",
    "tag": "konu",
    "tr": "sanat nesnesi",
    "plural": "die Kunstobjekte",
    "id": "9272baf0efe8d5"
   },
   {
    "de": "die Putzfrau",
    "tag": "konu",
    "tr": "temizlik görevlisi (kadın)",
    "plural": "die Putzfrauen",
    "id": "3924ed002a58e1"
   },
   {
    "de": "der Putzmann",
    "tag": "konu",
    "tr": "temizlik görevlisi (erkek)",
    "plural": "die Putzmänner",
    "id": "4cedcce42073de"
   },
   {
    "de": "tierisch",
    "tag": "aktif",
    "tr": "acayip, aşırı (günlük dil)",
    "example": "Ich freue mich tierisch auf das Konzert.",
    "id": "71c670790b70e8"
   },
   {
    "de": "der Zeitungstext",
    "tag": "konu",
    "tr": "gazete yazısı",
    "plural": "die Zeitungstexte",
    "id": "cec703eb33829f"
   },
   {
    "de": "die Auktion",
    "tag": "konu",
    "tr": "açık artırma",
    "plural": "die Auktionen",
    "id": "aa369157fcc546"
   },
   {
    "de": "der Auktionsbesucher",
    "tag": "tani",
    "tr": "açık artırma ziyaretçisi (erkek)",
    "plural": "die Auktionsbesucher",
    "id": "555a43d3a4a167"
   },
   {
    "de": "die Auktionsbesucherin",
    "tag": "tani",
    "tr": "açık artırma ziyaretçisi (kadın)",
    "plural": "die Auktionsbesucherinnen",
    "id": "2138bd6aee05f5"
   },
   {
    "de": "begrenzt",
    "tag": "aktif",
    "tr": "sınırlı",
    "example": "Die Zahl der Plätze ist begrenzt.",
    "id": "be51e9569d7db1"
   },
   {
    "de": "beschädigen",
    "tag": "aktif",
    "tr": "hasar vermek",
    "example": "Beim Umzug wurde der Rahmen beschädigt.",
    "id": "9b41d78d9b2c55"
   },
   {
    "de": "clever",
    "tag": "aktif",
    "tr": "zekice, akıllı",
    "example": "Das ist eine clevere Lösung für unser Problem.",
    "id": "fa90be0ee9b26d"
   },
   {
    "de": "erraten",
    "tag": "aktif",
    "tr": "tahmin ederek bulmak",
    "example": "Kannst du erraten, wer das gemalt hat?",
    "id": "19227265d7e1a8"
   },
   {
    "de": "der Ethnologe",
    "tag": "tani",
    "tr": "etnolog (erkek)",
    "plural": "die Ethnologen",
    "id": "1ba0435966de34"
   },
   {
    "de": "die Ethnologin",
    "tag": "tani",
    "tr": "etnolog (kadın)",
    "plural": "die Ethnologinnen",
    "id": "e58617b6b1c5cf"
   },
   {
    "de": "die Galerie",
    "tag": "konu",
    "tr": "sanat galerisi",
    "plural": "die Galerien",
    "id": "fcfec4e1c29b2b"
   },
   {
    "de": "die Gummiwanne",
    "tag": "tani",
    "tr": "kauçuk tekne, leğen",
    "plural": "die Gummiwannen",
    "id": "5903f0abbd0825"
   },
   {
    "de": "es handelt sich um",
    "tag": "aktif",
    "cue": "+ A.",
    "tr": "söz konusu olmak",
    "pattern": "es handelt sich um jemanden / etwas (Akkusativ)",
    "example": "Bei dem Bild handelt es sich um eine Kopie.",
    "id": "4fb81141e38f51"
   },
   {
    "de": "herankommen",
    "tag": "aktif",
    "cue": "an + A.",
    "tr": "erişebilmek, ulaşmak",
    "pattern": "an jemanden / etwas (Akkusativ) herankommen",
    "example": "Wie komme ich an Karten für die Ausstellung heran?",
    "id": "e6fa5ce9464ffc"
   },
   {
    "de": "das Inland",
    "tag": "konu",
    "tr": "yurt içi",
    "plural": "Bu kullanımda tekil.",
    "id": "4be75e218ab9ad"
   },
   {
    "de": "der Käufer",
    "tag": "konu",
    "tr": "alıcı (erkek)",
    "plural": "die Käufer",
    "id": "9cb7e6acf7b92b"
   },
   {
    "de": "die Käuferin",
    "tag": "konu",
    "tr": "alıcı (kadın)",
    "plural": "die Käuferinnen",
    "id": "6729298d57d4a9"
   },
   {
    "de": "der Kunsthistoriker",
    "tag": "tani",
    "tr": "sanat tarihçisi (erkek)",
    "plural": "die Kunsthistoriker",
    "id": "c77d4f7a204120"
   },
   {
    "de": "die Kunsthistorikerin",
    "tag": "tani",
    "tr": "sanat tarihçisi (kadın)",
    "plural": "die Kunsthistorikerinnen",
    "id": "0a548976dabeea"
   },
   {
    "de": "der Kunstsupermarkt",
    "tag": "tani",
    "tr": "çok sayıda eserin satışa sunulduğu sanat mağazası",
    "plural": "die Kunstsupermärkte",
    "id": "93c824f22ec90a"
   },
   {
    "de": "das Missgeschick",
    "tag": "aktif",
    "tr": "aksilik, sakarlık",
    "plural": "die Missgeschicke",
    "example": "Beim Aufhängen des Bildes ist mir ein Missgeschick passiert.",
    "id": "0e975c2d7d9f49"
   },
   {
    "de": "nicht ..., sondern ...",
    "tag": "aktif",
    "tr": "… değil, …",
    "example": "Das Bild ist nicht gemalt, sondern gedruckt.",
    "id": "c2e7fdcab54910"
   },
   {
    "de": "original",
    "tag": "aktif",
    "tr": "orijinal, aslına ait",
    "example": "Das ist die originale Verpackung der Kamera.",
    "id": "2fdbceecd4a12d"
   },
   {
    "de": "das Original",
    "tag": "aktif",
    "tr": "asıl, orijinal eser",
    "plural": "die Originale",
    "example": "Das Original hängt im Museum.",
    "id": "431d3eac14cd12"
   },
   {
    "de": "die Preiskategorie",
    "tag": "konu",
    "tr": "fiyat kategorisi",
    "plural": "die Preiskategorien",
    "id": "04bd4f07aba1db"
   },
   {
    "de": "die Reinigungsfirma",
    "tag": "konu",
    "tr": "temizlik şirketi",
    "plural": "die Reinigungsfirmen",
    "id": "d517d66c08860a"
   },
   {
    "de": "das Reinigungspersonal",
    "tag": "konu",
    "tr": "temizlik personeli",
    "plural": "Bu kullanımda tekil.",
    "id": "b66dfeb3a1c145"
   },
   {
    "de": "scheinbar",
    "tag": "aktif",
    "tr": "görünüşte",
    "example": "Der Raum war scheinbar leer, doch hinter der Tür stand jemand.",
    "id": "28628978abe412"
   },
   {
    "de": "der Verkaufsraum",
    "tag": "konu",
    "tr": "satış alanı",
    "plural": "die Verkaufsräume",
    "id": "1eaaeb27d016d2"
   },
   {
    "de": "der Zoodirektor",
    "tag": "tani",
    "tr": "hayvanat bahçesi müdürü (erkek)",
    "plural": "die Zoodirektoren",
    "id": "b9e468a668cc90"
   },
   {
    "de": "die Zoodirektorin",
    "tag": "tani",
    "tr": "hayvanat bahçesi müdürü (kadın)",
    "plural": "die Zoodirektorinnen",
    "id": "7085b6088be8c5"
   },
   {
    "de": "die Präpositionalergänzung",
    "tag": "tani",
    "tr": "edatlı tümleç",
    "plural": "die Präpositionalergänzungen",
    "id": "ec5cb3ab3952a6"
   },
   {
    "de": "die Satzverneinung",
    "tag": "tani",
    "tr": "cümleyi olumsuz yapma",
    "plural": "die Satzverneinungen",
    "id": "a3749ba14f3594"
   },
   {
    "de": "die Stellung",
    "tag": "konu",
    "tr": "konum, cümledeki yer",
    "plural": "die Stellungen",
    "id": "d7506d69460f19"
   },
   {
    "de": "der Verbteil",
    "tag": "konu",
    "tr": "fiilin bir parçası",
    "plural": "die Verbteile",
    "id": "2eeac00aa61847"
   },
   {
    "de": "verneinen",
    "tag": "konu",
    "tr": "olumsuzlamak",
    "id": "e3154a983a8007"
   },
   {
    "de": "die Putzfirma",
    "tag": "konu",
    "tr": "temizlik şirketi",
    "plural": "die Putzfirmen",
    "id": "d6e27160679ddb"
   },
   {
    "de": "durcheinander",
    "tag": "aktif",
    "tr": "karmakarışık",
    "example": "Nach dem Umzug lagen alle Bücher durcheinander.",
    "id": "583fc93680f505"
   },
   {
    "de": "anwenden",
    "tag": "aktif",
    "tr": "uygulamak",
    "pattern": "etwas auf etwas (Akkusativ) anwenden",
    "example": "Diese Technik kann ich auch zu Hause anwenden.",
    "id": "b389159827baa0"
   },
   {
    "de": "aufführen",
    "tag": "konu",
    "tr": "sahnelemek",
    "id": "004c8cfc65f9f8"
   },
   {
    "de": "auftreten",
    "tag": "konu",
    "tr": "sahneye çıkmak",
    "id": "fa922b906fda2d"
   },
   {
    "de": "behandeln",
    "tag": "aktif",
    "tr": "ele almak, işlemek",
    "example": "Im Kurs behandeln wir gerade moderne Kunst.",
    "id": "2f915f001a83a4"
   },
   {
    "de": "besprechen",
    "tag": "aktif",
    "tr": "ele alıp görüşmek",
    "pattern": "etwas mit jemandem (Dativ) besprechen",
    "example": "Wir besprechen den Plan nach der Pause.",
    "id": "f843ba259ff862"
   },
   {
    "de": "die Broschüre",
    "tag": "aktif",
    "tr": "broşür",
    "plural": "die Broschüren",
    "example": "Am Eingang liegt eine Broschüre zur Ausstellung.",
    "id": "de889578974146"
   },
   {
    "de": "das Büfett",
    "tag": "konu",
    "tr": "açık büfe",
    "plural": "die Büfetts",
    "id": "fb0e199da1a3b7"
   },
   {
    "de": "die Darstellung",
    "tag": "konu",
    "tr": "tasvir, sunuş biçimi",
    "plural": "die Darstellungen",
    "id": "03429487dc181a"
   },
   {
    "de": "die Eröffnung",
    "tag": "konu",
    "tr": "açılış",
    "plural": "die Eröffnungen",
    "id": "38ee88ca925865"
   },
   {
    "de": "der Frieden",
    "tag": "aktif",
    "tr": "barış",
    "plural": "Bu kullanımda tekil.",
    "example": "Die Ausstellung zeigt Bilder zum Thema Frieden.",
    "id": "cae324faf117f8"
   },
   {
    "de": "der Geschmack",
    "tag": "aktif",
    "tr": "zevk, beğeni",
    "plural": "die Geschmäcke / die Geschmäcker (tercihler, ikinci biçim konuşma dilinde). Ünitede tekil kullanılır.",
    "example": "Die Musik trifft genau meinen Geschmack.",
    "id": "7449334c6d5c53"
   },
   {
    "de": "herumspringen",
    "tag": "konu",
    "tr": "sağa sola zıplamak",
    "id": "742af56bd58cea"
   },
   {
    "de": "das Kostüm",
    "tag": "konu",
    "tr": "kostüm",
    "plural": "die Kostüme",
    "id": "a0d4037e37ea22"
   },
   {
    "de": "der Kursabschluss",
    "tag": "konu",
    "tr": "kursun bitişi",
    "plural": "die Kursabschlüsse",
    "id": "9b0712a3287d16"
   },
   {
    "de": "die Qualifikation",
    "tag": "konu",
    "tr": "yeterlilik, nitelik",
    "plural": "die Qualifikationen",
    "id": "7384a55bef9937"
   },
   {
    "de": "rennen",
    "tag": "aktif",
    "tr": "koşmak",
    "example": "Wir mussten zum Bahnhof rennen.",
    "id": "03a33e44264741"
   },
   {
    "de": "sich schminken",
    "tag": "konu",
    "tr": "makyaj yapmak",
    "pattern": "sich schminken (ich schminke mich)",
    "id": "dcced6726e5d3d"
   },
   {
    "de": "schreien",
    "tag": "aktif",
    "tr": "bağırmak",
    "example": "Bitte schrei nicht, ich höre dich gut.",
    "id": "e233b471745851"
   },
   {
    "de": "der Snack",
    "tag": "aktif",
    "tr": "atıştırmalık",
    "plural": "die Snacks",
    "example": "Für die Pause nehme ich einen kleinen Snack mit.",
    "id": "74871c4f8be482"
   },
   {
    "de": "das Theaterabenteuer",
    "tag": "konu",
    "tr": "tiyatro macerası",
    "plural": "die Theaterabenteuer",
    "id": "7405d123d899b8"
   },
   {
    "de": "die Uniform",
    "tag": "konu",
    "tr": "üniforma",
    "plural": "die Uniformen",
    "id": "b04e1d96c245f5"
   },
   {
    "de": "das Aquarell",
    "tag": "konu",
    "tr": "sulu boya resim",
    "plural": "die Aquarelle",
    "id": "d1ea5471b14d9c"
   },
   {
    "de": "bestehen",
    "tag": "aktif",
    "cue": "aus + D.",
    "tr": "-den oluşmak",
    "pattern": "aus etwas (Dativ) bestehen",
    "example": "Die Gruppe besteht aus zwölf Personen.",
    "id": "dfab91bb5cda0f"
   },
   {
    "de": "bewegen",
    "tag": "aktif",
    "tr": "duygulandırmak",
    "example": "Die Musik bewegt mich, sie macht mich traurig.",
    "id": "d3491d06938f20"
   },
   {
    "de": "brasilianisch",
    "tag": "konu",
    "tr": "Brezilya’ya özgü",
    "id": "032433bbbf9cf2"
   },
   {
    "de": "erarbeiten",
    "tag": "aktif",
    "tr": "çalışarak geliştirmek",
    "example": "Wir erarbeiten gemeinsam eine Szene für das Theaterstück.",
    "id": "5d008fc0250b02"
   },
   {
    "de": "künstlerisch",
    "tag": "konu",
    "tr": "sanatsal",
    "id": "bc155aa7a3aa54"
   },
   {
    "de": "die Ölfarbe",
    "tag": "konu",
    "tr": "yağlı boya",
    "plural": "die Ölfarben",
    "id": "92d2eddd23535b"
   },
   {
    "de": "die Palette",
    "tag": "konu",
    "tr": "palet",
    "plural": "die Paletten",
    "id": "06edb51633d9a2"
   },
   {
    "de": "der Schwerpunkt",
    "tag": "aktif",
    "tr": "ağırlık verilen konu",
    "plural": "die Schwerpunkte",
    "example": "Der Schwerpunkt des Kurses liegt auf der Fotografie.",
    "id": "e13acd2ea9f6bb"
   },
   {
    "de": "der Theatermacher",
    "tag": "tani",
    "tr": "tiyatro sanatçısı veya yapımcısı (erkek)",
    "plural": "die Theatermacher",
    "id": "c9a0f59e6de986"
   },
   {
    "de": "die Theatermacherin",
    "tag": "tani",
    "tr": "tiyatro sanatçısı veya yapımcısı (kadın)",
    "plural": "die Theatermacherinnen",
    "id": "cd40ff14d54ce0"
   },
   {
    "de": "umsetzen",
    "tag": "aktif",
    "tr": "hayata geçirmek",
    "example": "Wie können wir deine Idee umsetzen?",
    "id": "f6f56758d8364c"
   },
   {
    "de": "das Upcycling",
    "tag": "konu",
    "tr": "eski eşyayı dönüştürerek daha değerli bir ürüne çevirme",
    "plural": "Bu kullanımda tekil.",
    "id": "03006c18d86a23"
   },
   {
    "de": "die Vase",
    "tag": "konu",
    "tr": "vazo",
    "plural": "die Vasen",
    "id": "ff1f7c301934e5"
   },
   {
    "de": "die Adjektivendung",
    "tag": "konu",
    "tr": "sıfat çekim eki",
    "plural": "die Adjektivendungen",
    "id": "c422923196e053"
   },
   {
    "de": "die Eigenschaft",
    "tag": "aktif",
    "tr": "özellik",
    "plural": "die Eigenschaften",
    "example": "Geduld ist eine wichtige Eigenschaft für diese Arbeit.",
    "id": "95b84fe9758f51"
   },
   {
    "de": "das Lernplakat",
    "tag": "tani",
    "tr": "öğrenme posteri",
    "plural": "die Lernplakate",
    "id": "bf62916bfdb3c9"
   },
   {
    "de": "nominal",
    "tag": "tani",
    "tr": "isimle ilgili, isim türünde",
    "id": "9c29546383bf80"
   },
   {
    "de": "der/die Teilnehmende",
    "tag": "aktif",
    "accept": [
     "der Teilnehmende",
     "die Teilnehmende"
    ],
    "tr": "katılımcı",
    "plural": "die Teilnehmenden",
    "example": "Alle Teilnehmenden dürfen ein Bild auswählen.",
    "id": "80b5e5370e1e42"
   },
   {
    "de": "dankbar",
    "tag": "aktif",
    "tr": "minnettar",
    "pattern": "jemandem (Dativ) für etwas (Akkusativ) dankbar sein",
    "example": "Für deine Hilfe bin ich dir sehr dankbar.",
    "id": "6661b5c6c654f5"
   },
   {
    "de": "der Farbstift",
    "tag": "konu",
    "tr": "boya kalemi",
    "plural": "die Farbstifte",
    "id": "2ad41fad9559af"
   },
   {
    "de": "die Frisur",
    "tag": "konu",
    "tr": "saç modeli",
    "plural": "die Frisuren",
    "id": "4626f216498828"
   },
   {
    "de": "der Kuli",
    "tag": "aktif",
    "tr": "tükenmez kalem",
    "plural": "die Kulis",
    "example": "Kannst du mir kurz deinen Kuli leihen?",
    "id": "42947847798897"
   },
   {
    "de": "rumliegen",
    "tag": "aktif",
    "tr": "ortalıkta durmak",
    "example": "Im Flur liegen noch meine Schuhe rum.",
    "id": "677e90a3b7b096"
   },
   {
    "de": "chaotisch",
    "tag": "aktif",
    "tr": "karmakarışık, düzensiz",
    "example": "Vor der Feier war es in der Küche ziemlich chaotisch.",
    "id": "8b3b4e94c0514a"
   },
   {
    "de": "das Theaterstück",
    "tag": "konu",
    "tr": "tiyatro oyunu",
    "plural": "die Theaterstücke",
    "id": "7dd533850b778c"
   },
   {
    "de": "erfinden",
    "tag": "aktif",
    "tr": "icat etmek, uydurmak",
    "example": "Die Kinder haben eine lustige Geschichte erfunden.",
    "id": "80c3e7585280f4"
   },
   {
    "de": "die Motto-Party",
    "tag": "konu",
    "tr": "temalı parti",
    "plural": "die Motto-Partys",
    "id": "5c8a5a44fc214b"
   },
   {
    "de": "das Sportteam",
    "tag": "konu",
    "tr": "spor takımı",
    "plural": "die Sportteams",
    "id": "50847f6604710b"
   },
   {
    "de": "veranstalten",
    "tag": "aktif",
    "tr": "düzenlemek",
    "example": "Unser Verein veranstaltet im Juni ein Konzert.",
    "id": "4908dee979ecf3"
   },
   {
    "de": "ersetzen",
    "tag": "aktif",
    "tr": "yerini almak, değiştirmek",
    "pattern": "etwas durch etwas (Akkusativ) ersetzen",
    "example": "Kann ich die kaputte Lampe durch eine neue ersetzen?",
    "id": "bd829898e99db7"
   },
   {
    "de": "improvisieren",
    "tag": "aktif",
    "tr": "doğaçlama yapmak",
    "example": "Als der Beamer ausfiel, mussten wir improvisieren.",
    "id": "bd5f20c08b9538"
   },
   {
    "de": "das Referat",
    "tag": "konu",
    "tr": "sunum, sözlü ödev",
    "plural": "die Referate",
    "id": "732e109ae6d427"
   },
   {
    "de": "der Gründer",
    "tag": "konu",
    "tr": "kurucu (erkek)",
    "plural": "die Gründer",
    "id": "410a6c5ba2c388"
   },
   {
    "de": "die Gründerin",
    "tag": "konu",
    "tr": "kurucu (kadın)",
    "plural": "die Gründerinnen",
    "id": "3c793e01931cfe"
   },
   {
    "de": "das Impro-Theater",
    "tag": "tani",
    "tr": "doğaçlama tiyatro",
    "plural": "die Impro-Theater",
    "id": "ae36eb5a755c72"
   },
   {
    "de": "die Biene",
    "tag": "konu",
    "tr": "arı",
    "plural": "die Bienen",
    "id": "5f4b6db52666de"
   },
   {
    "de": "die Briefmarke",
    "tag": "konu",
    "tr": "posta pulu",
    "plural": "die Briefmarken",
    "id": "8d8e08202bf64a"
   },
   {
    "de": "die Couch",
    "tag": "aktif",
    "tr": "kanepe",
    "plural": "die Couches / die Couchs",
    "example": "Auf der Couch ist noch ein Platz frei.",
    "id": "f60503a0f40606"
   },
   {
    "de": "der Detektiv",
    "tag": "konu",
    "tr": "dedektif (erkek)",
    "plural": "die Detektive",
    "id": "50afa46c62049a"
   },
   {
    "de": "die Detektivin",
    "tag": "konu",
    "tr": "dedektif (kadın)",
    "plural": "die Detektivinnen",
    "id": "4a25374c58fca2"
   },
   {
    "de": "der Dieb",
    "tag": "konu",
    "tr": "hırsız (erkek)",
    "plural": "die Diebe",
    "id": "27093f0dfa017d"
   },
   {
    "de": "die Rose",
    "tag": "konu",
    "tr": "gül",
    "plural": "die Rosen",
    "id": "b72fbf5f213c76"
   },
   {
    "de": "der Spiegel",
    "tag": "aktif",
    "tr": "ayna",
    "plural": "die Spiegel",
    "example": "Der Spiegel hängt neben der Garderobe.",
    "id": "f85670f73baf3d"
   },
   {
    "de": "die Stufe",
    "tag": "aktif",
    "tr": "basamak",
    "plural": "die Stufen",
    "example": "Vorsicht, die letzte Stufe ist locker.",
    "id": "c0a89808227711"
   },
   {
    "de": "der Topf",
    "tag": "aktif",
    "tr": "tencere",
    "plural": "die Töpfe",
    "example": "Die Suppe ist noch im Topf.",
    "id": "3c18bc0bf424b2"
   },
   {
    "de": "das Treppenhaus",
    "tag": "konu",
    "tr": "merdiven boşluğu",
    "plural": "die Treppenhäuser",
    "id": "0768f8682a22b6"
   },
   {
    "de": "die Umleitung",
    "tag": "konu",
    "tr": "alternatif güzergâh, yol saptırması",
    "plural": "die Umleitungen",
    "id": "a5097326885954"
   },
   {
    "de": "die Vorstellung",
    "tag": "konu",
    "tr": "tiyatro gösterisi, temsil",
    "plural": "die Vorstellungen",
    "example": "Das Theater gibt nächste Woche drei Vorstellungen.",
    "id": "4885fd41e7d81b"
   },
   {
    "de": "der Autoverkauf",
    "tag": "konu",
    "tr": "otomobil satışı",
    "plural": "die Autoverkäufe",
    "id": "1f82999c5621d3"
   },
   {
    "de": "der Backofen",
    "tag": "konu",
    "tr": "fırın",
    "plural": "die Backöfen",
    "id": "264303c4c78152"
   },
   {
    "de": "der Kunstsammler",
    "tag": "tani",
    "tr": "sanat koleksiyoncusu (erkek)",
    "plural": "die Kunstsammler",
    "id": "2810c72aa9ee35"
   },
   {
    "de": "die Kunstsammlerin",
    "tag": "tani",
    "tr": "sanat koleksiyoncusu (kadın)",
    "plural": "die Kunstsammlerinnen",
    "id": "25386fe36942ed"
   },
   {
    "de": "das Missverständnis",
    "tag": "aktif",
    "tr": "yanlış anlama",
    "plural": "die Missverständnisse",
    "example": "Ich glaube, hier gibt es ein Missverständnis.",
    "id": "e7d71d84295040"
   },
   {
    "de": "einzig",
    "tag": "aktif",
    "tr": "tek, biricik",
    "example": "Das ist der einzige freie Termin.",
    "id": "c6d846d1cb3214"
   },
   {
    "de": "heimlich",
    "tag": "aktif",
    "tr": "gizlice",
    "example": "Wir haben heimlich eine Feier für sie geplant.",
    "id": "815ba74dc538b0"
   },
   {
    "de": "her sein",
    "tag": "aktif",
    "tr": "üzerinden zaman geçmiş olmak",
    "pattern": "es ist … her, dass …",
    "example": "Es ist lange her, dass ich im Chor gesungen habe.",
    "id": "dc661956b90ffa"
   },
   {
    "de": "der Meister",
    "tag": "konu",
    "tr": "usta (erkek)",
    "plural": "die Meister",
    "id": "fa90f1080ddd38"
   },
   {
    "de": "die Meisterin",
    "tag": "konu",
    "tr": "usta (kadın)",
    "plural": "die Meisterinnen",
    "id": "084257d78f8b90"
   },
   {
    "de": "die Mode",
    "tag": "konu",
    "tr": "moda",
    "plural": "die Moden",
    "pattern": "aus der Mode kommen",
    "id": "127e52caa8f44c"
   },
   {
    "de": "musizieren",
    "tag": "konu",
    "tr": "müzik yapmak",
    "id": "9a3392cabb7ab9"
   },
   {
    "de": "die Nachbarschaft",
    "tag": "aktif",
    "tr": "mahalle, yakın çevre",
    "plural": "die Nachbarschaften (ünitede tekil kullanılır).",
    "example": "In unserer Nachbarschaft findet ein Straßenfest statt.",
    "id": "b001098944e4e7"
   },
   {
    "de": "der Neffe",
    "tag": "konu",
    "tr": "yeğen (erkek)",
    "plural": "die Neffen",
    "id": "e38d7084bb75b8"
   },
   {
    "de": "schließen",
    "tag": "aktif",
    "tr": "kurmak (dostluk)",
    "pattern": "mit jemandem (Dativ) Freundschaft schließen",
    "example": "Im Sprachkurs habe ich schnell Freundschaft mit Ana geschlossen.",
    "id": "acc2b8b2d2d1f4"
   },
   {
    "de": "der Schulchor",
    "tag": "konu",
    "tr": "okul korosu",
    "plural": "die Schulchöre",
    "id": "2618527433175f"
   },
   {
    "de": "talentiert",
    "tag": "aktif",
    "tr": "yetenekli",
    "example": "Meine Schwester ist eine talentierte Sängerin.",
    "id": "3fd9481330a42e"
   },
   {
    "de": "die Tradition",
    "tag": "aktif",
    "tr": "gelenek",
    "plural": "die Traditionen",
    "example": "Das gemeinsame Singen hat in unserer Familie Tradition.",
    "id": "78cbc3920e63e9"
   },
   {
    "de": "traditionell",
    "tag": "aktif",
    "tr": "geleneksel",
    "example": "Bei uns gibt es traditionell am Sonntag ein Familienessen.",
    "id": "b4f780aa5ed035"
   },
   {
    "de": "das Treffen",
    "tag": "aktif",
    "tr": "buluşma",
    "plural": "die Treffen",
    "example": "Unser nächstes Treffen ist am Dienstag.",
    "id": "e42021d6f00181"
   },
   {
    "de": "uncool",
    "tag": "aktif",
    "tr": "havalı bulunmayan, demode (günlük dil)",
    "example": "Früher fand er Volkslieder uncool.",
    "id": "6efe7b8faa4fba"
   },
   {
    "de": "das Virus",
    "tag": "konu",
    "tr": "virüs",
    "plural": "die Viren",
    "id": "3a0bdfc7b32e1b"
   },
   {
    "de": "das Volkslied",
    "tag": "konu",
    "tr": "türkü, halk şarkısı",
    "plural": "die Volkslieder",
    "id": "f13bf821e3388d"
   },
   {
    "de": "zeitlos",
    "tag": "konu",
    "tr": "zamana bağlı kalmayan, eskimeyen",
    "id": "55e4a708c2dd17"
   },
   {
    "de": "zusehen",
    "tag": "aktif",
    "tr": "izlemek",
    "pattern": "jemandem (Dativ) bei etwas (Dativ) zusehen",
    "example": "Darf ich euch beim Proben zusehen?",
    "id": "f701abde4fb7e6"
   },
   {
    "de": "einsperren",
    "tag": "konu",
    "tr": "içeri kilitlemek",
    "id": "ba46e6e5558356"
   },
   {
    "de": "entzwei",
    "tag": "tani",
    "tr": "ikiye ayrılmış, kırık",
    "id": "11505965f6a801"
   },
   {
    "de": "erschießen",
    "tag": "tani",
    "tr": "ateş ederek öldürmek",
    "id": "b411a812f04718"
   },
   {
    "de": "finster",
    "tag": "tani",
    "tr": "karanlık, kasvetli",
    "id": "98d35f9eb0493e"
   },
   {
    "de": "der Gedanke",
    "tag": "aktif",
    "tr": "düşünce (kalıpta kaygı)",
    "plural": "die Gedanken",
    "pattern": "sich (Dativ) Gedanken über etwas (Akkusativ) machen",
    "example": "Mach dir mal keine Gedanken.",
    "id": "7bd8ec2ff77994"
   },
   {
    "de": "der Jäger",
    "tag": "konu",
    "tr": "avcı (erkek)",
    "plural": "die Jäger",
    "id": "3ed5a26cbacf26"
   },
   {
    "de": "die Jägerin",
    "tag": "konu",
    "tr": "avcı (kadın)",
    "plural": "die Jägerinnen",
    "id": "dbaddb828dd8a2"
   },
   {
    "de": "der Kerker",
    "tag": "tani",
    "tr": "zindan",
    "plural": "die Kerker",
    "id": "fb75a5d538cbae"
   },
   {
    "de": "die Mauer",
    "tag": "konu",
    "tr": "duvar",
    "plural": "die Mauern",
    "id": "9c892e56906fb3"
   },
   {
    "de": "nächtlich",
    "tag": "tani",
    "tr": "geceye ait, geceleyin yapılan",
    "id": "812bb0121ca95c"
   },
   {
    "de": "die Schranke",
    "tag": "konu",
    "tr": "bariyer",
    "plural": "die Schranken",
    "id": "8f8f76b8a39242"
   },
   {
    "de": "vergeblich",
    "tag": "aktif",
    "tr": "boşuna, sonuçsuz",
    "example": "Wir haben vergeblich auf einen Rückruf gewartet.",
    "id": "94322199572546"
   },
   {
    "de": "vorbeifliegen",
    "tag": "konu",
    "tr": "uçarak yanından geçmek",
    "id": "0de6cbf3c44ad4"
   },
   {
    "de": "zerreißen",
    "tag": "aktif",
    "tr": "yırtmak",
    "example": "Beim Öffnen habe ich den Umschlag zerrissen.",
    "id": "97e4d0f27a3ee0"
   },
   {
    "de": "relativieren",
    "tag": "tani",
    "tr": "bir yargıyı bağlama oturtup yumuşatmak",
    "id": "76c52875666427"
   },
   {
    "de": "ansprechen",
    "tag": "aktif",
    "tr": "birinin ilgisini çekmek",
    "pattern": "etwas spricht jemanden (Akkusativ) an",
    "example": "Das Bild spricht mich nicht an.",
    "id": "cb96a029ec2563"
   },
   {
    "de": "die Diebin",
    "tag": "konu",
    "tr": "hırsız (kadın)",
    "plural": "die Diebinnen",
    "id": "5436a676abd76f"
   },
   {
    "de": "begeistert",
    "tag": "aktif",
    "tr": "çok etkilenmiş, coşkulu",
    "example": "Vom Auftritt des Chors war ich begeistert.",
    "id": "e579a70f07d7c2"
   }
  ]
 },
 {
  "title": "Miteinander",
  "words": [
   {
    "de": "die Demokratie",
    "tag": "konu",
    "tr": "demokrasi",
    "plural": "die Demokratien",
    "id": "864aed68841892"
   },
   {
    "de": "die Ehrlichkeit",
    "tag": "aktif",
    "tr": "dürüstlük",
    "plural": "Bu kullanımda tekil.",
    "example": "Ehrlichkeit ist mir in einer Freundschaft wichtig.",
    "id": "011cbbfd68fddb"
   },
   {
    "de": "die Erziehung",
    "tag": "konu",
    "tr": "çocuk yetiştirme, terbiye",
    "plural": "Bu kullanımda tekil.",
    "id": "a27f4708aed5b4"
   },
   {
    "de": "die Fairness",
    "tag": "konu",
    "tr": "hakkaniyet, adil davranma",
    "plural": "Bu kullanımda tekil.",
    "id": "afa26723e910f0"
   },
   {
    "de": "die Gerechtigkeit",
    "tag": "konu",
    "tr": "adalet",
    "plural": "Bu kullanımda tekil.",
    "id": "c461641c7527d6"
   },
   {
    "de": "die Gleichberechtigung",
    "tag": "konu",
    "tr": "hak eşitliği",
    "plural": "Bu kullanımda tekil.",
    "id": "3fba74c554e8e4"
   },
   {
    "de": "die Hilfsbereitschaft",
    "tag": "konu",
    "tr": "yardımseverlik",
    "plural": "Bu kullanımda tekil.",
    "id": "2c2f1f32f653c7"
   },
   {
    "de": "der Respekt",
    "tag": "aktif",
    "tr": "saygı",
    "plural": "Bu kullanımda tekil.",
    "example": "Wir sollten einander mit Respekt begegnen.",
    "id": "2ccaa956b96f40"
   },
   {
    "de": "der Wert",
    "tag": "konu",
    "tr": "değer (toplumsal ilke)",
    "plural": "die Werte",
    "example": "Welche Werte sind in einer Gesellschaft wichtig?",
    "id": "61abfdc7e6b990"
   },
   {
    "de": "die Zivilcourage",
    "tag": "konu",
    "tr": "haksızlık karşısında ses çıkarma cesareti",
    "plural": "Bu kullanımda tekil.",
    "id": "b544ba43bf5831"
   },
   {
    "de": "der/die Abgeordnete",
    "tag": "konu",
    "accept": [
     "der Abgeordnete",
     "die Abgeordnete"
    ],
    "tr": "milletvekili",
    "plural": "die Abgeordneten",
    "id": "ab3d4691bb5010"
   },
   {
    "de": "das Amt",
    "tag": "konu",
    "tr": "resmî görev, makam",
    "plural": "die Ämter",
    "example": "Sie übernimmt das Amt einer Abgeordneten.",
    "id": "b7f3c05bd17ab6"
   },
   {
    "de": "die Arbeitsstelle",
    "tag": "aktif",
    "tr": "iş, iş yeri",
    "plural": "die Arbeitsstellen",
    "example": "Sie hat eine neue Arbeitsstelle in der Nähe gefunden.",
    "id": "b0bc36c15e3f14"
   },
   {
    "de": "die Aufnahme",
    "tag": "aktif",
    "tr": "bir gruba kabul edilme",
    "plural": "die Aufnahmen (ör. fotoğraflar veya kayıtlar). Ünitede tekil kullanılır.",
    "pattern": "die Aufnahme in etwas (Akkusativ)",
    "example": "Vielen Dank für die freundliche Aufnahme ins Team.",
    "id": "0e1128a0ae821f"
   },
   {
    "de": "das Bedürfnis",
    "tag": "aktif",
    "tr": "ihtiyaç, gereksinim",
    "plural": "die Bedürfnisse",
    "example": "Das Bedürfnis nach Ruhe ist bei jedem Menschen anders.",
    "id": "1902409077e7de"
   },
   {
    "de": "blind",
    "tag": "aktif",
    "tr": "görme engelli, kör",
    "example": "Mein Nachbar ist blind und liest mit den Fingern.",
    "id": "f7b8bfc04d3827"
   },
   {
    "de": "der/die Blinde",
    "tag": "konu",
    "accept": [
     "der Blinde",
     "die Blinde"
    ],
    "tr": "görme engelli kişi",
    "plural": "die Blinden",
    "id": "a15c1adf552264"
   },
   {
    "de": "der Bundeskanzler",
    "tag": "konu",
    "tr": "Almanya federal başbakanı (erkek)",
    "plural": "die Bundeskanzler",
    "id": "70331c02913ab8"
   },
   {
    "de": "die Bundeskanzlerin",
    "tag": "konu",
    "tr": "Almanya federal başbakanı (kadın)",
    "plural": "die Bundeskanzlerinnen",
    "id": "55625e15c78102"
   },
   {
    "de": "der Bundestag",
    "tag": "konu",
    "tr": "Almanya Federal Meclisi",
    "plural": "die Bundestage (farklı yasama dönemlerindeki meclisler). Ünitede tekil kullanılır.",
    "id": "f57d9aa2f69d66"
   },
   {
    "de": "die Flucht",
    "tag": "konu",
    "tr": "kaçış, sığınmak için yerini terk etme",
    "plural": "die Fluchten (ünitede tekil kullanılır).",
    "id": "f376da49a13e7c"
   },
   {
    "de": "humorvoll",
    "tag": "aktif",
    "tr": "esprili",
    "example": "Mein neuer Kollege ist humorvoll und erzählt gern Geschichten.",
    "id": "58de84549a5fd0"
   },
   {
    "de": "die Integration",
    "tag": "konu",
    "tr": "topluma uyum, bütünleşme",
    "plural": "die Integrationen (ünitede tekil kullanılır).",
    "id": "41bcee4bcfc5b0"
   },
   {
    "de": "der Kandidat",
    "tag": "konu",
    "tr": "aday (erkek)",
    "plural": "die Kandidaten",
    "id": "4bf4957aaa9a1a"
   },
   {
    "de": "die Kandidatin",
    "tag": "konu",
    "tr": "aday (kadın)",
    "plural": "die Kandidatinnen",
    "id": "dfc11eeac3832c"
   },
   {
    "de": "körperlich",
    "tag": "aktif",
    "tr": "bedensel",
    "example": "Die Arbeit im Lager ist körperlich anstrengend.",
    "id": "a5cf916140a09c"
   },
   {
    "de": "der Migrant",
    "tag": "konu",
    "tr": "göçmen (erkek)",
    "plural": "die Migranten",
    "id": "7cc51688f972d6"
   },
   {
    "de": "die Migrantin",
    "tag": "konu",
    "tr": "göçmen (kadın)",
    "plural": "die Migrantinnen",
    "id": "84c3f9158ebc23"
   },
   {
    "de": "die Minderheit",
    "tag": "konu",
    "tr": "azınlık",
    "plural": "die Minderheiten",
    "id": "58c56c0e2ad58a"
   },
   {
    "de": "der Minister",
    "tag": "konu",
    "tr": "bakan (erkek)",
    "plural": "die Minister",
    "id": "2b274a7850cf61"
   },
   {
    "de": "die Ministerin",
    "tag": "konu",
    "tr": "bakan (kadın)",
    "plural": "die Ministerinnen",
    "id": "4c3b0d78c91316"
   },
   {
    "de": "das Recht",
    "tag": "aktif",
    "tr": "hak",
    "plural": "die Rechte",
    "pattern": "das Recht auf etwas (Akkusativ) haben",
    "example": "Jedes Kind hat das Recht auf Bildung.",
    "id": "c4bb9d08315a7c"
   },
   {
    "de": "die Regierung",
    "tag": "konu",
    "tr": "hükûmet",
    "plural": "die Regierungen",
    "id": "e7019246a6bc7c"
   },
   {
    "de": "verlassen",
    "tag": "aktif",
    "tr": "terk etmek, ayrılmak",
    "example": "Wir verlassen das Gebäude durch den Haupteingang.",
    "id": "a944d6b90e13c7"
   },
   {
    "de": "vollständig",
    "tag": "aktif",
    "tr": "eksiksiz",
    "example": "Sind meine Unterlagen jetzt vollständig?",
    "id": "b84cfe2a416d1c"
   },
   {
    "de": "das Vorurteil",
    "tag": "aktif",
    "tr": "önyargı",
    "plural": "die Vorurteile",
    "example": "Ein persönliches Gespräch kann Vorurteile abbauen.",
    "id": "aee5f7923245f6"
   },
   {
    "de": "die Meinungsfreiheit",
    "tag": "konu",
    "tr": "düşünceyi ifade etme özgürlüğü",
    "plural": "Bu kullanımda tekil.",
    "id": "d80b781d4940c3"
   },
   {
    "de": "sichern",
    "tag": "aktif",
    "tr": "güvenceye almak",
    "example": "Die Einnahmen sichern die Zukunft des Vereins.",
    "id": "16a0fe8de752d6"
   },
   {
    "de": "alarmieren",
    "tag": "konu",
    "tr": "alarma geçirmek, haber vermek",
    "id": "a881e96c8ad699"
   },
   {
    "de": "die Arbeitssuche",
    "tag": "konu",
    "tr": "iş arama",
    "plural": "die Arbeitssuchen (ünitede tekil kullanılır).",
    "id": "851ce881ff0da4"
   },
   {
    "de": "ausbilden",
    "tag": "konu",
    "tr": "mesleki eğitim vermek",
    "id": "e12376805b27a7"
   },
   {
    "de": "die Ausgabestelle",
    "tag": "tani",
    "tr": "dağıtım noktası",
    "plural": "die Ausgabestellen",
    "id": "5d3a2e94aeffde"
   },
   {
    "de": "bedürftig",
    "tag": "konu",
    "tr": "yardıma muhtaç",
    "id": "d9463100257455"
   },
   {
    "de": "der Behördengang",
    "tag": "konu",
    "tr": "resmî dairede iş takibi",
    "plural": "die Behördengänge",
    "id": "3a6338056b0331"
   },
   {
    "de": "die Berufsfeuerwehr",
    "tag": "tani",
    "tr": "profesyonel itfaiye teşkilatı",
    "plural": "die Berufsfeuerwehren",
    "id": "3f0a1833caf5af"
   },
   {
    "de": "bewältigen",
    "tag": "aktif",
    "tr": "üstesinden gelmek",
    "example": "Zusammen können wir diese Aufgabe bewältigen.",
    "id": "48641f0582c355"
   },
   {
    "de": "das Ding",
    "tag": "aktif",
    "tr": "şey, iş (kalıpta kişiye uygun uğraş)",
    "plural": "die Dinge",
    "example": "In der Not zu helfen ist mein Ding.",
    "id": "87be24d372a7ce"
   },
   {
    "de": "ehrenamtlich",
    "tag": "konu",
    "tr": "gönüllü olarak, ücret almadan",
    "id": "165513f702ea58"
   },
   {
    "de": "erfüllen",
    "tag": "aktif",
    "tr": "yerine getirmek",
    "pattern": "eine Funktion erfüllen",
    "example": "Die Bücherei erfüllt eine wichtige Funktion im Stadtteil.",
    "id": "1c6d2def97c56d"
   },
   {
    "de": "die Erste Hilfe",
    "tag": "konu",
    "tr": "ilk yardım",
    "plural": "Bu kullanımda tekil.",
    "id": "ce93d671d0388b"
   },
   {
    "de": "die Feuerwehrleute",
    "tag": "konu",
    "tr": "itfaiyeciler",
    "plural": "die Feuerwehrleute (madde zaten çoğul).",
    "id": "32e0504ed5ffc3"
   },
   {
    "de": "die Funktion",
    "tag": "aktif",
    "tr": "işlev, görev",
    "plural": "die Funktionen",
    "pattern": "eine Funktion erfüllen",
    "example": "Welche Funktion hat dieser Knopf?",
    "id": "614002b938ccd4"
   },
   {
    "de": "das Hochwasser",
    "tag": "konu",
    "tr": "sel, taşkın",
    "plural": "die Hochwasser",
    "id": "4179e6dec178a7"
   },
   {
    "de": "die Jugendgruppe",
    "tag": "konu",
    "tr": "gençlik grubu",
    "plural": "die Jugendgruppen",
    "id": "e33338887a87cb"
   },
   {
    "de": "die Mühe",
    "tag": "aktif",
    "tr": "emek, zahmet",
    "plural": "die Mühen",
    "example": "Vielen Dank für Ihre Mühe.",
    "id": "f67c3a021e9144"
   },
   {
    "de": "die Nachhilfe",
    "tag": "konu",
    "tr": "ders desteği, özel ders",
    "plural": "die Nachhilfen (ünitede tekil kullanılır).",
    "pattern": "jemandem (Dativ) Nachhilfe geben",
    "example": "Nachhilfe geben",
    "id": "ac94d44207fdfd"
   },
   {
    "de": "die Nachtzeit",
    "tag": "tani",
    "tr": "gece vakti",
    "plural": "die Nachtzeiten",
    "id": "3f23c9685357df"
   },
   {
    "de": "die Not",
    "tag": "aktif",
    "tr": "sıkıntı, zor durum",
    "plural": "die Nöte",
    "example": "Der Verein hilft Menschen in Not.",
    "id": "3439bc6065db45"
   },
   {
    "de": "die Organisation",
    "tag": "aktif",
    "tr": "kuruluş, örgüt",
    "plural": "die Organisationen",
    "example": "Die Organisation sucht freiwillige Helfer.",
    "id": "04da2538ea9996"
   },
   {
    "de": "der Pate",
    "tag": "konu",
    "tr": "gönüllü rehber, destekçi (erkek)",
    "plural": "die Paten",
    "id": "9382ba0efa617d"
   },
   {
    "de": "die Patenschaft",
    "tag": "konu",
    "tr": "gönüllü rehberlik, destek sorumluluğu",
    "plural": "die Patenschaften (ünitede tekil kullanılır).",
    "id": "b189de990820fa"
   },
   {
    "de": "die Patin",
    "tag": "konu",
    "tr": "gönüllü rehber, destekçi (kadın)",
    "plural": "die Patinnen",
    "id": "178281688c40ee"
   },
   {
    "de": "qualitativ",
    "tag": "aktif",
    "tr": "kalite bakımından",
    "example": "Die beiden Angebote unterscheiden sich qualitativ kaum.",
    "id": "8c1aed04c65727"
   },
   {
    "de": "spenden",
    "tag": "konu",
    "tr": "bağışlamak",
    "pattern": "etwas für etwas (Akkusativ) spenden",
    "id": "126c654316a25f"
   },
   {
    "de": "übrig",
    "tag": "aktif",
    "tr": "artan, geriye kalan",
    "example": "Nach dem Fest ist viel Brot übrig.",
    "id": "b6ce81aa595075"
   },
   {
    "de": "das Vereinsmitglied",
    "tag": "konu",
    "tr": "dernek üyesi",
    "plural": "die Vereinsmitglieder",
    "id": "58016138e1ea45"
   },
   {
    "de": "werden",
    "tag": "aktif",
    "cue": "Passiv",
    "tr": "edilgen çatıyı kuran yardımcı fiil",
    "pattern": "werden + Partizip II (Passiv)",
    "example": "Er wird in Erster Hilfe ausgebildet.",
    "id": "98e43146a9677e"
   },
   {
    "de": "die Auswahl",
    "tag": "aktif",
    "tr": "seçim, seçenekler arasından tercih",
    "plural": "die Auswahlen (ünitede tekil kullanılır).",
    "pattern": "eine Auswahl treffen",
    "example": "Bei diesen Angeboten fällt mir die Auswahl schwer.",
    "id": "3e7ac3a2742656"
   },
   {
    "de": "die Apfelsine",
    "tag": "tani",
    "tr": "portakal",
    "plural": "die Apfelsinen",
    "id": "762e63edaa9c0c"
   },
   {
    "de": "die Aprikose",
    "tag": "konu",
    "tr": "kayısı",
    "plural": "die Aprikosen",
    "id": "d3e81f095a89d4"
   },
   {
    "de": "das Croissant",
    "tag": "konu",
    "tr": "kruvasan",
    "plural": "die Croissants",
    "id": "f6cc06931a3e8e"
   },
   {
    "de": "das Gewürz",
    "tag": "konu",
    "tr": "baharat",
    "plural": "die Gewürze",
    "id": "f0c90a24ed0f61"
   },
   {
    "de": "das Hackfleisch",
    "tag": "konu",
    "tr": "kıyma",
    "plural": "Bu kullanımda tekil.",
    "id": "88199366523acf"
   },
   {
    "de": "das Hörnchen",
    "tag": "tani",
    "tr": "hilal biçimli çörek",
    "plural": "die Hörnchen",
    "id": "cc83e915b4795c"
   },
   {
    "de": "das Hühnchen",
    "tag": "konu",
    "tr": "tavuk, piliç",
    "plural": "die Hühnchen",
    "id": "29c0f0b584a732"
   },
   {
    "de": "der/das Ketchup",
    "tag": "konu",
    "accept": [
     "der Ketchup",
     "das Ketchup"
    ],
    "tr": "ketçap",
    "plural": "die Ketchups",
    "id": "a5822d3ec38343"
   },
   {
    "de": "die Konfitüre",
    "tag": "konu",
    "tr": "reçel",
    "plural": "die Konfitüren",
    "id": "83a39a46c82326"
   },
   {
    "de": "die Margarine",
    "tag": "konu",
    "tr": "margarin",
    "plural": "die Margarinen",
    "id": "e3ef0e5547786d"
   },
   {
    "de": "das Milchprodukt",
    "tag": "konu",
    "tr": "süt ürünü",
    "plural": "die Milchprodukte",
    "id": "07dd54aaf85f1a"
   },
   {
    "de": "die Orange",
    "tag": "konu",
    "tr": "portakal",
    "plural": "die Orangen",
    "id": "56eb63416c719f"
   },
   {
    "de": "die Pflaume",
    "tag": "konu",
    "tr": "erik",
    "plural": "die Pflaumen",
    "id": "6b5948a44d02f7"
   },
   {
    "de": "der Pudding",
    "tag": "konu",
    "tr": "puding",
    "plural": "die Puddinge / die Puddings",
    "id": "5998205dc22c3f"
   },
   {
    "de": "der Quark",
    "tag": "konu",
    "tr": "bir tür taze peynir, kuark",
    "plural": "Bu kullanımda tekil.",
    "id": "8318af19595ffa"
   },
   {
    "de": "die Schlagsahne",
    "tag": "konu",
    "tr": "çırpılmış krema veya çırpmalık krema",
    "plural": "Bu kullanımda tekil.",
    "id": "2b4a6be3f96acc"
   },
   {
    "de": "die Soße",
    "tag": "konu",
    "tr": "sos",
    "plural": "die Soßen",
    "id": "e94eff8dc6817e"
   },
   {
    "de": "die Vollmilch",
    "tag": "konu",
    "tr": "tam yağlı süt",
    "plural": "Bu kullanımda tekil.",
    "id": "5cb41cc71cef11"
   },
   {
    "de": "würzen",
    "tag": "konu",
    "tr": "baharat katmak",
    "id": "c5cb146e0d8994"
   },
   {
    "de": "die Zwetschge/Zwetschke",
    "tag": "tani",
    "accept": [
     "die Zwetschge",
     "die Zwetschke"
    ],
    "tr": "mürdüm eriği",
    "plural": "die Zwetschgen / die Zwetschken",
    "id": "1eb3a864c08974"
   },
   {
    "de": "das Aktiv",
    "tag": "konu",
    "tr": "etken çatı",
    "plural": "die Aktive (ünitede tekil kullanılır).",
    "id": "a08273ee9c8df3"
   },
   {
    "de": "das Passiv",
    "tag": "konu",
    "tr": "edilgen çatı",
    "plural": "die Passive (ünitede tekil kullanılır).",
    "id": "9982aa75209fa8"
   },
   {
    "de": "der Passivsatz",
    "tag": "tani",
    "tr": "edilgen cümle",
    "plural": "die Passivsätze",
    "id": "4b178069ef5fb3"
   },
   {
    "de": "die Passivform",
    "tag": "tani",
    "tr": "edilgen fiil biçimi",
    "plural": "die Passivformen",
    "id": "e44412400b8e28"
   },
   {
    "de": "die Anfrage",
    "tag": "aktif",
    "tr": "bilgi talebi",
    "plural": "die Anfragen",
    "example": "Vielen Dank für Ihre Anfrage zum Ferienprogramm.",
    "id": "a31d8becf011cc"
   },
   {
    "de": "bundesweit",
    "tag": "konu",
    "tr": "Almanya genelinde",
    "id": "358e6f2c34648e"
   },
   {
    "de": "verbreiten",
    "tag": "aktif",
    "tr": "yaymak",
    "example": "Bitte verbreiten Sie die Nachricht im Verein.",
    "id": "51d0ba8cc75424"
   },
   {
    "de": "abmelden",
    "tag": "aktif",
    "tr": "kaydını silmek veya sildirmek",
    "pattern": "jemanden / sich von etwas (Dativ) abmelden",
    "example": "Ich möchte meine Tochter vom Ferienkurs abmelden.",
    "id": "3838e16cce38ff"
   },
   {
    "de": "das Einwohnermeldeamt",
    "tag": "konu",
    "tr": "ikamet kayıt dairesi",
    "plural": "die Einwohnermeldeämter",
    "id": "d464beb445673e"
   },
   {
    "de": "die Stadtinformation",
    "tag": "konu",
    "tr": "şehir danışma merkezi",
    "plural": "die Stadtinformationen",
    "id": "c69ffd89d27a0f"
   },
   {
    "de": "verantwortlich",
    "tag": "aktif",
    "cue": "für + A.",
    "tr": "sorumlu",
    "pattern": "für jemanden / etwas (Akkusativ) verantwortlich sein",
    "example": "Wer ist für die Anmeldung verantwortlich?",
    "id": "072f762d600829"
   },
   {
    "de": "abstimmen",
    "tag": "aktif",
    "tr": "oylamak",
    "pattern": "über etwas (Akkusativ) abstimmen",
    "example": "Wir stimmen morgen über den Vorschlag ab.",
    "id": "b9079279544a67"
   },
   {
    "de": "abziehen",
    "tag": "aktif",
    "tr": "çıkarmak, tutardan düşmek",
    "pattern": "etwas von etwas (Dativ) abziehen",
    "example": "Von der Rechnung ziehen wir das Pfand ab.",
    "id": "dfe3daba2c33ec"
   },
   {
    "de": "das Arbeitsamt",
    "tag": "konu",
    "tr": "iş ve işçi bulma kurumu",
    "plural": "die Arbeitsämter",
    "id": "aaefe7b1367c66"
   },
   {
    "de": "das Architekturbüro",
    "tag": "konu",
    "tr": "mimarlık bürosu",
    "plural": "die Architekturbüros",
    "id": "8fdf430c8fe473"
   },
   {
    "de": "die Breze",
    "tag": "tani",
    "tr": "brezel (Güney Almanya’da)",
    "plural": "die Brezen",
    "id": "434d93231d6271"
   },
   {
    "de": "die Bürgerversammlung",
    "tag": "konu",
    "tr": "halk toplantısı",
    "plural": "die Bürgerversammlungen",
    "id": "b4f89d973c77cc"
   },
   {
    "de": "durchführen",
    "tag": "aktif",
    "tr": "gerçekleştirmek, yürütmek",
    "example": "Unsere Gruppe führt eine Umfrage im Viertel durch.",
    "id": "152e89e8a1f480"
   },
   {
    "de": "einnehmen",
    "tag": "konu",
    "tr": "gelir elde etmek",
    "example": "Geld einnehmen",
    "id": "0b69ea80cb5d52"
   },
   {
    "de": "das Elterncafé",
    "tag": "konu",
    "tr": "velilerin buluştuğu kafe",
    "plural": "die Elterncafés",
    "id": "9bcbd109e26e6b"
   },
   {
    "de": "elternfrei",
    "tag": "tani",
    "tr": "ebeveynlerin katılmadığı",
    "id": "dd14f85c5c5559"
   },
   {
    "de": "entsorgen",
    "tag": "aktif",
    "tr": "atığı uygun şekilde bertaraf etmek",
    "example": "Wo kann ich alte Batterien entsorgen?",
    "id": "6298e95a51b4e1"
   },
   {
    "de": "erscheinen",
    "tag": "konu",
    "tr": "yayımlanmak",
    "example": "Die Zeitschrift erscheint einmal im Monat.",
    "id": "d286420576d3d3"
   },
   {
    "de": "finanzieren",
    "tag": "aktif",
    "tr": "finanse etmek",
    "example": "Wie wollen wir das Sommerfest finanzieren?",
    "id": "422710a75b8253"
   },
   {
    "de": "herausfinden",
    "tag": "aktif",
    "tr": "araştırıp öğrenmek",
    "example": "Ich möchte herausfinden, wann das Büro öffnet.",
    "id": "1af8b6a719e7d1"
   },
   {
    "de": "die Online-Redaktion",
    "tag": "tani",
    "tr": "internet yayın ekibi",
    "plural": "die Online-Redaktionen",
    "id": "d99c033952230b"
   },
   {
    "de": "die Semmel",
    "tag": "tani",
    "tr": "küçük yuvarlak ekmek (Güney Almanya’da)",
    "plural": "die Semmeln",
    "id": "6e15fd2d46f46f"
   },
   {
    "de": "der Sitz",
    "tag": "konu",
    "tr": "merkez, idare yeri",
    "plural": "die Sitze",
    "pattern": "seinen Sitz an einem Ort (Dativ) haben",
    "example": "Die politische Vertretung hat ihren Sitz im Rathaus.",
    "id": "8ccd6f0a6a9a22"
   },
   {
    "de": "das Sommerprojekt",
    "tag": "konu",
    "tr": "yaz projesi",
    "plural": "die Sommerprojekte",
    "id": "550ef84d57e868"
   },
   {
    "de": "die Spielstadt",
    "tag": "tani",
    "tr": "çocukların oyunla yönettiği örnek şehir",
    "plural": "die Spielstädte",
    "id": "143ab598572203"
   },
   {
    "de": "die Vertretung",
    "tag": "konu",
    "tr": "temsil, temsilcilik",
    "plural": "die Vertretungen",
    "id": "c6941534c5e821"
   },
   {
    "de": "das Vorhaben",
    "tag": "aktif",
    "tr": "planlanan iş, niyet",
    "plural": "die Vorhaben",
    "example": "Für dieses Vorhaben brauchen wir mehr Zeit.",
    "id": "76048c6bb0e340"
   },
   {
    "de": "der Weblog",
    "tag": "tani",
    "tr": "internet günlüğü",
    "plural": "die Weblogs",
    "id": "4c59b1438e3966"
   },
   {
    "de": "die Zone",
    "tag": "konu",
    "tr": "bölge",
    "plural": "die Zonen",
    "id": "5ca39a5a590d48"
   },
   {
    "de": "zulassen",
    "tag": "aktif",
    "tr": "izin vermek",
    "pattern": "zulassen, dass …",
    "example": "Der kleine Raum lässt nur zehn Teilnehmer zu.",
    "id": "c25674f221789f"
   },
   {
    "de": "das Zusammenleben",
    "tag": "aktif",
    "tr": "birlikte yaşama",
    "plural": "Bu kullanımda tekil.",
    "example": "Klare Regeln erleichtern das Zusammenleben.",
    "id": "29ffd4d8b53c1f"
   },
   {
    "de": "zuverlässig",
    "tag": "aktif",
    "tr": "güvenilir",
    "example": "Meine neue Kollegin ist sehr zuverlässig.",
    "id": "b8d5a4d99cacfc"
   },
   {
    "de": "mitorganisieren",
    "tag": "aktif",
    "tr": "düzenlenmesine yardım etmek",
    "example": "Ich möchte das nächste Straßenfest mitorganisieren.",
    "id": "b27af030860f2e"
   },
   {
    "de": "der Organisator",
    "tag": "konu",
    "tr": "organizatör (erkek)",
    "plural": "die Organisatoren",
    "id": "607460c0c9cac0"
   },
   {
    "de": "die Organisatorin",
    "tag": "konu",
    "tr": "organizatör (kadın)",
    "plural": "die Organisatorinnen",
    "id": "3922fd3f6876f2"
   },
   {
    "de": "gell",
    "tag": "tani",
    "tr": "değil mi? (bölgesel kullanım)",
    "id": "b2f98152447a98"
   },
   {
    "de": "hingehen",
    "tag": "aktif",
    "tr": "oraya gitmek",
    "example": "Das Fest klingt gut, ich gehe mit meiner Familie hin.",
    "id": "09e13cbcf62e7e"
   },
   {
    "de": "die Partikel",
    "tag": "tani",
    "tr": "çekimsiz sözcük, dilbilgisi parçacığı",
    "plural": "die Partikeln",
    "id": "09b440184ac367"
   },
   {
    "de": "der Anspruch",
    "tag": "aktif",
    "tr": "bir şeye hakkı olma",
    "plural": "die Ansprüche",
    "pattern": "Anspruch auf etwas (Akkusativ) haben",
    "example": "Die Angestellten haben Anspruch auf 30 Tage Urlaub.",
    "id": "abd9d6668a31a9"
   },
   {
    "de": "abräumen",
    "tag": "aktif",
    "tr": "toplamak, kaldırmak (sofrayı)",
    "example": "Nach dem Essen räumen wir den Tisch ab.",
    "id": "83f44796ef8e9d"
   },
   {
    "de": "die Lieferung",
    "tag": "aktif",
    "tr": "teslimat",
    "plural": "die Lieferungen",
    "example": "Die Lieferung kommt voraussichtlich am Freitag.",
    "id": "79311fe50caaae"
   },
   {
    "de": "die Straßenlampe",
    "tag": "konu",
    "tr": "sokak lambası",
    "plural": "die Straßenlampen",
    "id": "75580c53ac3636"
   },
   {
    "de": "der Kontrastakzent",
    "tag": "tani",
    "tr": "karşıtlık vurgusu",
    "plural": "die Kontrastakzente",
    "id": "8b2419c0a8202d"
   },
   {
    "de": "das Kontrastwort",
    "tag": "tani",
    "tr": "karşıtlık için vurgulanan sözcük",
    "plural": "die Kontrastwörter",
    "id": "4a7a9760916d76"
   },
   {
    "de": "die EU",
    "tag": "konu",
    "tr": "Avrupa Birliği (AB)",
    "plural": "Özel ad, bu kullanımda tekil.",
    "id": "2804f99a73b2a2"
   },
   {
    "de": "die Union",
    "tag": "konu",
    "tr": "birlik",
    "plural": "die Unionen",
    "example": "die Europäische Union",
    "id": "159ac9e9b57257"
   },
   {
    "de": "der Ausstieg",
    "tag": "konu",
    "tr": "ayrılma, çıkış",
    "plural": "die Ausstiege",
    "pattern": "der Ausstieg aus etwas (Dativ)",
    "id": "5c14b9cccffe3e"
   },
   {
    "de": "befürchten",
    "tag": "aktif",
    "tr": "olacağından endişe etmek",
    "pattern": "befürchten, dass …",
    "example": "Ich befürchte, dass wir den Anschluss verpassen.",
    "id": "ecb0188b009c2d"
   },
   {
    "de": "beitreten",
    "tag": "konu",
    "tr": "bir kuruluşa üye olmak",
    "pattern": "einer Organisation (Dativ) beitreten",
    "id": "2554a7704ed0e5"
   },
   {
    "de": "die Besonderheit",
    "tag": "aktif",
    "tr": "ayırt edici özellik",
    "plural": "die Besonderheiten",
    "example": "Eine Besonderheit unserer Schule ist der große Garten.",
    "id": "0b3a3f5b3283b5"
   },
   {
    "de": "die Dienstleistung",
    "tag": "konu",
    "tr": "hizmet",
    "plural": "die Dienstleistungen",
    "id": "a208a11e40b48f"
   },
   {
    "de": "eine Entscheidung treffen",
    "tag": "aktif",
    "tr": "karar vermek",
    "example": "Wir müssen bis Freitag eine Entscheidung treffen.",
    "id": "a56d6bb706f620"
   },
   {
    "de": "endgültig",
    "tag": "aktif",
    "tr": "kesin, nihai",
    "example": "Eine endgültige Antwort bekommen wir nächste Woche.",
    "id": "84f16af2f06ee5"
   },
   {
    "de": "die Europäische Union",
    "tag": "konu",
    "tr": "Avrupa Birliği",
    "plural": "Özel ad, bu kullanımda tekil.",
    "id": "fc505b7a590f71"
   },
   {
    "de": "führen",
    "tag": "konu",
    "tr": "yürütmek (savaş)",
    "pattern": "Krieg führen",
    "id": "5744f88a839df7"
   },
   {
    "de": "die Gemeinschaft",
    "tag": "konu",
    "tr": "topluluk",
    "plural": "die Gemeinschaften",
    "example": "die Europäische Gemeinschaft",
    "id": "1c2103378e218e"
   },
   {
    "de": "die Grenzkontrolle",
    "tag": "konu",
    "tr": "sınır kontrolü",
    "plural": "die Grenzkontrollen",
    "id": "ffc44ca6cb4e9a"
   },
   {
    "de": "Großbritannien",
    "tag": "konu",
    "tr": "Büyük Britanya",
    "plural": "Özel ad, bu kullanımda tekil.",
    "id": "123ae07b67a4b6"
   },
   {
    "de": "im Lauf",
    "tag": "aktif",
    "cue": "+ G.",
    "tr": "zarfında, boyunca",
    "pattern": "im Lauf + Genitiv",
    "example": "Im Lauf der Zeit hat sich viel geändert.",
    "id": "94cd0647969818"
   },
   {
    "de": "der Krieg",
    "tag": "konu",
    "tr": "savaş",
    "plural": "die Kriege",
    "example": "Krieg führen",
    "id": "2521ffbcd26339"
   },
   {
    "de": "national",
    "tag": "konu",
    "tr": "ulusal",
    "id": "420aef4f114326"
   },
   {
    "de": "der Normalfall",
    "tag": "aktif",
    "tr": "olağan durum",
    "plural": "die Normalfälle",
    "example": "Im Normalfall dauert die Lieferung zwei Tage.",
    "id": "7d8875bb40ab71"
   },
   {
    "de": "der Skeptiker",
    "tag": "tani",
    "tr": "kuşkucu kişi (erkek)",
    "plural": "die Skeptiker",
    "id": "0721bd99730cb2"
   },
   {
    "de": "die Skeptikerin",
    "tag": "tani",
    "tr": "kuşkucu kişi (kadın)",
    "plural": "die Skeptikerinnen",
    "id": "3ec303da0d0d0e"
   },
   {
    "de": "die Vorschrift",
    "tag": "aktif",
    "tr": "kural, yönetmelik hükmü",
    "plural": "die Vorschriften",
    "example": "Welche Vorschriften gelten für dieses Gebäude?",
    "id": "5476db15128323"
   },
   {
    "de": "der Weltkrieg",
    "tag": "konu",
    "tr": "dünya savaşı",
    "plural": "die Weltkriege",
    "id": "fcc424eafa4c88"
   },
   {
    "de": "wirtschaftlich",
    "tag": "konu",
    "tr": "ekonomik, iktisadi",
    "id": "c4864e0d92f401"
   },
   {
    "de": "zunächst",
    "tag": "aktif",
    "tr": "önce, ilk olarak",
    "example": "Zunächst möchte ich mich kurz vorstellen.",
    "id": "d45f7b2165c6f7"
   },
   {
    "de": "die Atomkraft",
    "tag": "konu",
    "tr": "nükleer enerji",
    "plural": "Bu kullanımda tekil.",
    "id": "bb3f2579172ce7"
   },
   {
    "de": "Belgien",
    "tag": "tani",
    "tr": "Belçika",
    "plural": "Özel ad, bu kullanımda tekil.",
    "id": "896a6948a4581d"
   },
   {
    "de": "die Kriegswaffe",
    "tag": "tani",
    "tr": "savaş silahı",
    "plural": "die Kriegswaffen",
    "id": "7a89047dea1778"
   },
   {
    "de": "Luxemburg",
    "tag": "tani",
    "tr": "Lüksemburg",
    "plural": "Özel ad, bu kullanımda tekil.",
    "id": "bd8db78dcac947"
   },
   {
    "de": "der Mitgliedsstaat",
    "tag": "konu",
    "tr": "üye devlet",
    "plural": "die Mitgliedsstaaten",
    "id": "65c40034481aa9"
   },
   {
    "de": "die Niederlande",
    "tag": "konu",
    "tr": "Hollanda",
    "plural": "die Niederlande (madde zaten çoğul).",
    "id": "2526ae1ae876c2"
   },
   {
    "de": "regeln",
    "tag": "aktif",
    "tr": "düzenlemek, kurala bağlamak",
    "example": "Die Hausordnung regelt die Nutzung des Gartens.",
    "id": "50e6222ec7f7db"
   },
   {
    "de": "schließen",
    "tag": "aktif",
    "tr": "yapmak, akdetmek (sözleşme)",
    "pattern": "mit jemandem (Dativ) einen Vertrag schließen",
    "example": "Wir haben einen Vertrag mit der Firma geschlossen.",
    "id": "a67dabe23c821a"
   },
   {
    "de": "die Solidarität",
    "tag": "konu",
    "tr": "dayanışma",
    "plural": "Bu kullanımda tekil.",
    "id": "70c8edd64f0dab"
   },
   {
    "de": "die Toleranz",
    "tag": "konu",
    "tr": "hoşgörü",
    "plural": "die Toleranzen (ör. teknik toleranslar). Ünitede tekil kullanılır.",
    "id": "7b3f7de850fb25"
   },
   {
    "de": "der Umgang",
    "tag": "aktif",
    "tr": "davranış, ilişki kurma biçimi",
    "plural": "Bu kullanımda tekil.",
    "pattern": "der Umgang mit jemandem / etwas (Dativ)",
    "example": "Der respektvolle Umgang miteinander ist uns wichtig.",
    "id": "e4737a31537a2d"
   },
   {
    "de": "unterzeichnen",
    "tag": "konu",
    "tr": "imzalamak",
    "id": "34f5ec02b8be54"
   },
   {
    "de": "die Wirtschaftsbeziehung",
    "tag": "tani",
    "tr": "ekonomik ilişki",
    "plural": "die Wirtschaftsbeziehungen",
    "id": "558f262f97f98a"
   },
   {
    "de": "die Würde",
    "tag": "konu",
    "tr": "insan onuru",
    "plural": "die Würden (makamlar, unvanlar). Ünitede tekil kullanılır.",
    "id": "30e4f9907ec5e6"
   },
   {
    "de": "der Faden",
    "tag": "aktif",
    "tr": "iplik (deyimde düşüncenin akışı)",
    "plural": "die Fäden",
    "pattern": "den Faden verlieren",
    "example": "Mitten im Vortrag habe ich den Faden verloren.",
    "id": "bd96d85ca3e230"
   },
   {
    "de": "der Humor",
    "tag": "aktif",
    "tr": "mizah anlayışı",
    "plural": "die Humore (ünitede tekil kullanılır).",
    "example": "Nimm die Situation mit Humor und mach einfach weiter.",
    "id": "2d717a48e276fe"
   },
   {
    "de": "ins Stocken kommen",
    "tag": "aktif",
    "tr": "duraklamak, takılmak",
    "pattern": "beim Sprechen ins Stocken kommen",
    "example": "Beim letzten Satz bin ich kurz ins Stocken gekommen.",
    "id": "d695da38ff03f1"
   },
   {
    "de": "der Vortrag",
    "tag": "aktif",
    "tr": "sunum, konuşma",
    "plural": "die Vorträge",
    "pattern": "einen Vortrag über etwas (Akkusativ) halten",
    "example": "Morgen halte ich einen Vortrag über unsere Stadt.",
    "id": "be522d4f10fd7f"
   },
   {
    "de": "abschließend",
    "tag": "aktif",
    "tr": "son olarak",
    "example": "Abschließend möchte ich mich bei allen bedanken.",
    "id": "e0c1bda46a8f31"
   },
   {
    "de": "die Gesellschaft",
    "tag": "aktif",
    "tr": "toplum",
    "plural": "die Gesellschaften",
    "example": "In unserer Gesellschaft leben Menschen mit unterschiedlichen Erfahrungen.",
    "id": "91d0e9e63216be"
   },
   {
    "de": "die Sicherheit",
    "tag": "aktif",
    "tr": "güvenlik",
    "plural": "die Sicherheiten (ör. mali güvenceler). Ünitede tekil kullanılır.",
    "example": "Gute Beleuchtung sorgt hier für mehr Sicherheit.",
    "id": "a8b4ca24d4e035"
   }
  ]
 }
];
