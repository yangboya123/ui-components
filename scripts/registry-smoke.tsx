import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "./components/ui/button";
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

function RegistrySmokeApp() {
  const [enabled, setEnabled] = useState(false);
  const [buttonState, setButtonState] = useState("idle");
  return (
    <main>
      <Button data-testid="button" onClick={() => setButtonState("saved")}>Save changes</Button>
      <output data-testid="button-state">{buttonState}</output>
      <Badge data-testid="badge" variant="success">Ready</Badge>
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
    </main>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("Registry smoke root is missing");
createRoot(root).render(<RegistrySmokeApp />);
