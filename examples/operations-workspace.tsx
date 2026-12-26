"use client";
import { useState } from "react";
import { DataGrid, type GridRow, type GridColumn } from "@/components/ui/data-grid";
import { NotificationCenter, type NotificationItem } from "@/components/ui/notification-center";
const initial: GridRow[] = [
  { id: "t1", name: "Northwind", status: "Ready", owner: "Maya" },
  { id: "t2", name: "Atlas", status: "Review", owner: "Noah" },
  { id: "t3", name: "Serenity", status: "Ready", owner: "Lin" },
];
const columns: GridColumn[] = [{ key: "name", label: "Project" }, { key: "status", label: "Status" }, { key: "owner", label: "Owner" }];
export default function OperationsWorkspace() {
  const [rows, setRows] = useState(initial);
  const [gridVersion, setGridVersion] = useState(0);
  const [selection, setSelection] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  function archive() {
    if (!selection.length) return;
    const count = rows.filter(row => selection.includes(row.id)).length;
    if (!count) return;
    setRows(previous => previous.filter(row => !selection.includes(row.id)));
    setGridVersion(n => n + 1);
    setNotifications(previous => [{ id: String(Date.now()), title: "Projects archived", detail: count + " sample records removed", time: "Now", read: false, tone: "success" }, ...previous]);
    setSelection([]);
  }
  return <main className="mx-auto grid max-w-4xl gap-5 p-4 sm:p-8">
    <header className="flex flex-wrap items-start justify-between gap-3"><div><h1 className="text-2xl font-semibold">Operations workspace</h1><p className="text-sm text-slate-600">Local project records and notifications.</p></div><NotificationCenter items={notifications} onChange={setNotifications} /></header>
    <DataGrid key={gridVersion} rows={rows} columns={columns} title="Projects" onSelectionChange={setSelection} />
    <div className="flex flex-wrap gap-3"><button onClick={archive} disabled={!rows.some(row => selection.includes(row.id))} className="rounded-md bg-slate-900 px-4 py-2 text-sm text-white disabled:opacity-40">Archive selected</button><button onClick={() => { setRows(initial); setGridVersion(n => n + 1); setSelection([]); setNotifications([]); }} className="rounded-md border px-4 py-2 text-sm">Reset sample</button></div>
    <p role="status" className="text-sm text-slate-600">{rows.length} projects remaining.</p>
  </main>;
}
