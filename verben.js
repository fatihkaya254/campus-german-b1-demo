// Her sütunda şahıs sırası: ich, du, er/sie/es, wir, ihr, sie/Sie.
// Eğik çizgi aynı hücrede kabul edilen yazımları ayırır. İlk biçim çözümde gösterilir.
const verbs = [
  {
    name: "werden", meaning: "olmak, bir hâle gelmek", source: "https://www.verbformen.de/konjugation/werden.htm",
    present: ["werde", "wirst", "wird", "werden", "werdet", "werden"],
    past: ["wurde/ward", "wurdest/wardst/wardest", "wurde/ward", "wurden/warden", "wurdet/wardet", "wurden/warden"],
    perfect: ["bin geworden", "bist geworden", "ist geworden", "sind geworden", "seid geworden", "sind geworden"],
    subjunctive: ["würde", "würdest", "würde", "würden", "würdet", "würden"]
  },
  {
    name: "sein", meaning: "olmak, bulunmak", source: "https://www.verbformen.de/konjugation/sein.htm",
    present: ["bin", "bist", "ist", "sind", "seid", "sind"],
    past: ["war", "warst", "war", "waren", "wart", "waren"],
    perfect: ["bin gewesen", "bist gewesen", "ist gewesen", "sind gewesen", "seid gewesen", "sind gewesen"],
    subjunctive: ["wäre", "wärst/wärest", "wäre", "wären", "wärt/wäret", "wären"]
  },
  {
    name: "haben", meaning: "sahip olmak", source: "https://www.verbformen.de/konjugation/haben.htm",
    present: ["habe", "hast", "hat", "haben", "habt", "haben"],
    past: ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"],
    perfect: ["habe gehabt", "hast gehabt", "hat gehabt", "haben gehabt", "habt gehabt", "haben gehabt"],
    subjunctive: ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"]
  },
  {
    name: "können", meaning: "yapabilmek", source: "https://www.verbformen.de/konjugation/ko3nnen.htm",
    present: ["kann", "kannst", "kann", "können", "könnt", "können"],
    past: ["konnte", "konntest", "konnte", "konnten", "konntet", "konnten"],
    perfect: ["habe gekonnt", "hast gekonnt", "hat gekonnt", "haben gekonnt", "habt gekonnt", "haben gekonnt"],
    subjunctive: ["könnte", "könntest", "könnte", "könnten", "könntet", "könnten"]
  },
  {
    name: "müssen", meaning: "zorunda olmak", source: "https://www.verbformen.de/konjugation/mu3ssen.htm",
    present: ["muss", "musst", "muss", "müssen", "müsst", "müssen"],
    past: ["musste", "musstest", "musste", "mussten", "musstet", "mussten"],
    perfect: ["habe gemusst", "hast gemusst", "hat gemusst", "haben gemusst", "habt gemusst", "haben gemusst"],
    subjunctive: ["müsste", "müsstest", "müsste", "müssten", "müsstet", "müssten"]
  },
  {
    name: "dürfen", meaning: "izni olmak", source: "https://www.verbformen.de/konjugation/du3rfen.htm",
    present: ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"],
    past: ["durfte", "durftest", "durfte", "durften", "durftet", "durften"],
    perfect: ["habe gedurft", "hast gedurft", "hat gedurft", "haben gedurft", "habt gedurft", "haben gedurft"],
    subjunctive: ["dürfte", "dürftest", "dürfte", "dürften", "dürftet", "dürften"]
  },
  {
    name: "sollen", meaning: "yapması beklenmek", source: "https://www.verbformen.de/konjugation/sollen.htm",
    present: ["soll", "sollst", "soll", "sollen", "sollt", "sollen"],
    past: ["sollte", "solltest", "sollte", "sollten", "solltet", "sollten"],
    perfect: ["habe gesollt", "hast gesollt", "hat gesollt", "haben gesollt", "habt gesollt", "haben gesollt"],
    subjunctive: ["sollte", "solltest", "sollte", "sollten", "solltet", "sollten"]
  },
  {
    name: "wollen", meaning: "istemek", source: "https://www.verbformen.de/konjugation/wollen.htm",
    present: ["will", "willst", "will", "wollen", "wollt", "wollen"],
    past: ["wollte", "wolltest", "wollte", "wollten", "wolltet", "wollten"],
    perfect: ["habe gewollt", "hast gewollt", "hat gewollt", "haben gewollt", "habt gewollt", "haben gewollt"],
    subjunctive: ["wollte", "wolltest", "wollte", "wollten", "wolltet", "wollten"]
  },
  {
    name: "mögen", meaning: "sevmek, hoşlanmak", source: "https://www.verbformen.de/konjugation/mo3gen.htm",
    present: ["mag", "magst", "mag", "mögen", "mögt", "mögen"],
    past: ["mochte", "mochtest", "mochte", "mochten", "mochtet", "mochten"],
    perfect: ["habe gemocht", "hast gemocht", "hat gemocht", "haben gemocht", "habt gemocht", "haben gemocht"],
    subjunctive: ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"]
  },
  {
    name: "gehen", meaning: "gitmek", source: "https://www.verbformen.de/konjugation/gehen.htm",
    present: ["gehe", "gehst", "geht", "gehen", "geht", "gehen"],
    past: ["ging", "gingst", "ging", "gingen", "gingt", "gingen"],
    perfect: ["bin gegangen", "bist gegangen", "ist gegangen", "sind gegangen", "seid gegangen", "sind gegangen"],
    subjunctive: ["ginge", "gingest", "ginge", "gingen", "ginget", "gingen"]
  },
  {
    name: "kommen", meaning: "gelmek", source: "https://www.verbformen.de/konjugation/kommen.htm",
    present: ["komme", "kommst/kömmst", "kommt/kömmt", "kommen", "kommt", "kommen"],
    past: ["kam", "kamst", "kam", "kamen", "kamt", "kamen"],
    perfect: ["bin gekommen", "bist gekommen", "ist gekommen", "sind gekommen", "seid gekommen", "sind gekommen"],
    subjunctive: ["käme", "kämest/kämst", "käme", "kämen", "kämet/kämt", "kämen"]
  },
  {
    name: "nehmen", meaning: "almak", source: "https://www.verbformen.de/konjugation/nehmen.htm",
    present: ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"],
    past: ["nahm", "nahmst", "nahm", "nahmen", "nahmt", "nahmen"],
    perfect: ["habe genommen", "hast genommen", "hat genommen", "haben genommen", "habt genommen", "haben genommen"],
    subjunctive: ["nähme", "nähmest/nähmst", "nähme", "nähmen", "nähmet/nähmt", "nähmen"]
  },
  {
    name: "geben", meaning: "vermek", source: "https://www.verbformen.de/konjugation/geben.htm",
    present: ["gebe", "gibst", "gibt", "geben", "gebt", "geben"],
    past: ["gab", "gabst", "gab", "gaben", "gabt", "gaben"],
    perfect: ["habe gegeben", "hast gegeben", "hat gegeben", "haben gegeben", "habt gegeben", "haben gegeben"],
    subjunctive: ["gäbe", "gäbest/gäbst", "gäbe", "gäben", "gäbet/gäbt", "gäben"]
  },
  {
    name: "sehen", meaning: "görmek", source: "https://www.verbformen.de/konjugation/sehen.htm",
    present: ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"],
    past: ["sah", "sahst", "sah", "sahen", "saht", "sahen"],
    perfect: ["habe gesehen", "hast gesehen", "hat gesehen", "haben gesehen", "habt gesehen", "haben gesehen"],
    subjunctive: ["sähe", "sähest/sähst", "sähe", "sähen", "sähet/säht", "sähen"]
  },
  {
    name: "sprechen", meaning: "konuşmak", source: "https://www.verbformen.de/konjugation/sprechen.htm",
    present: ["spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen"],
    past: ["sprach", "sprachst", "sprach", "sprachen", "spracht", "sprachen"],
    perfect: ["habe gesprochen", "hast gesprochen", "hat gesprochen", "haben gesprochen", "habt gesprochen", "haben gesprochen"],
    subjunctive: ["spräche", "sprächest/sprächst", "spräche", "sprächen", "sprächet/sprächt", "sprächen"]
  },
  {
    name: "eindringen", meaning: "içeri girmek, nüfuz etmek", source: "https://www.verbformen.de/konjugation/eindringen.pdf",
    present: ["dringe ein", "dringst ein", "dringt ein", "dringen ein", "dringt ein", "dringen ein"],
    past: ["drang ein", "drangst ein", "drang ein", "drangen ein", "drangt ein", "drangen ein"],
    perfect: ["bin eingedrungen", "bist eingedrungen", "ist eingedrungen", "sind eingedrungen", "seid eingedrungen", "sind eingedrungen"],
    subjunctive: ["dränge ein", "drängest ein/drängst ein", "dränge ein", "drängen ein", "dränget ein/drängt ein", "drängen ein"]
  },
];


// In these senses an event or action is the subject, in the third person.
function verbPersonLabel(verb, row) {
  return row === 5 && !verb.present[0] ? "sie (Plural)" : persons[row];
}
