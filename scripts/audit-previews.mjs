import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import process from "node:process";

const root = process.env.GITHUB_WORKSPACE || process.cwd();
const nodeModules = process.env.PLAYWRIGHT_NODE_PATH;
if (!nodeModules) throw new Error("Set PLAYWRIGHT_NODE_PATH to the directory containing Playwright");
const require = createRequire(path.join(nodeModules, "package.json"));
const { chromium } = require("playwright");
const files = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/gallery.html", "gallery.html"],
  ["/registry.html", "registry.html"],
  ["/library.html", "library.html"],
  ["/library-data.js", "library-data.js"],
  ["/react-preview.html", "react-preview.html"],
  ["/react-preview.js", "react-preview.js"],
  ["/react-preview.css", "react-preview.css"],
  ["/components.js", "components.js"],
  ["/studio.js", "studio.js"],
  ["/component-craft.js", "component-craft.js"],
]);

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
  if (pathname === "/registry-smoke" || pathname === "/registry-styled") {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end("<!doctype html><html><head><meta name='viewport' content='width=device-width, initial-scale=1'>"+(pathname === "/registry-styled"?"<link rel='stylesheet' href='/registry-smoke.css'>":"")+"</head><body><div id='root'></div><script src='/registry-smoke.js'></script></body></html>");
    return;
  }
  if (pathname === "/registry-smoke.css") {
    response.writeHead(200,{"content-type":"text/css; charset=utf-8"});
    response.end(await readFile(path.join(nodeModules,"registry-smoke.css")));
    return;
  }
  if (pathname === "/registry-smoke.js") {
    try {
      response.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" });
      response.end(await readFile(path.join(nodeModules, "registry-smoke.js")));
    } catch (error) {
      response.writeHead(500).end(String(error));
    }
    return;
  }
  const filename = files.get(pathname);
  if (!filename) {
    response.writeHead(404).end("Not found");
    return;
  }
  try {
    response.writeHead(200, {
      "content-type": filename.endsWith(".js") ? "text/javascript; charset=utf-8" : filename.endsWith(".css") ? "text/css; charset=utf-8" : "text/html; charset=utf-8",
      "cache-control": "no-store",
    });
    response.end(await readFile(path.join(root, filename)));
  } catch (error) {
    response.writeHead(500).end(String(error));
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
const origin = `http://127.0.0.1:${address.port}`;
let browser;
const findings = [];
try {
  browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const page = await browser.newPage({ viewport: { width: 720, height: 520 } });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.setDefaultTimeout(30_000);
  await page.goto(origin+"/gallery.html", { waitUntil: "load" });
  const totals = await page.evaluate(() => ({
    families: components.length,
    variants: components.reduce((sum, item) => sum + item.variants.length, 0),
    studioLoaded: typeof studio !== "undefined",
    studioRecipes: typeof studio !== "undefined" ? studio.recipes.length : 0,
  }));
  if (totals.families !== 1353 || totals.variants !== 3803) {
    throw new Error(`Browser loaded ${JSON.stringify(totals)}; expected 1353 / 3803. Page errors: ${pageErrors.join(" | ")}`);
  }

  const appSmoke = await page.evaluate(async () => {
    const must = (condition, message) => { if (!condition) throw new Error(message); };
    must(document.querySelector("#grid .card"), "Catalog did not render a component card");
    must(!document.querySelector("#grid .preview-wrap .favorite"), "Favorite overlay obstructs component preview");
    document.querySelector("#allTab").click();
    must(document.querySelector("#allTab").classList.contains("active"), "All catalog tab did not activate");
    const firstCard = document.querySelector("#grid .card");
    const title = firstCard?.querySelector("h3")?.textContent?.trim();
    must(title, "First catalog card has no title");
    const search = document.querySelector("#search");
    search.value = title;
    search.dispatchEvent(new Event("input", { bubbles: true }));
    must(document.querySelectorAll("#grid .card").length > 0, "Search hides its matching component");
    search.value = "";
    search.dispatchEvent(new Event("input", { bubbles: true }));
    const favorite = document.querySelector("#grid .favorite");
    favorite.click();
    must(document.querySelector("#grid .favorite")?.getAttribute("aria-pressed") === "true", "Favorite button did not update aria-pressed");
    document.querySelector("#favorites").click();
    must(document.querySelectorAll("#grid .card").length > 0, "Favorites view hides the saved component");
    document.querySelector("#favorites").click();
    const detail = document.querySelector("#grid .actions button");
    detail.click();
    const dialog = document.querySelector("#dialog");
    must(dialog.open, "Details dialog did not open");
    must(document.querySelector("#detailCode").textContent.trim().length > 20, "Detail code panel is empty");
    document.querySelector("#documentMode").click();
    must(document.querySelector("#documentMode").classList.contains("active"), "Document code mode did not activate");
    document.querySelector("#snippetMode").click();
    must(document.querySelector("#snippetMode").classList.contains("active"), "Snippet code mode did not activate");
    document.querySelector("#close").click();
    must(!dialog.open, "Details dialog did not close");
    document.querySelector("#theme").click();
    must(document.body.classList.contains("dark"), "Theme toggle did not switch to dark mode");
    document.querySelector("#theme").click();
    must(!document.body.classList.contains("dark"), "Theme toggle did not switch back");
    const language = document.documentElement.lang;
    document.querySelector("#language").click();
    must(document.documentElement.lang !== language, "Language toggle did not change document language");
    document.querySelector("#language").click();
    return { title };
  });
  console.log(`App smoke checks passed: catalog, search, favorites, details/code modes, theme, and language (${appSmoke.title}).`);
  // Prevent navigation clicks, favorites, detail close and page changes from
  // resetting the user's desktop or mobile scroll position.
  const scrollPage=await browser.newPage({viewport:{width:1280,height:540}});
  await scrollPage.goto(origin+"/index.html",{waitUntil:"load"});
  const foundationLink=scrollPage.locator('#nav button[data-category="Actions"]');
  await foundationLink.scrollIntoViewIfNeeded();
  const sidebarBefore=await scrollPage.locator("aside").evaluate(el=>el.scrollTop);
  if(sidebarBefore<50)throw Error("Scroll regression test did not reach the desktop sidebar bottom");
  await foundationLink.evaluate(el=>window.__originalFoundationButton=el);
  await foundationLink.click();
  const found=await scrollPage.evaluate(()=>({names:catalogFamilies.filter(c=>catalogCategory(c)==="Actions").map(c=>c.name),scrollTop:document.querySelector("aside").scrollTop,same:document.querySelector('#nav button[data-category="Actions"]')===window.__originalFoundationButton}));
  const expectedFoundation=["Button","Button group","Split button","Icon toolbar","Loading button","Copy button","Segmented control","Quantity control","Vote buttons","Follow button","Social login","Add to cart","Upload actions","Bulk actions","Media controls","Button with shortcut","Button with counter","Hold to confirm","Undo action","Danger zone","Circular icon button","Pill filters"];
  if(!expectedFoundation.every(name=>found.names.includes(name)))throw Error("Missing distinct basic button patterns: "+expectedFoundation.filter(name=>!found.names.includes(name)).join(", "));
  if(found.names.length<18||!found.same||Math.abs(found.scrollTop-sidebarBefore)>2)throw Error("Basic buttons or sidebar scroll regression: "+JSON.stringify(found));
  if(await scrollPage.locator("#grid .card").count()!==Math.min(found.names.length,24))throw Error("Basic buttons are not visible as independent cards");
  const detailButton=scrollPage.locator("#grid .actions button").nth(20);
  await detailButton.scrollIntoViewIfNeeded();
  const beforeDetail=await scrollPage.evaluate(()=>window.scrollY);
  if(beforeDetail<100)throw Error("Detail scroll regression test did not reach a deep card");
  await detailButton.click();
  await scrollPage.locator("#close").click();
  await scrollPage.waitForFunction(()=>active===null&&detailReturn===null);
  await scrollPage.waitForFunction(y=>Math.abs(window.scrollY-y)<3,beforeDetail);
  if(await scrollPage.locator("aside").evaluate((el,y)=>Math.abs(el.scrollTop-y)>2,sidebarBefore))throw Error("Detail close moved the sidebar");

  const grouping=await scrollPage.evaluate(()=>{
    const all=catalogFamilies.flatMap(groupMembers);
    return {families:catalogFamilies.length,templates:all.length,unique:new Set(all.map(c=>c.name)).size,styles:catalogFamilies.reduce((sum,c)=>sum+designsIn(c),0),buttonSources:groupMembers(sourceByName.get("Button")).map(c=>c.name)};
  });
  if(grouping.families!==619||grouping.templates!==1353||grouping.unique!==1353||grouping.styles!==3803)throw Error("Grouped catalog lost source templates or styles: "+JSON.stringify(grouping));
  for(const n of ["Primary button","Ink button","Outline button","Ghost button","Soft tint button"])if(!grouping.buttonSources.includes(n))throw Error("Basic button visual duplicate not merged: "+n);
  // Old style aliases still find the same family, and switching a series changes both live preview and copied source.
  await scrollPage.locator("#allTab").evaluate(el=>el.click());
  await scrollPage.locator("#search").fill("Primary button");
  const buttonFamily=scrollPage.locator('#grid [data-family="Button"]');
  if(await buttonFamily.count()!==1)throw Error("Primary button alias did not resolve to one family");
  await buttonFamily.locator(".actions button").first().click();
  const series=scrollPage.locator('#detailControls select[aria-label="样式系列"]');
  await series.selectOption("Ghost button");
  if(!(await scrollPage.evaluate(()=>active.name==="Ghost button"&&document.querySelector("#detailCode").textContent===code(active))))throw Error("Style series source is not in sync");
  await scrollPage.locator("#close").click();
  await scrollPage.waitForFunction(()=>active===null);
  if(await buttonFamily.locator("iframe").getAttribute("title")!=="Ghost button")throw Error("Selected family source not retained after close");
  await scrollPage.locator("#search").fill("");
  console.log("Deduplication verified: "+grouping.families+" families / "+grouping.templates+" source templates / "+grouping.styles+" styles, with working style selection.");
  // Both pagination directions should reveal the catalog title, never the hero.
  await scrollPage.locator("#allTab").evaluate(el=>el.click());
  await scrollPage.locator("#next").evaluate(el=>el.click());
  await scrollPage.waitForFunction(()=>window.scrollY>0&&Math.abs(document.querySelector("#catalog").getBoundingClientRect().top-80)<4);
  if(!(await scrollPage.locator("#page").textContent()).startsWith("2 /"))throw Error("Next page did not update");
  await scrollPage.locator("#prev").evaluate(el=>el.click());
  await scrollPage.waitForFunction(()=>window.scrollY>0&&Math.abs(document.querySelector("#catalog").getBoundingClientRect().top-80)<4);
  await scrollPage.setViewportSize({width:390,height:844});
  await scrollPage.goto(origin+"/index.html",{waitUntil:"load"});
  await foundationLink.scrollIntoViewIfNeeded();
  const mobileBefore=await scrollPage.locator("#nav").evaluate(el=>el.scrollLeft);
  if(mobileBefore<50)throw Error("Scroll regression test did not reach mobile navigation");
  await foundationLink.click();
  if(await scrollPage.locator("#nav").evaluate((el,x)=>Math.abs(el.scrollLeft-x)>2,mobileBefore))throw Error("Mobile category click reset horizontal scroll");
  console.log("Scroll and foundation button regressions passed: "+found.names.length+" independent button families, persistent desktop/mobile navigation, detail close, pagination.");
  await scrollPage.close();

  // Every redesigned edition is rendered as its own standalone source and exercised in a browser.
  const refinedPage=await browser.newPage({viewport:{width:1024,height:700}});
  const refinedErrors=[];refinedPage.on("pageerror",e=>refinedErrors.push(e.message));
  await refinedPage.goto(origin+"/index.html",{waitUntil:"load"});
  const refinedNames=["Button","Split button","Loading button","Icon toolbar","Hold to confirm","Labelled field","Combobox","Switch","Checkbox group","Radio cards","Tag input","Date range","File drop zone","Tabs","Pagination","Dropdown menu","Modal dialog","Toast","Dataset table","Metric card","Featured plan","Empty state","Progress","Thinking orb","Beam border","Search field","Copy button","Calendar","Kanban","File explorer","Activity feed","Filter bar","Consent preferences","Member card","Stepper navigation","Popover","Skeleton","Password input","Slider","Before / after","Accordion","Breadcrumbs","Avatar group","Notification center","Command palette","Paper receipt","Upload progress","Heat matrix","Multi line chart","Streaming reply","Diff viewer","Log viewer","Canvas comment pins","Gantt timeline","Device sessions","Suggestion review","Responsive preview bar","Slash command editor","Plan compare"];
  const frame=refinedPage.frameLocator("#refined-check");
  const mustText=async (selector,value)=>{await frame.locator(selector).filter({hasText:value}).waitFor({state:"visible"})};
  for(const component of refinedNames){
    await refinedPage.evaluate(name=>{
      const c=sourceByName.get(name),i=c.variants.findIndex(v=>v.refined);
      if(i<0)throw Error("Refined source missing for "+name);
      state(c).variant=i;state(c).color="";
      if(code(c).includes("data-ui-demo-feedback"))throw Error("Refined code uses generic fake feedback");
      let f=document.getElementById("refined-check");if(!f){f=document.createElement("iframe");f.id="refined-check";f.style.cssText="position:fixed;z-index:99999;top:80px;left:20px;width:530px;height:490px;border:0;background:white";document.body.append(f)}
      preview(c,f,"snippet");
    },component);
    await frame.locator('[data-refined="'+component+'"]').waitFor({state:"visible"});
    if(component==="Button"){await frame.getByLabel("Project name").fill("New project");await frame.locator("[data-save]").click();await mustText("output","Saved")}
    if(component==="Split button"){await frame.getByRole("button",{name:"Choose export format"}).click();await frame.getByRole("menuitem",{name:/JSON/}).click();await frame.locator("[data-export]").click();await mustText("output","JSON selected")}
    if(component==="Loading button"){await frame.locator("[data-run]").click();await frame.locator("[data-cancel]").click();await mustText("[data-badge]","Cancelled")}
    if(component==="Icon toolbar"){await frame.locator("[data-format=bold]").click();if(await frame.locator("[data-format=bold]").getAttribute("aria-pressed")!=="true")throw Error("Formatting did not apply")}
    if(component==="Hold to confirm"){await frame.locator("[data-alternative]").click();await frame.locator("[data-yes]").click();await mustText("output","Confirmed")}
    if(component==="Labelled field"){await frame.locator("input").fill("!");await frame.getByRole("button",{name:"Continue"}).click();if(await frame.locator("input").getAttribute("aria-invalid")!=="true")throw Error("Validation did not update")}
    if(component==="Combobox"){await frame.getByRole("combobox").fill("design");await frame.getByRole("option",{name:/Design Systems/}).click();await mustText("output","Design Systems")}
    if(component==="Switch"){await frame.getByRole("switch",{name:"Weekly digest"}).click();await mustText("output","3 preferences enabled")}
    if(component==="Checkbox group"){await frame.locator("[data-all]").check();await mustText("output","3 selected")}
    if(component==="Radio cards"){await frame.locator('input[value="Team"]').check();await mustText("output","Team selected")}
    if(component==="Tag input"){await frame.locator("input").fill("testing");await frame.locator("input").press("Enter");await mustText(".chips","testing")}
    if(component==="Date range"){await frame.getByRole("button",{name:"Last 7 days"}).click();await mustText("output","7 days selected")}
    if(component==="File drop zone"){await frame.locator("input[type=file]").setInputFiles({name:"test.txt",mimeType:"text/plain",buffer:Buffer.from("hello")});await mustText(".files","test.txt")}
    if(component==="Tabs"){await frame.getByRole("tab",{name:/Activity/}).click();await frame.getByText("Recent activity",{exact:true}).waitFor({state:"visible"})}
    if(component==="Pagination"){await frame.locator("[data-next]").click();await mustText("output","4–6 of 9")}
    if(component==="Dropdown menu"){await frame.getByRole("button",{name:"Document actions"}).click();await frame.getByRole("menuitem",{name:/Rename/}).click();await mustText("output","Rename selected")}
    if(component==="Modal dialog"){await frame.locator("[data-open]").click();await frame.locator("[data-name-input]").fill("New workspace");await frame.getByRole("button",{name:"Save",exact:true}).click();await mustText("[data-name]","New workspace")}
    if(component==="Toast"){await frame.locator("[data-archive]").click();await frame.locator("[data-undo]").click();await mustText("output","Draft restored")}
    if(component==="Dataset table"){await frame.getByLabel("Search invoices").fill("Orbit");await mustText("output","1 of 4 invoices");await mustText("tbody","Orbit Studio")}
    if(component==="Metric card"){await frame.locator("[data-period='90']").click();await mustText(".metric","$92,310")}
    if(component==="Featured plan"){await frame.locator("[data-cycle=annual]").click();await mustText(".price","$23.20")}
    if(component==="Empty state"){await frame.locator("[data-create]").click();await mustText("output","Draft created")}
    if(component==="Progress"){await frame.locator("input").nth(1).check();await mustText("output","2 of 3 complete")}
    if(component==="Thinking orb"){await frame.locator("button[data-mode=done]").click();await mustText("output","Ready")}
    if(component==="Beam border"){await frame.locator("[data-sync]").click();await mustText("[data-state]","Paused")}
    if(component==="Search field"){await frame.getByLabel("Search documentation").fill("theme");await mustText("output","1 matching pages")}
    if(component==="Copy button"){await frame.locator("[data-copy]").click();await frame.locator("output").filter({hasText:/Command copied|Command selected/}).waitFor({state:"visible"})}
    if(component==="Calendar"){await frame.locator("[data-next]").click();await frame.locator(".calendar button").first().click();if((await frame.locator("output").textContent())==="Choose a date")throw Error("Calendar date not selected")}
    if(component==="Kanban"){await frame.getByRole("button",{name:"Move Search UI to In progress"}).click();await mustText("output","Search UI moved to In progress")}
    if(component==="File explorer"){await frame.locator('[data-file="README.md"]').click();await mustText("output","README.md")}
    if(component==="Activity feed"){await frame.locator("[data-read]").click();await mustText("output","0 unread updates")}
    if(component==="Filter bar"){await frame.locator("[data-status]").selectOption("Active");await mustText("output","2 projects")}
    if(component==="Consent preferences"){await frame.locator("[data-option=analytics]").check();await frame.locator("[data-save]").click();await frame.locator("output").filter({hasText:/Preferences saved locally|Choices confirmed/}).waitFor({state:"visible"})}
    if(component==="Member card"){await frame.getByLabel("Workspace role").selectOption("Admin");await frame.locator("[data-save]").click();await mustText("output","Admin saved")}
    if(component==="Stepper navigation"){await frame.locator("[data-step='0'] input").fill("Alex");await frame.locator("[data-next]").click();await frame.locator("[data-step='1'] input").fill("Studio");await frame.locator("[data-next]").click();await frame.locator("[data-next]").click();await mustText("output","Setup complete");await frame.locator("[data-prev]").click();if(await frame.locator("[data-next]").isDisabled())throw Error("Stepper could not resume after completion")}
    if(component==="Popover"){await frame.locator("[data-trigger]").click();await frame.locator("[data-opt='Compact rows']").check();await frame.locator("[data-done]").click();await mustText("output","Compact rows")}
    if(component==="Skeleton"){await mustText("output","Report loaded")}
    if(component==="Password input"){await frame.getByLabel("New password").fill("StrongPass2026!");await mustText("output","All requirements met");await frame.locator("[data-show]").click();if(await frame.getByLabel("New password").getAttribute("type")!=="text")throw Error("Password reveal failed")}
    if(component==="Slider"){await frame.locator("[data-reset]").click();await mustText("output","0.0 EV");await frame.locator("[data-inc]").click();await mustText("output","+0.1 EV")}
    if(component==="Before / after"){await frame.locator("[data-new]").click();await mustText("output","0% before");await frame.getByLabel("Split position").focus();await frame.getByLabel("Split position").press("ArrowRight");await mustText("output","1% before")}
    if(component==="Accordion"){await frame.locator("summary").nth(1).click();if(!await frame.locator("details").nth(1).evaluate(e=>e.open)||await frame.locator("details").nth(0).evaluate(e=>e.open))throw Error("Accordion did not enforce single answer")}
    if(component==="Breadcrumbs"){await frame.locator("[data-level='2']").click();await mustText("output","Home / Studio / Projects");if(await frame.locator("[data-level='2']").getAttribute("aria-current")!=="page")throw Error("Breadcrumb current item failed")}
    if(component==="Avatar group"){await frame.locator("[data-member='3']").click();await mustText("[data-person]","Mia Reed");await mustText("output","Away")}
    if(component==="Notification center"){await frame.locator("[data-filter='unread']").click();await frame.locator("[data-mark]").click();await mustText("output","0 unread updates");if(await frame.locator(".notice:visible").count())throw Error("Read items not hidden")}
    if(component==="Command palette"){await frame.getByLabel("Find an action").fill("export");await mustText("output","1 commands available");await frame.getByLabel("Find an action").press("Enter");await mustText("output","Selected: Export report")}
    if(component==="Paper receipt"){const download=refinedPage.waitForEvent("download");await frame.locator("[data-download]").click();const file=await download;if(file.suggestedFilename()!=="sample-receipt-ST-2094.txt")throw Error("Receipt filename invalid");await mustText("output","Receipt prepared for download")}
    if(component==="Upload progress"){await frame.locator("[data-toggle]").click();await mustText("output","Transferring");await frame.locator("[data-toggle]").click();await mustText("output","Paused");await frame.locator("[data-cancel]").click();await mustText("output","Cancelled")}
    if(component==="Heat matrix"){await frame.getByLabel("Reporting week").selectOption("1");await frame.locator("[data-index='0']").click();await mustText("output","Monday 09:00 — 1 incidents")}
    if(component==="Multi line chart"){await frame.locator("[data-range='1']").click();await mustText("output","7d peak: 94 ms");await mustText("[data-current]","58 ms")}
    if(["Streaming reply","Diff viewer","Log viewer","Canvas comment pins","Gantt timeline","Device sessions","Suggestion review","Responsive preview bar","Slash command editor","Plan compare"].includes(component)){await frame.locator("[data-refined]").evaluate(el=>el.addEventListener("ui-components:action",e=>el.dataset.lastAction=JSON.stringify(e.detail)));}
    if(component==="Streaming reply"){await frame.locator("[data-run]").click();await frame.locator("[data-pause]").click();await mustText("[data-state]","Paused");await frame.locator("[data-cite]").click();await mustText("[data-proof]","Customer interviews");const event=JSON.parse(await frame.locator("[data-refined]").getAttribute("data-last-action")||"null");if(event?.component!==component||!event.action)throw Error("Missing action event: "+component)}
    if(component==="Diff viewer"){await frame.locator("[data-accept]").click();await mustText("output","Patch accepted");await frame.locator("[data-undo]").click();await frame.locator("[data-reject]").click();await mustText("output","Patch rejected");const event=JSON.parse(await frame.locator("[data-refined]").getAttribute("data-last-action")||"null");if(event?.component!==component||!event.action)throw Error("Missing action event: "+component)}
    if(component==="Log viewer"){await frame.locator("[data-level-select]").selectOption("ERROR");await mustText("output","1 matching events");await frame.locator("[data-find]").fill("missing");await mustText("output","0 matching events");const event=JSON.parse(await frame.locator("[data-refined]").getAttribute("data-last-action")||"null");if(event?.component!==component||!event.action)throw Error("Missing action event: "+component)}
    if(component==="Canvas comment pins"){await frame.locator("[data-pin='1']").click();await mustText("[data-author]","Noah");await frame.locator("[data-resolve]").click();await mustText("[data-count]","1 open");const event=JSON.parse(await frame.locator("[data-refined]").getAttribute("data-last-action")||"null");if(event?.component!==component||!event.action)throw Error("Missing action event: "+component)}
    if(component==="Gantt timeline"){await frame.locator("[data-task='Design']").click();await frame.locator("[data-complete]").click();await mustText("[data-selected]","Design · complete");await mustText("output","1 of 3 complete");const event=JSON.parse(await frame.locator("[data-refined]").getAttribute("data-last-action")||"null");if(event?.component!==component||!event.action)throw Error("Missing action event: "+component)}
    if(component==="Device sessions"){await frame.locator("[data-revoke]").click();await frame.locator("[data-no]").click();await frame.locator("[data-revoke]").click();await frame.locator("[data-yes]").click();await mustText("[data-count]","1 device");const event=JSON.parse(await frame.locator("[data-refined]").getAttribute("data-last-action")||"null");if(event?.component!==component||!event.action)throw Error("Missing action event: "+component)}
    if(component==="Suggestion review"){await frame.locator("[data-accept]").click();await frame.locator("[data-reject]").click();await mustText("[data-paper]","clear decision");await frame.locator("[data-undo]").click();await mustText("[data-number]","2 of 2");const event=JSON.parse(await frame.locator("[data-refined]").getAttribute("data-last-action")||"null");if(event?.component!==component||!event.action)throw Error("Missing action event: "+component)}
    if(component==="Responsive preview bar"){await frame.locator("button[data-size='phone']").click();await mustText("[data-width]","390 px");if(await frame.locator("[data-device]").getAttribute("data-size")!=="phone")throw Error("Viewport layout stale");const event=JSON.parse(await frame.locator("[data-refined]").getAttribute("data-last-action")||"null");if(event?.component!==component||!event.action)throw Error("Missing action event: "+component)}
    if(component==="Slash command editor"){await frame.locator("[data-editor]").fill("/");await frame.locator("[data-block='task']").click();if(await frame.locator("[data-editor]").inputValue()!=="- [ ] Task")throw Error("Text not inserted");const event=JSON.parse(await frame.locator("[data-refined]").getAttribute("data-last-action")||"null");if(event?.component!==component||!event.action)throw Error("Missing action event: "+component)}
    if(component==="Plan compare"){await frame.locator("[data-period='annual']").click();await mustText("[data-total-pro]","$240/yr");await frame.locator("[data-plan='Pro']").click();await mustText("output","Pro selected · annual");const event=JSON.parse(await frame.locator("[data-refined]").getAttribute("data-last-action")||"null");if(event?.component!==component||!event.action)throw Error("Missing action event: "+component)}

  }
  if(refinedErrors.length)throw Error("Refined component runtime errors: "+refinedErrors.join(" | "));
  console.log("All "+refinedNames.length+" redesigned editions passed standalone rendering and genuine interaction checks.");
  const importedChecks=[
    ["Cron builder",".cg-n22-cron",async()=>{await frame.locator("[data-f=w]").click();await mustText("#exp","0 9 * * 1")}],
    ["Domain verification",".cg-n22-domain",async()=>{await frame.locator(".go").click();await mustText("#st5","模拟通过")}],
    ["API playground",".cg-n22-playground",async()=>{await frame.locator("select").selectOption("POST");await frame.locator(".go2").click();await mustText("#out",'"created": true')}],
    ["Poll creator",".cg-n23-poll",async()=>{const before=await frame.locator(".opt2").count();await frame.locator(".add2").click();if(await frame.locator(".opt2").count()!==before+1)throw Error("Poll option did not insert")}],
    ["Code editor",".cg-p32-cd",async()=>{await frame.locator('[data-f="registry.json"]').click();await mustText("#cdb","ui-components");await frame.locator("#cdrun").click();await mustText("#cdo","模拟构建完成");await frame.locator("#cdcp").click();await frame.locator("#cdo").filter({hasText:/已复制源码|已选中源码/}).waitFor({state:"visible"});await frame.locator('[data-f="useTheme.ts"]').click();await mustText("#cdb","useTheme")}]
  ];
  for(const [name,selector,check] of importedChecks){
    await refinedPage.evaluate(([name,selector])=>{
      const c=sourceByName.get(name);
      const i=c.variants.findIndex(v=>!v.refined&&v.code.includes(selector.slice(1)));
      if(i<0)throw Error("Imported source missing for "+name);
      state(c).variant=i;state(c).color="";
      preview(c,document.getElementById("refined-check"),"snippet");
    },[name,selector]);
    await frame.locator(selector).waitFor({state:"visible"});
    await check();
  }
  if(refinedErrors.length)throw Error("Imported component runtime errors: "+refinedErrors.join(" | "));
  console.log("Imported Cron, domain, API, poll and code editor interactions passed.");
  await refinedPage.goto(origin+"/?collection=showcase",{waitUntil:"load"});if(await refinedPage.locator("#styleFilter").inputValue()!=="Featured")throw Error("Featured route not selected");if(await refinedPage.locator("#grid .card").count()!==10)throw Error("Featured collection count drift");const url=await refinedPage.evaluate(()=>{const c=sourceByName.get("Diff viewer");state(c).variant=c.variants.findIndex(v=>v.showcase);return componentShareURL(c,"snippet")});await refinedPage.goto(url,{waitUntil:"load"});await refinedPage.frameLocator("#detailPreview").locator('[data-showcase="Reviewable patch"]').waitFor({state:"visible"});if(!(await refinedPage.locator("#shareDetail").isVisible()))throw Error("Share control missing");
  // A copied snippet must remain usable outside the gallery's scale-to-fit iframe.
  const standalone=await browser.newPage({viewport:{width:320,height:700}});
  const samples=await refinedPage.evaluate(()=>components.filter(c=>c.variants.some(v=>v.showcase)).map(c=>{state(c).variant=c.variants.findIndex(v=>v.showcase);state(c).color="";const normal=documentCode(c);state(c).color="#feeab2";const light=documentCode(c);state(c).color="#161d32";const dark=documentCode(c);state(c).color="";return {name:c.name,normal,light,dark,fragment:code(c)}}));
  if(samples.length!==10)throw Error("Featured export count drift");
  for(const sample of samples){
    for(const [width,variant] of [[320,"normal"],[768,"normal"],[390,"light"],[390,"dark"]]){
      await standalone.setViewportSize({width,height:700});
      await standalone.setContent(sample[variant],{waitUntil:"load"});
      const root=standalone.locator("[data-showcase]");
      await root.waitFor({state:"visible"});
      const bounds=await root.evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth,viewport:innerWidth,document:document.documentElement.scrollWidth,buttons:[...el.querySelectorAll("button")].map(b=>b.type)}));
      if(bounds.scroll>bounds.client+1||bounds.document>bounds.viewport+1||bounds.buttons.some(t=>t!=="button"))throw Error("Featured standalone layout or unsafe button: "+sample.name+" "+width+" "+JSON.stringify(bounds));
      await standalone.keyboard.press("Tab");
      const focused=await standalone.evaluate(()=>{const e=document.activeElement;return !!e?.closest("[data-showcase]")&&getComputedStyle(e).outlineStyle!=="none"&&parseFloat(getComputedStyle(e).outlineWidth)>0});
      if(!focused)throw Error("Featured keyboard focus missing: "+sample.name+" "+variant);
    }
  }
  const duplicated=samples.find(s=>s.name==="Device sessions").fragment;
  await standalone.setContent("<!doctype html><html><body>"+duplicated+duplicated+"</body></html>");
  const copies=standalone.locator('[data-showcase="Security sessions"]');
  if(await copies.count()!==2)throw Error("Duplicate instance missing");
  await copies.first().locator("[data-revoke]").click();
  await copies.first().locator("[data-yes]").click();
  if(await copies.first().locator("[data-count]").textContent()!=="1 device"||await copies.nth(1).locator("[data-count]").textContent()!=="2 devices")throw Error("Copied component instances share state");
  await standalone.close();
  console.log("Featured quality: all 10 copied snippets fit 320/768px and light/dark recolors, keyboard focus visible, native buttons safe and repeated instances isolated.");
  await refinedPage.close();
  await page.setViewportSize({ width: 390, height: 844 });
  const mobileLayout = await page.evaluate(() => ({ viewport: innerWidth, content: document.documentElement.scrollWidth }));
  if (mobileLayout.content > mobileLayout.viewport + 1) {
    const overflowing=await page.evaluate(()=>[...document.querySelectorAll("body *")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&!e.closest("nav,dialog,[hidden]")}).slice(0,12).map(e=>({className:e.className,tag:e.tagName,right:e.getBoundingClientRect().right})));throw new Error(`Mobile layout overflows horizontally: ${JSON.stringify({mobileLayout,overflowing})}`);
  }
  console.log("Responsive smoke check passed at 390px.");

  await page.locator("#reactTab").click();
  const reactCards = await page.locator("#grid .card").count();
  if (reactCards !== 24 || !(await page.locator("#count").textContent()).includes("62")) throw new Error("React filter did not expose all 62 installable components");
  await page.locator("#search").fill("Password Input");
  if(await page.locator("#grid .card").count()!==1)throw new Error("New foundation React discovery failed");
  await page.locator("#search").fill("");
  await page.locator("#allTab").click();
  for (const [title, slug] of [["Change Review Panel","change-review"],["Focus Progress Timeline","focus-timeline"],["AI Presence Orb","orb-presence"],["Bento Workspace","bento-workspace"],["Glass Prompt Composer","glass-prompt"],["Terminal Workbench","terminal-workbench"]]) {
    await page.locator("#search").fill(title);
    const card = page.locator("#grid .card").filter({ has: page.locator("iframe[title='"+title+"']") });
    await card.locator(".actions button").first().click();
    if (!(await page.locator("#reactMode").evaluate(el=>el.classList.contains("active")))) throw new Error(title+" did not open React source");
    if (!(await page.locator("#installCopy").isVisible())) throw new Error(title+" has no install action");
    if (!(await page.locator("#detailCode").textContent()).includes("export ")) throw new Error(title+" has no React source");
    const previewFrame = page.frameLocator("#detailPreview");
    await previewFrame.locator("[data-preview-ready='"+slug+"']").waitFor({state:"visible"});
    await page.locator("#snippetMode").click();
    if (slug === "change-review") {
      await previewFrame.getByRole("button",{name:"Accept change"}).click();
      if (!(await previewFrame.getByText("Change accepted").isVisible())) throw new Error("HTML diff accept failed");
      await previewFrame.getByRole("button",{name:"Undo decision"}).click();
      if (!(await previewFrame.getByText("Awaiting your review").isVisible())) throw new Error("HTML diff undo failed");
    } else if (slug === "focus-timeline") {
      await previewFrame.getByRole("button",{name:"Deliver",exact:true}).click();
      if (await previewFrame.getByRole("slider",{name:"Project progress"}).inputValue() !== "82") throw new Error("HTML phase seek failed");
    } else if (slug === "orb-presence") {
      await previewFrame.getByRole("button", { name:"Pause", exact:true }).click();
      if (!(await previewFrame.getByText("Ready when you are").isVisible())) throw new Error("HTML orb pause did not update");
    } else if (slug === "glass-prompt") {
      await previewFrame.getByRole("button",{ name:"Build",exact:true }).click();
      await previewFrame.getByRole("textbox",{name:"Prompt"}).fill("Create a dashboard");
      await previewFrame.getByRole("button",{name:"Send prompt ↗"}).click();
      if (!(await previewFrame.getByText("Build prompt ready · connect your model").isVisible())) throw new Error("HTML prompt submit failed");
    } else if (slug === "terminal-workbench") {
      await previewFrame.getByRole("tab",{name:"brief.md"}).focus();
      await page.keyboard.press("ArrowRight");
      if (!(await previewFrame.getByText("--canvas:",{exact:false}).isVisible())) throw new Error("HTML workbench keyboard navigation failed");
    } else if (slug === "bento-workspace") {
      await previewFrame.getByRole("progressbar",{name:"Weekly progress"}).waitFor({state:"visible",timeout:10000});
    }
    await page.locator("#snippetMode").click();
    if (!(await page.locator("#detailCode").textContent()).includes("<style>")) throw new Error(title+" has no HTML source");
    await page.locator("#close").click();
  }
  for (const name of ["Contextual selection bar","Chapter scrubber","Inline revision history"]) {
    await page.goto(origin+"/gallery.html?component="+encodeURIComponent(name));
    const frame=page.frameLocator("#detailPreview");
    if (name==="Contextual selection bar") {
      await frame.getByRole("checkbox",{name:/Workshop notes/}).check();
      await frame.getByRole("button",{name:"Archive",exact:true}).click();
      await frame.getByText("2 archived",{exact:true}).waitFor();
      await frame.getByRole("button",{name:"Undo",exact:true}).click();
      await frame.getByRole("checkbox",{name:/Workshop notes/}).waitFor();
    } else if(name==="Chapter scrubber"){
      await frame.getByRole("button",{name:/Decisions/}).click();
      if(await frame.getByRole("slider").inputValue()!=="130")throw Error("Chapter seek failed");
      await frame.getByRole("slider").focus();await page.keyboard.press("ArrowRight");
      if(await frame.getByRole("slider").inputValue()!=="131")throw Error("Chapter keyboard seek failed");
    } else {
      await frame.getByText("Version 03",{exact:true}).click();
      await frame.locator('[data-restore="03"]').click();
      await frame.getByText("Version 03 active",{exact:true}).waitFor();
      await frame.getByRole("button",{name:"Undo",exact:true}).click();
      await frame.getByText("Version 04 active",{exact:true}).waitFor();
    }
    if(!(await page.locator("#detailCode").textContent()).includes("<script>"))throw Error("Study missing runnable source: "+name);
    await page.locator("#close").click();
  }
  console.log("Original interaction studies passed.");
  await page.locator("#search").fill("");
  console.log("Modern catalog checks passed: preview entries, React/HTML source modes and install actions.");
  const installPage = await browser.newPage({viewport:{width:390,height:844}});
  await installPage.goto(origin+"/registry.html");
  if (await installPage.locator(".item").count() !== 62) throw new Error("Installation directory count mismatch");
  await installPage.locator("#previewOnly").click();
  if (await installPage.locator(".item").count() !== 9) throw new Error("Installation directory preview filter mismatch");
  await installPage.locator("#search").fill("terminal-workbench");
  if (await installPage.locator(".item").count() !== 1) throw new Error("Installation directory search failed");
  if (await installPage.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)) throw new Error("Installation directory overflows on mobile");
  await installPage.locator(".item a[href^='gallery.html?component=']").click();
  await installPage.waitForURL("**/gallery.html?component=*");
  if (!(await installPage.locator("#dialog").isVisible())) throw new Error("Component deep link did not open");
  await installPage.goto(origin+"/index.html?component=Terminal%20Workbench");
  await installPage.waitForURL("**/index.html?component=*");
  if (!(await installPage.locator("#dialog").isVisible())) throw new Error("Legacy component deep link broke");
  await installPage.close();
  console.log("Installation directory checks passed: search, filter, responsive width, deep link.");
  const docsPage=await browser.newPage({viewport:{width:390,height:844}});
  const docsErrors=[];docsPage.on("pageerror",error=>docsErrors.push(error.message));
  await docsPage.goto(origin+"/",{waitUntil:"load"});
  if(await docsPage.locator(".brand").textContent()!=="UI Components")throw Error("Original catalog branding was not restored");
  if(await docsPage.locator("#grid .card").count()===0)throw Error("Root catalog is empty");
  const rootCounts=await docsPage.evaluate(()=>({families:components.length,designs:components.reduce((sum,c)=>sum+c.variants.length,0)}));
  if(rootCounts.families!==1353||rootCounts.designs!==3803)throw Error("Root catalog lost examples");
  if(await docsPage.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error("Root catalog mobile overflow");
  if(await docsPage.locator("#nav h2").count()!==4)throw Error("Original grouped navigation missing");
  const counts=await docsPage.evaluate(()=>{const nodes=[...document.querySelectorAll('#nav button[data-category]')].filter(b=>!['all','favorites'].includes(b.dataset.category));return nodes.reduce((n,b)=>n+Number(b.lastElementChild.textContent),0)});
  if(counts!==619)throw Error("Grouped navigation lost distinct component families: "+counts);
  await docsPage.locator('#nav button[data-category="Creative buttons"]').click();
  if(!(await docsPage.locator("#grid .card").count()))throw Error("Creative buttons category empty");
  await docsPage.locator("#everydayTab").click();
  if(await docsPage.locator("#everydayTab").getAttribute("aria-pressed")!=="true"||!(await docsPage.locator("#grid .card").count()))throw Error("Everyday filter failed");
  await docsPage.locator("#effectsTab").click();
  if(await docsPage.locator("#effectsTab").getAttribute("aria-pressed")!=="true"||!(await docsPage.locator("#grid .card").count()))throw Error("Creative filter failed");
  await docsPage.locator("#allTab").click();
  const styleOptions=await docsPage.locator("#styleFilter option").count();
  if(styleOptions<2)throw Error("Style filtering missing");
  await docsPage.locator("#search").fill("Button");
  const first=docsPage.locator("#grid .card").filter({has:docsPage.locator('iframe[title="Button"]')});
  await first.locator(".actions button").first().click();
  if(!(await docsPage.locator("#dialog").isVisible()))throw Error("Root detail did not open");
  const before=await docsPage.locator("#detailPreview").getAttribute("srcdoc");
  await docsPage.locator("#detailControls .swatch").nth(2).click();
  if(await docsPage.locator("#detailPreview").getAttribute("srcdoc")===before)throw Error("Detail color control did not change preview");
  const expectedSource=await docsPage.evaluate(()=>code(active));
  if(await docsPage.locator("#detailCode").textContent()!==expectedSource)throw Error("Detail code did not preserve the chosen style");
  await docsPage.locator("#close").click();
  await docsPage.locator("#search").fill("Terminal Workbench");
  if(!(await docsPage.locator('#grid iframe[title="Terminal Workbench"]').count()))throw Error("Root catalog search failed");
  await docsPage.goto(origin+"/library.html");
  if(await docsPage.locator(".grid-list a").count()!==62)throw Error("Documentation catalog is incomplete");
  await docsPage.locator("#menu").click();
  await docsPage.locator("#search").fill("terminal-workbench");
  if(await docsPage.locator("#nav .nav-group a").count()!==1)throw Error("Documentation search failed");
  await docsPage.locator("#nav .nav-group a").click();
  await docsPage.frameLocator("#preview").locator("[data-preview-ready='terminal-workbench']").waitFor();
  await docsPage.locator("#narrow").click();
  if(await docsPage.locator("#narrow").getAttribute("aria-pressed")!=="true")throw Error("Documentation mobile control failed");
  for(const slug of await docsPage.evaluate(()=>window.UI_LIBRARY.map(i=>i.name))){
    await docsPage.goto(origin+"/library.html?component="+slug);
    await docsPage.frameLocator("#preview").locator("[data-preview-ready='"+slug+"']").waitFor();
    if(await docsPage.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error("Documentation overflow: "+slug);
    if(!(await docsPage.locator("#usage-code").textContent()).includes("export default function Example"))throw Error("Missing usage example: "+slug);
    if(!(await docsPage.locator("#install-command").textContent()).includes("ui-components/"+slug))throw Error("Missing install: "+slug);
    if(docsErrors.length)throw Error("Documentation error: "+docsErrors.join(" | "));
  }
  await docsPage.setViewportSize({width:1280,height:900});
  await docsPage.goto(origin+"/library.html?component=button");
  await docsPage.frameLocator("#preview").getByRole("button",{name:"Save changes"}).click();
  await docsPage.frameLocator("#preview").getByRole("button",{name:"Saved"}).waitFor();
  await docsPage.locator("#reset").click();
  await docsPage.frameLocator("#preview").getByRole("button",{name:"Save changes"}).waitFor();
  await docsPage.close();
  console.log("Documentation checks passed: all 62 pages, search, mobile, desktop, real preview and reset.");
  const integration=await browser.newPage();
  await integration.goto(origin+"/registry-smoke?integration");
  const search=integration.getByRole("combobox",{name:"Search commands"});
  await search.fill("invoice");await search.press("Enter");
  if(await integration.getByTestId("command-result").textContent()!=="Create invoice")throw Error("Custom command callback failed");
  await integration.getByLabel("Your prompt").fill("Review release");
  await integration.getByLabel("Choose context files").setInputFiles({name:"test.txt",mimeType:"text/plain",buffer:Buffer.from("test")});
  await integration.getByRole("button",{name:"Run"}).click();
  await integration.getByText("Prompt submitted",{exact:true}).waitFor();
  if(await integration.getByTestId("request-result").textContent()!=="Custom model: Review release: test.txt")throw Error("Prompt payload mismatch");
  await integration.getByRole("button",{name:"Ⅱ Pause",exact:true}).click();
  await integration.getByText("Customer paused",{exact:true}).waitFor();
  await integration.getByRole("button",{name:/Retry/}).click();
  if(await integration.getByTestId("workflow-step").textContent()!=="0")throw Error("Controlled workflow callback failed");
  await integration.close();
  console.log("Production integration checks passed: custom commands, async prompt payload and controlled workflow.");
  const live = await browser.newPage({viewport:{width:390,height:844}});
  const liveErrors=[];
  live.on("pageerror",e=>liveErrors.push(e.message));
  const slugs=["command-palette","ai-prompt-composer","workflow-run-monitor","button","badge","card","input","textarea","switch","tabs","accordion","progress","alert","dialog","empty-state","skeleton","separator","checkbox","select","radio-group","slider","avatar","breadcrumb","table","pagination","tooltip","toast","orb-presence","bento-workspace","glass-prompt","terminal-workbench","change-review","focus-timeline","data-grid","multi-select","file-dropzone","notification-center","stepper","date-range","activity-heatmap","split-pane","model-switchboard","signal-explorer","agent-flow","context-deck","dropdown-menu","popover","sheet","alert-dialog","collapsible","toggle-group","input-group","password-input","input-otp","combobox","spinner","scroll-area","button-group","field","calendar","aspect-ratio","kbd"];
  for(const slug of slugs){
    await live.goto(origin+"/react-preview.html?item="+slug,{waitUntil:"load"});
    await live.locator("[data-preview-ready='"+slug+"']").waitFor({state:"visible"});
    if(await live.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)) throw new Error("React live preview overflow: "+slug);
    if(await live.locator("[data-preview-ready='"+slug+"']").evaluate(el=>!el.firstElementChild?.children.length)) throw new Error("Blank React live preview: "+slug);
    if(liveErrors.length)throw new Error("React live preview runtime error: "+slug+" "+liveErrors.join(" | "));
  }
  await live.setViewportSize({width:1200,height:900});
  for(const slug of slugs){
    await live.goto(origin+"/react-preview.html?item="+slug,{waitUntil:"load"});
    await live.locator("[data-preview-ready='"+slug+"']").waitFor({state:"visible"});
    if(await live.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)) throw new Error("React live desktop preview overflow: "+slug);
  }
  await live.goto(origin+"/react-preview.html?item=slider");
  const liveSlider=live.getByRole("slider",{name:"Volume"});
  await liveSlider.focus();await live.keyboard.press("ArrowRight");
  if(await liveSlider.inputValue()!=="41")throw new Error("Live slider callback did not update");
  await live.goto(origin+"/react-preview.html?item=data-grid");
  await live.getByLabel("Search rows").fill("Northstar");
  await live.getByText("Northstar",{exact:true}).waitFor();
  await live.getByLabel("Select A02").check();
  await live.getByText("1 results · 1 selected",{exact:true}).waitFor();
  await live.goto(origin+"/react-preview.html?item=multi-select");
  await live.getByLabel("Engineering",{exact:true}).check();
  await live.getByRole("button",{name:"Remove Engineering"}).click();
  await live.getByText("1 selected",{exact:true}).waitFor();
  await live.goto(origin+"/react-preview.html?item=file-dropzone");
  await live.getByLabel("Choose files").setInputFiles({name:"report.txt",mimeType:"text/plain",buffer:Buffer.from("report")});
  await live.getByText("report.txt",{exact:true}).waitFor();
  await live.getByRole("button",{name:"Remove report.txt"}).click();
  await live.getByText(/0 files selected/).waitFor();
  await live.goto(origin+"/react-preview.html?item=notification-center");
  await live.getByRole("button",{name:"Mark all read"}).click();
  await live.getByRole("button",{name:"Unread",exact:true}).click();
  await live.getByText("You're all caught up.").waitFor();
  await live.goto(origin+"/react-preview.html?item=stepper");
  await live.getByRole("button",{name:"Continue"}).click();
  if(await live.getByRole("button",{name:/Invite team/}).getAttribute("aria-current")!=="step")throw Error("Stepper callback failed");
  await live.goto(origin+"/react-preview.html?item=date-range");
  await live.getByRole("button",{name:"Clear",exact:true}).click();
  if(await live.getByLabel("Start date").inputValue()!=="")throw Error("Date clear failed");
  await live.goto(origin+"/react-preview.html?item=activity-heatmap");
  await live.getByRole("button",{name:"2026-12-01: 0 events"}).click();
  await live.getByText("2026-12-01 · 0 events",{exact:true}).waitFor();
  await live.goto(origin+"/react-preview.html?item=split-pane");
  const pane=live.getByRole("slider",{name:"Pane width"});
  await pane.focus();await live.keyboard.press("ArrowRight");
  if(await pane.inputValue()!=="51")throw Error("Split pane keyboard resizing failed");
  await live.getByRole("button",{name:"Reset",exact:true}).click();
  if(await pane.inputValue()!=="50")throw Error("Split pane reset failed");
  console.log("All eight product component interactions passed.");
  await live.goto(origin+"/react-preview.html?item=model-switchboard");
  await live.getByRole("button",{name:/Atlas/}).click();
  if(await live.getByRole("button",{name:/Atlas/}).getAttribute("aria-pressed")!=="true")throw Error("Model selection failed");
  await live.goto(origin+"/react-preview.html?item=signal-explorer");
  await live.getByRole("button",{name:"7d",exact:true}).click();
  await live.getByRole("button",{name:/Fri: 190 requests/}).click();
  await live.getByRole("status").filter({hasText:"Fri"}).waitFor();
  await live.goto(origin+"/react-preview.html?item=agent-flow");
  await live.getByRole("button",{name:/Review/}).click();
  await live.getByText("Awaiting the parallel agents.",{exact:true}).waitFor();
  await live.goto(origin+"/react-preview.html?item=context-deck");
  await live.getByLabel("Include Research notes").uncheck();
  await live.getByText("2 sources included",{exact:true}).waitFor();
  await live.getByRole("button",{name:/Usage metrics/}).click();
  await live.getByText("Most active sessions involve navigation, document review, and saving reusable components.",{exact:true}).waitFor();
  console.log("All four advanced interfaces passed real interaction checks.");
  await live.goto(origin+"/react-preview.html?item=dropdown-menu");await live.getByRole("button",{name:"Project actions"}).click();await live.keyboard.press("ArrowDown");await live.keyboard.press("Enter");await live.getByRole("status").filter({hasText:"duplicate"}).waitFor();
  await live.goto(origin+"/react-preview.html?item=popover");await live.getByRole("button",{name:"Display options"}).click();await live.getByRole("dialog",{name:"Preferences"}).waitFor();await live.keyboard.press("Escape");await live.getByRole("dialog",{name:"Preferences"}).waitFor({state:"hidden"});
  await live.goto(origin+"/react-preview.html?item=sheet");await live.getByRole("button",{name:"Open settings"}).click();await live.getByRole("dialog",{name:"Project settings"}).waitFor();await live.keyboard.press("Escape");await live.getByRole("dialog",{name:"Project settings"}).waitFor({state:"hidden"});
  await live.goto(origin+"/react-preview.html?item=alert-dialog");await live.getByRole("button",{name:"Remove draft"}).click();await live.getByRole("button",{name:"Remove",exact:true}).click();await live.getByText("Draft removed",{exact:true}).waitFor();
  await live.goto(origin+"/react-preview.html?item=collapsible");await live.locator("summary").filter({hasText:"Advanced settings"}).click();await live.getByRole("checkbox",{name:"Compact mode"}).waitFor();if(!await live.locator("details").evaluate(el=>el.open))throw Error("Collapsible failed to expand");
  await live.goto(origin+"/react-preview.html?item=toggle-group");await live.getByRole("button",{name:"Italic"}).click();if(await live.getByRole("button",{name:"Italic"}).getAttribute("aria-pressed")!=="true")throw Error("Toggle group failed");
  await live.goto(origin+"/react-preview.html?item=input-group");await live.getByLabel("Website").fill("example.org");if(await live.getByLabel("Website").inputValue()!=="example.org")throw Error("Input group failed");
  await live.goto(origin+"/react-preview.html?item=password-input");await live.getByLabel("Password",{exact:true}).fill("test-value");await live.getByRole("button",{name:"Show password"}).click();if(await live.getByLabel("Password",{exact:true}).getAttribute("type")!=="text")throw Error("Password reveal failed");
  await live.goto(origin+"/react-preview.html?item=input-otp");await live.getByLabel("Verification code").fill("123456");await live.getByText("Code complete",{exact:true}).waitFor();
  await live.goto(origin+"/react-preview.html?item=combobox");await live.getByRole("combobox").fill("Vue");await live.getByRole("option",{name:"Vue"}).click();await live.getByRole("status").filter({hasText:"vue"}).waitFor();
  await live.goto(origin+"/react-preview.html?item=button-group");await live.getByRole("button",{name:"Export"}).click();await live.getByRole("status").filter({hasText:"export"}).waitFor();
  await live.goto(origin+"/react-preview.html?item=field");await live.getByLabel("Email address").fill("invalid");await live.getByRole("alert").waitFor();
  await live.goto(origin+"/react-preview.html?item=calendar");await live.getByRole("button",{name:"Next month"}).click();await live.getByRole("heading",{name:"January 2027"}).waitFor();await live.getByRole("button",{name:"Friday, January 1, 2027"}).click();await live.getByText("Selected: 2027-01-01",{exact:true}).waitFor();
  await live.goto(origin+"/react-preview.html?item=scroll-area");await live.getByRole("region",{name:"Project files"}).focus();await live.keyboard.press("End");await live.waitForFunction(()=>document.querySelector('[aria-label="Project files"]')?.scrollTop>0);
  console.log("Foundation interactive checks passed.");
  await live.close();
  console.log("All 62 live React previews passed: mobile, desktop and actual component rendering.");
  // Use the reduced-motion accessibility mode for bulk runtime checks; the visual audit runs normal motion.
  await page.emulateMedia({ reducedMotion: "reduce" });
  const batchSize = 16;
  const total = totals.variants;
  const craftCoverage={};
  for (let offset = 0; offset < total; offset += batchSize) {
    const batchFindings = await page.evaluate(async ({ offset, batchSize }) => {
      const designs = [];
      for (let familyIndex = 0; familyIndex < components.length; familyIndex++) {
        const family = components[familyIndex];
        for (let variantIndex = 0; variantIndex < family.variants.length; variantIndex++) {
          designs.push({ familyIndex, variantIndex, name: family.name, variant: family.variants[variantIndex].name });
        }
      }
      const batch = designs.slice(offset, offset + batchSize);
      const monitor = "<script>window.__previewErrors=[];addEventListener('error',e=>window.__previewErrors.push(e.message||'Script error'));document.addEventListener('DOMContentLoaded',()=>{window.__previewReady=true;});</" + "script>";
      const loaded = await Promise.all(batch.map((design) => new Promise((resolve) => {
        const family = components[design.familyIndex];
        state(family).variant = design.variantIndex;
        state(family).color = "";
        const frame = document.createElement("iframe");
        frame.title = design.name + " / " + design.variant;
        frame.setAttribute("sandbox", "allow-scripts allow-forms allow-same-origin");
        frame.style.cssText = "position:fixed;left:-10000px;top:0;width:720px;height:520px;border:0";
        const html = documentCode(family).replace("</head>", monitor + "</head>");
        let settled = false;
        const finish = (timedOut) => {
          if (settled) return;
          settled = true;
          clearTimeout(timeout);
          clearInterval(poll);
          resolve({ design, frame, timedOut });
        };
        const ready = () => { if (frame.contentWindow?.__previewReady && frame.contentDocument?.body) finish(false); };
        const timeout = setTimeout(() => finish(true), 20_000);
        const poll = setInterval(ready, 60);
        frame.addEventListener("load", ready);
        frame.srcdoc = html;
        document.body.append(frame);
      })));

      await new Promise((resolve) => setTimeout(resolve, 260));
      const results = await Promise.all(loaded.map(async ({ design, frame, timedOut }) => {
        try {
        const doc = frame.contentDocument;
        if (!doc?.body || timedOut) return { ...design, issue: "preview did not finish loading" };
        const body = doc.body;
        const craftReport=components[design.familyIndex].variants[design.variantIndex].craftReport;
        if(!craftReport?.scoped||!craftReport.changed||!body.querySelector("[data-ui-craft]"))return {...design,issue:"Craft pass missing from the exported preview"};
        const elements = body.querySelectorAll("button,input,select,textarea,[role=button],[role=tab],svg,canvas,img");
        const visibleBox = [...body.querySelectorAll("*")].some((element) => {
          const rect = element.getBoundingClientRect();
          const style = doc.defaultView.getComputedStyle(element);
          return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) > 0;
        });
        if (!body.innerText.trim() && !elements.length && !visibleBox) return { ...design, issue: "blank preview" };
        const errors = doc.defaultView.__previewErrors || [];
        if (errors.length) return { ...design, issue: "runtime error: " + errors.join("; ") };
        const controls = [...body.querySelectorAll("button:not([disabled]),a[href],input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[role=button]:not([aria-disabled=true]),[role=tab]:not([aria-disabled=true]),[role=switch]:not([aria-disabled=true]),[role=checkbox]:not([aria-disabled=true])")];
        const labelIssues = controls.map((element, index) => {
          const labelledBy = element.getAttribute("aria-labelledby");
          const labelledText = labelledBy ? labelledBy.split(/\\s+/).map((id) => doc.getElementById(id)?.textContent ?? "").join(" ").trim() : "";
          const nativeLabel = element.labels ? [...element.labels].map((label) => label.textContent).join(" ").trim() : "";
          const accessibleName = element.getAttribute("aria-label") || labelledText || nativeLabel || element.getAttribute("title") || element.textContent.trim();
          const customRole = element.hasAttribute("role") && !["button", "a", "input", "select", "textarea"].includes(element.tagName.toLowerCase());
          return !accessibleName ? `control ${index + 1} has no accessible name` : customRole && element.tabIndex < 0 ? `control ${index + 1} cannot receive keyboard focus` : null;
        }).filter(Boolean);
        const buttons = controls.filter((element) => element.matches("button,a[href],[role=button],[role=tab],[role=switch],[role=checkbox]"));
        const isRefined = !!components[design.familyIndex].variants[design.variantIndex].refined;
        let click = isRefined ? "covered by dedicated behavioral checks" : buttons.length ? "no state change or demo feedback" : "no clickable control";
        if (buttons.length && !isRefined) {
          const snapshot = () => {
            const copy = body.cloneNode(true);
            copy.querySelectorAll("script,style,[data-ui-demo-feedback]").forEach((item) => item.remove());
            copy.querySelectorAll("[data-ui-craft-paused]").forEach(item=>item.removeAttribute("data-ui-craft-paused"));
            return copy.innerHTML + Array.from(body.querySelectorAll("input,select,textarea")).map((item) => item.value + "|" + item.checked).join(";");
          };
          const before = snapshot();
          for (const control of buttons) control.dispatchEvent(new doc.defaultView.MouseEvent("click", { bubbles: true, cancelable: true, view: doc.defaultView }));
          await new Promise((resolve) => setTimeout(resolve, 260));
          const postClickErrors = doc.defaultView.__previewErrors || [];
          if (postClickErrors.length) {
            frame.remove();
            return { ...design, issue: "interaction runtime error: " + postClickErrors.join("; ") };
          }
          const after = snapshot();
          const feedback = body.querySelector("[data-ui-demo-feedback]");
          click = after !== before || (feedback && !feedback.hidden && feedback.textContent.trim())
            ? "responsive"
            : "no state change or demo feedback";
        }
        return { ...design, click, labelIssues };
        } finally { frame.remove(); }
      }));
      const flagged = results
        .filter((item) => item.issue || item.click === "no state change or demo feedback" || item.labelIssues?.length)
        .map((item) => ({ name: item.name, variant: item.variant, issue: item.issue || (item.labelIssues?.length ? item.labelIssues.join("; ") : item.click) }));
      const craft={};for(const d of batch){const report=components[d.familyIndex].variants[d.variantIndex].craftReport;if(!report)continue;for(const [k,v] of Object.entries(report))if(typeof v==="number")craft[k]=(craft[k]||0)+v;}
      return { checked: batch.length, flagged, craft };
    }, { offset, batchSize });
    findings.push(...batchFindings.flagged);
    for(const [k,v] of Object.entries(batchFindings.craft||{}))craftCoverage[k]=(craftCoverage[k]||0)+v;
    console.log(`Checked ${Math.min(offset + batchSize, total)}/${total} designs; ${batchFindings.flagged.length} flagged in this batch.`);
  }

  if(craftCoverage.scoped!==total)throw Error("Craft coverage drift: "+JSON.stringify(craftCoverage));
  console.log("CRAFT_COVERAGE "+JSON.stringify({designs:total,...craftCoverage}));
  await page.goto(origin + "/registry-smoke", { waitUntil: "load" });
  const byRole = (role, name) => page.getByRole(role, { name });
  await page.getByTestId("button").click();
  if (await page.getByTestId("button-state").textContent() !== "saved") throw new Error("Button callback did not run");
  if (!(await page.getByTestId("badge").isVisible()) || !(await page.getByTestId("card").isVisible())) throw new Error("Badge or Card did not render");
  await page.getByTestId("input").fill("Ada");
  await page.getByTestId("textarea").fill("Profile bio");
  const checkbox = byRole("checkbox", "Accept terms");
  await checkbox.check();
  if (!(await checkbox.isChecked())) throw new Error("Checkbox did not update");
  const region = byRole("combobox", "Region");
  await region.selectOption("east");
  if (await region.inputValue() !== "east") throw new Error("Select did not update");
  await byRole("radio", "Express").check();
  if (!(await byRole("radio", "Express").isChecked())) throw new Error("RadioGroup did not update");
  const slider = byRole("slider", "Volume");
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  if (await slider.inputValue() !== "6") throw new Error("Slider keyboard adjustment did not work");
  if (!(await page.getByText("AL", { exact: true }).count())) throw new Error("Avatar fallback initials did not render");
  const breadcrumb = byRole("navigation", "Breadcrumb");
  if (await breadcrumb.getByText("Settings").getAttribute("aria-current") !== "page") throw new Error("Breadcrumb current page is not identified");
  if (!(await byRole("table", "Recent activity").count())) throw new Error("Table did not render its caption");
  await byRole("button", "Next").click();
  if (!(await page.getByText("Page 2 of 3").isVisible())) throw new Error("Pagination did not move to the next page");
  if (!(await byRole("tooltip", "Help details").count())) throw new Error("Tooltip content is missing");
  await byRole("button", "Dismiss notification").click();
  if (await page.getByText("Saved", { exact: true }).count()) throw new Error("Toast did not dismiss");
  const toggle = byRole("switch", "Email notifications");
  await toggle.click();
  if (await toggle.getAttribute("aria-checked") !== "true") throw new Error("Switch did not update its checked state");
  const detailsTab = byRole("tab", "Details");
  await detailsTab.click();
  if (await detailsTab.getAttribute("aria-selected") !== "true" || !(await page.getByTestId("details-panel").isVisible())) throw new Error("Tabs did not show the selected panel");
  const overviewTab = byRole("tab", "Overview");
  await overviewTab.focus();
  await page.keyboard.press("ArrowRight");
  if (await detailsTab.getAttribute("aria-selected") !== "true") throw new Error("Tabs arrow-key navigation did not select the next tab");
  await page.getByText("Advanced options").click();
  if (!(await page.getByTestId("accordion-content").isVisible())) throw new Error("Accordion did not expand");
  if (await page.getByTestId("progress").getAttribute("aria-valuenow") !== "100") throw new Error("Progress did not clamp its value");
  await byRole("button", "Open dialog").click();
  const modal = byRole("dialog", "Profile details");
  if (!(await modal.isVisible())) throw new Error("Dialog did not open");
  await page.keyboard.press("Escape");
  if (await modal.isVisible()) throw new Error("Dialog did not close on Escape");
  await byRole("button", "Open dialog").click();
  await modal.getByRole("button", { name: "Close" }).click();
  if (await modal.isVisible()) throw new Error("Dialog close action did not close");
  await page.getByRole("combobox", { name: "Search commands" }).fill("Change model");
  await page.getByRole("option", { name: /Change model/ }).click();
  if (!(await page.getByText("Change model opened").isVisible())) throw new Error("CommandPalette action did not run");
  await page.getByLabel("Your prompt").fill("Summarize the release");
  await page.getByRole("button", { name: "Run" }).click();
  if (!(await page.getByText(/Prompt ready/).isVisible())) throw new Error("Prompt composer did not report its state");
  await page.getByRole("button", { name: "Ⅱ Pause", exact: true }).click();
  if (!(await page.getByText("Paused · preview state").isVisible())) throw new Error("Workflow monitor did not pause");
  await page.getByRole("button", { name: /Retry/ }).click();
  if (!(await page.getByText(/Retry preview/).isVisible())) throw new Error("Workflow retry did not update status");
  if ((await page.getByTestId("skeleton").count()) !== 1) throw new Error("Skeleton did not mount");
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  if (!(await page.getByText("Ready when you are").isVisible())) throw new Error("Orb Presence state did not update");
  if (!(await page.getByLabel("Workspace overview").isVisible())) throw new Error("Bento Workspace did not mount");
  await page.getByRole("region", {name:"Glass prompt composer"}).getByRole("button", { name: "Build" }).click();
  if (!(await page.getByRole("region", {name:"Glass prompt composer"}).getByRole("button", { name: "Build" }).getAttribute("aria-pressed") === "true")) throw new Error("Glass Prompt mode did not switch");
  await page.getByRole("tab", { name: "notes.txt" }).click();
  if (!(await page.getByText("Plain text").isVisible())) throw new Error("Terminal Workbench file tab did not switch");
  const changeReview = page.getByRole("region",{name:"Change review"});
  await changeReview.getByRole("button",{name:"Accept change"}).click();
  if (!(await changeReview.getByText("Change accepted").isVisible())) throw new Error("React change review did not accept");
  await changeReview.getByRole("button",{name:"Undo decision"}).click();
  if (!(await changeReview.getByText("Awaiting your review").isVisible())) throw new Error("React change review did not undo");
  const timeline = page.getByRole("region",{name:"Focus timeline"});
  await timeline.getByRole("button",{name:"Deliver", exact:true}).click();
  if (await timeline.getByRole("slider",{name:"Project progress"}).inputValue() !== "82") throw new Error("React timeline did not seek");
  await timeline.getByRole("slider",{name:"Project progress"}).focus();
  await page.keyboard.press("ArrowRight");
  if (await timeline.getByRole("slider",{name:"Project progress"}).inputValue() !== "83") throw new Error("React timeline keyboard adjust failed");
  const styled = await browser.newPage({viewport:{width:390,height:844}});
  await styled.goto(origin+"/registry-styled?advanced=1",{waitUntil:"load"});
  const orb = styled.getByRole("region",{name:"Aster assistant status"});
  if (await orb.evaluate(el=>getComputedStyle(el).backgroundColor) !== "rgb(16, 19, 29)") throw new Error("Compiled Tailwind styles not applied");
  if (await styled.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)) throw new Error("Styled advanced components overflow mobile viewport");
  const workspace=styled.getByRole("region",{name:"Workspace overview"});
  if (await workspace.getByRole("progressbar").getAttribute("aria-valuenow") !== "100") throw new Error("Bento custom progress not clamped");
  if (!(await workspace.getByText("A real customer note").isVisible())) throw new Error("Bento custom data missing");
  const customPrompt=styled.getByRole("region",{name:"Glass prompt composer"});
  await customPrompt.getByRole("button",{name:"Build",exact:true}).click();
  await customPrompt.getByRole("textbox",{name:"Prompt"}).fill("Custom workflow");
  await customPrompt.getByRole("button",{name:/Send prompt/}).click();
  if (await styled.getByTestId("custom-prompt").textContent() !== "Build: Custom workflow") throw new Error("Glass prompt callback not delivered");
  await styled.getByRole("tab",{name:"documentation-with-a-long-title.md"}).click();
  if (!(await styled.getByRole("tabpanel").filter({hasText:"# Custom documentation"}).isVisible())) throw new Error("Custom workbench files did not render");
  if (!(await styled.getByText("No files to preview.").isVisible())) throw new Error("Empty workbench missing empty state");
  await styled.setViewportSize({width:1200,height:900});
  if (await styled.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)) throw new Error("Styled advanced components overflow desktop viewport");
  await styled.close();
  console.log("Styled React checks passed: compiled Tailwind, mobile and desktop, custom data and callbacks.");
  console.log("React registry smoke checks passed: 33 items mounted; interactive components responded to click and keyboard actions.");
} finally {
  if (browser) await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

if (findings.length) {
  console.error(`${findings.length} preview issues found. First 50:`);
  console.error(JSON.stringify(findings.slice(0, 50), null, 2));
  process.exitCode = 1;
} else {
  console.log("Full preview audit passed: all 3,803 designs rendered and showed a control response or a clear prototype boundary.");
}
