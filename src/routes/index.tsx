import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import cardBack from "@/assets/card-back.jpg";
import { drawRandomCard, type TarotCard } from "@/lib/tarot";
import { StarField } from "@/components/StarField";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [drawn, setDrawn] = useState<{ card: TarotCard; reversed: boolean } | null>(null);
  const [drawing, setDrawing] = useState(false);

  const handleDraw = () => {
    setDrawing(true);
    setDrawn(null);
    setTimeout(() => {
      setDrawn(drawRandomCard());
      setDrawing(false);
    }, 700);
  };

  const handleReset = () => {
    setDrawn(null);
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarField />
      <div className="relative z-10 mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.4em] text-primary/80" style={{ fontFamily: "Cinzel, serif" }}>
          ✦ Mystic Tarot ✦
        </p>
        <h1 className="mb-4 text-4xl md:text-6xl text-gold" style={{ fontFamily: "Cinzel, serif", fontWeight: 700 }}>
          Kartu Tarot Harianmu
        </h1>
        <p className="mx-auto max-w-xl text-base md:text-lg italic text-muted-foreground">
          Pusatkan pikiranmu, tarik napas dalam-dalam, lalu tarik satu kartu untuk menerima pesan yang menantimu hari ini.
        </p>

        <div className="my-12 flex flex-col items-center">
          {!drawn ? (
            <button
              onClick={handleDraw}
              disabled={drawing}
              className="group relative outline-none"
              aria-label="Tarik kartu tarot"
            >
              <div
                className={`relative h-[420px] w-[260px] overflow-hidden rounded-2xl border-2 border-primary/40 transition-all duration-500 ${
                  drawing ? "scale-95 rotate-6 opacity-60" : "animate-float group-hover:scale-105 group-hover:border-primary"
                }`}
                style={{ boxShadow: "var(--shadow-mystic)" }}
              >
                <img src={cardBack} alt="Kartu tarot tertutup" width={1024} height={1024} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              </div>
              <span className="mt-6 inline-block px-8 py-3 rounded-full border border-primary/50 text-primary uppercase tracking-widest text-sm transition-all group-hover:bg-primary group-hover:text-primary-foreground" style={{ fontFamily: "Cinzel, serif" }}>
                {drawing ? "Mengocok…" : "Tarik Kartu"}
              </span>
            </button>
          ) : (
            <CardReveal card={drawn.card} reversed={drawn.reversed} onReset={handleReset} />
          )}
        </div>

        <footer className="mt-16 text-xs text-muted-foreground/70 italic">
          Tarot adalah cermin refleksi — gunakan sebagai inspirasi, bukan ramalan mutlak.
        </footer>
      </div>
    </main>
  );
}

function CardReveal({ card, reversed, onReset }: { card: TarotCard; reversed: boolean; onReset: () => void }) {
  const meaning = reversed ? card.reversed : card.upright;
  return (
    <div className="animate-flip-in flex flex-col items-center">
      <div
        className="relative h-[420px] w-[260px] rounded-2xl border-2 border-primary/60 bg-card p-6 flex flex-col items-center justify-between"
        style={{ boxShadow: "var(--shadow-gold)", transform: reversed ? "rotate(180deg)" : "none" }}
      >
        <div className="text-xs uppercase tracking-widest text-primary/80" style={{ fontFamily: "Cinzel, serif" }}>
          {card.number} · Major
        </div>
        <div className="text-7xl my-4">{card.symbol}</div>
        <div className="text-center">
          <h2 className="text-2xl text-gold" style={{ fontFamily: "Cinzel, serif", fontWeight: 700 }}>
            {card.name}
          </h2>
        </div>
        <div className="text-xs uppercase tracking-widest text-primary/80" style={{ fontFamily: "Cinzel, serif" }}>
          {card.number} · Major
        </div>
      </div>

      <div className="mt-8 max-w-xl">
        <div className="mb-3 flex flex-wrap justify-center gap-2">
          {card.keywords.map((k) => (
            <span key={k} className="px-3 py-1 rounded-full border border-primary/40 text-xs uppercase tracking-wider text-primary/90">
              {k}
            </span>
          ))}
          {reversed && (
            <span className="px-3 py-1 rounded-full bg-accent/20 border border-accent/50 text-xs uppercase tracking-wider text-accent-foreground">
              Terbalik
            </span>
          )}
        </div>
        <h3 className="mt-6 text-xl text-gold" style={{ fontFamily: "Cinzel, serif" }}>Makna</h3>
        <p className="mt-2 text-base leading-relaxed text-foreground/90">{meaning}</p>

        <h3 className="mt-6 text-xl text-gold" style={{ fontFamily: "Cinzel, serif" }}>Pesan untukmu</h3>
        <p className="mt-2 text-base italic leading-relaxed text-foreground/80">"{card.advice}"</p>

        <button
          onClick={onReset}
          className="mt-10 px-8 py-3 rounded-full border border-primary/50 text-primary uppercase tracking-widest text-sm transition-all hover:bg-primary hover:text-primary-foreground"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          Tarik Kartu Lagi
        </button>
      </div>
    </div>
  );
}
