"use client";

import { useState, type InputHTMLAttributes } from "react";
import InterestCheckboxGroup from "@/components/sections/kids-muay-thai/InterestCheckboxGroup";
import KidsInquirySuccess from "@/components/sections/kids-muay-thai/KidsInquirySuccess";
import { formatPhone } from "@/lib/formatPhone";

interface KidsInquiryFormState {
  parentName: string;
  email: string;
  phone: string;
  childFirstName: string;
  childAge: string;
  interests: string[];
  questions: string;
  parentConfirmed: boolean;
}

const inputClass =
  "w-full bg-neutral-100 border border-neutral-200 text-neutral-900 placeholder-neutral-400 px-4 py-3 focus:outline-none focus:border-red-600 transition-colors";
const labelClass = "block text-neutral-500 text-xs uppercase tracking-widest mb-2";

type TextFieldProps = { label: string; className?: string } & InputHTMLAttributes<HTMLInputElement>;

function TextField({ label, className, ...props }: TextFieldProps) {
  return (
    <div className={className}>
      <label className={labelClass}>{label}</label>
      <input className={inputClass} {...props} />
    </div>
  );
}

export default function KidsInterestForm() {
  const [form, setForm] = useState<KidsInquiryFormState>({
    parentName: "",
    email: "",
    phone: "",
    childFirstName: "",
    childAge: "",
    interests: [],
    questions: "",
    parentConfirmed: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const set = <K extends keyof KidsInquiryFormState>(key: K, value: KidsInquiryFormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toggleInterest = (value: string) =>
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(value)
        ? prev.interests.filter((v) => v !== value)
        : [...prev.interests, value],
    }));

  const canSubmit = form.interests.length > 0 && form.parentConfirmed;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/kids-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") return <KidsInquirySuccess />;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <TextField
        label="Parent or Guardian Name"
        type="text"
        required
        value={form.parentName}
        onChange={(e) => set("parentName", e.target.value)}
        placeholder="Your name"
      />

      <TextField
        label="Email Address"
        type="email"
        required
        value={form.email}
        onChange={(e) => set("email", e.target.value)}
        placeholder="your@email.com"
      />

      <TextField
        label="Phone Number"
        type="tel"
        value={form.phone}
        onChange={(e) => set("phone", formatPhone(e.target.value))}
        placeholder="(406) 555-0100"
      />

      <div className="grid grid-cols-2 gap-4">
        <TextField
          label="Child's First Name"
          type="text"
          required
          value={form.childFirstName}
          onChange={(e) => set("childFirstName", e.target.value)}
          placeholder="First name"
        />
        <TextField
          label="Child's Age"
          type="number"
          required
          min={1}
          max={18}
          value={form.childAge}
          onChange={(e) => set("childAge", e.target.value)}
          placeholder="Age"
        />
      </div>

      <InterestCheckboxGroup selected={form.interests} onToggle={toggleInterest} />

      <div>
        <label className={labelClass}>Questions Or Previous Training Experience</label>
        <textarea
          value={form.questions}
          onChange={(e) => set("questions", e.target.value)}
          placeholder="Optional"
          rows={3}
          className={`${inputClass} resize-none`}
        />
      </div>

      <label className="flex items-start gap-2 text-neutral-700 text-sm">
        <input
          type="checkbox"
          required
          checked={form.parentConfirmed}
          onChange={(e) => set("parentConfirmed", e.target.checked)}
          className="w-4 h-4 mt-0.5 accent-red-600"
        />
        I confirm I am this child&apos;s parent or guardian.
      </label>

      {status === "error" && (
        <p className="text-red-600 text-sm">Something went wrong. Please try again.</p>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "loading" || !canSubmit}
          className="block w-full bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold uppercase tracking-wider px-8 py-4 text-base transition-colors duration-200 cursor-pointer disabled:opacity-60"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {status === "loading" ? "Sending…" : "Send My Interest"}
        </button>
      </div>
    </form>
  );
}
