import { useState, type FormEvent } from "react";
import { z } from "zod";

const schema = z.string().email("Enter a valid email address.");

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const result = schema.safeParse(email);
    if (!result.success) {
      setError(result.error.issues[0].message);
      setStatus("error");
      return;
    }
    setStatus("loading");
    setError("");
    try {
      // Netlify Forms detects this via the hidden static form in index.html.
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ "form-name": "newsletter", email }).toString(),
      });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <h3 className="font-serif text-2xl text-vellum">Get insights in your inbox</h3>
        <p className="text-mist text-[14px] mt-1">
          No noise — just practical articles on 3D, AR, and e-commerce conversion. Once or twice a month.
        </p>
      </div>
      <div className="w-full md:w-auto">
      <form onSubmit={handleSubmit} className="flex items-start gap-3 w-full" noValidate>
        <div className="flex-1 min-w-0 md:w-64 md:flex-none">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 px-4 bg-transparent border border-hairline-dark rounded text-vellum placeholder:text-mist/60 focus:border-brass outline-none text-[14px]"
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? "newsletter-error" : undefined}
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-12 shrink-0 px-5 bg-brass text-ink text-[13px] font-semibold rounded hover:bg-brass-light transition-colors disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : status === "success" ? "Subscribed" : "Subscribe"}
        </button>
      </form>
      {status === "error" && (
        <p id="newsletter-error" className="mt-2 text-[13px] text-red-400" role="alert">
          {error}
        </p>
      )}
      </div>
    </div>
  );
}
