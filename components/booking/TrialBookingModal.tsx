"use client";

import { CalendarCheck, Check, Loader2, MapPin, MessageCircle, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { BookingRequest, BookingResponse } from "@/app/api/booking/route";
import { useScrollEngine } from "@/components/providers/LenisProvider";
import { useWhatsApp } from "@/components/whatsapp/WhatsAppProvider";
import { GYM_CONFIG, formatPKR, type PlanId } from "@/lib/gymConfig";
import type { BookingOptions } from "./BookingProvider";

const GOALS = [
  "Muscle Building",
  "Weight Loss",
  "Strength Training",
  "Body Transformation",
  "Personal Training",
  "Cardio and Fitness",
  "Beginner Training",
] as const;

type Errors = NonNullable<BookingResponse["errors"]>;
type Status = "idle" | "submitting" | "success" | "error";

interface Props {
  open: boolean;
  options: BookingOptions;
  onClose: () => void;
}

const todayISO = (): string => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

/**
 * Membership booking & enquiry drawer built on the native <dialog> element.
 */
export function TrialBookingModal({ open, options, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const { setScrollLocked } = useScrollEngine();
  const { openWhatsApp } = useWhatsApp();
  const uid = useId();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState<PlanId>("quarterly");
  const [goal, setGoal] = useState<string>(GOALS[0]);
  const [date, setDate] = useState(todayISO());
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");
  const [preparedMessage, setPreparedMessage] = useState("");

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setPlan(options.plan ?? "quarterly");
      setGoal(options.defaultGoal ?? GOALS[0]);
      setDate(todayISO());
      setErrors({});
      setStatus("idle");
      dialog.showModal();
      setScrollLocked(true);
      requestAnimationFrame(() => firstField.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, options, setScrollLocked]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => {
      setScrollLocked(false);
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose, setScrollLocked]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload: BookingRequest = {
      name: name.trim(),
      phone: phone.trim(),
      plan,
      goal,
      date,
    };

    const next: Errors = {};
    if (payload.name.length < 2) next.name = "Please enter your full name";
    if (!/^[+()\d\s-]{7,20}$/.test(payload.phone)) next.phone = "Enter a valid phone number";
    if (!payload.date) next.date = "Select your preferred joining date";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0];
      ref.current?.querySelector<HTMLElement>(`[data-field="${firstKey}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as BookingResponse;
      if (!res.ok || !json.ok) {
        setErrors(json.errors ?? {});
        setStatus("error");
        return;
      }

      const planObj = GYM_CONFIG.plans.find((p) => p.id === plan) ?? GYM_CONFIG.plans[1]!;
      const waMsg = [
        "Assalamualaikum! I want to join MT GYM.",
        "",
        `*Reference:* ${json.reference ?? "MT-NEW"}`,
        `*Full Name:* ${payload.name}`,
        `*Phone Number:* ${payload.phone}`,
        `*Membership Type:* ${planObj.name} (${planObj.durationLabel} — ${formatPKR(planObj.price)})`,
        `*Fitness Goal:* ${payload.goal}`,
        `*Preferred Joining Date:* ${payload.date}`,
      ].join("\n");

      setReference(json.reference ?? "");
      setPreparedMessage(waMsg);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const fieldClass = (key: keyof Errors) =>
    `w-full rounded-xl border bg-charcoal/80 px-4 py-3 text-bone placeholder:text-ash/60 outline-none transition focus:border-electric focus:ring-2 focus:ring-electric/30 ${
      errors[key] ? "border-electric" : "border-electric/25"
    }`;

  const errorText = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${uid}-${key}-err`} className="mt-1.5 text-sm text-electric-soft" role="alert">
        {errors[key]}
      </p>
    ) : null;

  return (
    <dialog
      ref={ref}
      className="booking glass-strong m-0 ml-auto h-dvh max-h-dvh w-full max-w-lg overflow-hidden rounded-none p-0 text-bone backdrop:bg-transparent max-md:mt-auto max-md:h-[92dvh] max-md:max-w-none max-md:rounded-t-2xl"
      aria-labelledby={`${uid}-title`}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      <div className="flex h-full flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-electric/15 px-6 py-5 sm:px-8">
          <div>
            <p className="hud-label text-electric-soft">MT GYM · Membership Registration</p>
            <h2 id={`${uid}-title`} className="mt-1 font-display text-3xl font-extrabold uppercase tracking-wide">
              Join MT GYM
            </h2>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="rounded-full p-2 text-ash transition hover:bg-bone/10 hover:text-bone"
            aria-label="Close membership form"
          >
            <X className="size-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8" data-lenis-prevent>
          {status === "success" ? (
            <div className="flex h-full flex-col items-start justify-center gap-5 py-6" role="status">
              <span className="grid size-14 place-items-center rounded-full bg-electric/20 text-electric-soft ring-1 ring-electric/50">
                <Check className="size-7" />
              </span>
              <h3 className="font-display text-4xl font-extrabold uppercase">Enquiry Prepared</h3>
              <p className="text-sm leading-relaxed text-ash">
                Your MT GYM membership request is logged under reference{" "}
                <strong className="font-mono text-bone">{reference}</strong>. Click below to open the WhatsApp
                enquiry summary.
              </p>

              <dl className="glass w-full rounded-xl p-4 text-sm">
                <div className="flex justify-between py-1">
                  <dt className="text-ash">Gym</dt>
                  <dd className="font-semibold text-bone">{GYM_CONFIG.brand.name}</dd>
                </div>
                <div className="flex justify-between py-1">
                  <dt className="text-ash">Location</dt>
                  <dd className="text-right text-bone">
                    {GYM_CONFIG.contact.addressLine1}, {GYM_CONFIG.contact.addressLine2}
                  </dd>
                </div>
                <div className="flex justify-between py-1">
                  <dt className="text-ash">Joining Date</dt>
                  <dd className="font-mono text-bone">{date}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    ref.current?.close();
                    openWhatsApp({
                      title: "Membership Enquiry Ready",
                      message: preparedMessage,
                    });
                  }}
                  className="neon-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Open WhatsApp Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => ref.current?.close()}
                  className="rounded-full border border-bone/20 px-5 py-3 text-sm font-semibold text-bone transition hover:border-electric"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form id={`${uid}-form`} noValidate onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm font-medium">
                  Full Name
                </label>
                <input
                  ref={firstField}
                  id={`${uid}-name`}
                  name="name"
                  data-field="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Bilal Ahmed"
                  autoComplete="name"
                  className={fieldClass("name")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                />
                {errorText("name")}
              </div>

              <div>
                <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-sm font-medium">
                  Phone Number
                </label>
                <input
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  data-field="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0300 1234567"
                  autoComplete="tel"
                  className={fieldClass("phone")}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
                />
                {errorText("phone")}
              </div>

              <div>
                <label htmlFor={`${uid}-plan`} className="mb-1.5 block text-sm font-medium">
                  Membership Type
                </label>
                <select
                  id={`${uid}-plan`}
                  value={plan}
                  onChange={(e) => setPlan(e.target.value as PlanId)}
                  className={fieldClass("plan")}
                >
                  {GYM_CONFIG.plans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.durationLabel}) — {formatPKR(p.price)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={`${uid}-goal`} className="mb-1.5 block text-sm font-medium">
                  Fitness Goal
                </label>
                <select
                  id={`${uid}-goal`}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className={fieldClass("goal")}
                >
                  {GOALS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={`${uid}-date`} className="mb-1.5 block text-sm font-medium">
                  Preferred Joining Date
                </label>
                <input
                  id={`${uid}-date`}
                  name="date"
                  type="date"
                  data-field="date"
                  min={todayISO()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={fieldClass("date")}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? `${uid}-date-err` : undefined}
                />
                {errorText("date")}
              </div>

              {status === "error" && (
                <p className="rounded-xl border border-electric/45 bg-electric/10 px-4 py-3 text-sm" role="alert">
                  Please check your details above and try again.
                </p>
              )}
            </form>
          )}
        </div>

        {status !== "success" && (
          <div className="flex items-center justify-between gap-4 border-t border-electric/15 px-6 py-4 sm:px-8">
            <p className="flex items-center gap-1.5 text-xs text-ash">
              <MapPin className="size-3.5 text-electric-soft" aria-hidden="true" />
              {GYM_CONFIG.contact.addressLine1}, {GYM_CONFIG.contact.city}
            </p>
            <button
              type="submit"
              form={`${uid}-form`}
              disabled={status === "submitting"}
              className="neon-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-70"
            >
              {status === "submitting" ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <CalendarCheck className="size-4" aria-hidden="true" />
              )}
              {status === "submitting" ? "Preparing…" : "Submit Enquiry"}
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
