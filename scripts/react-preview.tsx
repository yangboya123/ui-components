import { useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "./components/ui/button";
import { Checkbox } from "./components/ui/checkbox";
import { Select } from "./components/ui/select";
import { RadioGroup } from "./components/ui/radio-group";
import { Slider } from "./components/ui/slider";
import { Avatar } from "./components/ui/avatar";
import { Breadcrumb } from "./components/ui/breadcrumb";
import { Table, TableCaption, TableHeader, TableBody, TableRow, TableHead, TableCell } from "./components/ui/table";
import { Pagination } from "./components/ui/pagination";
import { Tooltip } from "./components/ui/tooltip";
import { Toast } from "./components/ui/toast";
import { Badge } from "./components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Switch } from "./components/ui/switch";
import { Tabs } from "./components/ui/tabs";
import { AccordionItem } from "./components/ui/accordion";
import { Progress } from "./components/ui/progress";
import { Alert } from "./components/ui/alert";
import { Dialog } from "./components/ui/dialog";
import { EmptyState } from "./components/ui/empty-state";
import { Skeleton } from "./components/ui/skeleton";
import { Separator } from "./components/ui/separator";
import { CommandPalette } from "./components/ui/command-palette";
import AIPromptComposer from "./components/ui/ai-prompt-composer";
import WorkflowRunMonitor from "./components/ui/workflow-run-monitor";
import { TerminalWorkbench } from "./components/ui/terminal-workbench";
import { ChangeReview } from "./components/ui/change-review";
import { FocusTimeline } from "./components/ui/focus-timeline";
import { GlassPrompt } from "./components/ui/glass-prompt";
import { BentoWorkspace } from "./components/ui/bento-workspace";
import { OrbPresence } from "./components/ui/orb-presence";


import { DataGrid } from "./components/ui/data-grid";
import { MultiSelect } from "./components/ui/multi-select";
import { FileDropzone } from "./components/ui/file-dropzone";
import { NotificationCenter, type NotificationItem } from "./components/ui/notification-center";
import { Stepper } from "./components/ui/stepper";
import { DateRange } from "./components/ui/date-range";
import { ActivityHeatmap } from "./components/ui/activity-heatmap";
import { SplitPane } from "./components/ui/split-pane";

import { ModelSwitchboard } from "./components/ui/model-switchboard";
import { SignalExplorer } from "./components/ui/signal-explorer";
import { AgentFlow } from "./components/ui/agent-flow";
import { ContextDeck } from "./components/ui/context-deck";

import { DropdownMenu } from "./components/ui/dropdown-menu";
import { Popover } from "./components/ui/popover";
import { Sheet } from "./components/ui/sheet";
import { AlertDialog } from "./components/ui/alert-dialog";
import { Collapsible } from "./components/ui/collapsible";
import { ToggleGroup } from "./components/ui/toggle-group";
import { InputGroup } from "./components/ui/input-group";
import { PasswordInput } from "./components/ui/password-input";
import { InputOTP } from "./components/ui/input-otp";
import { Combobox } from "./components/ui/combobox";
import { Spinner } from "./components/ui/spinner";
import { ScrollArea } from "./components/ui/scroll-area";
import { ButtonGroup } from "./components/ui/button-group";
import { Field } from "./components/ui/field";
import { Calendar } from "./components/ui/calendar";
import { AspectRatio } from "./components/ui/aspect-ratio";
import { Kbd, KbdGroup } from "./components/ui/kbd";

// Each example mounts the exact registry component with useful example props.
function PreviewApp() {
  const slug = new URLSearchParams(location.search).get("item") || "button";
  const [saved,setSaved] = useState(false);
  const [enabled,setEnabled] = useState(false);
  const [page,setPage] = useState(1);
  const [toast,setToast] = useState(true);
  const [volume,setVolume] = useState(40);
  const [name,setName] = useState("");
  const [bio,setBio] = useState("");
  const [selected,setSelected] = useState("west");
  const [checked,setChecked] = useState(false);
  const [speed,setSpeed] = useState("standard");
  const [notifications,setNotifications] = useState<NotificationItem[]>([{id:"1",title:"Deployment ready",detail:"Your production build passed all checks.",time:"2m ago",read:false,tone:"success"},{id:"2",title:"Design review",detail:"The team left new feedback.",time:"18m ago",read:false,tone:"update"},{id:"3",title:"Storage limit",detail:"Review your workspace quota.",time:"Yesterday",read:true,tone:"warning"}]);
  const [wizardStep,setWizardStep] = useState(0);
  const [range,setRange] = useState({start:"2026-12-01",end:"2026-12-25"});
  const [action,setAction] = useState("");
  const [removed,setRemoved] = useState(false);
  const [formats,setFormats] = useState<string[]>(["bold"]);
  const [otp,setOtp] = useState("");
  const [framework,setFramework] = useState("");
  const [documentAction,setDocumentAction] = useState("");
  const [email,setEmail] = useState("");
  const examples: Record<string,ReactNode> = {
    "dropdown-menu": <div className="w-full max-w-xs space-y-4"><DropdownMenu label="Project actions" items={[{id:"edit",label:"Edit name",shortcut:"E"},{id:"duplicate",label:"Duplicate"},{id:"archive",label:"Archive",danger:true}]} onSelect={setAction}/><p role="status" className="text-sm text-slate-600">{action||"Choose an action"}</p></div>,
    "popover": <div className="min-h-64 w-full max-w-xs"><Popover label="Display options" title="Preferences"><label className="flex items-center gap-3 text-sm"><input type="checkbox" defaultChecked/> Show compact rows</label><label className="mt-3 flex items-center gap-3 text-sm"><input type="checkbox"/> Show archived items</label></Popover></div>,
    "sheet": <Sheet label="Open settings" title="Project settings"><div className="space-y-3 text-sm"><label className="block">Project name<input className="mt-1 w-full rounded-md border border-slate-300 p-2" defaultValue="Atlas"/></label><label className="flex items-center gap-2"><input type="checkbox" defaultChecked/> Email updates</label></div></Sheet>,
    "alert-dialog": <div className="space-y-3 text-center"><AlertDialog triggerLabel="Remove draft" title="Remove this draft?" description="This example removes the draft from its local state." confirmLabel="Remove" onConfirm={()=>setRemoved(true)}/><p role="status" className="text-sm text-slate-600">{removed?"Draft removed":"Draft is available"}</p></div>,
    "collapsible": <div className="w-full max-w-sm"><Collapsible title="Advanced settings"><p>Configure the refresh interval and display density.</p><label className="mt-3 block"><input type="checkbox"/> Compact mode</label></Collapsible></div>,
    "toggle-group": <div className="space-y-3 text-center"><ToggleGroup label="Text formatting" multiple options={[{value:"bold",label:"Bold"},{value:"italic",label:"Italic"},{value:"underline",label:"Underline"}]} defaultValue={["bold"]} onValueChange={setFormats}/><p role="status" className="text-sm text-slate-600">{formats.join(", ")||"None"}</p></div>,
    "input-group": <div className="w-full max-w-sm space-y-4"><InputGroup label="Website" leading="https://" placeholder="example.com"/><InputGroup label="Budget" leading="$" trailing="USD" type="number" min={0} defaultValue={120}/></div>,
    "password-input": <div className="w-full max-w-sm"><PasswordInput label="Password" placeholder="Enter password" autoComplete="new-password"/></div>,
    "input-otp": <div className="w-full max-w-sm space-y-3"><InputOTP label="Verification code" onValueChange={setOtp}/><p role="status" className="text-sm text-slate-600">{otp.length===6?"Code complete":otp.length+" of 6 digits"}</p></div>,
    "combobox": <div className="min-h-56 w-full max-w-sm space-y-3"><Combobox label="Choose framework" options={[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}]} onValueChange={setFramework}/><p role="status" className="text-sm text-slate-600">{framework||"No selection"}</p></div>,
    "spinner": <div className="flex flex-wrap items-center justify-center gap-5"><Spinner size="sm" label="Saving"/><Spinner label="Loading"/><Spinner size="lg" label="Syncing"/></div>,
    "scroll-area": <div className="w-full max-w-xs"><ScrollArea label="Project files" height={168}>{Array.from({length:12},(_,i)=><div key={i} className="border-b border-slate-100 px-4 py-2 text-sm text-slate-800">Project file {String(i+1).padStart(2,"0")}.pdf</div>)}</ScrollArea></div>,
    "button-group": <div className="space-y-3 text-center"><ButtonGroup label="Document actions" items={[{id:"copy",label:"Copy"},{id:"share",label:"Share"},{id:"export",label:"Export"}]} onAction={setDocumentAction}/><p role="status" className="text-sm text-slate-600">{documentAction||"Select an action"}</p></div>,
    "field": <div className="w-full max-w-sm"><Field label="Email address" description="Used for account notifications." error={email&&!email.includes("@")?"Enter a valid email address.":undefined} required>{props=><input {...props} type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 aria-[invalid=true]:border-red-700 focus-visible:outline-2 focus-visible:outline-indigo-600" placeholder="name@example.com"/>}</Field></div>,
    "calendar": <Calendar label="Appointment date" defaultValue="2026-12-25"/>,
    "aspect-ratio": <div className="w-full max-w-sm space-y-2"><AspectRatio ratio={16/9} className="border border-slate-300 bg-slate-100"><div className="grid h-full place-items-center"><span className="rounded-md border border-slate-300 bg-white px-3 py-1 font-mono text-sm text-slate-700">16 : 9</span></div></AspectRatio><p className="text-xs text-slate-600">Responsive media container</p></div>,
    "kbd": <div className="w-full max-w-xs space-y-3"><div className="flex items-center justify-between"><span className="text-sm text-slate-700">Search</span><KbdGroup label="Control K"><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup></div><div className="flex items-center justify-between"><span className="text-sm text-slate-700">Dismiss</span><Kbd>Esc</Kbd></div></div>,
    button: <div className="flex flex-wrap items-center justify-center gap-3"><Button onClick={()=>setSaved(true)}>{saved?"Saved":"Save changes"}</Button><Button variant="outline" onClick={()=>setSaved(false)}>Reset</Button></div>,
    badge: <div className="flex flex-wrap justify-center gap-3"><Badge variant="success">Ready</Badge><Badge variant="warning">Review</Badge><Badge variant="info">In progress</Badge></div>,
    card: <Card className="w-full max-w-sm"><CardHeader><CardTitle>Team workspace</CardTitle></CardHeader><CardContent><p className="mb-4 text-sm text-slate-600">Manage your team and project preferences.</p><Button onClick={()=>setSaved(true)}>{saved?"Settings opened":"Manage settings"}</Button></CardContent></Card>,
    input: <div className="w-full max-w-sm space-y-3"><label className="text-sm font-medium" htmlFor="name">Profile name</label><Input id="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Ada Lovelace"/><p role="status" className="text-xs text-slate-600">{name? "Preview: "+name:"Enter your display name"}</p></div>,
    textarea: <div className="w-full max-w-sm space-y-3"><label className="text-sm font-medium" htmlFor="bio">Profile bio</label><Textarea id="bio" value={bio} onChange={e=>setBio(e.target.value)} placeholder="Tell us about yourself…"/><p role="status" className="text-xs text-slate-600">{bio.length} characters</p></div>,
    switch: <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4"><Switch label="Email notifications" checked={enabled} onCheckedChange={setEnabled}/><p role="status" className="mt-3 text-xs text-slate-600">{enabled?"Notifications enabled":"Notifications disabled"}</p></div>,
    tabs: <div className="w-full max-w-md"><Tabs label="Profile sections" defaultValue="overview" tabs={[{value:"overview",label:"Overview",content:<p className="p-3 text-sm">Your workspace at a glance.</p>},{value:"details",label:"Details",content:<p className="p-3 text-sm">Profile settings and contact details.</p>}]}/></div>,
    accordion: <div className="w-full max-w-md"><AccordionItem title="How do I install this?"><p className="text-sm">Copy the install command into your React project.</p></AccordionItem><AccordionItem title="Can I customize it?"><p className="text-sm">Yes, edit Tailwind classes and props.</p></AccordionItem></div>,
    progress: <div className="w-full max-w-sm space-y-4"><Progress value={volume} label="Upload progress"/><Slider label="Progress" min={0} max={100} value={volume} onValueChange={setVolume}/></div>,
    alert: <div className="w-full max-w-sm"><Alert title="Connection ready" variant="success">All services are available.</Alert></div>,
    dialog: <Dialog title="Profile details" description="Edit your profile information." trigger={<Button>Open dialog</Button>}><Input aria-label="Display name" placeholder="Ada Lovelace"/></Dialog>,
    "empty-state": <EmptyState title="No results" description="Try a different search or clear your filters."/>,
    skeleton: <div className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4"><div className="flex gap-3"><Skeleton className="h-12 w-12 rounded-full"/><div className="flex-1 space-y-2"><Skeleton className="h-4 w-3/4"/><Skeleton className="h-3 w-1/2"/></div></div><Skeleton className="h-20 w-full"/></div>,
    separator: <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4"><p className="text-sm font-semibold">Workspace</p><p className="text-xs text-slate-600">Your general settings</p><Separator className="my-4"/><p className="text-sm font-semibold">Preferences</p></div>,
    checkbox: <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4"><Checkbox label="Accept terms" checked={checked} onCheckedChange={setChecked}/><p role="status" className="mt-3 text-xs text-slate-600">{checked?"Accepted":"Awaiting consent"}</p></div>,
    select: <div className="w-full max-w-sm space-y-3"><label htmlFor="region" className="text-sm font-medium">Region</label><Select id="region" value={selected} onChange={e=>setSelected(e.target.value)}><option value="east">East</option><option value="west">West</option><option value="central">Central</option></Select><p role="status" className="text-xs text-slate-600">Selected: {selected}</p></div>,
    "radio-group": <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4"><RadioGroup label="Delivery speed" name="speed" options={[{value:"standard",label:"Standard"},{value:"express",label:"Express"}]} value={speed} onValueChange={setSpeed}/></div>,
    slider: <div className="w-full max-w-sm space-y-2"><Slider label="Volume" min={0} max={100} value={volume} onValueChange={setVolume}/><p className="text-sm text-slate-600" role="status">{volume}%</p></div>,
    avatar: <div className="flex items-center gap-3"><Avatar name="Ada Lovelace"/><Avatar name="Grace Hopper"/><Avatar name="Alan Turing"/></div>,
    breadcrumb: <Breadcrumb items={[{label:"Home",href:"#home"},{label:"Projects",href:"#projects"},{label:"Settings"}]}/>,
    table: <div className="w-full max-w-md"><Table aria-label="Recent activity"><TableCaption>Recent activity</TableCaption><TableHeader><TableRow><TableHead>Event</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Profile updated</TableCell><TableCell><Badge variant="success">Done</Badge></TableCell></TableRow><TableRow><TableCell>Release review</TableCell><TableCell><Badge variant="warning">Pending</Badge></TableCell></TableRow></TableBody></Table></div>,
    pagination: <Pagination page={page} pageCount={5} onPageChange={setPage}/>,
    tooltip: <Tooltip content="See more information"><Button variant="outline">Hover or focus</Button></Tooltip>,
    toast: toast?<Toast title="Changes saved" onDismiss={()=>setToast(false)}/>:<Button onClick={()=>setToast(true)}>Show notification</Button>,
    "command-palette": <CommandPalette/>,
    "ai-prompt-composer": <AIPromptComposer/>,
    "workflow-run-monitor": <WorkflowRunMonitor/>,
    "orb-presence": <OrbPresence/>,
    "bento-workspace": <BentoWorkspace/>,
    "glass-prompt": <GlassPrompt/>,
    "terminal-workbench": <TerminalWorkbench/>,
    "change-review": <ChangeReview/>,
    "focus-timeline": <FocusTimeline/>,
    "data-grid": <DataGrid title="Transactions" columns={[{key:"name",label:"Client"},{key:"amount",label:"Amount"},{key:"status",label:"Status"}]} rows={[{id:"A01",name:"Acme Studio",amount:420,status:"Paid"},{id:"A02",name:"Northstar",amount:180,status:"Pending"},{id:"A03",name:"Monograph",amount:950,status:"Paid"},{id:"A04",name:"Forma",amount:230,status:"Draft"}]} pageSize={2}/>,
    "multi-select": <MultiSelect label="Team roles" options={[{value:"design",label:"Design"},{value:"eng",label:"Engineering"},{value:"product",label:"Product"},{value:"ops",label:"Operations"}]} defaultValue={["design"]}/>,
    "file-dropzone": <FileDropzone accept=".pdf,.txt,image/*" maxBytes={5242880}/>,
    "notification-center": <NotificationCenter items={notifications} onChange={setNotifications}/>,
    "stepper": <Stepper steps={[{id:"a",label:"Workspace",detail:"Choose your project"},{id:"b",label:"Invite team",detail:"Set access permissions"},{id:"c",label:"Launch",detail:"Review and publish"}]} step={wizardStep} onStepChange={setWizardStep}/>,
    "date-range": <DateRange value={range} onChange={setRange}/>,
    "activity-heatmap": <ActivityHeatmap days={Array.from({length:28},(_,i)=>({date:"2026-12-"+String(i+1).padStart(2,"0"),count:(i*7+i%3)%12}))}/>,
    "model-switchboard": <ModelSwitchboard models={[{id:"nova",name:"Nova",detail:"Balanced reasoning",quality:86,speed:82,price:"Standard",tone:"lime"},{id:"atlas",name:"Atlas",detail:"Deep analysis",quality:98,speed:54,price:"Premium",tone:"violet"},{id:"pulse",name:"Pulse",detail:"Fast responses",quality:70,speed:98,price:"Economy",tone:"blue"}]}/>,
    "signal-explorer": <SignalExplorer periods={[{id:"today",label:"24h",points:[{label:"01:00",primary:46,secondary:39},{label:"05:00",primary:58,secondary:46},{label:"09:00",primary:91,secondary:79},{label:"13:00",primary:74,secondary:66},{label:"17:00",primary:108,secondary:96},{label:"21:00",primary:87,secondary:82}]},{id:"week",label:"7d",points:[{label:"Mon",primary:120,secondary:95},{label:"Tue",primary:155,secondary:128},{label:"Wed",primary:98,secondary:82},{label:"Thu",primary:160,secondary:145},{label:"Fri",primary:190,secondary:175}]}]}/>,
    "agent-flow": <AgentFlow stages={[{id:"input",label:"Input",nodes:[{id:"brief",label:"Read brief",detail:"12 sources indexed and normalized.",status:"done"}]},{id:"process",label:"Parallel agents",nodes:[{id:"research",label:"Research",detail:"Comparing the source evidence.",status:"active"},{id:"design",label:"Design",detail:"Generating candidate layouts.",status:"done"}]},{id:"output",label:"Output",nodes:[{id:"review",label:"Review",detail:"Awaiting the parallel agents.",status:"queued"}]}]}/>,
    "context-deck": <ContextDeck sources={[{id:"brief",title:"Product brief",kind:"Document",detail:"8 pages · updated today",excerpt:"We are designing a collaborative workspace that makes complex product decisions easier to understand."},{id:"research",title:"Research notes",kind:"Notes",detail:"14 observations · yesterday",excerpt:"Participants need clearer feedback, stronger context, and less time switching between tools."},{id:"data",title:"Usage metrics",kind:"Dataset",detail:"2,408 rows · last week",excerpt:"Most active sessions involve navigation, document review, and saving reusable components."}]}/>,
    "split-pane": <SplitPane left={<div className="space-y-3 text-sm"><b>Project files</b><p>Overview.md</p><p>Components.tsx</p><p>Theme.css</p></div>} right={<div className="text-sm"><b>Preview</b><p className="mt-3 text-slate-300">Resize the panels with the slider.</p></div>}/>,
  };
  const example=examples[slug];
  if (!Object.prototype.hasOwnProperty.call(examples,slug)) return <p role="alert" className="p-5">Component not found.</p>;
  return <main data-preview-ready={slug} className="grid min-h-0 w-full min-w-0 place-items-center p-3 sm:p-5"><div className="w-full min-w-0 max-w-4xl [&>section]:w-full [&>section]:min-w-0 flex flex-col items-center">{example}</div></main>;
}
const root=document.getElementById("root");
if(!root) throw Error("Missing React preview root");
createRoot(root).render(<PreviewApp/>);
