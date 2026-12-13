"use strict";

// OpenMoji 17.0.0 · CC BY-SA 4.0. Tiles are stored row by row in kelime-resimleri.webp.
const tourIllustrations = [
  ["der Himmel"], // 26C5
  ["das Insekt"], // 1FAB2
  ["der Pilz"], // 1F344
  ["zelten", "das Camping"], // 1F3D5
  ["die Traube"], // 1F347
  ["der Strandurlaub"], // 1F3D6
  ["der Chat"], // E248
  ["die Schifffahrt"], // 1F6F3
  ["der Skilift"], // 1F6A0
  ["die Badewanne"], // 1F6C1
  ["das Boot"], // 1F6E5
  ["der Eimer"], // 1FAA3
  ["der ICE"], // 1F684
  ["die Bushaltestelle"], // 1F68F
  ["das Gepäckband"], // 1F6C4
  ["das Gebirge"], // 26F0
  ["die Hütte"], // 1F6D6
  ["der Sonnenaufgang"], // 1F305
  ["der Terminkalender"], // 1F4C5
  ["die Kuh", "das Rind"], // 1F404
  ["der Fingerabdruck"], // 1FAC6
  ["der Funkkopfhörer", "der Kopfhörer"], // 1F3A7
  ["die Frage"], // 2753
  ["der Handyakku"], // 1F50B
  ["die EC-Karte"], // 1F4B3
  ["der Geldautomat"], // 1F3E7
  ["die Quittung"], // 1F9FE
  ["der Monitor", "der Rechner"], // 1F5A5
  ["die Schmerztablette", "das Schmerzmittel"], // 1F48A
  ["die Waschmaschine"], // E1CF
  ["die Karotte"], // 1F955
  ["das Workout"], // 1F3CB
  ["das Klinikum", "die Klinik"], // 1F3E5
  ["der Zoll"], // 1F6C3
  ["die Espresso-Kanne", "die Espressokanne"], // E152
  ["der Kuss"], // 1F48F
  ["der Lift"], // E204
  ["die Industrie"], // 1F3ED
  ["die Landwirtschaft"], // 1F69C
  ["das Besteck"], // 1F374
  ["der Hammer"], // 1F528
  ["der Karton", "die Lieferung"], // 1F4E6
  ["die Schere"], // 2702
  ["der Umschlag"], // 2709
  ["der Anhang"], // 1F4CE
  ["der Download"], // E252
  ["der Wecker"], // 23F0
  ["das Huhn"], // 1F414
  ["das Trinkwasser"], // 1F6B0
  ["das Recycling"], // 267B
  ["der Fußabdruck"], // 1F463
  ["die Glasflasche"], // E0CB
  ["die Plastikflasche"], // E0CC
  ["der Mülleimer"], // 1F5D1
  ["das Solarpanel", "die Solarzelle"], // E1D6
  ["die Steckdose"], // E144
  ["der Blitz"], // 1F329
  ["die Hauskatze"], // 1F408
  ["die Drohne"], // E1D2
  ["der Planet"], // 1FA90
  ["der Affe"], // 1F412
  ["der Elefant"], // 1F418
  ["der Löwe"], // 1F981
  ["das Privatauto"], // 1F697
  ["der Zirkus"], // 1F3AA
  ["der Stern"], // 2B50
  ["die Flöte"], // 1FA88
  ["das Piano"], // 1F3B9
  ["das Schlagzeug"], // 1F941
  ["die Violine"], // 1F3BB
  ["die Melodie", "musizieren"], // 1F3B6
  ["der Brand", "brennen"], // 1F525
  ["der Fuchs"], // 1F98A
  ["der Hirsch"], // 1F98C
  ["die Ente"], // 1F986
  ["die Fliege"], // 1FAB0
  ["die Giraffe"], // 1F992
  ["das Krokodil"], // 1F40A
  ["die Mücke"], // 1F99F
  ["der Pinguin"], // 1F427
  ["die Schildkröte"], // 1F422
  ["das Gehirn"], // E319
  ["der Pfannkuchen"], // 1F95E
  ["das Steak"], // 1F969
  ["der Krankenwagen"], // 1F691
  ["die Pflegerin"], // E302
  ["der Pfleger"], // E303
  ["das Fernsehgerät"], // 1F4FA
  ["das Festnetz"], // 260E
  ["der Notausgang"], // E0A8
  ["die Zahnbürste"], // 1FAA5
  ["die Zunge"], // 1F445
  ["der Brunnen"], // 26F2
  ["das Theaterstück"], // 1F3AD
  ["das Kunstwerk"], // 1F5BC
  ["die Palette"], // 1F3A8
  ["der Kuli"], // 1F58A
  ["die Biene"], // 1F41D
  ["die Couch"], // 1F6CB
  ["der Detektiv"], // 1F575
  ["die Rose"], // 1F339
  ["der Spiegel"], // 1FA9E
  ["das Treppenhaus"], // E202
  ["die Mauer"], // 1F9F1
  ["die Erste Hilfe"], // E140
  ["das Hochwasser"], // E09F
  ["die Apfelsine", "die Orange"], // E0C0
  ["das Croissant"], // 1F950
  ["das Hühnchen"], // 1F357
  ["der Pudding"], // 1F36E
  ["die Vollmilch"], // 1F95B
  ["die Breze"], // E0C3
  ["der Faden"], // 1F9F5
  ["die Niederlande"], // 1F1F3-1F1F1
  ["die EU", "die Europäische Union"], // 1F1EA-1F1FA
  ["giftig"], // 2620
  ["spazieren"], // 1F6B6
  ["enttäuscht", "enttäuscht sein"], // 1F61E
  ["niesen", "sich erkälten"], // 1F927
  ["umarmen"], // 1FAC2
  ["stumm schalten"], // 1F507
  ["nähen"], // 1FAA1
  ["rennen"], // 1F3C3
  ["sich schminken"], // 1F484
  ["nachdenken"], // 1F914
  ["zornig"], // 1F620
  ["erschöpft"], // E280
  ["lügen"], // 1F925
  ["fürchten"], // 1F631
  ["abstimmen", "375301ac30aee8"], // 1F5F3
  ["unterzeichnen"], // 270D
  ["das Gespräch"], // 1F4AC
  ["nächtlich", "die Nachtzeit"], // 1F303
  ["Süßes", "etwas Süßes"], // 1F36C
  ["hinauf"], // 2B06
  ["abwärts"], // 2B07
  ["die Flüssigkeit"], // 1F4A7
  ["Finnland"], // 1F1EB-1F1EE
  ["Namibia"], // 1F1F3-1F1E6
  ["Großbritannien"], // 1F1EC-1F1E7
  ["Belgien"], // 1F1E7-1F1EA
  ["Luxemburg"], // 1F1F1-1F1FA
];
const tourImageIndex = new Map(tourIllustrations.flatMap((terms, index) => terms.map(term => [term, index])));
