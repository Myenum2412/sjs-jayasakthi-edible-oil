"use client";

import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { indianStates } from "@/lib/indianStatesData";
import { productGroups, site } from "@/lib/site";

type Fields = {
  name: string;
  phone: string;
  email: string;
  company: string;
  state: string;
  district: string;
  interest: string;
  quantity: string;
  message: string;
};

const empty: Fields = {
  name: "",
  phone: "",
  email: "",
  company: "",
  state: "Tamil Nadu",
  district: "",
  interest: "",
  quantity: "",
  message: "",
};

const states = Object.keys(indianStates).sort();

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[0-9+\-\s()]{8,16}$/.test(f.phone.trim()))
    e.phone = "Enter a phone number we can call.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
    e.email = "Enter a valid email address.";
  return e;
}

export function QuoteForm({
  defaultInterest = "",
  defaultMessage = "",
  variant = "quote",
}: {
  defaultInterest?: string;
  defaultMessage?: string;
  variant?: "quote" | "enquiry";
}) {
  const initial: Fields = {
    ...empty,
    interest: defaultInterest,
    message: defaultMessage,
  };
  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>(
    {},
  );
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );

  const set =
    (k: keyof Fields) =>
    (
      ev: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setFields((f) => ({ ...f, [k]: ev.target.value }));
      if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
    };

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`q-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    const description = [
      variant === "quote" ? "Bulk quote request" : "Website enquiry",
      fields.company && `Business: ${fields.company}`,
      fields.interest && `Interested in: ${fields.interest}`,
      fields.quantity && `Quantity: ${fields.quantity}`,
      fields.message && `Message: ${fields.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          phone: fields.phone.trim(),
          phoneCode: "",
          state: fields.state,
          district: fields.district.trim(),
          description,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setFields(initial);
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="card flex flex-col items-start gap-4 p-8 md:p-10"
      >
        <CheckCircle2 className="size-10 text-leaf" aria-hidden />
        <h3 className="t-h3">
          Thank you. Your request is with our sales desk.
        </h3>
        <p className="t-muted">
          We reply by phone or email on working days ({site.hours}). For
          anything urgent, call{" "}
          <a className="link text-ink" href={`tel:${site.phones[0].tel}`}>
            {site.phones[0].display}
          </a>
          .
        </p>
        <button
          type="button"
          className="btn btn-secondary mt-2"
          onClick={() => setStatus("idle")}
        >
          Send another request
        </button>
      </div>
    );
  }

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`q-${k}-err`} className="field-error">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Fields) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `q-${k}-err` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="card grid gap-5 p-6 md:p-10"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="field">
          <label htmlFor="q-name">Your name</label>
          <input
            id="q-name"
            className="input"
            autoComplete="name"
            value={fields.name}
            onChange={set("name")}
            {...aria("name")}
          />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor="q-company">Business name (optional)</label>
          <input
            id="q-company"
            className="input"
            autoComplete="organization"
            value={fields.company}
            onChange={set("company")}
          />
        </div>
        <div className="field">
          <label htmlFor="q-phone">Phone</label>
          <input
            id="q-phone"
            className="input"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91"
            value={fields.phone}
            onChange={set("phone")}
            {...aria("phone")}
          />
          {err("phone")}
        </div>
        <div className="field">
          <label htmlFor="q-email">Email</label>
          <input
            id="q-email"
            className="input"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={set("email")}
            {...aria("email")}
          />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor="q-state">State</label>
          <select
            id="q-state"
            className="input"
            value={fields.state}
            onChange={set("state")}
          >
            {states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="q-district">City or district</label>
          <input
            id="q-district"
            className="input"
            autoComplete="address-level2"
            list="q-district-list"
            value={fields.district}
            onChange={set("district")}
          />
          <datalist id="q-district-list">
            {(indianStates[fields.state]?.districts ?? []).map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </div>
        <div className="field">
          <label htmlFor="q-interest">
            {variant === "quote" ? "Products you need" : "Topic"}
          </label>
          <select
            id="q-interest"
            className="input"
            value={fields.interest}
            onChange={set("interest")}
          >
            <option value="">
              {variant === "quote"
                ? "Choose a product range"
                : "General question"}
            </option>
            {productGroups.map((g) => (
              <option key={g.id}>{g.name}</option>
            ))}
            {defaultInterest &&
            !productGroups.some((g) => g.name === defaultInterest) ? (
              <option>{defaultInterest}</option>
            ) : null}
            {variant === "enquiry" ? (
              <option>Becoming a distributor</option>
            ) : null}
          </select>
        </div>
        {variant === "quote" ? (
          <div className="field">
            <label htmlFor="q-quantity">Quantity per order</label>
            <input
              id="q-quantity"
              className="input"
              placeholder="For example, 50 tins of 15 kg"
              value={fields.quantity}
              onChange={set("quantity")}
            />
          </div>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor="q-message">
          {variant === "quote"
            ? "Anything else we should know"
            : "Your message"}
        </label>
        <textarea
          id="q-message"
          rows={4}
          className="input resize-y"
          value={fields.message}
          onChange={set("message")}
        />
      </div>

      {status === "failed" ? (
        <p
          role="alert"
          className="rounded-[10px] border border-destructive/30 bg-destructive/5 px-4 py-3 text-[0.95rem] text-destructive"
        >
          We couldn&rsquo;t send this just now. Please call{" "}
          {site.phones[0].display} or message us on WhatsApp.
        </p>
      ) : null}

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">
          We only use these details to reply to you.
        </p>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === "sending"}
        >
          {status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending
            </>
          ) : (
            <>
              {variant === "quote" ? "Send quote request" : "Send message"}
              <ArrowRight className="btn-arrow size-4" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
