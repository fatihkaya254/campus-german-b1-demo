import http from "node:http";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { homedir, networkInterfaces } from "node:os";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { syncAPI } from "./api.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dataDir = process.env.CAMPUS_DATA_DIR || join(homedir(),".campus-b1");
mkdirSync(dataDir,{recursive:true, mode:0o700});
const sqlite = new DatabaseSync(join(dataDir,"sinav.sqlite"));
sqlite.exec(readFileSync(new URL("./migrations/0001_profiles.sql",import.meta.url),"utf8"));
const db = {prepare(sql) {return {bind(...args) {
  const statement = sqlite.prepare(sql);
  return {first:()=>statement.get(...args),run:()=>({meta:statement.run(...args)})};
}}}};
const assets = new Set(["index.html","cevrimdisi.js","moduller.css","kelime-kitabi.webp","kelime-resimleri.webp",...readdirSync(join(root,"sesler")).filter(name=>name.endsWith(".mp3")).map(name=>"sesler/"+name),
  ...Array.from(readFileSync(join(root,"index.html"),"utf8").matchAll(/<script src="([^"]+)"/g),m=>m[1])]);
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".mp3":"audio/mpeg",".webp":"image/webp"};
const server=http.createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,"http://localhost");
    if (url.pathname==="/api/progress") {
      const options={method:req.method,headers:req.headers};
      if (!["GET","HEAD"].includes(req.method)) Object.assign(options,{body:req,duplex:"half"});
      const reply=await syncAPI(new Request(url,options),db);
      res.writeHead(reply.status,Object.fromEntries(reply.headers));res.end(await reply.text());return;
    }
    const asset=url.pathname.slice(1)||"index.html";
    if (!["GET","HEAD"].includes(req.method)||!assets.has(asset)||!existsSync(join(root,asset))) {res.writeHead(404);res.end();return;}
    res.writeHead(200,{"Content-Type":types[extname(asset)],"Cache-Control":"no-cache","Referrer-Policy":"no-referrer"});
    res.end(req.method==="HEAD"?undefined:readFileSync(join(root,asset)));
  } catch { if(!res.headersSent)res.writeHead(500);res.end(); }
});
server.listen(Number(process.env.PORT||8787),process.env.HOST||"0.0.0.0",()=>{
  console.log("Bilgisayar: http://localhost:"+server.address().port);
  for(const a of Object.values(networkInterfaces()).flat())if(!a.internal&&a.family==="IPv4")console.log("Aynı Wi-Fi: http://"+a.address+":"+server.address().port);
});
