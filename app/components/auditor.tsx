"use client";

import { useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  Check,
  X,
  ShieldCheck,
  ShieldAlert,
  Loader2,
  Info,
  ArrowRight,
} from "lucide-react";
import { clsx } from "clsx";
import { auditPassword, type AuditResult, type CharClass } from "../lib/audit";
import { checkBreach, type HibpResult } from "../lib/hibp";

const SCORE_COLOR: Record<AuditResult["score"], string> = {
  0: "bg-[color:var(--color-danger)]",
  1: "bg-[color:var(--color-danger)]",
  2: "bg-[color:var(--color-warn)]",
  3: "bg-[color:var(--color-safe)]",
  4: "bg-[color:var(--color-strong)]",
};

const SCORE_TEXT: Record<AuditResult["score"], string> = {
  0: "text-[color:var(--color-danger)]",
  1: "text-[color:var(--color-danger)]",
  2: "text-[color:var(--color-warn)]",
  3: "text-[color:var(--color-safe)]",
  4: "text-[color:var(--color-strong)]",
};

const CLASS_LABEL: Record<CharClass, { short: string; full: string }> = {
  lower: { short: "a-z", full: "Lowercase letters" },
  upper: { short: "A-Z", full: "Uppercase letters" },
  digit: { short: "0-9", full: "Digits" },
  symbol: { short: "!@#", full: "Symbols" },
};

function formatGuesses(log10: number): string {
  if (log10 < 3) return `< 1,000`;
  if (log10 < 6) return `~${Math.round(Math.pow(10, log10)).toLocaleString()}`;
  if (log10 < 9) return `~${(Math.pow(10, log10 - 6)).toFixed(1)} million`;
  if (log10 < 12) return `~${(Math.pow(10, log10 - 9)).toFixed(1)} billion`;
  if (log10 < 15) return `~${(Math.pow(10, log10 - 12)).toFixed(1)} trillion`;
  return `~10^${Math.round(log10)}`;
}

export function Auditor() {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [breach, setBreach] = useState<HibpResult | null>(null);
  const [breachLoading, setBreachLoading] = useState(false);

  const audit = useMemo<AuditResult | null>(
    () => (password ? auditPassword(password) : null),
    [password],
  );

  function onChange(v: string) {
    setPassword(v);
    setBreach(null); // invalidate old breach result when password changes
  }

  async function onCheckBreach() {
    if (!password || breachLoading) return;
    setBreachLoading(true);
    setBreach(null);
    try {
      const result = await checkBreach(password);
      setBreach(result);
    } finally {
      setBreachLoading(false);
    }
  }

  return (
    <div className="w-full max-w-3xl">
      <div className="glass rounded-lg p-5 sm:p-6">
        <label
          htmlFor="pw-input"
          className="font-mono text-xs tracking-[0.2em] text-accent uppercase"
        >
          Password to audit
        </label>
        <div className="mt-3 relative">
          <input
            id="pw-input"
            type={visible ? "text" : "password"}
            value={password}
            onChange={(e) => onChange(e.target.value)}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="Type anything. It never leaves your browser."
            className="w-full rounded-md border border-border bg-bg-soft/70 px-4 py-3 pr-12 font-mono text-sm text-ink placeholder:text-ink-dim focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-ink-muted transition-colors hover:bg-surface hover:text-ink"
          >
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        <StrengthMeter audit={audit} />

        <CharClassRow audit={audit} />

        {audit && <StatsGrid audit={audit} />}

        {audit && audit.feedback.warning && (
          <Callout tone="warn" text={audit.feedback.warning} />
        )}
        {audit &&
          audit.feedback.suggestions.map((s, i) => (
            <Callout key={i} tone="info" text={s} />
          ))}

        <BreachPanel
          enabled={!!password}
          loading={breachLoading}
          breach={breach}
          onCheck={onCheckBreach}
        />
      </div>
    </div>
  );
}

