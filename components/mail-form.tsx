"use client";
import { useId, useState } from "react";
import { Arrow, Roll } from "./ui";
import { SUPPORT_EMAIL } from "@/lib/site";

/** Opens the visitor's mail app with the form filled in. No data is sent anywhere else. */
export function MailForm({ subject, fields, cta }: { subject: string; fields: { name: string; label: string; textarea?: boolean; required?: boolean; type?: string }[]; cta: string }) {
  const [v, setV] = useState<Record<string, string>>({});
  const uid = useId();
  return (
    <form
      className="panel"
      style={{ display: "grid", gap: 18 }}
      onSubmit={(e) => {
        e.preventDefault();
        const body = fields.map((f) => `${f.label}: ${v[f.name] || ""}`).join("\n");
        location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }}
    >
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        return (
          <div key={f.name} className="field">
            <label htmlFor={id}>
              {f.label}
              {!f.required && <span className="muted" style={{ fontWeight: 500 }}> (optional)</span>}
            </label>
            {f.textarea ? (
              <textarea id={id} name={f.name} required={f.required} rows={5} onChange={(e) => setV({ ...v, [f.name]: e.target.value })} />
            ) : (
              <input id={id} name={f.name} type={f.type || "text"} required={f.required} autoComplete={f.type === "email" ? "email" : f.name === "name" ? "name" : f.name === "company" ? "organization" : "off"} onChange={(e) => setV({ ...v, [f.name]: e.target.value })} />
            )}
          </div>
        );
      })}
      <div className="row" style={{ justifyContent: "space-between", gap: 14 }}>
        <button className="btn btn--ink" type="submit">
          <Roll>{cta}</Roll>
          <Arrow />
        </button>
        <p className="muted small">Opens your email app with this message.</p>
      </div>
    </form>
  );
}
