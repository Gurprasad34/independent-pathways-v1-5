"use client";

import { Trash2, X } from "lucide-react";
import { useMemo, useState } from "react";

type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  status: string;
  createdAt: string;
};

type Job = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  position: string;
  experience: string | null;
  status: string;
  createdAt: string;
};

type DeleteTarget =
  | { type: "contact"; id: number; name: string }
  | { type: "job"; id: number; name: string }
  | null;

const contactStatuses = [["NEW", "New"], ["CONTACTED", "Contacted"], ["CLOSED", "Closed"]] as const;
const jobStatuses = [["NEW", "New"], ["INTERVIEW_SCHEDULED", "Interview Scheduled"], ["HIRED", "Hired"], ["REJECTED", "Rejected"]] as const;

function statusClass(status: string) {
  switch (status) {
    case "NEW": return "bg-green/10 text-green";
    case "CONTACTED": return "bg-blue/10 text-blue";
    case "INTERVIEW_SCHEDULED": return "bg-amber-100 text-amber-800";
    case "HIRED": return "bg-purple-100 text-purple-800";
    case "REJECTED": return "bg-red-100 text-red-700";
    default: return "bg-slate-200 text-slate-700";
  }
}

function formatDate(value: string) { return new Date(value).toLocaleString(); }

export default function AdminDashboard({ initialContacts, initialJobs }: { initialContacts: Contact[]; initialJobs: Job[] }) {
  const [contacts, setContacts] = useState(initialContacts);
  const [jobs, setJobs] = useState(initialJobs);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [error, setError] = useState("");
  const counts = useMemo(() => ({ contacts: contacts.length, jobs: jobs.length }), [contacts.length, jobs.length]);

  async function updateStatus(type: "contact" | "job", id: number, status: string) {
    const key = `${type}-${id}-status`;
    setBusyKey(key); setError("");
    try {
      const response = await fetch(`/api/admin/${type === "contact" ? "contacts" : "jobs"}/${id}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Status could not be updated.");
      if (type === "contact") setContacts((items) => items.map((item) => item.id === id ? { ...item, status } : item));
      else setJobs((items) => items.map((item) => item.id === id ? { ...item, status } : item));
    } catch (err) { setError(err instanceof Error ? err.message : "Status could not be updated."); }
    finally { setBusyKey(null); }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const target = deleteTarget;
    setBusyKey(`${target.type}-${target.id}-delete`); setError("");
    try {
      const response = await fetch(`/api/admin/${target.type === "contact" ? "contacts" : "jobs"}/${target.id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Item could not be deleted.");
      if (target.type === "contact") setContacts((items) => items.filter((item) => item.id !== target.id));
      else setJobs((items) => items.filter((item) => item.id !== target.id));
      setDeleteTarget(null);
    } catch (err) { setError(err instanceof Error ? err.message : "Item could not be deleted."); }
    finally { setBusyKey(null); }
  }

  return (
    <>
      {error && <div className="mb-6 rounded-xl bg-red-50 p-4 font-semibold text-red-700">{error}</div>}
      <section className="mb-8 grid gap-5 sm:grid-cols-2">
        <div className="card"><p className="text-sm font-semibold text-slate-500">Client Inquiries</p><p className="mt-2 text-4xl font-bold text-navy">{counts.contacts}</p></div>
        <div className="card"><p className="text-sm font-semibold text-slate-500">Job Applications</p><p className="mt-2 text-4xl font-bold text-navy">{counts.jobs}</p></div>
      </section>

      <section className="card overflow-x-auto">
        <h2 className="mb-5 text-2xl font-bold text-navy">Client Inquiries ({contacts.length})</h2>
        <table className="admin-table w-full min-w-[980px]">
          <thead><tr><th>Date</th><th>Name</th><th>Contact</th><th>Message</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{contacts.length === 0 ? <tr><td colSpan={6} className="py-10 text-center text-slate-500">No client inquiries yet.</td></tr> : contacts.map((contact) => (
            <tr key={contact.id}>
              <td>{formatDate(contact.createdAt)}</td><td>{contact.name}</td><td>{contact.email}<br />{contact.phone || "—"}</td><td className="max-w-md">{contact.message || "No message provided"}</td>
              <td><div className="space-y-2"><span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${statusClass(contact.status)}`}>{contactStatuses.find(([value]) => value === contact.status)?.[1] || contact.status}</span><select className="field min-w-40 py-2 text-sm" value={contact.status} disabled={busyKey === `contact-${contact.id}-status`} onChange={(event) => updateStatus("contact", contact.id, event.target.value)}>{contactStatuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div></td>
              <td><button type="button" className="inline-flex items-center gap-2 font-semibold text-red-600 hover:text-red-800" onClick={() => setDeleteTarget({ type: "contact", id: contact.id, name: contact.name })}><Trash2 className="h-4 w-4" />Delete</button></td>
            </tr>))}</tbody>
        </table>
      </section>

      <section className="card mt-8 overflow-x-auto">
        <h2 className="mb-5 text-2xl font-bold text-navy">Job Applications ({jobs.length})</h2>
        <table className="admin-table w-full min-w-[1000px]">
          <thead><tr><th>Date</th><th>Name</th><th>Position</th><th>Experience</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{jobs.length === 0 ? <tr><td colSpan={6} className="py-10 text-center text-slate-500">No job applications yet.</td></tr> : jobs.map((job) => (
            <tr key={job.id}>
              <td>{formatDate(job.createdAt)}</td><td>{job.name}<br />{job.email}<br />{job.phone || "—"}</td><td>{job.position}</td><td className="max-w-md">{job.experience || "—"}</td>
              <td><div className="space-y-2"><span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${statusClass(job.status)}`}>{jobStatuses.find(([value]) => value === job.status)?.[1] || job.status}</span><select className="field min-w-48 py-2 text-sm" value={job.status} disabled={busyKey === `job-${job.id}-status`} onChange={(event) => updateStatus("job", job.id, event.target.value)}>{jobStatuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div></td>
              <td><button type="button" className="inline-flex items-center gap-2 font-semibold text-red-600 hover:text-red-800" onClick={() => setDeleteTarget({ type: "job", id: job.id, name: job.name })}><Trash2 className="h-4 w-4" />Delete</button></td>
            </tr>))}</tbody>
        </table>
      </section>

      {deleteTarget && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 px-5" role="dialog" aria-modal="true" aria-labelledby="delete-title"><div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-wider text-red-600">Warning</p><h2 id="delete-title" className="mt-2 text-2xl font-bold text-navy">Delete {deleteTarget.type === "contact" ? "Client Inquiry" : "Job Application"}?</h2></div><button type="button" aria-label="Close" className="rounded-full p-2 text-slate-500 hover:bg-slate-100" onClick={() => setDeleteTarget(null)}><X className="h-5 w-5" /></button></div><p className="mt-4 text-slate-600">You are about to permanently delete the submission from <strong>{deleteTarget.name}</strong>.</p><p className="mt-3 font-semibold text-red-700">This action cannot be undone.</p><div className="mt-7 flex justify-end gap-3"><button type="button" className="btn-secondary" onClick={() => setDeleteTarget(null)} disabled={busyKey !== null}>Cancel</button><button type="button" className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-bold text-white transition hover:bg-red-700 disabled:opacity-60" onClick={confirmDelete} disabled={busyKey !== null}><Trash2 className="h-4 w-4" />{busyKey ? "Deleting..." : "Delete"}</button></div></div></div>}
    </>
  );
}
