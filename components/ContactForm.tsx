"use client";

import { useState, type FormEvent } from "react";
import { config } from "@/content/config";
import { Button } from "@/components/Button";

type Status = "idle" | "loading" | "success" | "error";

const inputClasses =
  "w-full rounded-2xl border-2 border-ink/15 bg-surface px-5 py-3 text-ink placeholder:text-ink-muted/70 focus:border-magenta focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    // Capture the form element now: React nulls out the synthetic event's
    // fields once this handler yields (the `await` below), so reading
    // e.currentTarget afterwards would throw.
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      role: formData.get("role"),
      message: formData.get("message"),
      source: "contact-page",
    };

    try {
      const res = await fetch(config.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="font-display font-bold text-xl text-ink text-center py-12">
        Thanks for reaching out. We&apos;ll get back to you soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-bold text-ink mb-2">
          Name
        </label>
        <input id="contact-name" name="name" type="text" required className={inputClasses} />
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-bold text-ink mb-2">
          Email
        </label>
        <input id="contact-email" name="email" type="email" required className={inputClasses} />
      </div>

      <fieldset>
        <legend className="block text-sm font-bold text-ink mb-2">I am a&hellip;</legend>
        <div className="flex flex-wrap gap-4">
          {["Student", "Professional", "Company"].map((role) => (
            <label key={role} className="inline-flex items-center gap-2 text-ink">
              <input
                type="radio"
                name="role"
                value={role}
                required
                className="accent-magenta-deep w-4 h-4"
              />
              {role}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-bold text-ink mb-2">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className={inputClasses}
        />
      </div>

      <Button type="submit" variant="primary" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send message"}
      </Button>

      {status === "error" && (
        <p role="alert" className="text-sm font-bold text-magenta-deep">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
