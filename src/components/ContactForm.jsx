import { useRef, useState } from "react";
import { Send } from "lucide-react";
import Magnetic from "./Magnetic";
import { siteConfig } from "../config/site";
import { useToast } from "../lib/toast";

const empty = { name: "", email: "", subject: "", message: "" };
const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter a valid email address, like name@example.com.";
  if (f.message.trim().length < 10) e.message = "Write at least 10 characters so I know what you need.";
  return e;
};

export default function ContactForm() {
  const [form, setForm] = useState(empty), [errors, setErrors] = useState({}), [status, setStatus] = useState("idle");
  const toast = useToast(), refs = { name: useRef(), email: useRef(), message: useRef() };
  const update = (e) => { const next = { ...form, [e.target.name]: e.target.value }; setForm(next); if (errors[e.target.name]) setErrors(validate(next)); };

  async function submit(e) {
    e.preventDefault();
    const errs = validate(form); setErrors(errs);
    const bad = ["name", "email", "message"].find((k) => errs[k]);
    if (bad) { refs[bad].current?.focus(); return; }
    if (siteConfig.formspreeEndpoint) {
      setStatus("sending");
      try {
        const r = await fetch(siteConfig.formspreeEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify(form) });
        if (!r.ok) throw new Error();
        setStatus("sent"); setForm(empty); toast("Message sent. Thanks!");
      } catch { setStatus("error"); toast("Message not sent. Try email instead.", "err"); }
    } else {
      // No email service is configured, so this opens the visitor's email app. Nothing is sent until they press send there.
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(form.subject || `Message from ${form.name}`)}&body=${body}`;
      setStatus("mailto");
    }
  }
  const msg = { sending: "Sending…", sent: "Your message was sent.", error: `Could not send. Please email ${siteConfig.email} directly.`, mailto: "Your email app should open with this message ready. It is sent only when you press send there." }[status];
  const F = ({ id, label, type = "text", area, ph, auto }) => (
    <label className="block" htmlFor={id}>
      <span className="fl text-sm transition-colors">{label}</span>
      {area
        ? <textarea id={id} name={id} ref={refs[id]} rows={5} value={form[id]} onChange={update} placeholder={ph} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-e` : undefined} className="field mt-1.5 resize-none" />
        : <input id={id} name={id} ref={refs[id]} type={type} value={form[id]} onChange={update} placeholder={ph} autoComplete={auto} spellCheck={false} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-e` : undefined} className="field mt-1.5" />}
      <span id={`${id}-e`} className="mt-1 block min-h-[1.25rem] text-sm text-[#c0392b]" role="alert">{errors[id]}</span>
    </label>
  );
  return (
    <form onSubmit={submit} noValidate>
      <div className="grid gap-x-5 sm:grid-cols-2"><F id="name" label="Name" ph="Your name…" auto="name" /><F id="email" label="Email" type="email" ph="you@example.com…" auto="email" /></div>
      <F id="subject" label="Subject" ph="What is this about?…" auto="off" />
      <F id="message" label="Message" area ph="Tell me about your idea…" />
      <div className="mt-1 flex flex-wrap items-center gap-4">
        <Magnetic><button type="submit" disabled={status === "sending"} className="pill-solid disabled:opacity-60" data-cursor-label="Send">{status === "sending" ? "Sending…" : "Send message"} <Send size={14} /></button></Magnetic>
        <p role="status" className="text-sm text-ink/70">{msg}</p>
      </div>
    </form>
  );
}
