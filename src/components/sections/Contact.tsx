"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { personalInfo } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/interactive/MagneticButton";
import { cn } from "@/lib/utils";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface SubmissionStatus {
  kind: "delivered" | "fallback" | "error";
  text: string;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const openMailtoDraft = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${personalInfo.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus(null);
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const emailjsServiceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const emailjsTemplateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const emailjsPublicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (emailjsServiceId && emailjsTemplateId && emailjsPublicKey) {
      try {
        const emailjsRes = await fetch(
          "https://api.emailjs.com/api/v1.0/email/send",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              service_id: emailjsServiceId,
              template_id: emailjsTemplateId,
              user_id: emailjsPublicKey,
              template_params: {
                name: trimmedName,
                from_name: trimmedName,
                email: trimmedEmail,
                from_email: trimmedEmail,
                reply_to: trimmedEmail,
                to_name: personalInfo.name,
                to_email: personalInfo.contact.email,
                message: trimmedMessage,
              },
            }),
          }
        );

        if (emailjsRes.ok) {
          setStatus({
            kind: "delivered",
            text: "Message sent",
          });
          setName("");
          setEmail("");
          setMessage("");
          setSubmitting(false);
          return;
        }

        const errText = await emailjsRes.text();
        setStatus({
          kind: "error",
          text: `EmailJS delivery failed (${emailjsRes.status}): ${errText || "Please check your Service ID, Template ID, or Public Key."}`,
        });
        setSubmitting(false);
        return;
      } catch {
        setStatus({
          kind: "error",
          text: `Network error reaching EmailJS. Please email ${personalInfo.contact.email} directly.`,
        });
        setSubmitting(false);
        return;
      }
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setStatus({
          kind: "delivered",
          text: "Message sent",
        });
        setName("");
        setEmail("");
        setMessage("");
      } else if (response.status === 501 || data.configured === false) {
        openMailtoDraft();
        setStatus({
          kind: "fallback",
          text: `Direct server email transport isn't configured with an API key yet, so your default mail client is opening a pre-filled draft to ${personalInfo.contact.email}.`,
        });
      } else {
        setStatus({
          kind: "error",
          text:
            data.error ??
            `Could not send right now. Please email ${personalInfo.contact.email} directly.`,
        });
      }
    } catch {
      openMailtoDraft();
      setStatus({
        kind: "fallback",
        text: `Opening your default mail client with a pre-filled draft to ${personalInfo.contact.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.contact.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have an idea? Let's build something meaningful."
          description="Open to software engineering internships, AI/ML collaborations, and full-stack product engineering."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-blue space-y-5 rounded-3xl p-6">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                  Direct Channels
                </p>
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#030406]/80 p-3.5">
                    <a
                      href={`mailto:${personalInfo.contact.email}`}
                      className="flex min-w-0 items-center gap-3 text-sm font-medium text-white transition-colors hover:text-sky-300"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-sky-300" />
                      <span className="truncate">{personalInfo.contact.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="shrink-0 rounded-xl border border-white/10 bg-[#0E141E] p-1.5 text-slate-300 transition-colors hover:text-white"
                    >
                      {copiedEmail ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#030406]/80 p-3.5">
                    <a
                      href={`tel:${personalInfo.contact.phone.replace(/-/g, "")}`}
                      className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-200 transition-colors hover:text-sky-300"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-cyan-300" />
                      <span>{personalInfo.contact.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy phone number"
                      className="shrink-0 rounded-xl border border-white/10 bg-[#0E141E] p-1.5 text-slate-300 transition-colors hover:text-white"
                    >
                      {copiedPhone ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#030406]/80 p-3.5 text-sm font-medium text-slate-200">
                    <MapPin className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{personalInfo.contact.location}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <a
                  href={personalInfo.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-[#030406]/80 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/35"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ExternalLink className="h-2.5 w-2.5 opacity-50" />
                </a>
                <a
                  href={personalInfo.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-[#030406]/80 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:border-sky-300/50 hover:text-sky-200"
                >
                  <Linkedin className="h-3.5 w-3.5 text-sky-300" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-2.5 w-2.5 opacity-50" />
                </a>
                <a
                  href={personalInfo.contact.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-[#030406]/80 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
                >
                  <Code2 className="h-3.5 w-3.5 text-cyan-300" />
                  <span>LeetCode</span>
                  <ExternalLink className="h-2.5 w-2.5 opacity-50" />
                </a>
              </div>

              <a
                href={personalInfo.resumePath}
                download="Nischay_Mehta_Resume.pdf"
                data-cursor="PDF"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 px-4 py-3 text-xs font-bold text-[#030406] transition-all hover:from-sky-300 hover:to-cyan-200"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-blue rounded-3xl p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 w-full rounded-2xl border border-white/15 bg-[#030406]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-300 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 w-full rounded-2xl border border-white/15 bg-[#030406]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-300 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the project, role, or engineering challenge..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-2 w-full resize-y rounded-2xl border border-white/15 bg-[#030406]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-300 focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                {status && (
                  <div
                    role="status"
                    className={cn(
                      "rounded-2xl border p-4 text-xs leading-relaxed",
                      status.kind === "delivered"
                        ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                        : status.kind === "error"
                          ? "border-rose-400/40 bg-rose-500/15 text-rose-200"
                          : "border-sky-300/40 bg-sky-400/15 text-sky-100"
                    )}
                  >
                    {status.text}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-end gap-4 pt-1">
                  <MagneticButton strength={0.2}>
                    <button
                      type="submit"
                      disabled={submitting}
                      data-cursor="SEND"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-bold text-[#030406] shadow-md transition-all hover:bg-sky-300 disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
