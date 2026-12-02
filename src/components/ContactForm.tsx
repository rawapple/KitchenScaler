"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import type { Dictionary } from "@/dictionaries/get-dictionary";

export default function ContactForm({ dict }: { dict: Dictionary }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
formData.append(
  "access_key",
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || ""
);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold">{dict.pages.contact.form.successTitle}</p>
          <p className="text-sm text-emerald-800">
            {dict.pages.contact.form.successDesc}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* 防垃圾信隱藏欄位 */}
      <input type="checkbox" name="botcheck" className="hidden" />

      <div>
        <label className="block text-xs font-semibold text-stone-600 mb-1.5">
          {dict.pages.contact.form.nameLabel}
        </label>
        <input
          type="text"
          name="name"
          required
          placeholder={dict.pages.contact.form.namePlaceholder}
          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-stone-600 mb-1.5">
          {dict.pages.contact.form.emailLabel}
        </label>
        <input
          type="email"
          name="email"
          required
          placeholder={dict.pages.contact.form.emailPlaceholder}
          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-stone-600 mb-1.5">
          {dict.pages.contact.form.messageLabel}
        </label>
        <textarea
          name="message"
          rows={5}
          required
          placeholder={dict.pages.contact.form.messagePlaceholder}
          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600 font-medium">
          {dict.pages.contact.form.errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-400 text-white font-semibold text-sm rounded-xl shadow-sm transition"
      >
        <Send className="w-4 h-4" />
        {status === "submitting"
          ? dict.pages.contact.form.sending
          : dict.pages.contact.form.submitBtn}
      </button>
    </form>
  );
}