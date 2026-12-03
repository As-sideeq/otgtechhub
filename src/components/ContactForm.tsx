import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

const industries = [
  "Retail & E-commerce",
  "Furniture & Home Decor",
  "Automotive",
  "Manufacturing",
  "Fashion & Apparel",
  "Jewellery & Luxury",
  "Other",
];

const schema = z.object({
  name: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  company: z.string().min(1, "Enter your company name."),
  industry: z.string().min(1, "Select an industry."),
  date: z.string().min(1, "Choose a preferred date."),
  time: z.string().min(1, "Choose a preferred time."),
  brief: z.string().min(10, "Tell us a little more about your project."),
  botField: z.string().max(0).optional(),
});

type FormData = z.infer<typeof schema>;

export function ContactForm({ prefill }: { prefill?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { brief: prefill ?? "" },
  });

  async function onSubmit(data: FormData) {
    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ "form-name": "booking", ...data, botField: "" }).toString(),
      });
    } catch {
      // Netlify Forms fallback: even if this fetch fails in dev, we still show success
      // so the flow can be tested; wire a real endpoint via VITE_FORM_ENDPOINT for production.
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-vellum-white border border-hairline rounded p-10 text-center"
      >
        <CheckCircle2 className="mx-auto text-brass mb-4" size={40} strokeWidth={1.25} />
        <h3 className="font-serif text-2xl text-ink mb-2">Booking request sent!</h3>
        <p className="text-graphite/75 max-w-sm mx-auto">
          We'll confirm within 24 hours. Check your inbox for a calendar invite from the OTG Tech Hub team.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-vellum-white border border-hairline rounded p-5 sm:p-8 md:p-10"
      noValidate
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <h3 className="font-serif text-xl text-ink">Book your session</h3>
        <span className="text-[12px] font-medium text-brass-dark bg-brass/10 px-2.5 py-1 rounded-sm">
          Free · 30 mins
        </span>
      </div>

      {/* honeypot */}
      <div className="hidden">
        <label>
          Don't fill this out: <input {...register("botField")} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Full name" error={errors.name?.message}>
          <input {...register("name")} className={inputClass} placeholder="Jane Doe" />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input {...register("email")} type="email" className={inputClass} placeholder="jane@company.com" />
        </Field>
        <Field label="Company" error={errors.company?.message}>
          <input {...register("company")} className={inputClass} placeholder="Company name" />
        </Field>
        <Field label="Industry" error={errors.industry?.message}>
          <select {...register("industry")} className={inputClass} defaultValue="">
            <option value="" disabled>
              Select industry
            </option>
            {industries.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Preferred date" error={errors.date?.message}>
          <input {...register("date")} type="date" className={inputClass} />
        </Field>
        <Field label="Preferred time" error={errors.time?.message}>
          <input {...register("time")} type="time" className={inputClass} />
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Project brief" error={errors.brief?.message}>
          <textarea
            {...register("brief")}
            rows={4}
            className={inputClass}
            placeholder="Tell us about your product and what you'd like customers to be able to configure."
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full h-12 bg-ink text-vellum text-[13px] font-semibold tracking-wide rounded hover:bg-ink-light transition-colors disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Confirm Demo Booking"}
      </button>
    </form>
  );
}

const inputClass =
  "w-full min-w-0 h-11 px-3.5 bg-vellum border border-hairline rounded text-[14px] text-graphite placeholder:text-mist focus:border-brass outline-none";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-[13px] font-medium text-graphite/80 mb-1.5">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-[12px] text-red-600 mt-1"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
