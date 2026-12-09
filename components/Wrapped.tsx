"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Contours from "@/components/Contours";
import { moscore, profile, topLanguages, topTracks } from "@/content";

type SlideCtx = { pause: () => void };

type Slide = {
  id: string;
  bg: string;
  fg: string;
  duration: number;
  contours: { color: string; cx: number; cy: number; seed: number; opacity: number };
  render: (ctx: SlideCtx) => React.ReactNode;
};

function Equalizer({ color }: { color: string }) {
  return (
    <span aria-hidden className="inline-flex h-5 items-end gap-[3px]">
      {[0, 0.2, 0.4, 0.1].map((d, i) => (
        <span key={i} className="eq-bar w-[4px] rounded-sm" style={{ height: "100%", background: color, animationDelay: `${d}s` }} />
      ))}
    </span>
  );
}

/* ---------- slides ---------- */

const slides: Slide[] = [
  {
    id: "intro",
    bg: "var(--color-ice)",
    fg: "var(--color-night)",
    duration: 5000,
    contours: { color: "var(--color-peri-deep)", cx: 72, cy: 38, seed: 1.2, opacity: 0.5 },
    render: () => (
      <div className="relative">
        <h1 className="wordmark anim-rise mt-4 text-[clamp(5rem,20vw,14rem)] [animation-delay:120ms]">
          Dev
          <br />
          <span className="stamp">Wrapped</span>
        </h1>
        <p className="anim-rise mt-8 max-w-[24ch] text-2xl font-medium [animation-delay:260ms]">
          A year of shipping code, mapped out.
        </p>
      </div>
    ),
  },
  {
    id: "two-worlds",
    bg: "var(--color-peri)",
    fg: "var(--color-night)",
    duration: 6500,
    contours: { color: "var(--color-night)", cx: 20, cy: 75, seed: 2.6, opacity: 0.22 },
    render: () => (
      <div className="relative w-full">
        <p className="anim-rise text-2xl font-semibold">You spent the year in two worlds.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="anim-rise rounded-3xl bg-ice p-6 [animation-delay:150ms]">
            <p className="wordmark text-6xl">Legacy</p>
            <p className="mt-3 text-lg font-semibold">ASP.NET Web Forms, .NET Framework 4.8</p>
          </div>
          <div className="anim-rise rounded-3xl bg-coral p-6 [animation-delay:300ms]">
            <p className="wordmark text-6xl">Modern</p>
            <p className="mt-3 text-lg font-semibold">.NET 8 microservices, Next.js</p>
          </div>
        </div>
        <p className="wordmark anim-rise mt-8 text-[clamp(3rem,9vw,6rem)] [animation-delay:450ms]">
          4 production systems
        </p>
      </div>
    ),
  },
  {
    id: "genre",
    bg: "var(--color-coral)",
    fg: "var(--color-night)",
    duration: 6000,
    contours: { color: "var(--color-night)", cx: 78, cy: 70, seed: 4.1, opacity: 0.25 },
    render: () => (
      <div className="relative">
        <p className="anim-rise text-2xl font-semibold">Your top genre was</p>
        <p className="wordmark anim-rise mt-3 text-[clamp(6rem,24vw,16rem)] [animation-delay:150ms]">Backend</p>
        <p className="anim-rise mt-8 max-w-[30ch] text-xl font-semibold sm:text-2xl [animation-delay:300ms]">
          With heavy rotation of stored procedures, C# APIs, and PDF and Excel exports.
        </p>
      </div>
    ),
  },
  {
    id: "languages",
    bg: "var(--color-night)",
    fg: "var(--color-ice)",
    duration: 6500,
    contours: { color: "var(--color-peri)", cx: 85, cy: 30, seed: 5.3, opacity: 0.4 },
    render: () => (
      <div className="relative">
        <p className="anim-rise text-2xl font-semibold">Your top languages</p>
        <ol className="mt-6 space-y-1">
          {topLanguages.map((lang, i) => (
            <li key={lang} className="anim-rise flex items-baseline gap-5" style={{ animationDelay: `${150 + i * 130}ms` }}>
              <span className="w-8 text-right text-2xl font-bold tabular-nums text-peri">{i + 1}</span>
              <span className={`wordmark ${i === 0 ? "stamp text-[clamp(5rem,16vw,10rem)]" : "text-[clamp(2.4rem,7vw,4.5rem)]"}`}>
                {lang}
              </span>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    id: "moscore",
    bg: "var(--color-mo-navy)",
    fg: "var(--color-ice)",
    duration: 10000,
    contours: { color: "var(--color-mo-green)", cx: 85, cy: 80, seed: 11.6, opacity: 0.3 },
    render: ({ pause }) => <FeaturedCollab onInteract={pause} />,
  },
  {
    id: "tracks",
    bg: "var(--color-dusk)",
    fg: "var(--color-ice)",
    duration: 14000,
    contours: { color: "var(--color-peri)", cx: 90, cy: 85, seed: 6.7, opacity: 0.25 },
    render: ({ pause }) => <TopTracks onOpen={pause} />,
  },
  {
    id: "prs",
    bg: "var(--color-ice)",
    fg: "var(--color-night)",
    duration: 5500,
    contours: { color: "var(--color-coral)", cx: 30, cy: 55, seed: 7.9, opacity: 0.55 },
    render: () => (
      <div className="relative">
        <p className="anim-rise text-2xl font-semibold">You merged about</p>
        <p className="wordmark stamp anim-rise text-[clamp(12rem,48vw,28rem)] leading-[0.8] [animation-delay:150ms]">15</p>
        <p className="anim-rise mt-4 max-w-[26ch] text-2xl font-semibold [animation-delay:300ms]">
          pull requests, every one reviewed before it hit main.
        </p>
      </div>
    ),
  },
  {
    id: "personality",
    bg: "var(--color-peri)",
    fg: "var(--color-night)",
    duration: 7000,
    contours: { color: "var(--color-ice)", cx: 75, cy: 25, seed: 9.2, opacity: 0.5 },
    render: () => (
      <div className="relative">
        <p className="anim-rise text-2xl font-semibold">Your developer personality</p>
        <p className="wordmark anim-rise mt-3 text-[clamp(5rem,17vw,11rem)] [animation-delay:150ms]">The Verifier</p>
        <ul className="anim-rise mt-8 max-w-[34ch] space-y-3 text-xl font-semibold sm:text-2xl [animation-delay:300ms]">
          <li>Checks the numbers against the data before shipping.</li>
          <li>Finds the root cause, not just the symptom.</li>
          <li>Asks instead of guessing.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "share",
    bg: "var(--color-night)",
    fg: "var(--color-ice)",
    duration: 0, // last slide: stays put
    contours: { color: "var(--color-peri)", cx: 50, cy: 50, seed: 10.4, opacity: 0.3 },
    render: () => <ShareCard />,
  },
];

/* ---------- interactive slides ---------- */

function FeaturedCollab({ onInteract }: { onInteract: () => void }) {
  const [side, setSide] = useState(0);
  const photo = moscore.photos[side];
  return (
    <div className="relative grid w-full items-center gap-5 md:grid-cols-[auto_1fr] md:gap-x-[10rem]">
      {/* the record: photo as the sleeve, vinyl sliding out behind it */}
      <div className="relative w-[10.5rem] sm:w-[16rem] md:w-[19rem]">
        <div aria-hidden className="anim-vinyl absolute inset-[3%] rounded-full shadow-2xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-mo-green) 0 17%, #0e0e14 17.5% 19%, transparent 19.5%), repeating-radial-gradient(circle, #15151d 0 2px, #22222c 2px 4px)",
          }}
        >
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="wordmark text-lg text-mo-navy">{moscore.name}</span>
          </span>
        </div>
        <button
          type="button"
          data-interactive
          onClick={() => {
            setSide((s) => (s + 1) % moscore.photos.length);
            onInteract();
          }}
          className="anim-rise group relative block aspect-square w-full overflow-hidden rounded-lg shadow-2xl ring-1 ring-white/20"
          aria-label={`Show the other photo. Now showing: ${photo.alt}`}
        >
          <img key={photo.src} src={photo.src} alt={photo.alt} className="anim-rise h-full w-full object-cover" />
          <span className="absolute bottom-2 left-2 rounded-full bg-mo-navy/85 px-3 py-1 text-sm font-semibold text-ice">
            Tap to flip
          </span>
        </button>
        <p className="mt-1 text-xs opacity-60">{moscore.photoCredit}</p>
      </div>

      <div>
        <p className="anim-rise text-xl font-semibold text-mo-gold sm:text-2xl">Featured collab</p>
        <p className="wordmark anim-rise mt-1 text-[clamp(3.6rem,13vw,8.5rem)] [animation-delay:120ms]">
          <span className="text-mo-green">Mo</span>Score
        </p>
        <p className="anim-rise mt-1 text-lg font-semibold sm:text-xl [animation-delay:200ms]">
          {moscore.role}
          <span className="mt-1 block italic text-mo-gold">{moscore.tagline}</span>
        </p>
        <p className="anim-rise mt-3 max-w-[40ch] text-base leading-snug opacity-90 sm:text-lg [animation-delay:260ms]">{moscore.summary}</p>
        <ul className="anim-rise mt-3 space-y-1 text-base font-semibold sm:text-lg [animation-delay:320ms]">
          {moscore.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span aria-hidden className="text-mo-green">●</span>
              {h}
            </li>
          ))}
        </ul>
        {moscore.url && (
          <a
            data-interactive
            href={moscore.url}
            target="_blank"
            rel="noopener noreferrer"
            className="anim-rise mt-6 inline-block rounded-full bg-mo-green px-6 py-3 text-lg font-bold text-mo-navy hover:bg-ice [animation-delay:380ms]"
          >
            Visit MoScore
          </a>
        )}
      </div>
    </div>
  );
}

function TopTracks({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="relative w-full">
      <p className="anim-rise text-2xl font-semibold">Your top tracks</p>
      <p className="anim-rise mt-1 text-base opacity-70 [animation-delay:80ms]">Tap a track to see what&rsquo;s behind it.</p>
      <ol className="mt-6 space-y-2">
        {topTracks.map((t, i) => {
          const isOpen = open === i;
          return (
            <li key={t.title} className="anim-rise" style={{ animationDelay: `${150 + i * 110}ms` }}>
              <button
                type="button"
                data-interactive
                aria-expanded={isOpen}
                onClick={() => {
                  setOpen(isOpen ? null : i);
                  onOpen();
                }}
                className={`flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left transition-colors ${isOpen ? "bg-coral text-night" : "hover:bg-white/10"}`}
              >
                <span className="w-6 text-right text-xl font-bold tabular-nums">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="wordmark block text-[1.7rem] leading-none sm:text-3xl">{t.title}</span>
                  <span className={`mt-1 block truncate text-sm ${isOpen ? "text-night/75" : "opacity-65"}`}>{t.artist}</span>
                </span>
                {isOpen ? <Equalizer color="var(--color-night)" /> : <span aria-hidden className="text-2xl">+</span>}
              </button>
              {isOpen && <p className="anim-rise px-4 pb-2 pt-3 text-lg leading-snug sm:pl-14">{t.about}</p>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function ShareCard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="anim-rise overflow-hidden rounded-[2rem] bg-gradient-to-br from-ice via-peri to-coral p-7 text-night shadow-2xl">
        <p className="wordmark text-6xl">Dev Wrapped</p>
        <p className="mt-2 text-lg font-semibold">{profile.name}</p>
        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
          {[
            ["Top genre", "Backend"],
            ["Top language", "C#"],
            ["Systems", "4"],
            ["Personality", "The Verifier"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm font-semibold">{k}</dt>
              <dd className="wordmark text-3xl">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-base font-semibold">Open to junior software engineering roles.</p>
      </div>
      <div className="anim-rise mt-6 flex flex-wrap justify-center gap-3 [animation-delay:200ms]">
        <a data-interactive href={profile.cv} download className="rounded-full bg-coral px-6 py-3 text-lg font-bold text-night hover:bg-ice">
          Download my CV
        </a>
        <a data-interactive href={`mailto:${profile.email}`} className="rounded-full border-2 border-ice px-6 py-3 text-lg font-bold hover:bg-ice hover:text-night">
          Email me
        </a>
      </div>
      <a data-interactive href="/portfolio/" className="anim-rise mt-6 block text-center text-lg font-semibold underline underline-offset-4 [animation-delay:300ms]">
        See the full portfolio
      </a>
    </div>
  );
}

/* ---------- the player ---------- */

export default function Wrapped() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const pressStart = useRef(0);
  const touchX = useRef<number | null>(null);

  const last = slides.length - 1;
  const slide = slides[index];

  const go = useCallback(
    (to: number) => {
      setIndex(Math.max(0, Math.min(last, to)));
      setPaused(false);
    },
    [last],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const rect = document.getElementById("wrapped")?.getBoundingClientRect();
      if (!rect || rect.bottom < window.innerHeight / 2) return; // only while the story is on screen
      if (e.key === "ArrowRight") go(index + 1);
      else if (e.key === "ArrowLeft") go(index - 1);
      else if (e.key === " " && (e.target as HTMLElement).tagName !== "BUTTON") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  const isInteractive = (el: EventTarget | null) => !!(el as HTMLElement | null)?.closest("[data-interactive]");

  const onPointerDown = (e: React.PointerEvent) => {
    if (isInteractive(e.target)) return;
    pressStart.current = Date.now();
    setHeld(true);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!held) return;
    setHeld(false);
    if (Date.now() - pressStart.current > 300) return; // a long press only pauses
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    if (e.clientX - rect.left < rect.width * 0.3) go(index - 1);
    else go(index + 1);
  };

  const running = !paused && !held && slide.duration > 0;

  return (
    <section
      id="wrapped"
      aria-roledescription="carousel"
      aria-label="Dev Wrapped, a story about my year in code"
      className="grain relative flex h-[100svh] min-h-[560px] select-none flex-col overflow-hidden transition-colors duration-500"
      style={{ background: slide.bg, color: slide.fg }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={() => setHeld(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 60) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      <Contours key={`c-${slide.id}`} {...slide.contours} />

      {/* progress bars */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl gap-1.5 px-5 pt-5 sm:px-10">
        {slides.map((s, i) => (
          <div key={s.id} className="h-1 flex-1 overflow-hidden rounded-full bg-current/25">
            {i < index && <div className="h-full w-full rounded-full bg-current" />}
            {i === index && (
              <div
                key={`${s.id}-${index}`}
                className="progress-fill h-full w-full origin-left rounded-full bg-current"
                style={{
                  animation: s.duration > 0 ? `fill ${s.duration}ms linear forwards` : "none",
                  transform: s.duration > 0 ? undefined : "scaleX(1)",
                  animationPlayState: running ? "running" : "paused",
                }}
                onAnimationEnd={() => go(index + 1)}
              />
            )}
          </div>
        ))}
      </div>

      {/* controls */}
      <div className="relative z-20 mx-auto mt-3 flex w-full max-w-5xl items-center justify-between px-5 text-base font-semibold sm:px-10">
        <span aria-live="polite">
          {index + 1} / {slides.length}
        </span>
        <div className="flex items-center gap-4">
          {slide.duration > 0 && (
            <button data-interactive type="button" onClick={() => setPaused((p) => !p)} className="underline-offset-4 hover:underline">
              {paused ? "Play" : "Pause"}
            </button>
          )}
          <a data-interactive href="/portfolio/" className="underline-offset-4 hover:underline">
            Skip to portfolio
          </a>
        </div>
      </div>

      {/* slide */}
      <div key={slide.id} className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 items-center px-5 pb-16 sm:px-10">
        {slide.render({ pause: () => setPaused(true) })}
      </div>

      {/* back / next */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex items-center justify-between px-5 text-sm font-semibold sm:px-10">
        <button
          data-interactive
          type="button"
          aria-label="Previous slide"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          className="pointer-events-auto rounded-full border-2 border-current px-4 py-1.5 disabled:opacity-0"
        >
          Back
        </button>
        <span className="hidden opacity-75 sm:block">Move your cursor to shift the map. Tap or use the arrow keys.</span>
        <button
          data-interactive
          type="button"
          aria-label="Next slide"
          onClick={() => go(index + 1)}
          disabled={index === last}
          className="pointer-events-auto rounded-full bg-current px-4 py-1.5 disabled:opacity-0"
        >
          <span style={{ color: slide.bg }}>Next</span>
        </button>
      </div>
    </section>
  );
}
