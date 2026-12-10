"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, FileText, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const { meta } = PORTFOLIO_DATA;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(meta.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${meta.email}`;
    }
  };

  return (
    <section id="top" className="pt-32 sm:pt-40 pb-20 sm:pb-28 px-5 sm:px-8 max-w-6xl mx-auto">
      {/* Status & Location Row */}
      <div className="flex flex-wrap items-center gap-3 mb-8 font-mono text-xs text-neutral-600">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/10 text-ink shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
          {meta.status}
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-neutral-500">
          <MapPin className="w-3.5 h-3.5" />
          {meta.location}
        </span>
      </div>

      {/* Main Editorial Headline */}
      <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-tight leading-[1.06] text-ink max-w-4xl">
        {meta.heroHeadline}
      </h1>

      {/* Bio + Action Row */}
      <div className="mt-10 pt-8 border-t border-black/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 mb-3">
            00 — About
          </p>
          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
            {meta.bio}
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3 lg:pt-6">
          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ink text-white text-sm font-medium hover:bg-cobalt transition-colors shadow-sm cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? "Email Copied" : meta.email}</span>
          </button>

          <a
            href={meta.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-black/15 text-ink text-sm font-medium hover:border-ink transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={meta.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-black/15 text-ink text-sm font-medium hover:border-ink transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
