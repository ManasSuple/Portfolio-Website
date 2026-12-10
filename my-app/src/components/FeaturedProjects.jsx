"use client";

import { useState } from "react";
import { ArrowUpRight, Layers, Monitor, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

function SleeveMotif({ motif }) {
  if (motif === "blueprint") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#0B1120] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(96,165,250,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(96,165,250,0.35) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="absolute right-4 bottom-4 w-20 h-14 rounded-md border border-blue-400/50 bg-blue-500/15 backdrop-blur-sm p-2 flex flex-col gap-1.5">
          <div className="h-1.5 w-10 rounded bg-blue-300/70" />
          <div className="grid grid-cols-3 gap-1 flex-1">
            <div className="rounded-sm bg-blue-400/30" />
            <div className="rounded-sm bg-blue-400/50" />
            <div className="rounded-sm bg-blue-400/20" />
          </div>
        </div>
      </div>
    );
  }
  if (motif === "mesh") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#06221C] via-[#0B3B2E] to-[#090D0C] relative overflow-hidden">
        <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-emerald-400/25 blur-2xl" />
        <div className="absolute left-4 bottom-4 flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="h-px w-8 bg-emerald-400/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/60" />
          <span className="h-px w-8 bg-emerald-400/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-200/50" />
        </div>
      </div>
    );
  }
  if (motif === "topo") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#23150A] via-[#3A200D] to-[#120D0A] relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 200 120" fill="none">
          <path d="M-10 90 Q 50 40, 110 75 T 220 55" stroke="#FB923C" strokeWidth="1.2" />
          <path d="M-10 70 Q 60 20, 120 55 T 220 35" stroke="#FDBA74" strokeWidth="1" />
          <path d="M-10 110 Q 70 65, 130 95 T 220 80" stroke="#EA580C" strokeWidth="1" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#19112B] via-[#27184A] to-[#0D0B14] relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center gap-1.5 opacity-60">
        {[24, 48, 34, 62, 42, 54, 28, 38].map((h, i) => (
          <div key={i} className="w-1.5 rounded-full bg-violet-400/70" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const [selectedId, setSelectedId] = useState(PORTFOLIO_DATA.projects[0].id);
  const [viewMode, setViewMode] = useState("preview");

  const selectedProject = PORTFOLIO_DATA.projects.find((p) => p.id === selectedId);

  const handleSelect = (id) => {
    if (selectedId === id) {
      setSelectedId(null);
    } else {
      setSelectedId(id);
      setViewMode("preview");
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto border-t border-black/10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
            04 — Selected Work
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
            Featured Projects.
          </h2>
        </div>
        <a
          href={PORTFOLIO_DATA.meta.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-white border border-black/15 text-xs font-mono text-ink hover:border-ink transition-colors"
        >
          <span>All Repositories</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Matte Index Sleeves Grid (3 columns on lg for 6 projects) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PORTFOLIO_DATA.projects.map((project) => {
          const isActive = selectedId === project.id;
          return (
            <button
              key={project.id}
              onClick={() => handleSelect(project.id)}
              className="text-left group focus:outline-none cursor-pointer"
            >
              {/* Sleeve Tab */}
              <div className="flex items-center justify-between px-1 mb-1">
                <span
                  className={`font-mono text-[11px] px-2.5 py-0.5 rounded-t-md border-t border-x transition-colors ${
                    isActive
                      ? "bg-[#141416] text-white border-[#141416]"
                      : "bg-neutral-200/80 text-neutral-600 border-black/10 group-hover:bg-[#141416] group-hover:text-white"
                  }`}
                >
                  {project.id}
                </span>
                <span className="font-mono text-[11px] text-neutral-500">
                  {isActive ? "Opened" : "Inspect"}
                </span>
              </div>

              {/* Sleeve Body */}
              <div
                className={`relative rounded-b-2xl rounded-tr-2xl overflow-hidden border transition-all duration-300 ${
                  isActive
                    ? "bg-[#111113] border-cobalt ring-2 ring-cobalt/20 shadow-xl"
                    : "bg-[#161618] border-black/15 hover:border-black/40 shadow-sm"
                }`}
              >
                {/* Peeking Textured Preview */}
                <div className="h-24 w-full overflow-hidden border-b border-white/10">
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                    <SleeveMotif motif={project.motif} />
                  </div>
                </div>

                {/* Sleeve Front Label */}
                <div className="p-4 text-white flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold tracking-tight truncate">
                      {project.title}
                    </h3>
                    <p className="text-xs text-neutral-400 truncate mt-0.5">
                      {project.category}
                    </p>
                  </div>
                  <span
                    className={`p-1.5 rounded-lg transition-colors shrink-0 ${
                      isActive
                        ? "bg-cobalt text-white"
                        : "bg-white/10 text-neutral-300 group-hover:bg-white group-hover:text-ink"
                    }`}
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Expandable Project Details Drawer */}
      {selectedProject && (
        <div className="mt-8 rounded-2xl bg-white border border-black/15 shadow-xl shadow-black/5 overflow-hidden animate-fade-slide">
          {/* Drawer Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-black/10 bg-[#FAFAFA]">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-ink text-white">
                {selectedProject.id}
              </span>
              <span className="font-mono text-xs text-neutral-500">
                Project Dossier
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* UI Preview / Architecture Toggle */}
              <div className="inline-flex rounded-full bg-neutral-200/70 p-0.5 font-mono text-xs">
                <button
                  onClick={() => setViewMode("preview")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    viewMode === "preview"
                      ? "bg-white text-ink shadow-sm"
                      : "text-neutral-600 hover:text-ink"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>UI Preview</span>
                </button>
                <button
                  onClick={() => setViewMode("architecture")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    viewMode === "architecture"
                      ? "bg-white text-ink shadow-sm"
                      : "text-neutral-600 hover:text-ink"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Architecture</span>
                </button>
              </div>

              <button
                onClick={() => setSelectedId(null)}
                aria-label="Close project details"
                className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-600 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Drawer Content */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Stage: Enlarged Thumbnail OR Architecture Flow */}
            <div className="lg:col-span-6">
              {viewMode === "preview" ? (
                <div className="rounded-xl overflow-hidden border border-black/12 bg-[#111113] aspect-[16/10] relative">
                  {selectedProject.thumbnail ? (
                    <img
                      src={selectedProject.thumbnail}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <SleeveMotif motif={selectedProject.motif} />
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-black/12 bg-[#0E0E11] text-neutral-200 p-5 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-400">
                    System Flow
                  </p>
                  {selectedProject.architecture.map((node, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10"
                    >
                      <span className="font-mono text-xs text-cobalt shrink-0 font-semibold">
                        {node.stage}
                      </span>
                      <span className="text-xs sm:text-sm text-neutral-300 leading-snug">
                        {node.detail}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Narrative, Metrics & Links */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-medium text-cobalt mt-1">
                  {selectedProject.tagline}
                </p>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mt-3">
                  {selectedProject.description}
                </p>
              </div>

              {/* At a Glance Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedProject.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#F5F5F3] border border-black/8"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      {m.label}
                    </p>
                    <p className="text-xs font-semibold text-ink mt-1">{m.value}</p>
                  </div>
                ))}
              </div>

              {/* Stack Pills */}
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-neutral-100 border border-black/10 font-mono text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-white text-sm font-medium hover:bg-cobalt transition-colors"
                >
                  <span>Source Code</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-black/15 text-ink text-sm font-medium hover:border-ink transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
