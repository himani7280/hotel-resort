"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { contactContent as content } from "@/data/data";

const { contact, redirectHref, redirectDelayMs } = content.forms;

const FIELD =
  "w-full rounded-xl border border-[#09251b]/15 bg-white px-4 py-3.5 text-sm text-[#0a1c15] outline-none transition placeholder:text-[#53685e]/60 focus:border-[#c59b4b] focus:ring-2 focus:ring-[#c59b4b]/20 shadow-sm";
const LABEL = "block space-y-1.5 text-sm font-semibold uppercase tracking-wider text-[#53685e]";

export function ContactForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    // Smooth redirect to Thank You page
    setTimeout(() => {
      router.push(redirectHref);
    }, redirectDelayMs);
  };

  return (
    <motion.form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className={LABEL}>
        {contact.fields.name.label}
        <input required placeholder={contact.fields.name.placeholder} className={FIELD} />
      </label>
      <label className={LABEL}>
        {contact.fields.email.label}
        <input type="email" required placeholder={contact.fields.email.placeholder} className={FIELD} />
      </label>
      <label className={`${LABEL} sm:col-span-2`}>
        {contact.fields.subject.label}
        <input required placeholder={contact.fields.subject.placeholder} className={FIELD} />
      </label>
      <label className={`${LABEL} sm:col-span-2`}>
        {contact.fields.message.label}
        <textarea required rows={5} placeholder={contact.fields.message.placeholder} className={FIELD} />
      </label>
      <div className="sm:col-span-2 flex items-center justify-start pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full px-7 sm:px-9 py-3 sm:py-3.5 text-xs sm:text-sm font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_10px_28px_-8px_rgba(198,155,89,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center] disabled:opacity-75"
        >
          {submitting ? contact.submitting : contact.submit}
        </button>
      </div>
    </motion.form>
  );
}
