"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm({ email }: { email?: string }) {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setDraft({
      subject: String(form.get("subject")).trim(),
      body: `Name: ${String(form.get("name")).trim()}\nReply email: ${String(form.get("email")).trim()}\n\n${String(form.get("message")).trim()}`,
    });
  }

  return (
    <form className="coco-contact-form" onSubmit={prepareDraft} onChange={() => setDraft(null)}>
      <div className="coco-contact-form-heading">
        <h2>Write a message</h2>
        <p>Review your draft before opening it in your email app.</p>
      </div>
      <div className="coco-contact-fields">
        <label>Your name <input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email address <input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label>Subject <input name="subject" maxLength={120} required /></label>
      <label>Message <textarea name="message" rows={5} maxLength={1500} required /></label>
      <button type="submit">Prepare email</button>
      {draft && (
        <div className="coco-contact-draft" role="status">
          {email ? (
            <a href={`mailto:${email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>Open draft in your email app</a>
          ) : <p>Email sending will be available when a business email is added. You can copy your draft below.</p>}
          <strong>{draft.subject}</strong>
          <p className="coco-contact-draft-body">{draft.body}</p>
        </div>
      )}
    </form>
  );
}
