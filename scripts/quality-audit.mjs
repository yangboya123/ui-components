import { createServer } from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
const root=process.env.GITHUB_WORKSPACE||process.cwd();
const require=createRequire(path.join(process.env.PLAYWRIGHT_NODE_PATH,"package.json"));
const {chromium}=require("playwright"), axePath=require.resolve("axe-core/axe.min.js"), {PNG}=require("pngjs");
const allowed=new Set(["index.html","gallery.html","library.html","library-data.js","registry.html","react-preview.html","react-preview.js","react-preview.css","components.js","studio.js","component-craft.js"]);
const server=createServer(async(req,res)=>{
 let name=new URL(req.url,"http://localhost").pathname.slice(1)||"index.html";
 if(!allowed.has(name)){res.writeHead(404).end();return;}
 try{res.writeHead(200,{"content-type":name.endsWith(".js")?"text/javascript":name.endsWith(".css")?"text/css":"text/html; charset=utf-8"});res.end(await fs.readFile(path.join(root,name)));}catch(e){res.writeHead(500).end(String(e));}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port, out=path.join(root,"visual-audit");
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
const registry=JSON.parse(await fs.readFile(path.join(root,"registry.json"),"utf8"));
const mode=process.env.AUDIT_MODE||"all";
const report={react:[],html:[],screenshots:[],issues:[]};
const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:"reduce"});
try{
 await page.goto(base+"/");
 const rootCounts=await page.evaluate(()=>({families:components.length,designs:components.reduce((sum,c)=>sum+c.variants.length,0)}));
 if(rootCounts.families!==1353||rootCounts.designs!==3803||!(await page.locator("#grid .card").count()))throw Error("Root catalog missing entries");
 await page.frameLocator("#grid iframe").first().locator("body > div").waitFor();
 await page.waitForTimeout(350);
 await page.screenshot({path:path.join(out,"homepage.png"),fullPage:true});
 if(mode!=="html"){const photo=await page.screenshot({type:"jpeg",quality:65});console.log("PHOTO_BEGIN:homepage");for(const part of photo.toString("base64").match(/.{1,1600}/g))console.log(part);console.log("PHOTO_END:homepage");}
 // Audit every real React component with axe and capture separate desktop/mobile views.
 if(mode!=="html") for(const item of registry.items){
  await page.setViewportSize({width:960,height:680});
  await page.goto(base+"/react-preview.html?item="+item.name);
  await page.locator("[data-preview-ready='"+item.name+"']").waitFor();
  await page.addScriptTag({path:axePath});
  const violations=await page.evaluate(async()=> (await window.axe.run("#root",{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary,html:n.html}))})));
  await page.screenshot({path:path.join(out,"react-"+item.name+"-desktop.png"),fullPage:true,animations:"disabled"});
  await page.setViewportSize({width:390,height:844});
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  await page.screenshot({path:path.join(out,"react-"+item.name+"-mobile.png"),fullPage:true,animations:"disabled"});
  report.react.push({name:item.name,violations,overflow});
  if(violations.length||overflow){report.issues.push({name:item.name,violations,overflow});console.log("REACT_ISSUE "+JSON.stringify({name:item.name,violations,overflow}));}
 }
 if(mode!=="html"){
  await page.setViewportSize({width:1680,height:Math.ceil(registry.items.length/7)*215+10});await page.goto(base+"/library.html");
  await page.evaluate(items=>{const sheet=document.createElement("div");sheet.id="react-sheet";sheet.style.cssText="position:fixed;inset:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-auto-rows:210px;gap:5px;padding:5px;z-index:99999;background:#ddd";for(const item of items){const cell=document.createElement("div");cell.style.cssText="background:#fff;display:flex;flex-direction:column;min-width:0;overflow:hidden";const label=document.createElement("div");label.textContent=item.title;label.style.cssText="padding:5px;font:12px system-ui";const frame=document.createElement("iframe");frame.src="react-preview.html?item="+item.name+"&embed=1&compact=1";frame.style.cssText="width:100%;border:0;flex:1;min-height:0";cell.append(label,frame);sheet.append(cell);}document.body.append(sheet);},registry.items);await page.waitForTimeout(1000);const photo=await page.locator("#react-sheet").screenshot({type:"jpeg",quality:60,animations:"disabled"});await fs.writeFile(path.join(out,"react-contact-sheet.jpg"),photo);console.log("PHOTO_BEGIN:react");for(const part of photo.toString("base64").match(/.{1,1600}/g))console.log(part);console.log("PHOTO_END:react");
  await page.setViewportSize({width:1280,height:960});
  await page.evaluate(()=>{const old=document.querySelector("#react-sheet");old?.remove();const sheet=document.createElement("div");sheet.id="advanced-sheet";sheet.style.cssText="position:fixed;inset:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:8px;padding:8px;z-index:99999;background:#ced5d8";for(const name of ["model-switchboard","signal-explorer","agent-flow","context-deck"]){const cell=document.createElement("div");cell.style.cssText="border-radius:16px;overflow:hidden;display:grid;background:"+(name==="context-deck"?"#e7ede4":"#192022");const frame=document.createElement("iframe");frame.src="react-preview.html?item="+name+"&embed=1&compact=1&surface="+(name==="context-deck"?"light":"dark");frame.style.cssText="width:100%;height:100%;border:0";cell.append(frame);sheet.append(cell);}document.body.append(sheet);});await page.waitForTimeout(900);
  const advanced=await page.locator("#advanced-sheet").screenshot({type:"jpeg",quality:70,animations:"disabled"});await fs.writeFile(path.join(out,"advanced-contact-sheet.jpg"),advanced);console.log("PHOTO_BEGIN:advanced");for(const part of advanced.toString("base64").match(/.{1,1600}/g))console.log(part);console.log("PHOTO_END:advanced");
 }
 // Independently inspect the exported Featured source, not just the scaled gallery frames.
 if(mode!=="react"){
   await page.goto(base+"/?collection=showcase",{waitUntil:"load"});
   const editions=await page.evaluate(()=>components.filter(c=>c.variants.some(v=>v.showcase)).map(c=>{state(c).variant=c.variants.findIndex(v=>v.showcase);state(c).color="";const normal=documentCode(c);state(c).color="#feeab2";const light=documentCode(c);state(c).color="";return {name:c.name,normal,light}}));
   const review=await browser.newPage({viewport:{width:390,height:700},reducedMotion:"reduce"});
   report.featured=[];
   for(const edition of editions)for(const theme of ["normal","light"]){
     await review.setContent(edition[theme],{waitUntil:"load"});
     await review.addScriptTag({path:axePath});
     const violations=await review.evaluate(async()=> (await window.axe.run("[data-showcase]",{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})));
     const overflow=await review.evaluate(()=>{const el=document.querySelector("[data-showcase]");return !el||el.scrollWidth>el.clientWidth+1||document.documentElement.scrollWidth>innerWidth+1});
     const result={name:edition.name,theme,violations,overflow};report.featured.push(result);
     if(violations.length||overflow){report.issues.push(result);console.log("FEATURED_ISSUE "+JSON.stringify(result))}
     if(theme==="normal")await review.locator("[data-showcase]").screenshot({path:path.join(out,"featured-"+edition.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".png"),animations:"disabled"});
   }
   await review.close();
   await page.setViewportSize({width:1440,height:1100});
   await page.goto(base+"/?collection=showcase",{waitUntil:"load"});
   await page.frameLocator("#grid iframe").first().locator("[data-showcase]").waitFor();
   await page.waitForTimeout(400);
   const featured=await page.locator("#grid").screenshot({type:"jpeg",quality:70,animations:"disabled"});
   await fs.writeFile(path.join(out,"featured-contact-sheet.jpg"),featured);
   console.log("PHOTO_BEGIN:featured");for(const part of featured.toString("base64").match(/.{1,1600}/g))console.log(part);console.log("PHOTO_END:featured");
   console.log("FEATURED_QUALITY "+JSON.stringify({editions:editions.length,checks:report.featured.length,issues:report.featured.filter(r=>r.violations.length||r.overflow).length}));
   if(editions.length!==10||report.featured.length!==20)throw Error("Featured quality audit incomplete");
 }
 // Render and screenshot every HTML design in actual compact previews.
 if(mode!=="react"){
 await page.setViewportSize({width:1800,height:1000});
 await page.goto(base+"/gallery.html",{waitUntil:"load"});
 const designs=await page.evaluate(()=>components.flatMap((c,i)=>c.variants.map((v,j)=>({i,j,name:c.name,variant:v.name}))));
 for(let offset=0;offset<designs.length;offset+=24){
   const batch=designs.slice(offset,offset+24);
   const results=await page.evaluate(async batch=>{
     document.querySelector("#visual-sheet")?.remove();const sheet=document.createElement("div");sheet.id="visual-sheet";sheet.style.cssText="position:fixed;inset:0;background:#f2f3f3;z-index:99999;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:240px;gap:4px;padding:4px;";
     const frames=batch.map(d=>{const family=components[d.i];state(family).variant=d.j;state(family).color="";const cell=document.createElement("div");cell.style.cssText="background:white;min-width:0;overflow:hidden;border:1px solid #ddd;display:flex;flex-direction:column";
      const label=document.createElement("div");label.textContent=d.name+" · "+d.variant;label.style.cssText="font:11px system-ui;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;padding:4px";const frame=document.createElement("iframe");frame.title=d.name;frame.style.cssText="flex:1;width:100%;min-height:0;border:0;display:block;";cell.append(label,frame);sheet.append(cell);
      let finish;const loaded=new Promise(r=>finish=r);let t=setTimeout(()=>finish(false),10000);frame.onload=()=>{clearTimeout(t);finish(true)};preview(family,frame,"snippet");frame.setAttribute("sandbox","allow-scripts allow-forms allow-same-origin");return {d,frame,loaded};
     });document.body.append(sheet);await Promise.all(frames.map(f=>f.loaded));await new Promise(r=>setTimeout(r,200));
     return frames.map(({d,frame})=>{try{const doc=frame.contentDocument,stage=doc?.querySelector("body > div"),bounds=stage?.getBoundingClientRect();return {...d,rendered:!!bounds&&bounds.width>0&&bounds.height>0,fit:!!bounds&&bounds.left>=-2&&bounds.right<=frame.clientWidth+2&&bounds.top>=-2&&bounds.bottom<=frame.clientHeight+2};}catch(e){return {...d,rendered:false,fit:false,error:String(e)}}});
   },batch);
   const png=await page.locator("#visual-sheet").screenshot({animations:"disabled",timeout:30000});
   // Pixel data is checked per preview crop; blank uniform frames are flagged independently of DOM.
   const img=PNG.sync.read(png);
   const boxes=await page.locator("#visual-sheet iframe").evaluateAll(frames=>frames.map(f=>{const b=f.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height}}));
   results.forEach((r,i)=>{const b=boxes[i],colors=new Set();for(let y=Math.floor(b.y+5);y<b.y+b.h-5;y+=5)for(let x=Math.floor(b.x+5);x<b.x+b.w-5;x+=5){if(x<0||y<0||x>=img.width||y>=img.height)continue;const p=(y*img.width+x)*4;colors.add((img.data[p]>>3)+","+(img.data[p+1]>>3)+","+(img.data[p+2]>>3));}r.colorBuckets=colors.size;r.painted=colors.size>1;});
   await fs.writeFile(path.join(out,"html-"+String(offset/24+1).padStart(3,"0")+".png"),png);
   report.html.push(...results);
   const issues=results.filter(r=>!r.rendered||!r.fit||!r.painted);
   report.issues.push(...issues);
   console.log("VISUAL "+Math.min(offset+24,designs.length)+"/"+designs.length+" issues="+issues.length+(issues.length?" "+JSON.stringify(issues):""));
 }
 }
 await fs.writeFile(path.join(out,"report.json"),JSON.stringify(report,null,2));
 console.log("QUALITY_RESULT "+JSON.stringify({react:report.react.length,html:report.html.length,reactIssues:report.react.filter(r=>r.violations.length||r.overflow).length,htmlIssues:report.html.filter(r=>!r.rendered||!r.fit||!r.painted).length}));
 if((mode!=="html"&&report.react.length!==registry.items.length)||(mode!=="react"&&report.html.length!==3803)||report.issues.length)process.exitCode=1;
} finally { await browser.close();await new Promise(r=>server.close(r));}
