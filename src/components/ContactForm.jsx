import { useState } from "react";
import Magnetic from "./Magnetic";
import { Send } from "lucide-react";
import { siteConfig } from "../config/site";

const emptyForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle");

  const update = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");

    if (siteConfig.formspreeEndpoint) {
      try {
        const response = await fetch(siteConfig.formspreeEndpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });

        if (!response.ok) throw new Error("Form submission failed");

        setForm(emptyForm);
        setStatus("sent");
      } catch {
        setStatus("error");
      }

      return;
    }

    const subject = encodeURIComponent(
      form.subject || `Portfolio message from ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.assign(
      `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    );

    setStatus("mailto");
  }

  const inputClass =
    "w-full rounded-none border border-ink/15 bg-white/70 px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-ink dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white";

  const stateMsg = {
    sending: "Sending…",
    sent: "Thanks — your message was sent.",
    error: `Could not send. Please email ${siteConfig.email} directly.`,
    mailto: "Your email app should open with the message ready to send.",
  }[status];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block"><span className="label">name</span><input name="name" value={form.name} onChange={update} required autoComplete="name" className="field mt-2" placeholder="Your name" /></label>
        <label className="block"><span className="label">email</span><input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" className="field mt-2" placeholder="you@example.com" /></label>
      </div>
      <label className="block"><span className="label">subject</span><input name="subject" value={form.subject} onChange={update} className="field mt-2" placeholder="What is this about?" /></label>
      <label className="block"><span className="label">message</span><textarea name="message" rows={5} value={form.message} onChange={update} required className="field mt-2 resize-none" placeholder="Hello…" /></label>
      <div className="flex flex-wrap items-center gap-4">
        <Magnetic><button type="submit" disabled={status === "sending"} className="pill-solid disabled:opacity-60">Send message <Send size={14} /></button></Magnetic>
        <p role="status" className="text-sm text-mute">{stateMsg}</p>
      </div>
    </form>
  );
}
