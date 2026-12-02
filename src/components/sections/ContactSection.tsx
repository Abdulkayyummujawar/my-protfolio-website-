"use client";

import { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { profile } from "@/data/profile";
import { Chip, Hairline, SectionHeader, StatusDot, buttonStyles } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";

type Errors = { name?: string; email?: string; message?: string };

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "A name helps me reply properly.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = "That email address does not look complete.";
    }
    if (form.message.trim().length < 12) {
      next.message = "A little more detail, at least 12 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio contact — ${form.name.trim()}`);
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n—\n${form.name.trim()}\n${form.email.trim()}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="p-5 sm:p-7">
      <SectionHeader
        code="CONTACT.exe · 08"
        title="Let's build something useful."
        lead="AI systems, agents, automation, or a project that needs a builder. Email is the fastest route."
        right={
          <Chip tone="sage">
            <StatusDot />
            {profile.availability}
          </Chip>
        }
      />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <form onSubmit={submit} noValidate className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mono-label text-cream/35">
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className="field mt-1.5"
                placeholder="Ada Lovelace"
                autoComplete="name"
              />
              {errors.name ? (
                <p id="name-error" className="mt-1 font-mono text-[10px] text-sunset">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="contact-email" className="mono-label text-cream/35">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="field mt-1.5"
                placeholder="you@domain.com"
                autoComplete="email"
              />
              {errors.email ? (
                <p id="email-error" className="mt-1 font-mono text-[10px] text-sunset">
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="mono-label text-cream/35">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={form.message}
              onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="field mt-1.5 resize-none"
              placeholder="What are you building, and where would I fit?"
            />
            {errors.message ? (
              <p id="message-error" className="mt-1 font-mono text-[10px] text-sunset">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className={cn(buttonStyles.primary, "gap-2")}>
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Send message
            </button>
            <button type="button" onClick={copyEmail} className={cn(buttonStyles.ghost, "gap-2")}>
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>

          <p className="font-mono text-[10px] leading-relaxed text-cream/30">
            This form validates locally and opens your email client with the message
            pre-filled. Nothing is stored on a server.
          </p>

          {sent ? (
            <div
              role="status"
              className="border border-sage/30 bg-sage/[0.06] p-3 font-mono text-[11px] leading-relaxed text-sage/90"
            >
              Your mail app should be open with the message ready to send. If nothing
              happened, email{" "}
              <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
                {profile.email}
              </a>{" "}
              directly.
            </div>
          ) : null}
        </form>

        <div className="space-y-2">
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-start gap-3 border border-sage/15 bg-deep/30 p-3 transition-colors hover:border-sage/40 hover:bg-sage/[0.04]"
          >
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage/70" aria-hidden="true" />
            <span className="min-w-0">
              <span className="mono-label block text-cream/30">Email</span>
              <span className="mt-1 block break-all font-mono text-[11px] text-cream/70">
                {profile.email}
              </span>
            </span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-start gap-3 border border-sage/15 bg-deep/30 p-3 transition-colors hover:border-sage/40 hover:bg-sage/[0.04]"
          >
            <GithubIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage/70" />
            <span>
              <span className="mono-label block text-cream/30">GitHub</span>
              <span className="mt-1 block font-mono text-[11px] text-cream/70">
                {profile.githubHandle}
              </span>
            </span>
          </a>

          <a
            href={profile.companyUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-start gap-3 border border-sage/15 bg-deep/30 p-3 transition-colors hover:border-sage/40 hover:bg-sage/[0.04]"
          >
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-sage/40 font-label text-[7px] text-sage/70">
              B
            </span>
            <span>
              <span className="mono-label block text-cream/30">Company</span>
              <span className="mt-1 block font-mono text-[11px] text-cream/70">
                BitBoundPay — bitboundpay.com
              </span>
            </span>
          </a>

          <div className="border border-sage/10 bg-void/30 p-3">
            <p className="font-mono text-[10.5px] leading-relaxed text-cream/35">
              Good ideas usually start as a message. Tell me what you are working on —
              even if it is still half an idea.
            </p>
            <p className="mt-2 font-label text-[8px] uppercase tracking-[0.16em] text-sage/45">
              — Abdulkayyum
            </p>
          </div>
        </div>
      </div>

      <Hairline />
      <p className="text-center font-mono text-[10px] text-cream/20">
        No LinkedIn URL is listed because none was provided. GitHub and email are the real
        channels.
      </p>
    </div>
  );
}
