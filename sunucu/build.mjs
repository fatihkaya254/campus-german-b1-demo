import {mkdir,copyFile,readFile,writeFile} from "node:fs/promises";
const html=(await readFile("index.html","utf8")).replace(/<a href="unregelm_verben\.pdf".*?<\/a> · /,"");
const files=["moduller.css","cevrimdisi.js",...Array.from(html.matchAll(/<script src="([^"]+)"/g),m=>m[1]),"sesler/arkadas.mp3","sesler/istasyon.mp3","sesler/randevu.mp3"];
await mkdir(".worker-assets/sesler",{recursive:true});
await writeFile(".worker-assets/index.html",html);
await Promise.all(files.map(name=>copyFile(name,".worker-assets/"+name)));
