"use client";

import { FormEvent, InputHTMLAttributes, useEffect, useMemo, useRef, useState } from "react";
import { STEP_IN } from "@/lib/stepIn";
import { EMAIL_RE } from "@/lib/email";
import type { Locale } from "@/lib/locale";

type Status = "idle" | "sending" | "sent" | "nudge" | "hiccup";

type FieldKey = "firstName" | "lastName" | "timeZone" | "email";
const FIELDS: FieldKey[] = ["firstName", "lastName", "timeZone", "email"];
const fieldId = (key: FieldKey) => `fm-${key}`;

const CONTACT = "info@agenticjournaling.com";

// One field of the form: its label, its input and, when it is still open on
// sending, a quiet line beneath it that the input names as its description.
function Field({
  id,
  label,
  hint,
  children,
  ...input
}: { id: string; label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="fm-field">
      <label className="fm-label" htmlFor={id}>
        {label} <span className="fm-required" aria-hidden="true">*</span>
      </label>
      <input
        {...input}
        id={id}
        required
        className="fm-input"
        aria-invalid={hint ? true : undefined}
        aria-describedby={hint ? `${id}-hint` : undefined}
      />
      {hint && (
        <p className="fm-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children}
    </div>
  );
}

export default function StepInForm({ locale, lead }: { locale: Locale; lead: string }) {
  const t = STEP_IN[locale].form;
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [timeZone, setTimeZone] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [hints, setHints] = useState<Partial<Record<FieldKey, string>>>({});
  const confirmRef = useRef<HTMLDivElement>(null);

  // The confirmation is far shorter than the form it replaces: bring it into view,
  // so on a phone the answer meets the person where they tapped.
  useEffect(() => {
    if (status === "sent") confirmRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const timeZones = useMemo(() => {
    type IntlWithSupported = {
      supportedValuesOf?: (input: "timeZone") => string[];
    };
    const intl = Intl as unknown as IntlWithSupported;
    if (typeof intl.supportedValuesOf === "function") {
      return intl.supportedValuesOf("timeZone");
    }
    return [
      "Europe/Berlin",
      "Europe/London",
      "Europe/Paris",
      "America/New_York",
      "America/Los_Angeles",
      "Asia/Bangkok",
      "Asia/Shanghai",
      "Asia/Tokyo",
      "UTC",
    ];
  }, []);

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      // Set after mount on purpose: reading the browser timezone during render
      // would diverge from the prerendered HTML and cause a hydration mismatch.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (tz) setTimeZone(tz);
    } catch {
      // fallback: leave empty, user picks
    }
  }, []);

  // What is still open, in the site's own words (the form is noValidate, so the
  // browser's bubble stays away).
  function openFields() {
    const values = { firstName, lastName, timeZone, email };
    const open: Partial<Record<FieldKey, string>> = {};
    for (const key of FIELDS) {
      if (!values[key].trim()) open[key] = t.hints[key];
    }
    if (!open.email && !EMAIL_RE.test(email.trim())) open.email = t.nudge;
    return open;
  }

  // The hint rests as soon as the person writes in its field.
  function rest(key: FieldKey) {
    setHints((h) => (h[key] ? { ...h, [key]: undefined } : h));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const open = openFields();
    setHints(open);
    const first = FIELDS.find((key) => open[key]);
    if (first) {
      setStatus("idle");
      document.getElementById(fieldId(first))?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/first-movers", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ firstName, lastName, timeZone, email, locale }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reason?: string;
        message?: string;
      };

      if (res.ok && data.ok) {
        setMessage(data.message ?? t.confirm);
        setStatus("sent");
        return;
      }
      if (data.reason === "invalid") {
        setMessage(data.message ?? t.nudge);
        setStatus("nudge");
        return;
      }
      setMessage(t.hiccup);
      setStatus("hiccup");
    } catch {
      setMessage(t.hiccup);
      setStatus("hiccup");
    }
  }

  // Confirmation replaces the form — the send is done, the page rests.
  if (status === "sent") {
    return (
      <div className="fm-confirm settle" role="status" aria-live="polite" ref={confirmRef}>
        <img src="/logo.svg" width={56} height={56} alt="" className="fm-confirm-mark" />
        <p className="fm-confirm-lead">{message}</p>
      </div>
    );
  }

  // The fallback names the inbox as a link; the sentence around it comes from
  // the locale with {email} as the seam.
  const [tailBefore, tailAfter] = t.hiccupTail.split("{email}");

  return (
    <form className="fm-form" onSubmit={handleSubmit} noValidate>
      <p className="fm-form-lead">{lead}</p>
      <div className="fm-row fm-row-2">
        <Field
          id={fieldId("firstName")}
          label={t.firstName}
          hint={hints.firstName}
          type="text"
          autoComplete="given-name"
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value);
            rest("firstName");
          }}
        />
        <Field
          id={fieldId("lastName")}
          label={t.lastName}
          hint={hints.lastName}
          type="text"
          autoComplete="family-name"
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value);
            rest("lastName");
          }}
        />
      </div>
      <Field
        id={fieldId("timeZone")}
        label={t.timeZone}
        hint={hints.timeZone}
        type="text"
        list="fm-timezones"
        placeholder={t.tzPlaceholder}
        autoComplete="off"
        value={timeZone}
        onChange={(e) => {
          setTimeZone(e.target.value);
          rest("timeZone");
        }}
      >
        <datalist id="fm-timezones">
          {timeZones.map((tz) => (
            <option key={tz} value={tz} />
          ))}
        </datalist>
      </Field>
      <Field
        id={fieldId("email")}
        label={t.email}
        hint={hints.email}
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          rest("email");
        }}
      />
      <button type="submit" className="fm-submit" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.send}
      </button>
      <p className="fm-help">{t.help}</p>

      {status === "nudge" && (
        <p className="fm-nudge" role="status" aria-live="polite">
          {message}
        </p>
      )}

      {status === "hiccup" && (
        <div className="fm-fallback" role="status" aria-live="polite">
          <p className="fm-fallback-lead">
            {message} {tailBefore}
            <a href={`mailto:${CONTACT}`} className="fm-fallback-link">
              {CONTACT}
            </a>
            {tailAfter}
          </p>
        </div>
      )}
    </form>
  );
}
