"use strict";

const pairingKey = "campus-b1.pair.v1";
const staticEdition = location.protocol === "file:" || location.hostname === "fatihkaya254.github.io";
const apiPath = staticEdition ? "https://campus-german-b1-demo.fatihkaya254.workers.dev/api/progress" : "/api/progress";
let syncJob, syncTimer, conflict = false;
function pairInfo() {
  try {return JSON.parse(localStorage.getItem(pairingKey));} catch {return null;}
}
function setSyncMessage(message) {
  const box=document.getElementById("sync-state");
  box.toggleAttribute("data-quiet",message==="Cihazların eşitlendi." || message==="Kaydediliyor…");
  if(box.textContent===message)return;
  box.hidden=!message;
  box.textContent=message;
}
function savePair(info) {
  localStorage.setItem(pairingKey,JSON.stringify(info));
}
function sameProgress(a,b) {
  if(a===b)return true;
  if(!a||!b||typeof a!=="object"||typeof b!=="object"||Array.isArray(a)!==Array.isArray(b))return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length && keys.every(k=>Object.hasOwn(b,k)&&sameProgress(a[k],b[k]));
}
async function requestProgress(account, payload) {
  const options={cache:"no-store",headers:account.name ? {"X-Study-Name":encodeURIComponent(account.name)} : {Authorization:"Bearer "+account.code},signal:AbortSignal.timeout(12000)};
  if(payload) {
    options.method="PUT";
    options.headers["Content-Type"]="application/json";
    options.body=JSON.stringify(payload);
  }
  const response=await fetch(apiPath,options);
  if(response.status===401)throw Error("Profil açılamadı. Lütfen tekrar dene.");
  if(response.status===409)return null;
  if(!response.ok || !response.headers.get("content-type")?.includes("application/json"))throw Error("Sınav sunucusuna ulaşılamadı.");
  if (response.status===200) return response.json();
}
function loadSnapshot(data) {
  // Stage all entries before moving the active pointer.
  const next="campus-b1.import."+newAttempt()+".";
  const old=reviewStoragePrefix;
  try {
    for(const [key,value] of Object.entries(data))localStorage.setItem(next+key,JSON.stringify(value));
    localStorage.setItem(storagePointer,next);
  } catch(e) {
    Object.keys(localStorage).filter(k=>k.startsWith(next)).forEach(k=>localStorage.removeItem(k));
    throw e;
  }
  reviewStoragePrefix=next;
  reviewMemory.clear();
  Object.keys(localStorage).filter(k=>k.startsWith(old)).forEach(k=>localStorage.removeItem(k));
}
function combineProgress(base,local,remote) {
  const merged={...remote};
  for(const key of new Set([...Object.keys(base),...Object.keys(local)])){
    if(sameProgress(base[key],local[key]))continue;
    if(!sameProgress(base[key],remote[key])&&!sameProgress(local[key],remote[key]))return null;
    if(Object.hasOwn(local,key))merged[key]=local[key];else delete merged[key];
  }
  return merged;
}
function stillPaired(name) {return pairInfo()?.name===name;}
async function exchange() {
  const account=pairInfo();
  if(!account?.name||conflict)return;
  try {
    const remote=await requestProgress(account);
    if(!stillPaired(account.name))return;
    const local=savedEntries();
    const merged=remote.revision===account.revision ? local : combineProgress(account.base,local,remote.data);
    if(!merged) {
      conflict=true;setSyncMessage("İki cihaz aynı alıştırmayı değiştirdi. Profilim bölümünden devam edeceğin kaydı seç.");
      if(location.hash==="#yedek")showRoute(false);
      return;
    }
    let revision=remote.revision;
    if(!sameProgress(merged,remote.data)){
      const result=await requestProgress(account,{revision,data:merged});
      if(!result){scheduleSync(300);return;}
      revision=result.revision;
    }
    if(!stillPaired(account.name))return;
    const current=savedEntries();
    // Keep edits typed while the upload was in flight.
    const updated={...merged};
    for(const key of new Set([...Object.keys(local),...Object.keys(current)])){
      if(!sameProgress(local[key],current[key])){
        if(Object.hasOwn(current,key))updated[key]=current[key];else delete updated[key];
      }
    }
    savePair({...account,revision,base:merged});
    if(!sameProgress(updated,current)){
      loadSnapshot(updated);
      location.reload();return;
    }
    if(!sameProgress(updated,merged))scheduleSync(250);
    else setSyncMessage("Cihazların eşitlendi.");
  } catch {
    setSyncMessage("Eşitleme bekliyor. Cevapların bu cihazda saklanıyor.");
  }
}
function syncNow() {
  if(syncJob)return syncJob;
  const work=async()=>{if(pairInfo())await exchange();};
  syncJob=(navigator.locks?navigator.locks.request("campus-b1-sync",work):work()).finally(()=>syncJob=null);
  return syncJob;
}
function scheduleSync(delay=650) {
  clearTimeout(syncTimer);
  syncTimer=setTimeout(syncNow,delay);
}
window.queueExamSync=()=>{
  if(!pairInfo()?.name||conflict)return;
  setSyncMessage("Kaydediliyor…");scheduleSync();
};
async function connectDevice(name) {
  const account={name};
  let remote=await requestProgress(account);
  if (!remote.revision) {
    let local=savedEntries();
    const previous=pairInfo();
    if(previous?.code){
      const old=await requestProgress(previous);
      if(old.revision!==previous.revision){
        local=combineProgress(previous.base,local,old.data) || {...old.data,...local};
      }
    }
    const result=await requestProgress(account,{revision:0,data:local});
    remote=result ? {revision:result.revision,data:local} : await requestProgress(account);
  }
  if(!sameProgress(remote.data,savedEntries()))loadSnapshot(remote.data);
  savePair({name,revision:remote.revision,base:remote.data});
  if(location.hash==="#yedek")history.replaceState(null,"","#ozet");
  location.reload();
}

