"use strict";

const backupFormat = "campus-german-b1";
function savedEntries() {
  const values = new Map(reviewMemory);
  if (storageAvailable) {
    values.clear();
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(reviewStoragePrefix)) values.set(key.slice(reviewStoragePrefix.length), JSON.parse(localStorage.getItem(key)));
    }
  }
  for (const key of values.keys()) if (key.startsWith("activity:")) values.delete(key);
  return Object.fromEntries([...values].sort(([a],[b])=>a<b?-1:Number(a>b)));
}
async function fingerprint(data) {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256",bytes));
  return [...digest].map(n=>n.toString(16).padStart(2,"0")).join("");
}
async function makeBackup() {
  const data = savedEntries();
  return { format:backupFormat, version:1, date:new Date().toISOString(), data, checksum:await fingerprint(data) };
}
const objectValue = v => v !== null && typeof v === "object" && !Array.isArray(v);
const strings = v => Array.isArray(v) && v.every(x=>typeof x==="string");
function validRound(s) {
  if (!objectValue(s) || !strings(s.mastered) || !s.mastered.every(id=>wordsById.has(id)))return false;
  const r=s.round;
  if(r===null)return true;
  return objectValue(r) && ["ids","queue","recognized","completed","missed","choices"].every(k=>strings(r[k])) &&
    r.ids.length<=5 && r.ids.every(id=>wordsById.has(id)) && ["queue","recognized","completed","missed"].every(k=>r[k].every(id=>r.ids.includes(id))) &&
    typeof r.draft==="string" && (r.feedback===null||objectValue(r.feedback)&&typeof r.feedback.correct==="boolean");
}
function validEntry(key,v) {
  if(key===generalExamKey)return validGeneralExam(v);
  if(key==="course-version")return v===1;
  if(key==="learn.chapter")return Number.isInteger(v)&&v>=0&&v<10;
  if(key==="learn.return")return typeof v==="string" && (v.startsWith("kelimelerim") || v.startsWith("kelime-gez?"));
  const browse = /^browse\.(10|[1-9])\.(aktif|konu|tani|all)$/u.exec(key);
  if(browse)return wordChapters[Number(browse[1])-1].words.some(w=>w.id===v && (browse[2]==="all" || w.tag===browse[2]));
  const group = /^learn\.group\.([0-9])\.(aktif|konu|tani)$/u.exec(key);
  if(group){
    if(!validRound(v))return false;
    const ids=new Set(wordChapters[Number(group[1])].words.filter(w=>w.tag===group[2]).map(w=>w.id));
    return [...v.mastered,...(v.round?.ids || [])].every(id=>ids.has(id));
  }
  if(key==="learn.filtered" || /^learn\.v1\.[0-9]$/u.test(key))return validRound(v);
  if(key==="resume")return Array.isArray(v)&&v.every(item=>objectValue(item)&&typeof item.key==="string"&&typeof item.label==="string"&&typeof item.href==="string"&&item.href.startsWith("#"));
  if(key.startsWith("syntax:")){
    const topic=studyTopic(key.slice(7));
    return !!topic && (v===null || objectValue(v) && courseTasks.has(v.source) &&
      (topic.tasks.some(t=>t.id===v.target) || topic.legacyTasks?.some(t=>t.id===v.target)) && Number.isInteger(v.due));
  }
  if(key==="batch")return objectValue(v)&&Number.isInteger(v.day)&&strings(v.ids)&&strings(v.completed)&&v.ids.length<=10;
  if(key.startsWith("topic:")) return typeof v==="string";
  if(key.startsWith("grid:"))return v===null || objectValue(v)&&strings(v.values)&&v.values.length===24&&strings(v.statuses)&&v.statuses.length===24&&Array.isArray(v.helped);
  if(key==="daily-draft")return objectValue(v)&&Number.isInteger(v.day)&&Number.isInteger(v.index)&&v.index>=0&&Array.isArray(v.states)&&v.states.every(pair=>Array.isArray(pair)&&typeof pair[0]==="string"&&objectValue(pair[1])&&strings(pair[1].values)&&strings(pair[1].marks)&&Array.isArray(pair[1].helped)&&Array.isArray(pair[1].ticks));
  if(key.startsWith("set:"))return v===null || objectValue(v)&&strings(v.order)&&v.order.every(id=>courseTasks.has(id))&&Number.isInteger(v.index)&&v.index>=0&&v.index<=v.order.length&&Array.isArray(v.drafts)&&v.drafts.every(entry=>{
    if(!Array.isArray(entry)||!v.order.includes(entry[0]))return false;
    const s=entry[1], task=courseTasks.get(entry[0]);
    return objectValue(s)&&strings(s.values)&&s.values.length===(task.fields?.length||1)&&strings(s.marks)&&Array.isArray(s.ticks)&&Array.isArray(s.helped);
  });
  if(key.startsWith("word:"))return wordsById.has(key.slice(5))&&objectValue(v)&&(!("level" in v)||[0,1,2,3].includes(v.level))&&(!v.mark||["known","unknown","none"].includes(v.mark));
  if(key.startsWith("task:"))return courseTasks.has(key.slice(5))&&objectValue(v)&&(!v.self||validCriteria(v.self))&&(!v.first||objectValue(v.first));
  if(/^activity:\d+$/u.test(key))return objectValue(v)&&["words","completed","answers","self"].every(k=>objectValue(v[k]))&&Object.values(v.self).every(s=>objectValue(s)&&validCriteria(s.criteria));
  return (reviewTargets.has(key)||key.startsWith("lex/")&&wordsById.has(key.slice(4)))&&objectValue(v);
}
function validCriteria(value) {
  return Array.isArray(value)&&value.every(pair=>Array.isArray(pair)&&typeof pair[0]==="string"&&typeof pair[1]==="boolean");
}
async function validateBackup(file) {
  if(file.size>20*1024*1024)throw Error("Dosya boyutu desteklenen sınırı aşıyor.");
  const backup=JSON.parse(await file.text(),(key,value)=>{
    if (["__proto__","constructor","prototype"].includes(key))throw Error("Geçersiz kayıt alanı.");
    return value;
  });
  if(backup.format!==backupFormat||backup.version!==1||!Number.isFinite(Date.parse(backup.date))||!objectValue(backup.data)||
    backup.data["course-version"]!==1||backup.checksum!==await fingerprint(backup.data)||!Object.entries(backup.data).every(([k,v])=>validEntry(k,v))) throw Error("Dosyanın sürümü, içeriği veya bütünlük kontrolü geçersiz.");
  for (const key of Object.keys(backup.data)) if (key.startsWith("activity:")) delete backup.data[key];
  return backup;
}
function restoreBackup(backup) {
  if (!storageAvailable) throw Error("Geri yüklemek için tarayıcı depolamasına izin ver.");
  const fresh = "campus-b1.import." + newAttempt() + ".";
  const old = reviewStoragePrefix;
  try {
    for(const [key,value] of Object.entries(backup.data))localStorage.setItem(fresh+key,JSON.stringify(value));
    localStorage.setItem(storagePointer,fresh);
  } catch {
    Object.keys(localStorage).filter(k=>k.startsWith(fresh)).forEach(k=>localStorage.removeItem(k));
    throw Error("Yedek kaydedilemedi. Tarayıcıda yeterli boş alan olduğunu kontrol et.");
  }
  reviewStoragePrefix=fresh;
  reviewMemory.clear();
  Object.keys(localStorage).filter(k=>k.startsWith(old)).forEach(k=>localStorage.removeItem(k));
  location.hash="ozet";
  location.reload();
}
window.addEventListener("storage",event=>{
  if(event.key===storagePointer && event.newValue!==reviewStoragePrefix) location.reload();
});

