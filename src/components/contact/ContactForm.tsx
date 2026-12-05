"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import { WEB3FORMS_ACCESS_KEY, company } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

type Fields = {
  name: string;
  business: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const services = [
  "Online Payment Solutions",
  "Digital Payment Collection",
  "Payment Gateway Integration",
  "UPI Payment Experiences",
  "Payment Links",
  "QR-Based Payments",
  "Merchant Payment Solutions",
  "Payment Management",
  "General Enquiry",
];

const initial: Fields = {
  name: "",
  business: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const update = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = "Please enter your full name.";
    if (!fields.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
      next.email = "Please enter a valid email address.";
    if (!fields.phone.trim()) next.phone = "Please enter your phone number.";
    else if (!/^[0-9+\-\s()]{7,15}$/.test(fields.phone))
      next.phone = "Please enter a valid phone number.";
    if (!fields.message.trim() || fields.message.trim().length < 10)
      next.message = "Please tell us a little more (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    // Never show a false success: if the form is not configured, report it.
    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      setServerError(
        "The enquiry form is not yet connected. Please email us directly at " +
          company.email +
          ", or set your Web3Forms access key to enable submissions.",
      );
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New ClearRupee enquiry — ${fields.service || "General"}`,
          from_name: "ClearRupee Website",
          name: fields.name,
          business_name: fields.business,
          email: fields.email,
          phone: fields.phone,
          service_interested_in: fields.service || "Not specified",
          message: fields.message,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setFields(initial);
      } else {
        setStatus("error");
        setServerError(
          data?.message ||
            "Your enquiry could not be submitted. Please try again or email us directly.",
        );
      }
    } catch {
      setStatus("error");
      setServerError(
        "We couldn't reach the server. Please check your connection and try again, or email us directly.",
      );
    }
  };

  if (status === "success") {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-emerald-200 bg-emerald-50/50 p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-charcoal">
          Enquiry Submitted
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Thank you for reaching out to ClearRupee. Our team has received your
          enquiry and will get back to you soon.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-softgrey bg-white p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name}>
          <input
            type="text"
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your name"
            className={inputClass(errors.name)}
          />
        </Field>
        <Field label="Business Name" error={errors.business}>
          <input
            type="text"
            value={fields.business}
            onChange={(e) => update("business", e.target.value)}
            placeholder="Your business (optional)"
            className={inputClass(errors.business)}
          />
        </Field>
        <Field label="Email Address" required error={errors.email}>
          <input
            type="email"
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@company.com"
            className={inputClass(errors.email)}
          />
        </Field>
        <Field label="Phone Number" required error={errors.phone}>
          <input
            type="tel"
            value={fields.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="Your contact number"
            className={inputClass(errors.phone)}
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Service Interested In" error={errors.service}>
          <select
            value={fields.service}
            onChange={(e) => update("service", e.target.value)}
            className={`${inputClass(errors.service)} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%23727B74' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Message" required error={errors.message}>
          <textarea
            value={fields.message}
            onChange={(e) => update("message", e.target.value)}
            rows={4}
            placeholder="Tell us about your business and what you're looking for."
            className={`${inputClass(errors.message)} resize-none`}
          />
        </Field>
      </div>

      {status === "error" && serverError && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#E7C3B8] bg-[#FBEDE8] p-4 text-sm text-[#A63A22]">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{serverError}</p>
        </div>
      )}

      <div className="mt-7">
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting…
            </>
          ) : (
            <>
              Submit Enquiry
              <Send className="h-4 w-4" />
            </>
          )}
        </Button>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          By submitting this form, you agree to be contacted by ClearRupee
          regarding your enquiry.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-charcoal">
        {label}
        {required && <span className="text-emerald-600"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-[#C0492E]">{error}</span>}
    </label>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-xl border bg-offwhite px-4 py-3 text-sm text-charcoal placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 ${
    error ? "border-[#E7C3B8] focus:ring-[#C0492E]/30" : "border-softgrey focus:border-emerald-400"
  }`;
}
