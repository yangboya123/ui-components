import { useState } from "react";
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

function RegistrySmokeApp() {
  const [enabled, setEnabled] = useState(false);
  const [buttonState, setButtonState] = useState("idle");
  const [page, setPage] = useState(1);
  const [toastVisible, setToastVisible] = useState(true);
  const [workflowPaused,setWorkflowPaused]=useState(false);
  const [workflowStep,setWorkflowStep]=useState(1);
  const [requestStatus,setRequestStatus]=useState("");
  if (new URLSearchParams(location.search).has("integration")) return <main>
    <CommandPalette actions={[{icon:"+", title:"Create invoice", detail:"Billing", key:"I", group:"Finance"}]} onAction={a=>setButtonState(a.title)}/>
    <output data-testid="command-result">{buttonState}</output>
    <AIPromptComposer models={["Custom model"]} onSubmit={async req=>setRequestStatus(req.model+": "+req.prompt+": "+req.files.map(f=>f.name).join(","))}/>
    <output data-testid="request-result">{requestStatus}</output>
    <WorkflowRunMonitor title="Customer pipeline" runLabel="Job 14" steps={[["Compile","Ready","2s"],["Deploy","Running","3s"]]} activeStep={workflowStep} paused={workflowPaused} status={workflowPaused?"Customer paused":"Customer running"} onPausedChange={setWorkflowPaused} onRetry={()=>setWorkflowStep(0)}/>
    <output data-testid="workflow-step">{workflowStep}</output>
  </main>;
  if (new URLSearchParams(location.search).has("advanced")) return <main className="mx-auto grid grid-cols-1 max-w-4xl gap-5 p-3 sm:p-6 [&>section]:w-full [&>section]:min-w-0">
    <CommandPalette />
    <AIPromptComposer />
    <WorkflowRunMonitor />
    <OrbPresence />
    <BentoWorkspace data={{project:"Customer project",headline:"A longer project headline that must wrap without covering the graph.",progress:105,history:[3,12,25,40,60,80,100],note:"A real customer note"}} />
    <GlassPrompt onSubmit={(prompt, mode)=>setButtonState(mode+": "+prompt)} />
    <output data-testid="custom-prompt">{buttonState}</output>
    <TerminalWorkbench title="Customer files" files={[{name:"long-example-configuration-file.json",language:"JSON",lines:["{\\\"version\\\": 1}"]},{name:"documentation-with-a-long-title.md",language:"Markdown",lines:["# Custom documentation"]}]} />
    <TerminalWorkbench title="Empty workspace" files={[]} />
    <ChangeReview />
    <FocusTimeline />
  </main>;
  return (
    <main>
      <Button data-testid="button" onClick={() => setButtonState("saved")}>Save changes</Button>
      <output data-testid="button-state">{buttonState}</output>
      <Badge data-testid="badge" variant="success">Ready</Badge>
      <Checkbox label="Accept terms" />
      <Select aria-label="Region" defaultValue="west"><option value="east">East</option><option value="west">West</option></Select>
      <RadioGroup label="Delivery speed" name="delivery" options={[{ value: "standard", label: "Standard" }, { value: "express", label: "Express" }]} defaultValue="standard" />
      <Slider label="Volume" min={0} max={10} defaultValue={5} />
      <Avatar name="Ada Lovelace" />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Settings" }]} />
      <Table aria-label="Recent activity"><TableCaption>Recent activity</TableCaption><TableHeader><TableRow><TableHead>Event</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Profile updated</TableCell></TableRow></TableBody></Table>
      <Pagination page={page} pageCount={3} onPageChange={setPage} />
      <Tooltip content="Help details"><button type="button">Show help</button></Tooltip>
      {toastVisible ? <Toast title="Saved" onDismiss={() => setToastVisible(false)} /> : null}
      <Card data-testid="card"><CardHeader><CardTitle>Summary</CardTitle></CardHeader><CardContent>Account overview</CardContent></Card>
      <Input aria-label="Profile name" data-testid="input" />
      <Textarea aria-label="Profile bio" data-testid="textarea" />
      <Switch label="Email notifications" checked={enabled} onCheckedChange={setEnabled} />
      <Tabs label="Profile sections" defaultValue="overview" tabs={[
        { value: "overview", label: "Overview", content: <p data-testid="overview-panel">Overview content</p> },
        { value: "details", label: "Details", content: <p data-testid="details-panel">Details content</p> },
      ]} />
      <AccordionItem title="Advanced options"><p data-testid="accordion-content">Advanced content</p></AccordionItem>
      <Progress value={150} label="Upload progress" data-testid="progress" />
      <Alert title="Connection ready" variant="success">All services are available.</Alert>
      <Dialog title="Profile details" description="Edit profile information." trigger={<Button>Open dialog</Button>}><p>Dialog body</p></Dialog>
      <EmptyState title="No results" description="Try a different search." />
      <Skeleton data-testid="skeleton" className="h-8 w-32" />
      <Separator decorative={false} />
      <CommandPalette />
      <AIPromptComposer />
      <WorkflowRunMonitor />
      <OrbPresence />
      <BentoWorkspace />
      <GlassPrompt />
      <TerminalWorkbench />
      <ChangeReview />
      <FocusTimeline />
    </main>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("Registry smoke root is missing");
createRoot(root).render(<RegistrySmokeApp />);