function showBackup(root) {
  showDevices(root);
  const download=section("İlerlememi indir");
  download.append(el("p","Kelime işaretlerini ve kaldığın alıştırmaları dosya olarak indir."));
  const status=el("p");status.setAttribute("role","status");
  download.append(exerciseButton("JSON yedeğini indir",async()=>{
    try {
      const backup=await makeBackup(), url=URL.createObjectURL(new Blob([JSON.stringify(backup)],{type:"application/json"}));
      const a=el("a");a.href=url;a.download="campus-b1-"+backup.date.slice(0,10)+".json";a.click();
      setTimeout(()=>URL.revokeObjectURL(url),2000);
      status.textContent="Yedek dosyası hazır.";
    }catch{status.textContent="Yedek oluşturulamadı. Bu sayfayı yerel dosyadan veya HTTPS bağlantısından aç.";}
  },true),status);
  const upload=section("Yedekten yükle"), label=el("label","JSON yedeği"), input=el("input");
  input.type="file";input.accept=".json,application/json";label.append(input);
  const preview=el("div");preview.setAttribute("aria-live","polite");upload.append(label,preview);
  input.addEventListener("change",async()=>{
    preview.replaceChildren();
    const file=input.files[0];if(!file)return;
    try{
      const data=await validateBackup(file);
      if(input.files[0]!==file)return;
      preview.append(el("p",new Date(data.date).toLocaleString("tr-TR")+" · "+Object.keys(data.data).length+" kayıt. Bu cihazdaki ilerleme bu yedekle değiştirilecek."),
        exerciseButton("Onayla ve geri yükle",()=>{try{restoreBackup(data);}catch(e){preview.textContent=e.message;}},true),
        exerciseButton("Vazgeç",()=>{input.value="";preview.replaceChildren();}));
    }catch{preview.textContent="Bu dosya geçerli bir Campus German B1 yedeği değil. Mevcut ilerlemen korunuyor.";}
  });
  root.append(download,upload);
}