function StrengthMeter({ audit }: { audit: AuditResult | null }) {
  const score = audit?.score ?? -1;
  return (
    <div className="mt-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-[0.2em] text-ink-dim uppercase">
          Strength
        </span>
        {audit && (
          <span
            className={clsx(
              "font-mono text-xs font-semibold uppercase tracking-wider",
              SCORE_TEXT[audit.score],
            )}
          >
            {audit.scoreLabel}
          </span>
        )}
      </div>
      <div className="mt-2 flex gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={clsx(
              "h-1.5 flex-1 rounded-sm transition-colors",
              score >= i && audit ? SCORE_COLOR[audit.score] : "bg-bg-soft/80",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function CharClassRow({ audit }: { audit: AuditResult | null }) {
  const classes: CharClass[] = ["lower", "upper", "digit", "symbol"];
  return (
    <div className="mt-4 grid grid-cols-4 gap-2">
      {classes.map((c) => {
        const active = audit?.charClasses[c] ?? false;
        return (
          <div
            key={c}
            className={clsx(
              "flex items-center gap-2 rounded-md border px-3 py-2 text-xs transition-colors",
              active
                ? "border-accent/50 bg-accent/10 text-accent"
                : "border-border bg-bg-soft/40 text-ink-dim",
            )}
            title={CLASS_LABEL[c].full}
          >
            {active ? (
              <Check size={12} className="text-accent" />
            ) : (
              <X size={12} className="text-ink-dim" />
            )}
            <span className="font-mono">{CLASS_LABEL[c].short}</span>
          </div>
        );
      })}
    </div>
  );
}

function StatsGrid({ audit }: { audit: AuditResult }) {
  return (
    <div className="mt-5 grid grid-cols-2 gap-3 rounded-md border border-border bg-bg-soft/40 p-4 sm:grid-cols-4">
      <Stat label="Length" value={`${audit.length}`} />
      <Stat
        label="Entropy"
        value={`${audit.naiveEntropyBits.toFixed(1)} bits`}
      />
      <Stat label="Guesses" value={formatGuesses(audit.guessesLog10)} />
      <Stat label="Classes" value={`${audit.classCount} / 4`} />
      <CrackTime label="Online throttled" value={audit.crackTimes.onlineThrottled} />
      <CrackTime label="Online unthrottled" value={audit.crackTimes.onlineUnthrottled} />
      <CrackTime label="Offline slow hash" value={audit.crackTimes.offlineSlowHash} />
      <CrackTime label="Offline fast hash" value={audit.crackTimes.offlineFastHash} />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-[0.2em] text-ink-dim uppercase">
        {label}
      </p>
      <p className="mt-0.5 font-mono text-sm text-ink">{value}</p>
    </div>
  );
}

function CrackTime({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-[0.2em] text-ink-dim uppercase">
        {label}
      </p>
      <p className="mt-0.5 font-mono text-sm text-ink">{value}</p>
    </div>
  );
}

function Callout({ tone, text }: { tone: "warn" | "info"; text: string }) {
  if (!text) return null;
  return (
    <div
      className={clsx(
        "fade-up mt-3 flex items-start gap-2 rounded-md border px-3 py-2 text-xs leading-relaxed",
        tone === "warn"
          ? "border-[color:var(--color-warn)]/40 bg-[color:var(--color-warn)]/5 text-[color:var(--color-warn)]"
          : "border-border bg-bg-soft/40 text-ink-muted",
      )}
    >
      <Info size={14} className="mt-0.5 flex-shrink-0" />
      <span>{text}</span>
    </div>
  );
}

function BreachPanel({
  enabled,
  loading,
  breach,
  onCheck,
}: {
  enabled: boolean;
  loading: boolean;
  breach: HibpResult | null;
  onCheck: () => void;
}) {
  return (
    <div className="mt-5 rounded-md border border-border bg-bg-soft/40 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-md">
          <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
            Breach check
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            Check this password against the Have I Been Pwned database using
            k-anonymity. Only the first 5 hex chars of the SHA-1 hash are sent —
            never the password itself.
          </p>
        </div>
        <button
          type="button"
          onClick={onCheck}
          disabled={!enabled || loading}
          className={clsx(
            "inline-flex items-center gap-2 rounded-md px-4 py-2 font-mono text-xs tracking-[0.15em] uppercase transition-colors",
            enabled && !loading
              ? "bg-accent text-[#020617] hover:bg-accent-glow"
              : "cursor-not-allowed bg-surface text-ink-dim",
          )}
        >
          {loading ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Checking
            </>
          ) : (
            <>
              Check HIBP
              <ArrowRight size={14} />
            </>
          )}
        </button>
      </div>

      {breach && (
        <div className="fade-up mt-4">
          {!breach.ok ? (
            <div className="rounded-md border border-[color:var(--color-warn)]/40 bg-[color:var(--color-warn)]/5 px-3 py-2 text-xs text-[color:var(--color-warn)]">
              {breach.error}
            </div>
          ) : breach.count === 0 ? (
            <div className="flex items-start gap-3 rounded-md border border-[color:var(--color-strong)]/40 bg-[color:var(--color-strong)]/5 px-3 py-3">
              <ShieldCheck
                size={18}
                className="mt-0.5 text-[color:var(--color-strong)]"
              />
              <div>
                <p className="font-mono text-sm font-semibold text-[color:var(--color-strong)]">
                  Not seen in any known breach.
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  This password doesn&apos;t appear in HIBP&apos;s corpus of
                  leaked credentials. That&apos;s good, but doesn&apos;t mean
                  it&apos;s strong — check the score above.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-3 rounded-md border border-[color:var(--color-danger)]/40 bg-[color:var(--color-danger)]/5 px-3 py-3">
              <ShieldAlert
                size={18}
                className="mt-0.5 text-[color:var(--color-danger)]"
              />
              <div>
                <p className="font-mono text-sm font-semibold text-[color:var(--color-danger)]">
                  Seen in {breach.count.toLocaleString()} breach
                  {breach.count === 1 ? "" : "es"}.
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  This password has leaked publicly. Attackers run leaked lists
                  first during credential stuffing. Change it anywhere you
                  still use it.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
