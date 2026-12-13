"use client";

import { LoaderCircle, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact-schema";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export function ContactForm({ email }: { email: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(data.message || "Something went wrong");
      toast.success("Message sent! I'll get back to you soon.");
      form.reset();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send message", {
        description: `You can also email me directly at ${email}.`,
      });
    } finally {
      setPending(false);
    }
  }

  const field = (name: keyof Errors) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });
  const error = (name: keyof Errors) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-2 text-sm text-red-500" role="alert">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="glass flex flex-col gap-5 rounded-[var(--radius)] p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">Name</Label>
          <Input {...field("name")} autoComplete="name" placeholder="Jane Doe" required />
          {error("name")}
        </div>
        <div>
          <Label htmlFor="contact-email">Email</Label>
          <Input
            {...field("email")}
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            required
          />
          {error("email")}
        </div>
      </div>
      <div>
        <Label htmlFor="contact-subject">Subject</Label>
        <Input {...field("subject")} placeholder="Project inquiry" />
        {error("subject")}
      </div>
      <div>
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          {...field("message")}
          placeholder="Tell me about your project, timeline and budget…"
          required
        />
        {error("message")}
      </div>
      {/* Honeypot: hidden from humans and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Button type="submit" size="lg" disabled={pending} className="self-start">
        {pending ? <LoaderCircle className="animate-spin" /> : <Send />}
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
