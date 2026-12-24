import { Component, useCallback, useEffect, useMemo, useRef, useState } from "react";
import "@fontsource/patrick-hand/latin-400.css";
import WorldScene from "./WorldScene";
import ProjectMedia from "./ProjectMedia";
import referenceLicense from "./assets/reference/LICENSE.txt?url&no-inline";
import catAttribution from "./assets/cat/ATTRIBUTION.txt?url&no-inline";
import {
  getContent,
  palettes,
  SECTION_ORDER,
  sections,
} from "./content";
import { EXHIBIT_LAYOUT } from "./worldLayout";
import "./day-night-portfolio.css";

const SECTION_BY_ID = Object.fromEntries(
  sections.map((section) => [section.id, section]),
);

const getInitialLang = () => {
  if (typeof window === "undefined") return "zh";

  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "en" || param === "zh") return param;

  try {
    const saved = window.localStorage.getItem("v3-lang");
    if (saved === "en" || saved === "zh") return saved;
  } catch {
    // Language switcher remains usable even when persistence is unavailable.
  }

  return "zh";
};

const getSectionFromHash = () => {
  if (typeof window === "undefined") return "home";

  const hashId = window.location.hash.replace(/^#/, "");
  const pathId = window.location.pathname.match(/\/v3\/(home|awards|projects|experience)\/?$/)?.[1];
  const requestedId = hashId || pathId;

  return sections.find((section) => section.id === requestedId || section.hash === `#${requestedId}`)?.id ?? "home";
};

const canUseWebGL = () => {
  if (typeof window === "undefined") return false;
  if (new URLSearchParams(window.location.search).has("forceFallback")) return false;

  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
};

const shouldShowTouchHint = () => {
  if (typeof window === "undefined") return false;

  try {
    return window.matchMedia?.("(pointer: coarse)").matches &&
      window.localStorage.getItem("v3-touch-hint-seen") !== "yes";
  } catch {
    return Boolean(window.matchMedia?.("(pointer: coarse)").matches);
  }
};

const updateHash = (sectionId) => {
  const section = SECTION_BY_ID[sectionId];
  if (!section || typeof window === "undefined") return;

  if (window.location.hash !== section.hash || /\/v3\/(home|awards|projects|experience)\/?$/.test(window.location.pathname)) {
    const basePath = window.location.pathname
      .replace(/\/(home|awards|projects|experience)\/?$/, "")
      .replace(/\/$/, "") || "/v3";
    window.history.replaceState(null, "", `${basePath}${window.location.search}${section.hash}`);
  }
};

class WorldErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function Modal({ closeButtonRef, item, type, onClose, dialogRef }) {
  const isProject = type === "project";
  const headingId = `${type}-${item.id}-title`;

  return (
    <div className="v3-modal-backdrop" data-block-game-touch onMouseDown={onClose} role="presentation">
      <section
        aria-labelledby={headingId}
        aria-modal="true"
        className="v3-modal"
        onMouseDown={(event) => event.stopPropagation()}
        ref={dialogRef}
        role="dialog"
        tabIndex="-1"
      >
        <button
          aria-label="Close dialog"
          className="v3-modal__close"
          onClick={onClose}
          ref={closeButtonRef}
          type="button"
        >
          ×
        </button>

        {item.media?.length ? <ProjectMedia media={item.media} title={item.title} variant="modal" /> : type !== "credits" ? <ExhibitMark kind={item.exhibit} /> : null}

        <p className="v3-modal__eyebrow">
          {isProject ? item.eyebrow : type === "credits" ? "Acknowledgements" : item.placement ?? item.date ?? "Experience"}
        </p>
        <h2 id={headingId}>{item.title}</h2>
        <p className="v3-modal__meta">
          {[item.organization, item.location, item.date].filter(Boolean).join(" · ")}
        </p>
        <p className="v3-modal__body">{item.detail ?? item.summary}</p>

        {item.details?.length ? (
          <ul className="v3-modal__list">
            {item.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        ) : null}

        {item.tags?.length ? (
          <div aria-label="Project technologies" className="v3-modal__tags">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        ) : null}

        {item.links?.length ? (
          <div className="v3-modal__links">
            {item.links.map((link) => (
              <a href={link.href} key={link.href} rel="noreferrer" target="_blank">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}

function ExhibitMark({ kind }) {
  const glyphs = {
    "route-map": "↗",
    "trading-board": "≈",
    "signal-stack": "⌁",
    laurel: "✦",
    "code-grid": "⌘",
    "alpine-window": "△",
    chalkboard: "∑",
    "order-book": "▤",
    "probability-table": "◫",
    "market-ticker": "⌁",
  };

  return <div aria-hidden="true" className="v3-exhibit-mark">{glyphs[kind] ?? "•"}</div>;
}

function buildTimelineStops(localizedAwards, localizedProjects, localizedExperiences) {
  return [
    ...localizedAwards.map((item, index) => ({
      id: item.id,
      sectionId: "awards",
      x: EXHIBIT_LAYOUT.awards.items[index],
      date: item.timelineDate ?? item.date,
      label: item.timelineLabel ?? item.title,
    })),
    ...localizedProjects.map((item, index) => ({
      id: item.id,
      sectionId: "projects",
      x: EXHIBIT_LAYOUT.projects.items[index],
      date: item.timelineDate ?? "",
      label: item.timelineLabel ?? item.title,
    })),
    ...localizedExperiences.map((item, index) => ({
      id: item.id,
      sectionId: "experience",
      x: EXHIBIT_LAYOUT.experience.items[index],
      date: item.timelineDate ?? item.date,
      label: item.timelineLabel ?? item.title,
    })),
  ];
}

function computeTimelinePercent(wrappedX, stops) {
  const n = stops.length;
  if (n <= 1) return 0;
  if (wrappedX <= stops[0].x) return 0;
  if (wrappedX >= stops[n - 1].x) return 100;
  for (let i = 0; i < n - 1; i += 1) {
    const a = stops[i].x;
    const b = stops[i + 1].x;
    if (wrappedX >= a && wrappedX <= b) {
      const t = (wrappedX - a) / Math.max(0.001, b - a);
      return ((i + t) / (n - 1)) * 100;
    }
  }
  return 0;
}

function LanguageSwitcher({ lang, onChangeLang }) {
  return (
    <div
      aria-label="Language"
      className="v3-lang-switch"
      data-block-game-touch
      role="group"
    >
      <button
        aria-pressed={lang === "zh"}
        className={lang === "zh" ? "is-active" : ""}
        onClick={() => onChangeLang("zh")}
        type="button"
      >
        中文
      </button>
      <button
        aria-pressed={lang === "en"}
        className={lang === "en" ? "is-active" : ""}
        onClick={() => onChangeLang("en")}
        type="button"
      >
        EN
      </button>
    </div>
  );
}

function ProjectTimeline({ active, dotRef, activeStopIndex, onSelectStop, stops }) {
  const n = stops.length;

  return (
    <div
      aria-hidden={!active}
      className={`v3-project-timeline ${active ? "is-visible" : ""}`}
      data-block-game-touch
    >
      <div className="v3-project-timeline__track">
        <div className="v3-project-timeline__line" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="v3-project-timeline__dot"
          ref={dotRef}
          style={{ left: "0%" }}
        />
        {stops.map((stop, index) => {
          const pct = (index / Math.max(1, n - 1)) * 100;
          const isCurrent = index === activeStopIndex;
          return (
            <button
              key={stop.id}
              type="button"
              className={`v3-project-timeline__stop ${isCurrent ? "is-current" : ""}`}
              style={{ left: `${pct}%` }}
              onClick={() => onSelectStop(stop.sectionId, stop.x)}
              tabIndex={active ? 0 : -1}
            >
              <span className="v3-project-timeline__tick" aria-hidden="true" />
              <span className="v3-project-timeline__date">{stop.date}</span>
              <span className="v3-project-timeline__name">{stop.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FooterNav({ activeSection, onNavigate }) {
  const activeIndex = SECTION_ORDER.indexOf(activeSection);
  const previous = SECTION_ORDER[(activeIndex + SECTION_ORDER.length - 1) % SECTION_ORDER.length];
  const next = SECTION_ORDER[(activeIndex + 1) % SECTION_ORDER.length];
  const entries = [previous, activeSection, next];

  return (
    <nav aria-label="Portfolio sections" className="v3-footer-nav">
      <div className="v3-footer-nav__track">
        {entries.map((id, index) => {
          const section = SECTION_BY_ID[id];
          const isActive = id === activeSection;

          return (
            <button
              aria-current={isActive ? "page" : undefined}
              className={isActive ? "is-active" : ""}
              key={id}
              onClick={() => {
                if (!isActive) onNavigate(id, index === 0 ? -1 : 1);
              }}
              type="button"
            >
              {section.label}
              <span aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function FallbackPortfolio({
  activeTheme,
  activeSection,
  awards,
  experiences,
  onNavigate,
  onOpenAward,
  onOpenExperience,
  onOpenProject,
  profile,
  projects,
}) {
  useEffect(() => {
    document.getElementById(activeSection)?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [activeSection]);

  return (
    <main className="v3-fallback" data-phase={activeTheme}>
      <header id="home">
        <p>DAY &amp; NIGHT / V3</p>
        <h1>{profile.name}</h1>
        <p>{profile.headline}</p>
      </header>

      <FooterNav activeSection={activeSection} onNavigate={onNavigate} />

      <section aria-labelledby="v3-fallback-home-title">
        <h2 id="v3-fallback-home-title">Home</h2>
        <p>{profile.introduction}</p>
        <p>{profile.education.map((education) => `${education.institution} — ${education.program}`).join(" · ")}</p>
        <div className="v3-fallback__links">
          {profile.links.map((link) => (
            <a href={link.href} key={link.id} rel={link.external ? "noreferrer" : undefined} target={link.external ? "_blank" : undefined}>{link.label}</a>
          ))}
        </div>
      </section>

      <section aria-labelledby="v3-fallback-awards-title" id="awards">
        <h2 id="v3-fallback-awards-title">Awards</h2>
        {awards.map((award) => <button key={award.id} onClick={() => onOpenAward(award)} type="button">{award.placement} · {award.title}</button>)}
      </section>
      <section aria-labelledby="v3-fallback-projects-title" id="projects">
        <h2 id="v3-fallback-projects-title">Projects</h2>
        {projects.map((project) => <button key={project.id} onClick={() => onOpenProject(project)} type="button">{project.title}</button>)}
      </section>
      <section aria-labelledby="v3-fallback-experience-title" id="experience">
        <h2 id="v3-fallback-experience-title">Experience</h2>
        {experiences.map((experience) => <button key={experience.id} onClick={() => onOpenExperience(experience)} type="button">{experience.title}</button>)}
      </section>
    </main>
  );
}

export default function DayNightPortfolio() {
  const [initialSection] = useState(getSectionFromHash);
  const [lang, setLang] = useState(getInitialLang);
  const [activeSection, setActiveSection] = useState(initialSection);
  const [activeTheme, setActiveTheme] = useState("day");
  const [selectedCredits, setSelectedCredits] = useState(false);
  const [navigationRequest, setNavigationRequest] = useState(null);
  const [selectedAwardId, setSelectedAwardId] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [selectedExperienceId, setSelectedExperienceId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [webglSupported, setWebglSupported] = useState(canUseWebGL);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showTouchHint, setShowTouchHint] = useState(shouldShowTouchHint);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const timelineDotRef = useRef(null);
  const activeProjectIndexRef = useRef(0);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const modalOpenerRef = useRef(null);
  const navigationNonceRef = useRef(0);

  const localized = useMemo(() => getContent(lang), [lang]);
  const timelineStops = useMemo(
    () => buildTimelineStops(localized.awards, localized.projects, localized.experiences),
    [localized.awards, localized.experiences, localized.projects],
  );
  const selectedAward = useMemo(
    () => localized.awards.find((item) => item.id === selectedAwardId) ?? null,
    [localized.awards, selectedAwardId],
  );
  const selectedProject = useMemo(
    () => localized.projects.find((item) => item.id === selectedProjectId) ?? null,
    [localized.projects, selectedProjectId],
  );
  const selectedExperience = useMemo(
    () => localized.experiences.find((item) => item.id === selectedExperienceId) ?? null,
    [localized.experiences, selectedExperienceId],
  );

  useEffect(() => {
    document.documentElement.lang = localized.htmlLang;
    document.title = localized.documentTitle;
    try {
      window.localStorage.setItem("v3-lang", lang);
    } catch {
      // Language preference remains usable even when persistence is unavailable.
    }
  }, [lang, localized.documentTitle, localized.htmlLang]);

  const palette = palettes[activeTheme];
  const modal = useMemo(() => (
    selectedProject
      ? { item: selectedProject, type: "project" }
      : selectedAward
        ? { item: selectedAward, type: "award" }
        : selectedExperience
          ? { item: selectedExperience, type: "experience" }
          : selectedCredits
            ? { type: "credits", item: { id: "credits", title: "Sources & credits", detail: localized.ui.creditsDetail, links: [{label:"MyProfile v3 template",href:"https://github.com/Suzuran555/MyProfile"},{label:"Reference source · MIT",href:"https://github.com/PenguinDevs/PortfolioSite"},{label:"Cat · CC BY 4.0",href:"https://sketchfab.com/3d-models/toon-cat-free-b2bd1ee7858444bda366110a2d960386"},{label:"MIT license",href:referenceLicense},{label:"Model attribution",href:catAttribution}] } }
            : null
  ), [localized.ui.creditsDetail, selectedAward, selectedExperience, selectedProject, selectedCredits]);

  const closeModal = useCallback(() => {
    const opener = modalOpenerRef.current;
    setSelectedCredits(false);
    setSelectedAwardId(null);
    setSelectedProjectId(null);
    setSelectedExperienceId(null);

    window.setTimeout(() => {
      if (opener instanceof HTMLElement && document.contains(opener)) opener.focus();
      modalOpenerRef.current = null;
    }, 0);
  }, []);

  const rememberOpener = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      modalOpenerRef.current = document.activeElement;
    }
  }, []);

  const openAward = useCallback((award) => {
    rememberOpener();
    setSelectedAwardId(award?.id ?? null);
  }, [rememberOpener]);

  const openProject = useCallback((project) => {
    rememberOpener();
    setSelectedProjectId(project?.id ?? null);
  }, [rememberOpener]);

  const openExperience = useCallback((experience) => {
    rememberOpener();
    setSelectedExperienceId(experience?.id ?? null);
  }, [rememberOpener]);

  const fallback = !webglSupported;

  const commitSection = useCallback((sectionId, shouldUpdateHash = true) => {
    if (!SECTION_BY_ID[sectionId]) return;
    setActiveSection(sectionId);
    if (shouldUpdateHash) updateHash(sectionId);
  }, []);

  const requestNavigation = useCallback((sectionId, direction = 0, targetX = undefined) => {
    if (!SECTION_BY_ID[sectionId]) return;
    if (fallback) {
      commitSection(sectionId);
      return;
    }
    navigationNonceRef.current += 1;
    setNavigationRequest({
      direction,
      nonce: navigationNonceRef.current,
      sectionId,
      targetX,
    });
  }, [commitSection, fallback]);

  const handlePlayerXChange = useCallback((wrappedX) => {
    const pct = computeTimelinePercent(wrappedX, timelineStops);
    if (timelineDotRef.current) {
      timelineDotRef.current.style.left = `${pct}%`;
    }
    let nearest = 0;
    let bestDist = Infinity;
    for (let i = 0; i < timelineStops.length; i += 1) {
      const d = Math.abs(wrappedX - timelineStops[i].x);
      if (d < bestDist) {
        bestDist = d;
        nearest = i;
      }
    }
    if (nearest !== activeProjectIndexRef.current) {
      activeProjectIndexRef.current = nearest;
      setActiveProjectIndex(nearest);
    }
  }, [timelineStops]);

  useEffect(() => {
    document.documentElement.classList.add("v3-document");
    document.body.classList.add("v3-page");

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setReducedMotion(Boolean(motionQuery?.matches));
    syncMotionPreference();
    motionQuery?.addEventListener?.("change", syncMotionPreference);

    const onHashChange = () => {
      const sectionId = getSectionFromHash();
      if (fallback) commitSection(sectionId, false);
      else requestNavigation(sectionId);
    };
    window.addEventListener("hashchange", onHashChange);

    return () => {
      document.documentElement.classList.remove("v3-document");
      document.body.classList.remove("v3-page");
      motionQuery?.removeEventListener?.("change", syncMotionPreference);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [commitSection, fallback, requestNavigation]);

  const onWorldReady = useCallback(() => setIsLoading(false), []);
  const toggleTheme = useCallback(() => setActiveTheme(theme => theme === "day" ? "night" : "day"), []);

  useEffect(() => {
    if (!showTouchHint || isLoading) return undefined;

    const timer = window.setTimeout(() => {
      setShowTouchHint(false);
      try {
        window.localStorage.setItem("v3-touch-hint-seen", "yes");
      } catch {
        // The hint is still harmless when storage is unavailable.
      }
    }, 5200);

    return () => window.clearTimeout(timer);
  }, [showTouchHint, isLoading]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (document.querySelector("dialog[open]")) return;
      if (event.key === "Escape" && modal) {
        closeModal();
        return;
      }

      if (modal) {
        if (event.key !== "Tab") return;
        const dialog = dialogRef.current;
        const focusable = dialog?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const focusIsOutside = !dialog.contains(document.activeElement);
        if (focusIsOutside || (event.shiftKey && document.activeElement === first)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeModal, modal]);

  useEffect(() => {
    if (!modal) return undefined;
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
    return () => window.clearTimeout(timer);
  }, [modal]);

  const shellStyle = useMemo(() => ({
    "--v3-background": palette.background,
    "--v3-ink": palette.ink,
    "--v3-muted": palette.muted,
    "--v3-surface": palette.surface,
    "--v3-line": palette.line,
  }), [palette]);

  return (
    <div
      className="v3-portfolio"
      data-active-section={activeSection}
      data-phase={activeTheme}
      style={shellStyle}
    >
      <div
        aria-hidden={modal ? "true" : undefined}
        className="v3-scene-layer"
        inert={Boolean(modal)}
      >

        {fallback ? (
          <FallbackPortfolio
            activeTheme={activeTheme}
            activeSection={activeSection}
            awards={localized.awards}
            experiences={localized.experiences}
            onNavigate={requestNavigation}
            onOpenAward={openAward}
            onOpenExperience={openExperience}
            onOpenProject={openProject}
            profile={localized.profile}
            projects={localized.projects}
          />
        ) : (
          <WorldErrorBoundary onError={() => setWebglSupported(false)}>
            <WorldScene
              activeTheme={activeTheme}
              lang={lang}
              onToggleTheme={toggleTheme}
              onReady={onWorldReady}
              blocked={Boolean(modal)}
              initialSection={initialSection}
              navigationRequest={navigationRequest}
              onOpenAward={openAward}
              onOpenExperience={openExperience}
              onOpenProject={openProject}
              onPlayerXChange={handlePlayerXChange}
              onSectionChange={commitSection}
              reducedMotion={reducedMotion}
            />
          </WorldErrorBoundary>
        )}

        <LanguageSwitcher lang={lang} onChangeLang={setLang} />

        {!fallback ? (
          <>
            <ProjectTimeline
              active={activeSection === "awards" || activeSection === "projects" || activeSection === "experience"}
              activeStopIndex={activeProjectIndex}
              dotRef={timelineDotRef}
              onSelectStop={(sec, x) => requestNavigation(sec, 0, x)}
              stops={timelineStops}
            />
            {showTouchHint && !isLoading ? <div className="v3-touch-tutorial" aria-label="Movement tutorial"><span>←<br/>Hold to walk</span><span>↔<br/>Swipe to explore</span><span>→<br/>Hold to walk</span></div> : null}
            <FooterNav activeSection={activeSection} onNavigate={requestNavigation} />
          </>
        ) : null}

        <button className="v3-credits-button" data-block-game-touch type="button" onClick={() => { rememberOpener(); setSelectedCredits(true); }}>Sources & credits</button>

        {isLoading && !fallback ? (
          <div aria-live="polite" className="v3-loading-screen">
            <div className="v3-loading-cat" />
            <p>Loading<span aria-hidden="true">...</span></p>
          </div>
        ) : null}
      </div>

      {modal ? (
        <Modal
          closeButtonRef={closeButtonRef}
          dialogRef={dialogRef}
          item={modal.item}
          onClose={closeModal}
          type={modal.type}
        />
      ) : null}
    </div>
  );
}
