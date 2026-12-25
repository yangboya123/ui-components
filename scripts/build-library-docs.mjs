import fs from "node:fs";
const groups = {
  "Inputs & actions": [
    "button",
    "input",
    "textarea",
    "checkbox",
    "select",
    "switch",
    "radio-group",
    "slider",
    "multi-select",
    "file-dropzone",
    "date-range"
  ],
  "Feedback": [
    "alert",
    "badge",
    "progress",
    "skeleton",
    "empty-state",
    "toast",
    "notification-center"
  ],
  "Layout & data": [
    "card",
    "separator",
    "avatar",
    "table",
    "bento-workspace",
    "data-grid",
    "split-pane",
    "signal-explorer"
  ],
  "Navigation & overlays": [
    "tabs",
    "accordion",
    "dialog",
    "breadcrumb",
    "pagination",
    "tooltip",
    "command-palette",
    "stepper"
  ],
  "AI & motion": [
    "ai-prompt-composer",
    "workflow-run-monitor",
    "orb-presence",
    "glass-prompt",
    "terminal-workbench",
    "change-review",
    "focus-timeline",
    "activity-heatmap",
    "model-switchboard",
    "agent-flow",
    "context-deck"
  ]
};
const registry = JSON.parse(fs.readFileSync("registry.json","utf8"));
const preview = fs.readFileSync("scripts/react-preview.tsx","utf8");
const imports = preview.split("\n").filter(line=>line.startsWith("import ") && line.includes("./components/ui/"));
const states = preview.split("\n").filter(line=>line.includes(" = useState") || line.includes("= useState") || line.includes("=useState"));
const notes = {
  "model-switchboard": "Supply model metadata and use value/onValueChange to connect the selected profile to an actual inference provider.",
  "signal-explorer": "Supply numeric series by period. Each bar pair is keyboard-accessible and emits the selected original sample.",
  "agent-flow": "Supply stages and node statuses from your own workflow. selectedId/onSelect integrates the inspector into external state.",
  "context-deck": "Use included/onIncludedChange for controlled selection and onSelect to connect to a source viewer.",
  "data-grid": "Pass stable row IDs and column definitions; sorting, search and selection operate on the supplied rows.",
  "multi-select": "Use value and onValueChange for controlled forms; disabled options cannot be removed or selected.",
  "file-dropzone": "The callback returns actual File objects; upload them with your own service. The browser does not upload them by default.",
  "notification-center": "Supply notification data and update it in onChange; read and dismiss actions never mutate the supplied array.",
  "stepper": "Controlled current step. Applications can validate before accepting onStepChange.",
  "date-range": "Use ISO date strings and controlled value; native browser calendars support locale-specific input.",
  "activity-heatmap": "Supply one record per date in chronological order. Selection provides the original day data.",
  "split-pane": "The controlled size callback reports percentages. On narrow screens panels stack vertically.",
  "command-palette": "Pass your own actions and handle onAction to navigate or run an actual command. Arrow keys and Enter select a result.",
  "ai-prompt-composer": "Provide models and an asynchronous onSubmit handler. The payload includes the actual File objects; connect your own provider.",
  "workflow-run-monitor": "Pass steps, activeStep, paused and status from your running job. Handle onPausedChange and onRetry in the application.",
  "orb-presence": "Use initialState to indicate starting presence. It is a local interactive visual, not an AI service.",
  "dialog": "The modal uses native dialog. Supply a meaningful title, and use open/onOpenChange for controlled behavior.",
  "input": "Pair the input with a label using htmlFor and id, or supply an accessible name.",
  "textarea": "Pair the textarea with a visible label. Native input events are forwarded.",
  "tooltip": "Provide important information outside the tooltip too; it is supplemental.",
  "table": "Use TableCaption, TableHeader and TableHead to identify the data and columns.",
  "glass-prompt": "Connect onSubmit to your own prompt workflow; no request is made by default."
};
const examples = {
  "command-palette": '  return <CommandPalette actions={[{ icon: "+", title: "New project", detail: "Create a workspace", key: "N", group: "Workspace" }]} onAction={action => console.log(action.title)} />;',
  "ai-prompt-composer": '  return <AIPromptComposer models={["Fast", "Reasoning"]} onSubmit={async request => { console.log(request.prompt, request.model, request.files); }} />;',
  "workflow-run-monitor": '  const [paused, setPaused] = useState(false);\n  const [step, setStep] = useState(1);\n  return <WorkflowRunMonitor title="Build pipeline" runLabel="Run 42" steps={[["Fetch", "Sources loaded", "2s"], ["Build", "Compiling", "Running"], ["Deploy", "Waiting", "Queued"]]} activeStep={step} paused={paused} status={paused ? "Paused" : "Running"} onPausedChange={setPaused} onRetry={() => setStep(0)} />;'
};
const data = registry.items.map(item=>{
 const group = Object.keys(groups).find(name=>groups[name].includes(item.name));
 if(!group) throw Error("Missing group: "+item.name);
 const line=preview.split("\n").find(x=>x.trim().startsWith(item.name+": ") || x.trim().startsWith(JSON.stringify(item.name)+": "));
 if(!line) throw Error("Missing demo: "+item.name);
 const jsx=line.trim().slice(line.trim().indexOf(": ")+2).replace(/,$/,"");
 const used=imports.filter(x=>x.slice(7,x.indexOf(" from ")).replace(/[{}]/g,"").split(",").map(t=>t.trim()).some(n=>new RegExp("<"+n+"(?:[\\s/>])").test(jsx)));
 const localStates=states.filter(x=>{const names=x.match(/\[(\w+),\s*(\w+)\]/); return names && new RegExp("\\b"+names[2]+"\\b").test(jsx);});
 const body=examples[item.name] || [...localStates.map(s=>"  "+s.trim()),"  return ("+jsx+");"].join("\n");
 const usage=['"use client";',...(/useState(?:<|\()/.test(body)?['import { useState } from "react";']:[]),...used.map(x=>x.replace("./components/ui/","@/components/ui/")),"","export default function Example() {",body,"}",""].join("\n");
 const source=fs.readFileSync(item.files[0].path,"utf8");
 const api=source.split("\n").flatMap((line,i,lines)=>{
  if(/^export interface /.test(line) && !line.includes("}")) {
   const end=lines.findIndex((l,j)=>j>i && l==="}");
   return end>i?[lines.slice(i,end+1).join("\n")]:[line];
  }
  if(/^export (interface|type|function|default function) /.test(line)) return [line.replace(/\s*\{$/,"")];
  return [];
 }).join("\n\n");
 return {...item,group,usage,source,api,note:notes[item.name]||"Import the component and use the documented props. Source includes exported types and default values.", dependencies:used.map(x=>x.match(/ui\/([^"]+)/)?.[1]).filter(x=>x && x!==item.name)};
});
const output="window.UI_LIBRARY = "+JSON.stringify(data,null,2)+";\n";
if(process.argv.includes("--check")) {
 if(fs.readFileSync("library-data.js","utf8")!==output) throw Error("Run node scripts/build-library-docs.mjs to update documentation.");
} else fs.writeFileSync("library-data.js",output);
if(process.env.DOC_EXAMPLES_DIR){
 fs.mkdirSync(process.env.DOC_EXAMPLES_DIR,{recursive:true});
 for(const item of data) fs.writeFileSync(process.env.DOC_EXAMPLES_DIR+"/"+item.name+".tsx",item.usage);
}
console.log("Documentation in sync: "+data.length+" items");
