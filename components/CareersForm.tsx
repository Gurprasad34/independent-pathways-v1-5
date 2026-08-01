"use client";

import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

type FormState = { loading: boolean; message: string; ok: boolean };

export default function CareersForm() {
  const [state, setState] = useState<FormState>({ loading: false, message: "", ok: false });

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setState({ loading: true, message: "", ok: false });

    try {
      const body = Object.fromEntries(new FormData(formElement).entries());
      const response = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      setState({ loading: false, message: data.message || data.error, ok: response.ok });
      if (response.ok) formElement.reset();
    } catch {
      setState({ loading: false, message: "The application could not be submitted. Please try again.", ok: false });
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="career-name">Full name</label>
          <input id="career-name" className="field" name="name" minLength={2} maxLength={100} required />
        </div>
        <div>
          <label className="label" htmlFor="career-email">Email</label>
          <input id="career-email" className="field" name="email" type="email" required />
        </div>
        <div>
          <label className="label" htmlFor="career-phone">Phone</label>
          <input id="career-phone" className="field" name="phone" maxLength={30} />
        </div>
        <div>
          <label className="label" htmlFor="career-position">Position</label>
          <select id="career-position" className="field" name="position" required>
            <option value="">Choose a role</option>
            <option>Service Coordinator</option>
            <option>ILST Specialist</option>
            <option>Administrative Support</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="career-experience">Relevant experience</label>
        <textarea id="career-experience" className="field min-h-36" name="experience" maxLength={3000} placeholder="Tell us about your background, skills, and availability." />
      </div>
      <button disabled={state.loading} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70">
        {state.loading ? "Submitting..." : "Submit Application"}
      </button>
      {state.message && (
        <div className={state.ok ? "rounded-xl bg-green/10 p-4 text-green" : "rounded-xl bg-red-50 p-4 text-red-700"} role="status">
          <p className="flex items-start gap-2 font-semibold">
            {state.ok && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />}
            {state.message}
          </p>
        </div>
      )}
    </form>
  );
}
