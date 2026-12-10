"use client";

import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderOpen } from "lucide-react";

/**
 * Reusable horizontal snap carousel of physical file-folder cards.
 */
export default function DossierCarousel({ id, eyebrow, title, items, scrollLabel }) {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setProgress(100);
      setCanLeft(false);
      setCanRight(false);
      return;
    }
    const pct = Math.min(100, Math.max(0, (el.scrollLeft / maxScroll) * 100));
    setProgress(pct);
    setCanLeft(el.scrollLeft > 10);
    setCanRight(el.scrollLeft < maxScroll - 10);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [items.length]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.85, 420);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section id={id} className="py-20 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto border-t border-black/10">
      {/* Header + Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
            {eyebrow}
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block w-28 h-1 bg-black/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-cobalt transition-all duration-150"
              style={{ width: `${Math.max(18, progress)}%` }}
            />
          </div>
          <button
            onClick={() => scrollByCard(-1)}
            disabled={!canLeft}
            aria-label={`Scroll ${scrollLabel} left`}
            className="p-2.5 rounded-full bg-white border border-black/15 text-ink hover:bg-ink hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-ink transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollByCard(1)}
            disabled={!canRight}
            aria-label={`Scroll ${scrollLabel} right`}
            className="p-2.5 rounded-full bg-white border border-black/15 text-ink hover:bg-ink hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-ink transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Snap Carousel of Physical File-Folder Cards */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 pt-2 -mx-1 px-1"
      >
        {items.map((item) => {
          const heading = item.role ?? item.degree;
          const organization = item.company ?? item.institution;
          const organizationLink = item.companyLink ?? item.institutionLink;

          return (
            <article
              key={item.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[390px] flex flex-col group"
            >
              {/* Folder Top Tab */}
              <div className="flex items-end justify-between pr-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-t-xl bg-white border-t border-x border-black/12 font-mono text-[11px] font-medium text-neutral-700 group-hover:text-cobalt transition-colors">
                  <FolderOpen className="w-3.5 h-3.5 text-cobalt" />
                  <span>{item.id}</span>
                </div>
                <span className="font-mono text-[11px] text-neutral-500 pb-1.5">
                  {item.period}
                </span>
              </div>

              {/* Folder Body */}
              <div className="flex-1 flex flex-col justify-between p-6 rounded-b-2xl rounded-tr-2xl bg-white border border-black/12 shadow-sm group-hover:shadow-md group-hover:border-black/25 transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#F5F5F3] border border-black/10 font-mono text-[11px] text-ink">
                      {item.badge}
                    </span>
                    <span className="text-xs text-neutral-500">{item.location}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-ink tracking-tight">
                    {heading}
                  </h3>

                  {organizationLink ? (
                    <a
                      href={organizationLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-cobalt hover:underline mt-0.5 mb-4"
                    >
                      <span>{organization}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-cobalt mt-0.5 mb-4">
                      {organization}
                    </p>
                  )}

                  <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                    {item.summary}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {item.highlights.map((point, idx) => (
                      <li key={idx} className="text-xs text-neutral-600 flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-cobalt shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Stack Tags */}
                <div className="pt-4 border-t border-black/8 flex flex-wrap gap-1.5">
                  {item.stack.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-neutral-100 font-mono text-[11px] text-neutral-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
