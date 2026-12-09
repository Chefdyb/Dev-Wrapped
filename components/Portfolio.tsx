"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaLinkedin, FaXTwitter } from "react-icons/fa6";
import Contours from "@/components/Contours";
import PhotoOverlay from "@/components/PhotoOverlay";
import { about, experience, feverdiff, moscore, profile, sectionButtons, stack } from "@/content";

const PANEL_IDS = sectionButtons.map((s) => s.id);

const glowColors: Record<string, string> = {
  stacks: "glow-peri",
  experiences: "glow-coral",
  projects: "glow-mo-green",
};

const bandColors = [
  "bg-peri text-night",
  "bg-coral text-night",
  "bg-dusk text-ice",
  "bg-ice text-night",
];

const PROJECT_THEMES = [
  {
    id: "moscore" as const,
    name: moscore.name,
    bg: "var(--color-mo-navy)",
    text: "text-ice",
    accent: "var(--color-mo-green)",
  },
  {
    id: "feverdiff" as const,
    name: feverdiff.name,
    bg: "var(--color-fd-sky)",
    text: "text-fd-ink",
    accent: "var(--color-fd-red)",
  },
];

function ProjectTrack({ project }: { project: "moscore" | "feverdiff" }) {
  if (project === "moscore") {
    return (
      <>
        <p className="text-xl font-semibold text-mo-gold sm:text-2xl">Featured project</p>
        <h3 className="wordmark mt-1 text-[clamp(3.2rem,10vw,6rem)]">
          <span className="text-mo-green">Mo</span>Score
        </h3>
        <p className="mt-2 text-lg font-semibold sm:text-xl">
          {moscore.role}
          <span className="mt-1 block italic text-mo-gold">{moscore.tagline}</span>
        </p>
        <div className="mt-8">
          <p className="max-w-[55ch] text-lg leading-relaxed">{moscore.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {moscore.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-mo-green/60 px-4 py-1.5 text-sm font-bold text-mo-green">
                {tag}
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-1 text-base font-semibold sm:text-lg">
            {moscore.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span aria-hidden className="text-mo-green">●</span>
                {h}
              </li>
            ))}
          </ul>
          {moscore.url && (
            <a
              href={moscore.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-mo-green px-6 py-3 text-lg font-bold text-mo-navy hover:bg-ice"
            >
              Visit MoScore
            </a>
          )}
        </div>
      </>
    );
  }
  return (
    <>
      <p className="text-xl font-semibold text-fd-red sm:text-2xl">Featured project</p>
      <h3 className="wordmark mt-1 text-[clamp(3.2rem,10vw,6rem)]">{feverdiff.name}</h3>
      <div className="mt-8">
        <p className="max-w-[55ch] text-lg leading-relaxed">{feverdiff.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {feverdiff.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-fd-red/60 px-4 py-1.5 text-sm font-bold text-fd-red">
              {tag}
            </li>
          ))}
        </ul>
        <PhotoOverlay photos={feverdiff.photos} className="mt-6 grid gap-4 sm:grid-cols-2" />
        <a
          href={feverdiff.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full bg-fd-red px-6 py-3 text-lg font-bold text-white hover:bg-fd-orange"
        >
          View on GitHub
        </a>
      </div>
    </>
  );
}

export default function Portfolio() {
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const prevOpen = useRef<string | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [activeProject, setActiveProject] = useState(0);
  const [incoming, setIncoming] = useState<{ index: number; origin: { x: string; y: string } } | null>(null);
  const touchX = useRef<number | null>(null);

  // Direct load of /portfolio/#projects (or any panel hash), and the
  // browser/phone back button closing a panel, both go through here.
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1);
      setOpenPanel(PANEL_IDS.includes(hash) ? hash : null);
    };
    syncFromHash();
    window.addEventListener("popstate", syncFromHash);
    return () => window.removeEventListener("popstate", syncFromHash);
  }, []);

  // Scroll lock + focus management on open/close.
  useEffect(() => {
    if (openPanel) {
      document.body.style.overflow = "hidden";
      closeRefs.current[openPanel]?.focus();
    } else {
      document.body.style.overflow = "";
      if (prevOpen.current) triggerRefs.current[prevOpen.current]?.focus();
    }
    prevOpen.current = openPanel;
  }, [openPanel]);

  // Escape closes the open panel.
  useEffect(() => {
    if (!openPanel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openPanel]);

  // Trap Tab/Shift+Tab inside whichever panel is open.
  useEffect(() => {
    if (!openPanel) return;
    const panel = panelRefs.current[openPanel];
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    panel.addEventListener("keydown", onKey);
    return () => panel.removeEventListener("keydown", onKey);
  }, [openPanel]);

  // Arrow keys move between featured projects while the Projects panel is open.
  useEffect(() => {
    if (openPanel !== "projects") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") navigateProject(activeProject + 1, "50%", "50%");
      else if (e.key === "ArrowLeft") navigateProject(activeProject - 1, "50%", "50%");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openPanel, activeProject, incoming]);

  const openPanelById = (id: string) => {
    window.history.pushState({ panel: id }, "", `#${id}`);
    setOpenPanel(id);
  };

  const closePanel = () => {
    if (window.location.hash.slice(1) === openPanel) {
      window.history.back();
    } else {
      setOpenPanel(null);
    }
  };

  const navigateProject = (targetIndex: number, x: string, y: string) => {
    if (incoming || targetIndex === activeProject || targetIndex < 0 || targetIndex >= PROJECT_THEMES.length) return;
    setIncoming({ index: targetIndex, origin: { x, y } });
  };

  return (
    <>
      <header className="flex items-center justify-between bg-mist px-5 py-4 text-night sm:px-10">
        <Link href="/" className="wordmark text-2xl">
          Dev Wrapped
        </Link>
        <Link href="/" className="rounded-full border-2 border-night px-4 py-2 text-sm font-bold hover:bg-night hover:text-ice">
          Replay the story
        </Link>
      </header>

      <main className="bg-mist text-night">
        {/* About */}
        <section id="about" className="mx-auto max-w-3xl px-5 py-24 sm:px-10">
          <h2 className="wordmark text-[clamp(4rem,10vw,7rem)] text-peri-deep">About me</h2>
          <div className="mt-8 max-w-[58ch] space-y-8 text-lg leading-relaxed">
            <p>{about.intro}</p>
            <p
              aria-label={about.formula.ariaLabel}
              className="wordmark text-[clamp(2.25rem,6vw,3.75rem)] text-coral"
            >
              <span aria-hidden="true">
                {about.formula.left.base}
                <sup>{about.formula.left.exponent}</sup> &gt; {about.formula.right.base}
                <sup>{about.formula.right.exponent}</sup>
              </span>
            </p>
            <p>{about.closing}</p>
          </div>
        </section>

        {/* Section buttons: Stacks / Experiences / Projects */}
        <section className="mx-auto max-w-5xl px-5 pb-24 sm:px-10">
          <div className="grid gap-6 sm:grid-cols-3">
            {sectionButtons.map((s) => (
              <button
                key={s.id}
                type="button"
                ref={(el) => {
                  triggerRefs.current[s.id] = el;
                }}
                onClick={() => openPanelById(s.id)}
                aria-haspopup="dialog"
                aria-expanded={openPanel === s.id}
                className={`glow-btn ${glowColors[s.id]} rounded-3xl bg-mist px-8 py-12 text-left`}
              >
                <span className="wordmark block text-4xl sm:text-5xl">{s.label}</span>
                <span className="mt-2 block text-base font-semibold opacity-70">{s.subtitle}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="grain relative overflow-hidden bg-night text-ice">
          <Contours color="var(--color-peri)" cx={80} cy={60} seed={3.3} opacity={0.35} />
          <div className="relative mx-auto max-w-6xl px-5 py-28 sm:px-10">
            <h2 className="wordmark stamp text-[clamp(5rem,16vw,11rem)]">Let&rsquo;s talk</h2>
            <div className="mt-10 flex flex-wrap gap-3 text-lg font-bold">
              <a href={`mailto:${profile.email}`} className="rounded-full bg-coral px-6 py-3 text-night hover:bg-ice">
                {profile.email}
              </a>
              <a href={profile.cv} download className="rounded-full border-2 border-ice px-6 py-3 hover:bg-ice hover:text-night">
                Download my CV
              </a>
            </div>
            <div className="mt-6 flex gap-5">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Desmond on LinkedIn"
                className="text-ice hover:text-coral"
              >
                <FaLinkedin size={32} />
              </a>
              <a
                href={profile.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Desmond on X"
                className="text-ice hover:text-coral"
              >
                <FaXTwitter size={32} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-night px-5 pb-8 text-center text-sm font-semibold text-ice/60">
        © {new Date().getFullYear()} {profile.name}
      </footer>

      {/* Full-screen panels */}
      {sectionButtons.map((s) => {
        const isOpen = openPanel === s.id;
        return (
          <div
            key={s.id}
            ref={(el) => {
              panelRefs.current[s.id] = el;
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`panel-${s.id}-title`}
            inert={!isOpen}
            className={`panel fixed inset-0 z-40 overflow-y-auto bg-mist text-night ${isOpen ? "panel-open" : "panel-closed pointer-events-none"}`}
          >
            <button
              type="button"
              ref={(el) => {
                closeRefs.current[s.id] = el;
              }}
              onClick={closePanel}
              aria-label={`Close ${s.label}`}
              className="fixed right-5 top-5 z-50 rounded-full border-2 border-night bg-mist px-4 py-2 text-sm font-bold hover:bg-night hover:text-ice"
            >
              Close
            </button>
            <div className="mx-auto max-w-6xl px-5 py-20 sm:px-10">
              <h2 id={`panel-${s.id}-title`} className="wordmark text-[clamp(3rem,8vw,5rem)] text-peri-deep">
                {s.label}
              </h2>

              {s.id === "stacks" && (
                <div className="mt-10 space-y-6">
                  {stack.map((layer, i) => (
                    <div key={layer.layer}>
                      <span className="wordmark text-2xl text-peri-deep">{layer.layer}</span>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {layer.tools.map((tool) => (
                          <li
                            key={tool}
                            className={`rounded-xl px-4 py-2 text-base font-bold ${bandColors[i % bandColors.length]}`}
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {s.id === "experiences" && (
                <ol className="mt-10 space-y-8">
                  {experience.map((e, i) => (
                    <li
                      key={e.role}
                      className={`rounded-3xl px-6 py-8 sm:px-10 sm:py-10 ${bandColors[i % bandColors.length]}`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <span className="wordmark text-5xl opacity-40 sm:text-6xl">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="text-base font-semibold opacity-70">{e.when}</p>
                      </div>
                      <h3 className="wordmark mt-3 text-4xl sm:text-5xl">{e.role}</h3>
                      <p className="mt-2 text-lg opacity-70">{e.org}</p>
                      {e.points.length > 0 && (
                        <ul className="mt-4 max-w-[66ch] list-disc space-y-2 pl-5 text-lg leading-relaxed">
                          {e.points.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              )}

              {s.id === "projects" && (
                <div className="mt-10">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="text-sm font-bold uppercase tracking-wide text-peri-deep">
                      Now playing: {PROJECT_THEMES[activeProject].name}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={(e) => navigateProject(activeProject - 1, `${e.clientX}px`, `${e.clientY}px`)}
                        disabled={activeProject === 0}
                        className="rounded-full border-2 border-night px-4 py-2 text-sm font-bold hover:bg-night hover:text-ice disabled:opacity-30"
                      >
                        Previous project
                      </button>
                      <button
                        type="button"
                        onClick={(e) => navigateProject(activeProject + 1, `${e.clientX}px`, `${e.clientY}px`)}
                        disabled={activeProject === PROJECT_THEMES.length - 1}
                        className="rounded-full border-2 border-night px-4 py-2 text-sm font-bold hover:bg-night hover:text-ice disabled:opacity-30"
                      >
                        Next project
                      </button>
                    </div>
                  </div>

                  <div
                    className="relative mt-6 min-h-[70vh] overflow-hidden rounded-3xl"
                    onTouchStart={(e) => {
                      touchX.current = e.touches[0].clientX;
                    }}
                    onTouchEnd={(e) => {
                      if (touchX.current === null) return;
                      const x = e.changedTouches[0].clientX;
                      const y = e.changedTouches[0].clientY;
                      const dx = x - touchX.current;
                      touchX.current = null;
                      if (Math.abs(dx) > 60) {
                        navigateProject(activeProject + (dx < 0 ? 1 : -1), `${x}px`, `${y}px`);
                      }
                    }}
                  >
                    <div
                      className={`grain absolute inset-0 overflow-y-auto px-5 py-12 sm:px-10 ${PROJECT_THEMES[activeProject].text}`}
                      style={{ background: PROJECT_THEMES[activeProject].bg }}
                    >
                      <Contours
                        key={`active-${PROJECT_THEMES[activeProject].id}`}
                        color={PROJECT_THEMES[activeProject].accent}
                        cx={85}
                        cy={30}
                        seed={11.6}
                        opacity={0.25}
                      />
                      <div className={`relative mx-auto max-w-3xl ${incoming ? "track-out" : ""}`}>
                        <ProjectTrack project={PROJECT_THEMES[activeProject].id} />
                      </div>
                    </div>

                    {incoming && (
                      <div
                        className={`reveal grain absolute inset-0 overflow-y-auto px-5 py-12 sm:px-10 ${PROJECT_THEMES[incoming.index].text}`}
                        style={
                          {
                            background: PROJECT_THEMES[incoming.index].bg,
                            "--ox": incoming.origin.x,
                            "--oy": incoming.origin.y,
                          } as React.CSSProperties
                        }
                        onAnimationEnd={(e) => {
                          if (e.target !== e.currentTarget) return;
                          setActiveProject(incoming.index);
                          setIncoming(null);
                        }}
                      >
                        <Contours
                          key={`incoming-${PROJECT_THEMES[incoming.index].id}`}
                          color={PROJECT_THEMES[incoming.index].accent}
                          cx={85}
                          cy={30}
                          seed={11.6}
                          opacity={0.25}
                        />
                        <div className="track-in relative mx-auto max-w-3xl">
                          <ProjectTrack project={PROJECT_THEMES[incoming.index].id} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}
