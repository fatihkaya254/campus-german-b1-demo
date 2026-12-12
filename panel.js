"use strict";

const panelPages = { ozet: "Çalışma masam", kelimelerim: "Kelime defterim", konular: "Konular", kapiteller: "Üniteler", yedek: "Profilim" };
function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function link(text, href, cls) {
  const a = el("a", text, cls);
  a.href = "#" + href;
  return a;
}
function pathTo(page, params = {}) {
  const q = new URLSearchParams(Object.entries(params).filter(([,v]) => v !== "" && v != null));
  return page + (q.size ? "?" + q : "");
}
function detailRow(name, note, href) {
  const row = link("", href, "study-row");
  row.append(el("strong", name), el("span", note), el("i", "›"));
  row.lastChild.setAttribute("aria-hidden", "true");
  return row;
}
function section(title) {
  const block = el("section", undefined, "panel-block");
  block.append(el("h2", title));
  return block;
}
function labeledSelect(label, entries, value, change) {
  const wrap = el("label", label), select = el("select");
  select.setAttribute("aria-label",label);
  for (const [id, text] of entries) select.add(new Option(text, id));
  select.value = String(value);
  select.addEventListener("change", () => change(select.value));
  wrap.append(select);
  return wrap;
}
function chapterChoices() {
  return [["", "Tüm Kapitel’ler"], ...wordChapters.map((c,i) => [i+1, (i+1) + " · " + c.title])];
}
function accuracy(n, total) {
  return total ? n + "/" + total + " ilk denemede doğru" : "Henüz denenmedi";
}
function topicStats(tasks) {
  const s = { done: 0, right: 0, total: 0, weak: 0 };
  for (const task of tasks) {
    const t = taskProgress(task.id);
    if (t.done) s.done++;
    if (t.weak) s.weak++;
    for (const good of Object.values(t.first || {})) {
      s.total++;
      if (good) s.right++;
    }
  }
  return s;
}
function resumeItem() {
  const saved = (readReview("resume") || []).find(item=>item.key!=="daily" || readReview("batch")?.day===studyDay());
  if (saved) return saved;
  for (let i=0; i<wordChapters.length; i++) {
    if (readReview("learn.v1." + i)?.round?.queue.length) return { href: "#kelime-ogren?c=" + (i+1), label: "Kelime öğren · Kapitel " + (i+1) };
  }
  const batch=readReview("batch");
  if(batch?.day===studyDay()&&batch.completed.length>0&&batch.completed.length<batch.ids.length)return {href:"#bugunku-tekrar",label:"Bugünkü tekrar"};
  return null;
}
function currentDueCount() {
  return courseWords.filter(w => effectiveWordDue(wordProgress(w.id)) <= studyDay()).length +
    [...reviewTargets.keys()].filter(id => readReview(id)?.due <= studyDay()).length;
}
const practiceAreas = [
  {id:"kelime", title:"Kelime", note:"Anlam, artikel, çoğul ve kelime kullanımı", modules:[
    ["kelime-ogren","Kelime öğren","Önce anlamı seç, sonra Almancasını yaz."],
    ["kelimeyi-kullan","Kelimeyi kullan","Artikeli, çoğulu, edatı veya ayrılabilir öneki tamamla."]]},
  {id:"gramer", title:"Dilbilgisi", note:"Kapitel sırasıyla kurallar ve konu alıştırmaları", modules:[
    ["fiil-tablosu","Fiil çekim tablosu","Bir fiili altı şahısta çekimle ve cevapları birlikte kontrol et."],
    ["cumleyi-tamamla","Cümleyi tamamla","Cümledeki eksik eki, zamiri veya sözcüğü yaz."],
    ["cumleyi-yeniden-kur","Cümleyi yeniden kur","Cümleleri dönüştür, birleştir veya olumsuzlaştır."]]},
  {id:"iletisim", title:"Konuşma ve yazma", note:"Görüş bildirme, Redemittel ve e-posta", modules:[
    ["duruma-cevap-ver","Duruma cevap ver","Bir durum hakkında konuş veya kısa bir metin yaz."],
    ["eposta-atolyesi","E-posta düzeltme atölyesi","Bir taslağı düzelt ve kibar bir rica yaz."]]},
  {id:"dinleme", title:"Dinleme", note:"Almanca kayıt, ana fikir ve ayrıntılar", modules:[
    ["dinle-ve-coz","Dinle ve çöz","Bir mesajı veya anonsu dinle, ardından soruları cevapla."]]}
];
const dailyExercise = ["bugunku-tekrar","Bugünkü tekrar","En fazla on soruda kelimeleri ve fiilleri hatırla."];
const areaPaths={
  kelime:"M3 5.5c3-.9 6-.6 9 1.5 3-2.1 6-2.4 9-1.5V18c-3-.9-6-.6-9 1.5-3-2.1-6-2.4-9-1.5z M12 7v12",
  gramer:"M4 5h16v14H4z M4 10h16 M10 10v9",
  iletisim:"M3 4h13v10H8l-4 3v-3H3z M9 17v2h7l4 3v-3h1V9h-2",
  dinleme:"M4 14v-3a8 8 0 0 1 16 0v3 M4 12h3v7H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 1-2z M20 12h-3v7h2a2 2 0 0 0 2-2v-3a2 2 0 0 0-1-2z"
};
function areaIcon(id){
  const ns="http://www.w3.org/2000/svg";
  const icon=document.createElementNS(ns,"svg"), path=document.createElementNS(ns,"path");
  for(const [key,value] of Object.entries({viewBox:"0 0 24 24",class:"area-icon",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linejoin":"round","stroke-linecap":"round","aria-hidden":"true"}))icon.setAttribute(key,value);
  path.setAttribute("d",areaPaths[id]);icon.append(path);return icon;
}
function practiceMenu(areaId) {
  const sectionEl=get("home"), menu=get("practice-menu");
  const area=practiceAreas.find(item=>item.id===areaId);
  sectionEl.querySelector("h1").textContent=area?.title || "Alıştırmalar";
  sectionEl.querySelector(".back-link").hidden=!area;
  menu.replaceChildren();
  for(const group of area?[area]:practiceAreas){
    const block=el("section",undefined,"exercise-group");
    if(!area)block.append(el("h2",group.title));
    if(group.id==="gramer")block.append(detailRow("Kapitel’e göre dilbilgisi","Üniteyi ve çalışacağın yapıyı seç.",pathTo("konular",{alan:"Grammatik"})));
    for(const [route,title,desc] of group.modules)block.append(detailRow(title,desc,pathTo(route,{alan:group.id,basla:route==="kelime-ogren"?1:undefined})));
    if(area?.id==="iletisim")block.append(link("Redemittel kalıplarını incele",pathTo("konular",{alan:"Redemittel"}),"text-link"));
    menu.append(block);
  }
  if(!area){
    const block=el("section",undefined,"exercise-group");block.append(el("h2","Tekrar"),detailRow(dailyExercise[1],dailyExercise[2],dailyExercise[0]));menu.append(block);
  }
}
function showOverview(root) {
  const due=currentDueCount(), resume=resumeItem();
  const nextChapter=wordChapters.findIndex(c=>c.words.some(w=>{const s=wordProgress(w.id);return s.mark!=="known" && (s.level||0)<2;}));
  const ch=nextChapter<0?1:nextChapter+1;
  const title=resume ? "Kaldığın alıştırma" : "Sıradaki alıştırman";
  const next=section(title);next.classList.add("next-practice");
  const topic=resume?.label || (due ? dailyExercise[1] : "Kelime turu · "+wordChapters[ch-1].title);
  const nextTitle=el("p",topic,"next-title");
  if(resume?.href.startsWith("#konu-calismasi?")){
    const params=new URLSearchParams(resume.href.split("?")[1]);
    const caption=studyTopic(params.get("id"))?.caption;
    if(caption)nextTitle.replaceChildren(grammarCaption(caption));
  }
  next.append(nextTitle);
  if(!resume)next.append(el("p",due?due+" kelime veya fiil alanının tekrar zamanı geldi.":"Ünite "+ch+" · En fazla 5 kelimenin anlamını seç, sonra Almancasını yaz.","next-detail"));
  const target=resume?.href.slice(1) || (due?dailyExercise[0]:pathTo("kelime-ogren",{c:ch,basla:1}));
  next.append(link(resume?"Kaldığım yerden devam et":due?"Tekrara başla":"Kelime turuna başla",target,"button primary"));
  const areas=section("Ne çalışmak istersin?");areas.classList.add("area-picker");
  for(const group of practiceAreas){
    const target=group.modules.length===1 ? pathTo(group.modules[0][0],{alan:group.id}) : pathTo("moduller",{alan:group.id});
    const row=detailRow(group.title,group.note,group.id==="gramer"?pathTo("konular",{alan:"Grammatik"}):target);
    row.dataset.area=group.id;row.prepend(areaIcon(group.id));areas.append(row);
  }
  areas.append(link("Tüm alıştırmaları gör","moduller","text-link"));
  const tools=section("Kelime defterim");
  const weak=courseWords.filter(w=>wordProgress(w.id).weak).length;
  const unknown=courseWords.filter(w=>wordProgress(w.id).mark==="unknown").length;
  tools.append(link("Kelime ara veya işaretle","kelimelerim","text-link"));
  if(unknown)tools.append(detailRow("Bilmediklerim",unknown+" kelime","kelimelerim?isaret=unknown"));
  if(weak)tools.append(detailRow("Zorlandıklarım",weak+" kelime","kelimelerim?durum=weak"));
  const units=section("Üniteden çalış");
  const selector=labeledSelect("Ünite seç",chapterChoices().slice(1),ch,updateUnit);
  const unitLink=link("Üniteyi aç",pathTo("kapiteller",{c:ch}),"button secondary");
  function updateUnit(n){unitLink.href="#"+pathTo("kapiteller",{c:n});}
  units.append(selector,unitLink);
  const aside=el("aside",undefined,"study-aside");aside.append(units,tools);
  const progressTopics=[...[...courseTopics.values()].filter(t=>t.group!=="Grammatik" || !t.chapter), ...grammarLeaves.values()];
  const difficult=progressTopics.map(t=>[t,topicStats(t.tasks).weak]).filter(([,n])=>n).sort((a,b)=>b[1]-a[1]).slice(0,3);
  if(difficult.length){
    const repeats=section("Tekrar edilecek konular");
    for(const [t,n] of difficult)repeats.append(t.caption ? grammarTopicRow(t,n+" görev") : detailRow(t.title,n+" görev",pathTo("konu",{id:t.id})));
    aside.append(repeats);
  }
  const main=el("div",undefined,"desk-body");main.append(areas,aside);
  root.append(next,main);
}

const selfLabels = { known:"Biliyorum", unknown:"Bilmiyorum", none:"İşaretsiz" };
function cleanSearch(text) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replaceAll("ı","i").replaceAll("ß","ss");
}
function showWords(root, q) {
  const source=Number(q.get("unite"));
  if(wordChapters[source-1])root.append(link("Kapitel "+source+" içeriğine dön",pathTo("kapiteller",{c:source}),"text-link"));
  const controls = el("div",undefined,"filters");
  const searchLabel=el("label","Almanca veya Türkçe ara"), search=el("input");
  search.type="search";search.placeholder="Örn. die Reise veya yolculuk";search.value=q.get("ara")||"";searchLabel.append(search);controls.append(searchLabel);
  const results=el("div"), head=el("div",undefined,"list-summary");
  root.append(controls,head,results);
  const undo=el("div",undefined,"mark-undo");undo.setAttribute("role","status");root.insertBefore(undo,results);
  let page=0;
  function apply(key,value) {
    if(value) q.set(key,value); else q.delete(key);
    history.replaceState(null,"","#"+pathTo("kelimelerim",Object.fromEntries(q)));
    page=0;draw();
  }
  controls.append(labeledSelect("Ünite",chapterChoices(),q.get("c")||"",v=>apply("c",v)),
    labeledSelect("Kendi işaretim",[["","Tüm işaretler"],...Object.entries(selfLabels)],q.get("isaret")||"",v=>apply("isaret",v)),
    labeledSelect("Alıştırma sonucu",[["","Tüm sonuçlar"],["weak","Zorlandıklarım"],...levels.map((x,i)=>[String(i),x])],q.get("durum")||"",v=>apply("durum",v)));
  search.addEventListener("input",()=>apply("ara",search.value));
  function draw() {
    const text=cleanSearch(q.get("ara")||"");
    const rows=courseWords.filter(w=>{
      const s=wordProgress(w.id), mode=q.get("durum");
      return (!q.get("c")||w.chapter===Number(q.get("c"))) &&
        (!q.get("isaret")||(s.mark||"none")===q.get("isaret")) &&
        (!mode||(mode==="weak"?s.weak:String(s.level||0)===mode)) &&
        (!text||cleanSearch(w.de+" "+w.tr).includes(text));
    });
    const pages=Math.max(1,Math.ceil(rows.length/25));page=Math.min(page,pages-1);
    results.replaceChildren();head.replaceChildren(el("strong",rows.length+" kelime"));
    if(rows.length) head.append(exerciseButton("Bu listeden çalış",()=>startFilteredWords(rows),true));
    else results.append(el("p","Bu filtrelerle eşleşen kelime yok."));
    for(const w of rows.slice(page*25,(page+1)*25)) {
      const state=wordProgress(w.id), row=el("article",undefined,"lex-row");
      const details=el("details"), summary=el("summary");
      const term=el("strong",w.de);term.lang="de";
      summary.append(term,el("span",w.tr));details.append(summary);
      if(w.plural)details.append(el("p","Çoğul / kullanım · "+w.plural));
      if(w.cue)details.append(el("p",w.cue));
      if(w.example)details.append(el("p",w.example));
      row.append(details,el("p","Kapitel "+w.chapter+" · "+levels[state.level||0]+(state.weak?" · Zorlandın":"")));
      const marks=el("div",undefined,"word-marks");
      marks.setAttribute("role","group");marks.setAttribute("aria-label",w.de+" için kendi işaretim");
      for(const value of ["known","unknown"]) {
        const button=exerciseButton(selfLabels[value],()=>{
          const previous={...wordProgress(w.id)};
          markWord(w.id,previous.mark===value?"none":value);
          undo.replaceChildren(el("span",w.de+" · "+selfLabels[wordProgress(w.id).mark]),exerciseButton("Geri al",()=>{
            const latest=wordProgress(w.id);
            latest.mark=previous.mark||"none";
            if(previous.manualDue===undefined)delete latest.manualDue;else latest.manualDue=previous.manualDue;
            saveReview("word:"+w.id,latest);undo.replaceChildren();draw();
          }));
          draw();(document.getElementById("mark-"+w.id+"-"+value)||undo.querySelector("button")).focus({preventScroll:true});
        });
        button.id="mark-"+w.id+"-"+value;button.setAttribute("aria-pressed",String(state.mark===value));marks.append(button);
      }
      row.append(marks);results.append(row);
    }
    if(pages>1){
      const bar=el("div",undefined,"list-summary"), prev=exerciseButton("Önceki",()=>turn(-1)), next=exerciseButton("Sonraki",()=>turn(1));
      prev.disabled=!page;next.disabled=page+1===pages;
      bar.append(prev,el("span",(page+1)+" / "+pages),next);results.append(bar);
    }
  }
  function turn(delta){page+=delta;draw();head.scrollIntoView({block:"start"});head.querySelector("button")?.focus({preventScroll:true});}
  draw();
}
function startFilteredWords(rows) {
  const ids=shuffledWords(rows).slice(0,5).map(w=>w.id);
  saveReview("learn.return",location.hash.slice(1));
  saveReview("learn.filtered",{mastered:[],round:{token:newAttempt(),ids,queue:ids.slice(),recognized:ids.slice(),completed:[],missed:[],feedback:null,choices:[],draft:""}});
  location.hash="kelime-turu";
}

function topicRow(t) {
  const s=topicStats(t.tasks);
  return detailRow(t.title,s.done+" / "+t.tasks.length+" görev · "+(t.chapter?"Kapitel "+t.chapter:"Genel B1")+(s.weak?" · "+s.weak+" tekrar":""),pathTo("konu",{id:t.id}));
}
function grammarCaption({de,tr}) {
  const caption=el("span",undefined,"grammar-caption");
  const name=el("span",de,"grammar-name");
  name.lang="de";
  const gloss=el("small",tr,"grammar-gloss");
  gloss.lang="tr";
  caption.append(name," ",gloss);
  return caption;
}
function grammarTopicRow(topic,note,unit) {
  const row=link("",pathTo("konu",{id:topic.id,unite:unit}),"grammar-topic");
  row.append(grammarCaption(topic.caption));
  const progress=topicStats(topic.tasks);
  const status=note || (progress.weak ? progress.weak+" tekrar" : progress.done ? progress.done+"/"+topic.tasks.length+" tamamlandı" : "");
  if(status)row.append(el("small",status,"grammar-status"));
  return row;
}
function grammarGroups(chapter, headingLevel, unit) {
  const groups=el("div",undefined,"grammar-groups");
  for(const family of familiesByChapter.get(chapter) || []){
    const group=el("section",undefined,"grammar-family");
    const list=el("ul");
    for(const topic of family.topics){
      const item=el("li");item.append(grammarTopicRow(topic,undefined,unit));list.append(item);
    }
    const heading=el(headingLevel);
    heading.append(grammarCaption(courseTopics.get(family.source).caption));
    group.append(heading,list);groups.append(group);
  }
  return groups;
}
function grammarTimeline(selected) {
  const timeline=el("ol",undefined,"grammar-timeline");
  timeline.setAttribute("aria-label","Kapitel sırasıyla dilbilgisi");
  for(const [chapter] of familiesByChapter){
    if(selected && selected!==chapter)continue;
    const item=el("li",undefined,"grammar-chapter");item.value=chapter;
    const number=el("span",chapter,"grammar-marker");number.setAttribute("aria-hidden","true");
    const heading=el("h2");
    const title=el("span",wordChapters[chapter-1].title);title.lang="de";
    heading.append(el("span","Kapitel "+chapter,"grammar-unit"),title);
    item.append(number,heading,grammarGroups(chapter,"h3"));timeline.append(item);
  }
  return timeline;
}
function showTopics(root,q) {
  const controls=el("div",undefined,"filters"), list=el("div");
  function filter(key,v){if(v)q.set(key,v);else q.delete(key);location.hash=pathTo("konular",Object.fromEntries(q));}
  controls.append(labeledSelect("Ünite",[...chapterChoices(),["0","Genel B1"]],q.get("c")||"",v=>filter("c",v)),
    labeledSelect("Alan",[["","Tüm alanlar"],...courseGroupLabels.map(g=>[g,g])],q.get("alan")||"",v=>filter("alan",v)));
  root.append(controls,list);
  if(q.get("alan")==="Grammatik")controls.append(link("Genel dilbilgisi alıştırmaları",pathTo("moduller",{alan:"gramer"}),"text-link"));
  for(const g of courseGroupLabels){
    const ts=[...courseTopics.values()].filter(t=>t.group===g&&(!q.get("c")||t.chapter===Number(q.get("c")))&&(!q.get("alan")||g===q.get("alan")));
    if(!ts.length)continue;
    if(g==="Grammatik"){
      const chapter=q.get("c");
      if(chapter!=="0")list.append(grammarTimeline(Number(chapter)));
      const general=ts.filter(t=>!t.chapter);
      if(general.length){
        const block=section("");
        block.firstChild.append(grammarCaption({de:"Verbkonjugation",tr:"Üniteler arası fiil çekimi"}));
        general.forEach(t=>block.append(grammarTopicRow(t,topicStats(t.tasks).done+"/"+t.tasks.length+" görev")));list.append(block);
      }
      continue;
    }
    const block=section(g);ts.forEach(t=>block.append(topicRow(t)));list.append(block);
  }
  if(!list.children.length)list.append(el("p","Bu alan için bu Kapitel’de kayıtlı görev yok."));
}
function showTopic(root,topic,unit) {
  const s=topicStats(topic.tasks);
  const grammar=topic.group==="Grammatik";
  const chapterReturn=unit && unit===topic.chapter;
  const topicBack=chapterReturn ? link("Kapitel "+unit+" içeriğine dön",pathTo("kapiteller",{c:unit,bolum:topic.group}),"text-link") : link(grammar&&topic.chapter?"Kapitel "+topic.chapter+" dilbilgisine dön":"Konulara dön",
    pathTo("konular",{c:topic.chapter,alan:grammar?"Grammatik":undefined}),"text-link");
  root.append(topicBack,
    el("p",(topic.chapter?"Kapitel "+topic.chapter:"Genel B1")+" · "+(topic.family?.de||topic.group)),
    el("p",s.done+" / "+topic.tasks.length+" görev tamamlandı · "+(topic.tasks.some(task=>task.fields)?accuracy(s.right,s.total):"Öz değerlendirme")));
  if(topic.form && topic.form!==topic.caption?.de){const form=el("p",topic.form,"grammar-detail-form");form.lang="de";root.append(form);}
  const family=grammarFamilies.find(group=>group.source===topic.id);
  if(family){const block=section("Alt konular");family.topics.forEach(t=>block.append(grammarTopicRow(t)));root.append(block);}
  if(topic.rule)root.append(el("p",topic.rule,"topic-rule"));
  const actions=el("div",undefined,"actions");
  actions.append(link("Konuyu çalış",pathTo("konu-calismasi",{id:topic.id,unite:chapterReturn ? unit : undefined}),"button primary"));
  if(s.weak)actions.append(link("Zorlandıklarımı çalış ("+s.weak+")",pathTo("konu-calismasi",{id:topic.id,zor:1,unite:chapterReturn ? unit : undefined}),"button secondary"));
  root.append(actions);
  for(const r of topic.references) {
    const details=el("details",undefined,"phrase-ref");details.append(el("summary",r.phrase),el("p",r.purpose+" · "+r.register),el("p",r.syntax),el("p",r.example));root.append(details);
  }
  const assessments=topic.tasks.map(t=>[t,taskProgress(t.id).self]).filter(([,s])=>s);
  if(assessments.length){const block=section("Son öz değerlendirmeler");for(const [task,list] of assessments) {
    const details=el("details"); details.append(el("summary",task.prompt));
    list.forEach(([criterion,met])=>details.append(el("p",(met?"Karşıladım · ":"Çalışacağım · ")+criterion)));block.append(details);
  }root.append(block);}
}
const unitSections = [
  ["Grammatik", "Grammatik", "Dilbilgisi"],
  ["Redemittel", "Redemittel", "İletişim kalıpları"],
  ["Kelime kullanımı", "Wortschatzübungen", "Kelime kullanımı"],
  ["Beceri", "Prüfungstraining", "Sınav alıştırmaları"]
];

function unitWordPractice(chapter, words, learned) {
  const block=section("Kelime çalışması");
  block.classList.add("unit-words");
  const progress=el("p","Yazabildiğim kelimeler · "+learned+" / "+words.length,"unit-progress");
  const resume=readReview("learn.v1."+(chapter-1))?.round?.queue.length;
  const start=link(resume ? "Kelime turuna devam et" : "Kelime turuna başla",
    pathTo("kelime-ogren",{c:chapter,basla:1,unite:chapter}),"button primary");
  const tools=el("div",undefined,"unit-word-links");
  const listParams={c:chapter,unite:chapter};
  tools.append(link("Kelime listesi",pathTo("kelimelerim",listParams),"text-link"));
  const weak=words.filter(w=>wordProgress(w.id).weak).length;
  if(weak)tools.append(link("Zorlandığım kelimeler ("+weak+")",pathTo("kelimelerim",{...listParams,durum:"weak"}),"text-link"));
  block.append(progress,start,tools);
  return block;
}

function unitTopicSections(chapter,topics,expanded) {
  const block=section("Ünite konuları");
  block.classList.add("unit-topics");
  for(const [group,de,tr] of unitSections){
    const members=topics.filter(t=>t.group===group);
    if(!members.length)continue;
    const details=el("details",undefined,"unit-section");
    details.name="unit-sections";
    details.dataset.group=group;
    details.open=expanded===group;
    const summary=el("summary");
    summary.append(grammarCaption({de,tr}));
    const body=el("div",undefined,"unit-section-body");
    if(group==="Grammatik")body.append(grammarGroups(chapter,"h3",chapter));
    else for(const t of members){
      const stats=topicStats(t.tasks);
      const note=stats.done+"/"+t.tasks.length+" görev tamamlandı"+(stats.weak?" · "+stats.weak+" tekrar":"");
      body.append(detailRow(t.title,note,pathTo("konu",{id:t.id,unite:chapter})));
    }
    details.append(summary,body);
    block.append(details);
  }
  block.addEventListener("toggle",()=>{
    if(!block.isConnected || location.hash.split("?")[0]!=="#kapiteller")return;
    const open=block.querySelector("details[open]");
    const hash="#"+pathTo("kapiteller",{c:chapter,bolum:open?.dataset.group});
    if(location.hash!==hash)history.replaceState(null,"",hash);
  },true);
  return block;
}

function showChapters(root,q) {
  const selected=Number(q.get("c"));
  wordChapters.forEach((c,i)=>{
    const n=i+1;if(selected&&selected!==n)return;
    const topics=[...courseTopics.values()].filter(t=>t.chapter===n);
    const learned=c.words.filter(w=>(wordProgress(w.id).level||0)>=2).length;
    if(selected){
      root.classList.add("unit-detail");
      root.append(unitWordPractice(n,c.words,learned),unitTopicSections(n,topics,q.get("bolum")));
    } else {
      const tasks=topics.flatMap(t=>t.tasks);
      root.append(detailRow("Ünite "+n+" · "+c.title,learned+"/"+c.words.length+" kelime · "+topicStats(tasks).done+"/"+tasks.length+" görev",pathTo("kapiteller",{c:n})));
    }
  });
}
function renderPanel(route,q) {
  const root=get("panel-content");root.replaceChildren();root.classList.remove("unit-detail");
  const topic=studyTopic(q.get("id"));
  const title=route==="konu"&&topic?topic.title:route==="konular"&&q.get("alan")==="Grammatik"?"Dilbilgisi konuları":panelPages[route]||panelPages.ozet;
  const unit=Number(q.get("c"));
  const chapter=route==="kapiteller" && wordChapters[unit-1];
  const heading=get("panel-title");
  const back=get("unit-back");
  back.hidden=!chapter;
  if(route==="konu" && topic?.caption)heading.replaceChildren(grammarCaption(topic.caption));
  else if(chapter){
    const name=el("span",chapter.title);name.lang="de";
    heading.replaceChildren(document.createTextNode("Kapitel "+unit+" · "),name);
  } else heading.textContent=title;
  const reference=route==="konu"?"konular":route;
  const subnav=get("reference-nav");
  subnav.hidden=!!chapter || !["kapiteller","konular","kelimelerim"].includes(reference);
  for(const anchor of subnav.querySelectorAll("a")){
    if(anchor.hash.slice(1)===reference)anchor.setAttribute("aria-current","page");
    else anchor.removeAttribute("aria-current");
  }
  root.dataset.view=route||"ozet";
  if(route==="kelimelerim")showWords(root,q);
  else if(route==="konular")showTopics(root,q);
  else if(route==="konu"&&topic)showTopic(root,topic,Number(q.get("unite")));
  else if(route==="kapiteller")showChapters(root,q);
  else if(route==="yedek")showBackup(root);
  else showOverview(root,q);
}

