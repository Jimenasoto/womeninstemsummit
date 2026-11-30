"use client";

import { useState, type FormEvent } from "react";
import { config } from "@/content/config";
import { Button } from "@/components/Button";

type Status = "idle" | "loading" | "success" | "error";

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(config.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "home-email-capture" }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="font-bold text-ink">
        You&apos;re on the list. We&apos;ll email you as the summit comes together.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <label htmlFor="email-capture" className="sr-only">
        Email address
      </label>
      <input
        id="email-capture"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="flex-1 rounded-full border-2 border-ink/15 bg-surface px-5 py-3 text-ink placeholder:text-ink-muted/70 focus:border-magenta focus:outline-none"
      />
      <Button type="submit" variant="primary" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Keep me posted"}
      </Button>
      {status === "error" && (
        <p role="alert" className="text-sm font-bold text-magenta-deep sm:absolute sm:mt-14">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
