"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, ChevronDown, ChevronRight, RotateCcw, Terminal } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function TechStackTrace() {
  const { techTrace } = PORTFOLIO_DATA;
  const [thoughtOpen, setThoughtOpen] = useState(true);
  const [openSteps, setOpenSteps] = useState({
    backend: true,
    frontend: false,
    databases: false,
    tooling: false,
  });
  const [visibleCount, setVisibleCount] = useState(techTrace.steps.length + 2);
  const [isReplaying, setIsReplaying] = useState(false);

  const toggleStep = (id) => {
    setOpenSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReplay = () => {
    if (isReplaying) return;
    setIsReplaying(true);
    setVisibleCount(0);
    setThoughtOpen(true);
    setOpenSteps({ backend: true, frontend: true, databases: false, tooling: false });
  };

  useEffect(() => {
    if (!isReplaying) return;
    const totalStages = techTrace.steps.length + 2;
    if (visibleCount >= totalStages) {
      setIsReplaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setVisibleCount((prev) => prev + 1);
    }, 340);
    return () => clearTimeout(timer);
  }, [isReplaying, visibleCount, techTrace.steps.length]);

  return (
    <section id="stack" className="py-20 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto border-t border-black/10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
            01 — Tech Stack
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
            Tools &amp; Execution Trace.
          </h2>
        </div>
        <p className="text-sm text-neutral-600 max-w-xs sm:text-right">
          Click any chevron below to inspect the stack by layer, or replay the trace.
        </p>
      </div>

      {/* shadcn/ui Trace-inspired Dark Panel */}
      <div className="rounded-2xl bg-[#0C0C0E] text-neutral-200 border border-white/10 shadow-2xl shadow-black/10 overflow-hidden">
        {/* Top Window Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#121215]">
          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
            <Terminal className="w-3.5 h-3.5 text-cobalt" />
            <span>stack.trace</span>
          </div>
          <button
            onClick={handleReplay}
            disabled={isReplaying}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <RotateCcw className={`w-3 h-3 ${isReplaying ? "animate-spin" : ""}`} />
            <span>{isReplaying ? "Tracing..." : "Replay"}</span>
          </button>
        </div>

        {/* Trace Body */}
        <div className="p-5 sm:p-8 space-y-5">
          {/* Prompt Pill */}
          <div className="flex justify-end">
            <div className="px-4 py-2 rounded-full bg-[#1C1C21] border border-white/10 font-mono text-xs sm:text-sm text-neutral-100">
              {techTrace.prompt}
            </div>
          </div>

          {/* Thought Step */}
          {visibleCount >= 1 && (
            <div className="animate-fade-slide">
              <button
                onClick={() => setThoughtOpen((v) => !v)}
                className="flex items-center gap-2 text-sm text-neutral-300 hover:text-white transition-colors group cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-neutral-500 group-hover:text-cobalt transition-colors shrink-0" />
                <span className="font-medium text-left">{techTrace.thoughtSummary}</span>
                {thoughtOpen ? (
                  <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-neutral-500 shrink-0" />
                )}
              </button>

              {thoughtOpen && (
                <div className="mt-2.5 ml-2 pl-5 border-l border-white/10 text-sm text-neutral-400 leading-relaxed max-w-3xl">
                  {techTrace.thoughtDetail}
                </div>
              )}
            </div>
          )}

          {/* Expandable Tool Steps */}
          <div className="space-y-3.5">
            {techTrace.steps.map((step, idx) => {
              if (visibleCount < idx + 2) return null;
              const isOpen = !!openSteps[step.id];

              return (
                <div key={step.id} className="animate-fade-slide">
                  <button
                    onClick={() => toggleStep(step.id)}
                    className="w-full flex items-center justify-between gap-3 text-left group py-1 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2 className="w-4 h-4 text-cobalt shrink-0" />
                      <span className="font-mono text-xs sm:text-sm text-neutral-200 group-hover:text-white truncate">
                        Ran <span className="text-neutral-400">{step.command}</span>
                      </span>
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-neutral-500 shrink-0" />
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-neutral-500 shrink-0 hidden sm:inline">
                      {step.duration}
                    </span>
                  </button>

                  {!isOpen && (
                    <p className="pl-6 text-xs font-mono text-neutral-500 truncate mt-0.5">
                      {step.summary}
                    </p>
                  )}

                  {isOpen && (
                    <div className="mt-2 ml-2 pl-5 border-l border-white/10">
                      <div className="rounded-xl bg-[#141418] border border-white/10 p-4 font-mono text-xs text-neutral-300 space-y-1.5 overflow-x-auto">
                        {step.output.map((line, lineIdx) => (
                          <div key={lineIdx} className="whitespace-pre">
                            {line}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Final Summary */}
          {visibleCount >= techTrace.steps.length + 2 && (
            <div className="pt-4 border-t border-white/10 animate-fade-slide">
              <p className="text-sm sm:text-base text-neutral-100 leading-relaxed">
                {techTrace.finalConclusion}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
