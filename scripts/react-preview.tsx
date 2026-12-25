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
  const examples: Record<string,ReactNode> = {
    button: <div className="flex flex-wrap items-center justify-center gap-3"><Button onClick={()=>setSaved(true)}>{saved?"Saved":"Save changes"}</Button><Button variant="outline" onClick={()=>setSaved(false)}>Reset</Button></div>,
    badge: <div className="flex flex-wrap justify-center gap-3"><Badge variant="success">Ready</Badge><Badge variant="warning">Review</Badge><Badge variant="info">In progress</Badge></div>,
    card: <Card className="w-full max-w-sm"><CardHeader><CardTitle>Team workspace</CardTitle></CardHeader><CardContent><p className="mb-4 text-sm text-slate-500">Manage your team and project preferences.</p><Button onClick={()=>setSaved(true)}>{saved?"Settings opened":"Manage settings"}</Button></CardContent></Card>,
    input: <div className="w-full max-w-sm space-y-3"><label className="text-sm font-medium" htmlFor="name">Profile name</label><Input id="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Ada Lovelace"/><p role="status" className="text-xs text-slate-500">{name? "Preview: "+name:"Enter your display name"}</p></div>,
    textarea: <div className="w-full max-w-sm space-y-3"><label className="text-sm font-medium" htmlFor="bio">Profile bio</label><Textarea id="bio" value={bio} onChange={e=>setBio(e.target.value)} placeholder="Tell us about yourself…"/><p role="status" className="text-xs text-slate-500">{bio.length} characters</p></div>,
    switch: <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4"><Switch label="Email notifications" checked={enabled} onCheckedChange={setEnabled}/><p role="status" className="mt-3 text-xs text-slate-500">{enabled?"Notifications enabled":"Notifications disabled"}</p></div>,
    tabs: <div className="w-full max-w-md"><Tabs label="Profile sections" defaultValue="overview" tabs={[{value:"overview",label:"Overview",content:<p className="p-3 text-sm">Your workspace at a glance.</p>},{value:"details",label:"Details",content:<p className="p-3 text-sm">Profile settings and contact details.</p>}]}/></div>,
    accordion: <div className="w-full max-w-md"><AccordionItem title="How do I install this?"><p className="text-sm">Copy the install command into your React project.</p></AccordionItem><AccordionItem title="Can I customize it?"><p className="text-sm">Yes, edit Tailwind classes and props.</p></AccordionItem></div>,
    progress: <div className="w-full max-w-sm space-y-4"><Progress value={volume} label="Upload progress"/><Slider label="Progress" min={0} max={100} value={volume} onValueChange={setVolume}/></div>,
    alert: <div className="w-full max-w-sm"><Alert title="Connection ready" variant="success">All services are available.</Alert></div>,
    dialog: <Dialog title="Profile details" description="Edit your profile information." trigger={<Button>Open dialog</Button>}><Input aria-label="Display name" placeholder="Ada Lovelace"/></Dialog>,
    "empty-state": <EmptyState title="No results" description="Try a different search or clear your filters."/>,
    skeleton: <div className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4"><div className="flex gap-3"><Skeleton className="h-12 w-12 rounded-full"/><div className="flex-1 space-y-2"><Skeleton className="h-4 w-3/4"/><Skeleton className="h-3 w-1/2"/></div></div><Skeleton className="h-20 w-full"/></div>,
    separator: <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4"><p className="text-sm font-semibold">Workspace</p><p className="text-xs text-slate-500">Your general settings</p><Separator className="my-4"/><p className="text-sm font-semibold">Preferences</p></div>,
    checkbox: <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4"><Checkbox label="Accept terms" checked={checked} onCheckedChange={setChecked}/><p role="status" className="mt-3 text-xs text-slate-500">{checked?"Accepted":"Awaiting consent"}</p></div>,
    select: <div className="w-full max-w-sm space-y-3"><label htmlFor="region" className="text-sm font-medium">Region</label><Select id="region" value={selected} onChange={e=>setSelected(e.target.value)}><option value="east">East</option><option value="west">West</option><option value="central">Central</option></Select><p role="status" className="text-xs text-slate-500">Selected: {selected}</p></div>,
    "radio-group": <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4"><RadioGroup label="Delivery speed" name="speed" options={[{value:"standard",label:"Standard"},{value:"express",label:"Express"}]} value={speed} onValueChange={setSpeed}/></div>,
    slider: <div className="w-full max-w-sm space-y-2"><Slider label="Volume" min={0} max={100} value={volume} onValueChange={setVolume}/><p className="text-sm text-slate-500" role="status">{volume}%</p></div>,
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
  };
  const example=examples[slug];
  if (!Object.prototype.hasOwnProperty.call(examples,slug)) return <p role="alert" className="p-5">Component not found.</p>;
  return <main data-preview-ready={slug} className="grid min-h-0 w-full min-w-0 place-items-center p-3 sm:p-5"><div className="w-full min-w-0 max-w-4xl [&>section]:w-full [&>section]:min-w-0 flex flex-col items-center">{example}</div></main>;
}
const root=document.getElementById("root");
if(!root) throw Error("Missing React preview root");
createRoot(root).render(<PreviewApp/>);
