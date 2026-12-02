"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectTone } from "@/data/projects";

export function Chip({
  children,
  tone = "sage",
  className,
}: {
  children: ReactNode;
  tone?: "sage" | "muted" | "sunset";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2 py-1 font-label text-[9px] uppercase tracking-[0.18em]",
        tone === "sage" && "border-sage/30 bg-sage/5 text-sage",
        tone === "muted" && "border-cream/15 bg-cream/5 text-cream/60",
        tone === "sunset" && "border-sunset/35 bg-sunset/5 text-sunset",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function StatusDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative flex h-1.5 w-1.5", className)} aria-hidden="true">
      <span className="absolute inset-0 animate-[soft-pulse_2.6s_ease-in-out_infinite] rounded-full bg-sage" />
      <span className="relative h-1.5 w-1.5 rounded-full bg-sage/80" />
    </span>
  );
}

export function SectionHeader({
  code,
  title,
  lead,
  right,
}: {
  code?: string;
  title: string;
  lead?: string;
  right?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {code ? (
          <p className="mono-label flex items-center gap-2 text-sage/60">
            <span className="inline-block h-1 w-4 bg-sage/50" aria-hidden="true" />
            {code}
          </p>
        ) : null}
        <h2 className="mt-2 text-2xl leading-tight text-cream sm:text-[28px]">{title}</h2>
        {lead ? (
          <p className="mt-2 max-w-[58ch] text-[13.5px] leading-relaxed text-cream/60">{lead}</p>
        ) : null}
      </div>
      {right}
    </header>
  );
}

export function Hairline({ className }: { className?: string }) {
  return <div className={cn("hairline my-5", className)} aria-hidden="true" />;
}

export function KeyValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-sage/10 py-2.5">
      <dt className="mono-label text-cream/35">{label}</dt>
      <dd className="mt-1 font-mono text-[12px] text-cream/80">{value}</dd>
    </div>
  );
}

export function Placeholder({
  caption,
  note,
  className,
  compact = false,
}: {
  caption: string;
  note?: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <figure className={cn("group relative", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden border border-sage/15 bg-[linear-gradient(150deg,rgba(23,34,27,0.7),rgba(7,11,9,0.85))]",
          compact ? "aspect-[16/10]" : "aspect-[16/9]",
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(143,175,131,0.4) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
          aria-hidden="true"
        />
        <div className="absolute left-3 top-3 h-3 w-3 border-l border-t border-sage/40" aria-hidden="true" />
        <div className="absolute right-3 top-3 h-3 w-3 border-r border-t border-sage/40" aria-hidden="true" />
        <div className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-sage/40" aria-hidden="true" />
        <div className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-sage/40" aria-hidden="true" />
        <div className="relative px-6 py-8 text-center">
          <p className="mono-label text-sage/55">Capture pending</p>
          <p className="mt-2 font-mono text-[11px] text-cream/35">no mock interface used</p>
        </div>
      </div>
      <figcaption className="mt-2 flex items-start justify-between gap-3">
        <span className="font-mono text-[11px] text-cream/60">{caption}</span>
        {note ? (
          <span className="max-w-[22ch] text-right font-label text-[9px] uppercase leading-relaxed tracking-[0.12em] text-cream/30">
            {note}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap border px-4 py-2.5 font-label text-[10px] uppercase tracking-[0.18em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

export const buttonStyles = {
  primary: cn(
    buttonBase,
    "border-sage/70 bg-sage text-ink hover:border-sage-bright hover:bg-sage-bright",
  ),
  ghost: cn(
    buttonBase,
    "border-sage/25 bg-sage/[0.04] text-cream/80 hover:border-sage/50 hover:bg-sage/[0.09] hover:text-cream",
  ),
  quiet: cn(
    buttonBase,
    "border-transparent text-cream/55 hover:border-sage/20 hover:text-cream",
  ),
};

export function ActionButton({
  children,
  onClick,
  variant = "primary",
  className,
  type = "button",
  disabled,
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: keyof typeof buttonStyles;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(buttonStyles[variant], className)}
    >
      {children}
    </button>
  );
}

export function ExternalLink({
  href,
  children,
  className,
  variant = "ghost",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: keyof typeof buttonStyles;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(buttonStyles[variant], className)}
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

export function StatusPill({ tone, label }: { tone: ProjectTone; label: string }) {
  const map = {
    live: "border-sage/50 bg-sage/10 text-sage",
    verified: "border-sage/30 bg-sage/5 text-sage/90",
    building: "border-cream/25 bg-cream/5 text-cream/70",
    pending: "border-sunset/40 bg-sunset/5 text-sunset",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2 py-1 font-label text-[9px] uppercase leading-relaxed tracking-[0.14em]",
        map[tone],
      )}
    >
      <span className="inline-block h-1 w-1 bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}

export function NotePanel({
  title = "Record incomplete",
  children,
  className,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("border border-sunset/25 bg-sunset/[0.05] p-4", className)}>
      <p className="mono-label text-sunset/80">{title}</p>
      <div className="mt-2 text-[12.5px] leading-relaxed text-cream/60">{children}</div>
    </div>
  );
}
