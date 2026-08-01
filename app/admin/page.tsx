import { ArrowLeft, LogOut, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import LoginForm from "./LoginForm";
import AdminDashboard from "./AdminDashboard";

export const dynamic = "force-dynamic";

export default async function Page() {
  if (!(await isAdmin())) {
    return (
      <main className="min-h-screen bg-cream px-5 py-12 sm:py-20">
        <div className="mx-auto mb-6 max-w-md">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-blue">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to website
          </Link>
        </div>
        <LoginForm />
      </main>
    );
  }

  const [contacts, jobs] = await Promise.all([
    prisma.contactSubmission.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.jobApplication.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <main className="min-h-screen bg-slate-50 pb-14">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-site flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue/10 text-blue"><ShieldCheck className="h-6 w-6" aria-hidden="true" /></div>
            <div><p className="text-sm font-semibold text-blue">MSG Home Services LLC</p><h1 className="text-2xl font-bold text-navy">Admin Dashboard</h1></div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="btn-secondary inline-flex items-center gap-2"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Website</Link>
            <form action="/api/admin/logout" method="post"><button className="btn-primary inline-flex items-center gap-2" type="submit"><LogOut className="h-4 w-4" aria-hidden="true" /> Log Out</button></form>
          </div>
        </div>
      </header>
      <div className="container-site py-10">
        <div className="mb-8"><p className="eyebrow">Private workspace</p><h2 className="mt-2 text-3xl font-bold text-navy">Welcome back</h2><p className="mt-2 text-slate-600">Review and manage client inquiries and job applications.</p></div>
        <AdminDashboard
          initialContacts={contacts.map((contact) => ({
            id: contact.id,
            name: contact.name,
            email: contact.email,
            phone: contact.phone,
            message: contact.message,
            status: contact.status,
            createdAt: contact.createdAt.toISOString(),
          }))}
          initialJobs={jobs.map((job) => ({
            id: job.id,
            name: job.name,
            email: job.email,
            phone: job.phone,
            position: job.position,
            experience: job.experience,
            status: job.status,
            createdAt: job.createdAt.toISOString(),
          }))}
        />
      </div>
    </main>
  );
}
