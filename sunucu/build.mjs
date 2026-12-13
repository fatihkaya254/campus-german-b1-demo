import {mkdir,copyFile,readFile,writeFile,readdir} from "node:fs/promises";
const html=(await readFile("index.html","utf8")).replace(/<a href="unregelm_verben\.pdf".*?<\/a> · /,"");
const files=["moduller.css","cevrimdisi.js","kelime-kitabi.webp","kelime-resimleri.webp",...Array.from(html.matchAll(/<script src="([^"]+)"/g),m=>m[1]),...(await readdir("sesler")).filter(name=>name.endsWith(".mp3")).map(name=>"sesler/"+name)];
await mkdir(".worker-assets/sesler",{recursive:true});
await writeFile(".worker-assets/index.html",html);
await Promise.all(files.map(name=>copyFile(name,".worker-assets/"+name)));
