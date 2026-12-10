"use client";

import { useState, useEffect } from "react";
import { ArrowUp, Check, Copy } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Footer() {
  const [istTime, setIstTime] = useState("");
  const [copied, setCopied] = useState(false);
  const { meta } = PORTFOLIO_DATA;

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);
      setIstTime(formatted);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(meta.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${meta.email}`;
    }
  };

  return (
    <footer id="contact" className="mt-16">
      {/* Closing Quote Strip */}
      <div className="px-5 sm:px-8 max-w-4xl mx-auto py-14 text-center">
        <p className="text-lg sm:text-xl text-neutral-700 font-medium leading-relaxed">
          {meta.closingQuote}
        </p>
      </div>

      {/* Deep Charcoal Footer */}
      <div className="bg-[#111113] text-neutral-300 pt-14 px-5 sm:px-8 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-12 border-b border-white/10 font-mono text-xs">
            <div>
              <p className="text-white font-semibold uppercase tracking-wider">
                {meta.fullName}
              </p>
              <p className="text-neutral-500 mt-1.5">
                © {new Date().getFullYear()} · {meta.role}
              </p>
              <p className="text-neutral-400 mt-3">
                Mumbai (IST) · <span className="text-white">{istTime || "--:--:--"}</span>
              </p>
            </div>

            <div>
              <p className="text-neutral-500 uppercase tracking-wider mb-2.5">
                Elsewhere
              </p>
              <ul className="space-y-1.5">
                <li>
                  <a href={meta.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                    GITHUB
                  </a>
                </li>
                <li>
                  <a href={meta.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                    LINKEDIN
                  </a>
                </li>
                {meta.dribbble && (
                  <li>
                    <a href={meta.dribbble} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                      DRIBBBLE
                    </a>
                  </li>
                )}
                <li>
                  <a href={meta.resumeUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                    RESUME
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:items-end justify-between gap-4">
              <div className="sm:text-right">
                <p className="text-neutral-500 uppercase tracking-wider mb-2">
                  Contact
                </p>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 text-white hover:text-cobalt transition-colors uppercase cursor-pointer"
                >
                  <span>{copied ? "COPIED TO CLIPBOARD" : meta.email}</span>
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <a
                href="#top"
                className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Kinetic Edge-to-Edge Wordmark */}
          <div className="py-6 sm:py-8 select-none">
            <h2 className="text-[20vw] sm:text-[17vw] lg:text-[185px] font-bold tracking-tighter leading-[0.82] text-white/95 hover:text-cobalt transition-colors duration-500 text-center">
              {meta.wordmark}
            </h2>
          </div>
        </div>
      </div>
    </footer>
  );
}