document.getElementById("name-form").addEventListener("submit",async e=>{
  e.preventDefault();
  const input=document.getElementById("student-name"), button=e.submitter || e.target.querySelector("button");
  const name=input.value.normalize("NFKC").trim().replace(/\s+/gu," ");
  const status=document.getElementById("name-status");
  if(!/^[\p{L}][\p{L}\p{M} ’'-]{0,47}$/u.test(name)){
    status.textContent="İsmini harflerle gir.";input.focus();return;
  }
  status.textContent="";button.disabled=true;
  try {await connectDevice(name);}
  catch {status.textContent="Profiline ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.";button.disabled=false;}
});
function showDevices(root) {
  const account=pairInfo();
  if(!account?.name)return;
  const block=section(account.name), status=el("p");status.setAttribute("role","status");
  root.append(block);
  function action(label,fn){
    const button=exerciseButton(label,async()=>{
      button.disabled=true;try{await fn();}catch(err){status.textContent=err.message;}finally{button.disabled=false;}
    });
    block.append(button);
  }
  if(conflict){
    block.append(el("p","Aynı alıştırmada iki sürüm var. Seçtiğin kayıt iki cihazda da kullanılacak."));
    async function resolve(useLocal){
      const remote=await requestProgress(account);
      if(useLocal){
        const local=savedEntries();
        const result=await requestProgress(account,{revision:remote.revision,data:local});
        if(!result)throw Error("Diğer cihaz yeni bir cevap kaydetti. Tekrar seç.");
        savePair({...account,revision:result.revision,base:local});
      }else{
        loadSnapshot(remote.data);savePair({...account,revision:remote.revision,base:remote.data});
      }
      conflict=false;location.reload();
    }
    action("Bu cihazdaki kaydı kullan",()=>resolve(true));action("Sunucudaki kaydı aç",()=>resolve(false));
  }else{
    block.append(el("p","Telefonda da aynı ismi yazarak devam edebilirsin."));
    action("Şimdi eşitle",syncNow);
    action("İsim değiştir",async()=>{
      await syncNow();
      const fresh=pairInfo();
      if(conflict||!fresh||!sameProgress(savedEntries(),fresh.base))throw Error("Son cevaplar henüz eşitlenmedi. Bağlantıyı kontrol et.");
      loadSnapshot({"course-version":1});localStorage.removeItem(pairingKey);location.reload();
    });
  }
  block.append(status);
}
window.addEventListener("online",()=>scheduleSync(0));
window.addEventListener("focus",()=>scheduleSync(0));
window.addEventListener("storage",e=>{
  if(e.key===pairingKey&&JSON.parse(e.oldValue||"null")?.name!==JSON.parse(e.newValue||"null")?.name)location.reload();
});
{
  window.addEventListener("load",()=>scheduleSync(0));
  document.addEventListener("visibilitychange",()=>{if(pairInfo())scheduleSync(0);});
  setInterval(()=>{if(!document.hidden&&pairInfo())syncNow();},10000);
}
try {
  for (const key of Object.keys(localStorage)) {
    if((key.startsWith(legacyPrefix)||key.startsWith("campus-b1.import.")) && key.includes(".activity:"))localStorage.removeItem(key);
  }
} catch { /* The unpaired exercises can still run in session memory. */ }
