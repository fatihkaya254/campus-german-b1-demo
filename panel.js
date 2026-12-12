"use strict";

const panelPages = { ozet: "Genel bakış", kelimelerim: "Kelimelerim", konular: "Konular", kapiteller: "Kapitel", yedek: "Yedekleme" };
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
function periodStats(days) {
  const s = { days: 0, words: new Set(), tasks: new Set(), right: 0, total: 0, self: [], dates: [], attempts: [] };
  for (let n = 0; n < days; n++) {
    const d = readReview("activity:" + (studyDay()-n));
    if (!d) continue;
    s.days++;
    s.dates.push([studyDay()-n, Object.keys(d.words).length,Object.keys(d.completed).length]);
    Object.keys(d.words).forEach(id => s.words.add(id));
    Object.keys(d.completed).forEach(id => s.tasks.add(id));
    const answers = Object.values(d.answers);
    s.total += answers.length;
    s.right += answers.filter(a => a.correct ?? a).length;
    s.attempts.push(...answers);
    s.self.push(...Object.values(d.self));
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
function showOverview(root, query) {
  const days = query.get("gun") === "30" ? 30 : 7;
  const stats = periodStats(days), due = currentDueCount(), resume = resumeItem();
  const next = section("Çalışmaya devam et");
  next.classList.add("continue-box");
  const nextChapter = wordChapters.findIndex(c => c.words.some(w => { const s=wordProgress(w.id); return s.mark!=="known" && (s.level||0)<2; }));
  const ch = nextChapter < 0 ? 1 : nextChapter + 1;
  const href = resume?.href.slice(1) || (due ? "bugunku-tekrar" : "kelime-ogren?c=" + ch);
  next.append(el("p", resume?.label || (due ? due + " alanın tekrar günü geldi." : "Kapitel " + ch + " · " + wordChapters[ch-1].title)),
    link(resume ? "Kaldığım yerden devam et" : due ? "Tekrara başla" : "Kelime turuna başla", href, "button primary"));
  root.append(next);
  const review = section("Tekrar listesi");
  const weak = courseWords.filter(w => wordProgress(w.id).weak);
  review.append(detailRow("Bugünkü tekrar", (due ? due + " alan bugün tekrar edilebilir" : "Bugün için bekleyen tekrar yok"), "bugunku-tekrar"),
    detailRow("Zorlandığım kelimeler", weak.length + " kelime", "kelimelerim?durum=weak"));
  const difficult = [...courseTopics.values()].map(t => [t, topicStats(t.tasks).weak]).filter(([,n])=>n).sort((a,b)=>b[1]-a[1]).slice(0,3);
  for (const [t,n] of difficult) review.append(detailRow(t.title, n + " görevde tekrar", pathTo("konu",{id:t.id})));
  root.append(review);
  const activity = section("Çalışma geçmişi");
  activity.append(labeledSelect("Dönem", [[7,"Son 7 gün"],[30,"Son 30 gün"]], days, v => {location.hash=pathTo("ozet",{gun:v});}));
  const facts = el("dl", undefined, "activity-facts");
  for (const [name,val] of [["Çalışılan gün",stats.days],["Farklı kelime",stats.words.size],["Tamamlanan görev",stats.tasks.size],["İlk denemede doğru",stats.total ? stats.right+" / "+stats.total : "Henüz denenmedi"]]) {
    const div=el("div"); div.append(el("dt",name),el("dd",String(val)));facts.append(div);
  }
  activity.append(facts);
  function drill(index,content) {
    const dd=facts.children[index].querySelector("dd"), btn=el("button",dd.textContent,"metric-button");
    btn.type="button";btn.setAttribute("aria-expanded","false");
    const detail=el("div",undefined,"metric-detail");detail.hidden=true;
    btn.addEventListener("click",()=>{detail.hidden=!detail.hidden;btn.setAttribute("aria-expanded",String(!detail.hidden));if(!detail.hidden){detail.replaceChildren();content(detail);}});
    dd.replaceChildren(btn);activity.append(detail);
  }
  if(stats.days)drill(0,box=>{for(const [date,words,tasks] of stats.dates)box.append(el("p",new Date(date*86400000).toLocaleDateString("tr-TR",{timeZone:"UTC"})+" · "+words+" kelime · "+tasks+" görev"));});
  if(stats.words.size){
    const dd=facts.children[1].querySelector("dd");dd.replaceChildren(link(String(stats.words.size),pathTo("kelimelerim",{gun:days})));
  }
  if(stats.total)drill(3,box=>{
    for(const a of stats.attempts){
      const name=a.type==="task"?courseTasks.get(a.id)?.prompt:wordsById.get(a.id)?.de;
      if(name)box.append(el("p",name+" · "+(a.correct?"Doğru":a.helped?"Yardımlı":"Tekrar")+" · "+(a.value||"Cevap verilmedi")));
    }
  });
  if (stats.words.size) activity.append(link("Bu dönemde çalıştığım kelimeler",pathTo("kelimelerim",{gun:days})));
  if (stats.tasks.size) {
    drill(2,details=>{
      for (const id of stats.tasks) {
        const t=courseTasks.get(id);
        if(t) details.append(detailRow(t.prompt,courseTopics.get(t.unitTopic).title,pathTo("konu",{id:t.unitTopic})));
      }
    });
  }
  if (stats.self.length) {
    const list=el("details"); list.append(el("summary","Öz değerlendirmelerim"));
    const scores=new Map();
    for(const entry of stats.self) for(const [name,met] of entry.criteria){
      const pair=scores.get(name)||[0,0];pair[0]+=Number(met);pair[1]++;scores.set(name,pair);
    }
    for(const [name,[n,total]] of scores) list.append(el("p",name+" · "+n+" / "+total));
    activity.append(list);
  }
  root.append(activity);
  const chapters=section("Kapitel ilerlemem");
  for (const [i,c] of wordChapters.entries()) {
    const count=c.words.filter(w=>(wordProgress(w.id).level||0)>=2).length;
    const tasks=[...courseTopics.values()].filter(t=>t.chapter===i+1).flatMap(t=>t.tasks);
    chapters.append(detailRow((i+1)+" · "+c.title,count+"/"+c.words.length+" kelime · "+topicStats(tasks).done+"/"+tasks.length+" görev",pathTo("kapiteller",{c:i+1})));
  }
  root.append(chapters);
}

const selfLabels = { known:"Biliyorum", unknown:"Bilmiyorum", none:"İşaretsiz" };
function cleanSearch(text) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replaceAll("ı","i").replaceAll("ß","ss");
}
function showWords(root, q) {
  const controls = el("div",undefined,"filters");
  const searchLabel=el("label","Almanca veya Türkçe ara"), search=el("input");
  search.type="search";search.value=q.get("ara")||"";searchLabel.append(search);controls.append(searchLabel);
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
  const recent=q.has("gun") ? periodStats(q.get("gun")==="30"?30:7).words : null;
  if(recent) controls.append(link("Dönem filtresini kaldır","kelimelerim"));
  function draw() {
    const text=cleanSearch(q.get("ara")||"");
    const rows=courseWords.filter(w=>{
      const s=wordProgress(w.id), mode=q.get("durum");
      return (!q.get("c")||w.chapter===Number(q.get("c"))) && (!recent||recent.has(w.id)) &&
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
function showTopics(root,q) {
  const controls=el("div",undefined,"filters"), list=el("div");
  function filter(key,v){if(v)q.set(key,v);else q.delete(key);location.hash=pathTo("konular",Object.fromEntries(q));}
  controls.append(labeledSelect("Ünite",[...chapterChoices(),["0","Genel B1"]],q.get("c")||"",v=>filter("c",v)),
    labeledSelect("Alan",[["","Tüm alanlar"],...courseGroupLabels.map(g=>[g,g])],q.get("alan")||"",v=>filter("alan",v)));
  root.append(controls,list);
  for(const g of courseGroupLabels){
    const ts=[...courseTopics.values()].filter(t=>t.group===g&&(!q.get("c")||t.chapter===Number(q.get("c")))&&(!q.get("alan")||g===q.get("alan")));
    if(!ts.length)continue;
    const block=section(g);ts.forEach(t=>block.append(topicRow(t)));list.append(block);
  }
  if(!list.children.length)list.append(el("p","Bu alan için bu Kapitel’de kayıtlı görev yok."));
}
function showTopic(root,topic) {
  const s=topicStats(topic.tasks);
  root.append(link("Konulara dön",pathTo("konular",{c:topic.chapter})),el("p",(topic.chapter?"Kapitel "+topic.chapter:"Genel B1")+" · "+topic.group),
    el("p",s.done+" / "+topic.tasks.length+" görev tamamlandı · "+(topic.tasks.some(task=>task.fields)?accuracy(s.right,s.total):"Öz değerlendirme")));
  if(topic.rule)root.append(el("p",topic.rule,"topic-rule"));
  const actions=el("div",undefined,"actions");
  actions.append(link("Konuyu çalış",pathTo("konu-calismasi",{id:topic.id}),"button primary"));
  if(s.weak)actions.append(link("Zorlandıklarımı çalış ("+s.weak+")",pathTo("konu-calismasi",{id:topic.id,zor:1}),"button secondary"));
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
function showChapters(root,q) {
  const selected=Number(q.get("c"));
  wordChapters.forEach((c,i)=>{
    const n=i+1;if(selected&&selected!==n)return;
    const ts=[...courseTopics.values()].filter(t=>t.chapter===n), learned=c.words.filter(w=>(wordProgress(w.id).level||0)>=2).length;
    const block=section("Kapitel "+n+" · "+c.title);
    if(selected)block.append(link("Tüm Kapitel’ler","kapiteller"));
    block.append(detailRow("Kelimeler",learned+" / "+c.words.length+" yazabiliyorum",pathTo("kelimelerim",{c:n})));
    const weak=c.words.filter(w=>wordProgress(w.id).weak).length;
    if(weak)block.append(detailRow("Zorlandığım kelimeler",weak+" kelime",pathTo("kelimelerim",{c:n,durum:"weak"})));
    for(const group of courseGroupLabels){
      const topics=ts.filter(t=>t.group===group), tasks=topics.flatMap(t=>t.tasks);
      if(!tasks.length)continue;
      block.append(detailRow(group,topicStats(tasks).done+" / "+tasks.length+" görev",pathTo("konular",{c:n,alan:group})));
      if(selected)topics.forEach(t=>block.append(topicRow(t)));
    }
    if(!selected)block.append(link("Üniteyi aç",pathTo("kapiteller",{c:n})));
    root.append(block);
  });
}
function renderPanel(route,q) {
  const root=get("panel-content");root.replaceChildren();
  const topic=courseTopics.get(q.get("id"));
  const title=route==="konu"&&topic?topic.title:panelPages[route]||"Genel bakış";
  get("panel-title").textContent=title;
  if(route==="kelimelerim")showWords(root,q);
  else if(route==="konular")showTopics(root,q);
  else if(route==="konu"&&topic)showTopic(root,topic);
  else if(route==="kapiteller")showChapters(root,q);
  else if(route==="yedek")showBackup(root);
  else showOverview(root,q);
}

