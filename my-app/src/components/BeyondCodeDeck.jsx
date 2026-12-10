"use client";

import { useState } from "react";
import { Layers, LayoutGrid, RotateCw } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function BeyondCodeDeck() {
  const [cards, setCards] = useState(PORTFOLIO_DATA.beyondCode);
  const [fanned, setFanned] = useState(false);

  const cycleTopCard = () => {
    setCards((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  return (
    <section id="beyond" className="py-20 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto border-t border-black/10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">
            05 — Credentials &amp; Beyond Code
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
            Certifications &amp; Highlights.
          </h2>
        </div>
        <p className="text-sm text-neutral-600 max-w-xs sm:text-right">
          Click the top card to shuffle through the deck, or fan all {cards.length} cards out at once.
        </p>
      </div>

      {/* Contrasting Dark Charcoal Stage */}
      <div className="rounded-3xl bg-[#0F1012] text-white border border-black/10 p-6 sm:p-12 shadow-2xl shadow-black/10 overflow-hidden">
        {/* Stage Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
            <span className="h-2 w-2 rounded-full bg-cobalt" />
            <span>ARCHIVE DECK · {cards.length} ENTRIES</span>
          </div>

          <div className="flex items-center gap-2">
            {!fanned && (
              <button
                onClick={cycleTopCard}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-xs font-mono text-white transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Next Card</span>
              </button>
            )}
            <button
              onClick={() => setFanned((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-ink hover:bg-cobalt hover:text-white text-xs font-mono font-medium transition-colors cursor-pointer"
            >
              {fanned ? <Layers className="w-3.5 h-3.5" /> : <LayoutGrid className="w-3.5 h-3.5" />}
              <span>{fanned ? "Stack Deck" : "Fan Out"}</span>
            </button>
          </div>
        </div>

        {/* Stacked Mode vs Fanned Grid Mode */}
        {!fanned ? (
          <div className="flex flex-col items-center justify-center py-6 sm:py-10">
            <div
              onClick={cycleTopCard}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && cycleTopCard()}
              className="relative w-full max-w-[390px] h-[440px] cursor-pointer select-none"
            >
              {cards
                .slice(0, 4)
                .reverse()
                .map((card, reversedIdx, arr) => {
                  const depth = arr.length - 1 - reversedIdx;
                  const isTop = depth === 0;
                  const rotateDeg = depth === 0 ? 0 : depth === 1 ? 3 : depth === 2 ? -3.5 : 5;
                  const translateY = depth * 10;
                  const scale = 1 - depth * 0.045;

                  return (
                    <div
                      key={card.id}
                      style={{
                        transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotateDeg}deg)`,
                        zIndex: arr.length - depth,
                      }}
                      className={`absolute inset-0 rounded-2xl border p-5 flex flex-col justify-between transition-all duration-300 bg-[#17181C] ${
                        isTop
                          ? "border-white/25 shadow-2xl hover:-translate-y-1"
                          : "border-white/10 opacity-85"
                      }`}
                    >
                      {/* Top Meta */}
                      <div className="flex items-center justify-between font-mono text-[11px] text-neutral-400">
                        <span>{card.id}</span>
                        <span>{card.tag}</span>
                      </div>

                      {/* Image */}
                      <div
                        className={`my-4 flex-1 rounded-xl overflow-hidden border border-white/10 bg-gradient-to-br ${card.accent} flex items-center justify-center`}
                      >
                        {card.image ? (
                          <img
                            src={card.image}
                            alt={card.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
                            Add Photo · {card.id}
                          </span>
                        )}
                      </div>

                      {/* Caption */}
                      <div>
                        <p className="font-mono text-[11px] text-cobalt uppercase tracking-wider">
                          {card.role}
                        </p>
                        <h3 className="text-lg font-semibold text-white mt-0.5">
                          {card.title}
                        </h3>
                        <p className="text-xs text-neutral-400 leading-relaxed mt-1.5">
                          {card.caption}
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
            <p className="mt-10 font-mono text-xs text-neutral-500">
              Click card to shuffle · {cards[0].id} / 0{cards.length}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-slide">
            {PORTFOLIO_DATA.beyondCode.map((card) => (
              <div
                key={card.id}
                className="rounded-2xl border border-white/12 bg-[#17181C] p-4 flex flex-col justify-between hover:border-cobalt/60 transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-neutral-400 mb-3">
                  <span>{card.id}</span>
                  <span>{card.tag}</span>
                </div>

                <div
                  className={`h-44 rounded-xl overflow-hidden border border-white/10 bg-gradient-to-br ${card.accent} flex items-center justify-center mb-4`}
                >
                  {card.image ? (
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-mono text-[11px] text-white/40 uppercase tracking-widest">
                      Photo {card.id}
                    </span>
                  )}
                </div>

                <div>
                  <p className="font-mono text-[10px] text-cobalt uppercase tracking-wider">
                    {card.role}
                  </p>
                  <h3 className="text-base font-semibold text-white mt-0.5">
                    {card.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed mt-1.5">
                    {card.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
