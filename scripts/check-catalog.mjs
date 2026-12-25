import fs from "node:fs";

const read = (path) => fs.readFileSync(path, "utf8");
const componentsSource = read("components.js");
const componentsStart = componentsSource.indexOf("[");
const componentsEnd = componentsSource.lastIndexOf("]");
if (componentsStart < 0 || componentsEnd <= componentsStart) throw new Error("components.js array was not found");
const components = JSON.parse(componentsSource.slice(componentsStart, componentsEnd + 1));

const studioSource = read("studio.js");
const studioStart = studioSource.indexOf("{");
const studioEnd = studioSource.indexOf("\n};", studioStart);
if (studioStart < 0 || studioEnd < 0) throw new Error("studio.js data object was not found");
const studio = JSON.parse(studioSource.slice(studioStart, studioEnd + 2));

function arrayEnd(source, start) {
  let depth = 0;
  let quote = "";
  let escaped = false;
  for (let i = start; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = "";
      continue;
    }
    if (char === "'" || char === '"') quote = char;
    else if (char === "[") depth++;
    else if (char === "]" && --depth === 0) return i;
  }
  throw new Error("Unclosed signatureRecipes array");
}

const signatureMarker = studioSource.indexOf("const signatureRecipes");
if (signatureMarker < 0) throw new Error("signatureRecipes were not found");
const signatureStart = studioSource.indexOf("[", signatureMarker);
const signatureEnd = arrayEnd(studioSource, signatureStart);
const signatureSource = studioSource.slice(signatureStart + 1, signatureEnd);

function topLevelObjects(source) {
  const result = [];
  let depth = 0;
  let start = -1;
  let quote = "";
  let escaped = false;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = "";
      continue;
    }
    if (char === "'" || char === '"') quote = char;
    else if (char === "{") {
      if (depth++ === 0) start = i;
    } else if (char === "}" && --depth === 0 && start >= 0) {
      result.push(source.slice(start, i + 1));
      start = -1;
    }
  }
  return result;
}

const signatureItems = topLevelObjects(signatureSource).map((item) => {
  const match = item.match(/\bname:\s*"([^"]+)"/);
  if (!match) throw new Error("A signature recipe is missing its name");
  return { name: match[1], variants: 1 };
});
const modernMarker = studioSource.indexOf('const modernRecipes = ');
const modernEnd = studioSource.indexOf(';\nstudio.recipes.unshift(...modernRecipes)', modernMarker);
const modernItems = JSON.parse(studioSource.slice(modernMarker + 'const modernRecipes = '.length, modernEnd));
const studiesMarker=studioSource.indexOf("const interactionStudies = ");
const studiesStart=studioSource.indexOf("[",studiesMarker);
const studies=JSON.parse(studioSource.slice(studiesStart,arrayEnd(studioSource,studiesStart)+1));
const baseNames = new Set(components.map((item) => item.name));
const studioNames = new Set(studio.recipes.map((item) => item.name));
const allNames = new Set(baseNames);
for (const item of studio.recipes) allNames.add(item.name);
for (const item of signatureItems) allNames.add(item.name);
for (const item of modernItems) { if (allNames.has(item.name)) throw new Error('Duplicate modern component: '+item.name); allNames.add(item.name); }
for(const item of studies){if(allNames.has(item.name))throw new Error("Duplicate interaction study: "+item.name);allNames.add(item.name);}
const variants = studies.reduce((sum,item)=>sum+item.variants.length,0)+modernItems.reduce((sum,item)=>sum+item.variants.length,0) + components.reduce((sum, item) => sum + item.variants.length, 0)
  + studio.recipes.reduce((sum, item) => sum + item.variants.length, 0)
  + signatureItems.reduce((sum, item) => sum + item.variants, 0);

const registry = JSON.parse(read("registry.json"));
const installPage = read("registry.html");
const start = installPage.indexOf("const registryItems = ")+ "const registryItems = ".length;
const end = installPage.indexOf(";\nconst $=",start);
const installItems = JSON.parse(installPage.slice(start,end));
if (JSON.stringify(installItems.map(({preview,zh,...item})=>item))!==JSON.stringify(registry.items)) throw new Error("Installation directory is out of sync with registry");
const catalogSyncedItems = registry.items.filter((item) => ["command-palette", "ai-prompt-composer", "workflow-run-monitor"].includes(item.name));
for (const item of modernItems) { const registered = registry.items.find(x=>x.name===item.registrySlug); if (!registered || read(registered.files[0].path)!==item.reactCode) throw new Error('Modern catalog source mismatch: '+item.name); }
const registrySources = catalogSyncedItems.map((item) => read(item.files[0].path));
for (const item of registry.items) {
  if (!item.name || !Array.isArray(item.files) || !item.files.length) throw new Error("Registry items need a name and at least one source file");
  for (const file of item.files) if (!fs.existsSync(file.path)) throw new Error(`Missing registry source: ${file.path}`);
}
const reactValues = [];
for (let cursor = 0; (cursor = studioSource.indexOf("reactCode:", cursor)) >= 0;) {
  const quote = studioSource.indexOf('"', cursor + "reactCode:".length);
  if (quote < 0) break;
  let escaped = false;
  let end = quote + 1;
  for (; end < studioSource.length; end++) {
    const char = studioSource[end];
    if (escaped) escaped = false;
    else if (char === "\\") escaped = true;
    else if (char === '"') break;
  }
  if (end >= studioSource.length) throw new Error("Unclosed embedded React source");
  reactValues.push(JSON.parse(studioSource.slice(quote, end + 1)));
  cursor = end + 1;
}
const embedded = reactValues.slice(-registrySources.length);
if (embedded.length !== registrySources.length
  || embedded.some((source, index) => source !== registrySources[index])) {
  throw new Error("React code shown in the catalog is out of sync with registry/ui source files");
}

const duplicateNames = components.map((item) => item.name).filter((name, i, list) => list.indexOf(name) !== i);
if (duplicateNames.length) throw new Error("Duplicate component family names: " + [...new Set(duplicateNames)].join(", "));
if (allNames.size !== 1056 || variants !== 2844) {
  throw new Error(`Catalog count drift: expected 1056 families / 2844 designs, found ${allNames.size} / ${variants}`);
}
for (const path of ["README.md", "AUDIT.md", "ADVANCED.md"]) {
  if (!read(path).includes("1,056") || !read(path).includes("2,844")) {
    throw new Error(`${path} does not show the current merged catalog counts`);
  }
}

console.log(`Catalog check passed: ${allNames.size} families / ${variants} designs; ${registry.items.length} registry items valid and ${registrySources.length + modernItems.length} catalog React embeds in sync.`);
