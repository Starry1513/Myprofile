import { useEffect, useRef, useState } from "react";
import GlassSurface from "./GlassSurface";
import { CuriosityArtwork, ProjectArtwork } from "./ProjectArtwork";
import "./eclipse-gallery.css";

const THEME_STORAGE_KEY = "eclipse-gallery-theme";

const DAY_PALETTE = {
  background: [246, 244, 239],
  ink: [29, 33, 37],
  muted: [90, 96, 100],
  panel: [255, 255, 252],
  card: [250, 249, 246],
  line: [205, 204, 198],
  glow: [239, 217, 169],
  shadow: [83, 88, 91],
};

const NIGHT_PALETTE = {
  background: [18, 20, 24],
  ink: [238, 240, 241],
  muted: [168, 174, 180],
  panel: [34, 37, 42],
  card: [28, 31, 36],
  line: [79, 84, 91],
  glow: [207, 218, 222],
  shadow: [0, 0, 0],
};

const projects = [
  {
    id: "urbantrip",
    eyebrow: "Featured work · Agent systems",
    title: "UrbanTrip",
    summary:
      "A constraint-aware agent for building feasible multi-city itineraries across China.",
    detail:
      "UrbanTrip turns natural-language travel constraints into coherent plans that account for intercity travel, local routing, timing, budgets, and recommendations. It is my agent implementation built on the ChinaTravel benchmark.",
    tags: ["Python", "LLM agents", "Constraint planning"],
    href: "https://github.com/Suzuran555/travel",
    linkLabel: "View source",
    art: "urbantrip",
    featured: true,
  },
  {
    id: "cohort",
    eyebrow: "Clinical data tooling",
    title: "Hip Fracture Cohort Builder",
    summary:
      "A clinical data exploration tool with Boolean cohort search and visual analysis.",
    detail:
      "A focused interface for defining hip-fracture cohorts with Boolean logic, then examining the resulting population through visual analysis. The deployed frontend remains available to explore.",
    tags: ["Boolean search", "Clinical data", "Visual analysis"],
    href: "https://hip-fracture-cohort-builder.vercel.app/",
    linkLabel: "Open project",
    art: "cohort",
  },
  {
    id: "portfolio",
    eyebrow: "Personal experiment",
    title: "This site, reimagined",
    summary:
      "A portfolio that treats theme as a physical interaction, not a settings toggle.",
    detail:
      "Eclipse Gallery is an ongoing study in making a personal site feel spacious, legible, and alive. Its day-and-night transition is a single shared lighting state rather than a simple colour inversion.",
    tags: ["React", "Interaction design", "Responsive UI"],
    art: "portfolio",
  },
];

const curiosity = [
  {
    id: "games",
    label: "Games & stories",
    description: "A good controller is an invitation to disappear into another world.",
    art: "games",
  },
  {
    id: "piano",
    label: "Piano practice",
    description: "Slow progress, close listening, and the pleasure of getting one phrase right.",
    art: "piano",
  },
  {
    id: "tote",
    label: "Heart tote",
    description: "Crochet work — a small, useful object made one square at a time.",
    image: "/assets/images/tote_bag.jpg",
    imageAlt: "A handmade crochet tote bag with pink and mint heart squares",
    width: 3024,
    height: 4032,
  },
  {
    id: "triceratops",
    label: "Little triceratops",
    description: "Crochet work — a blue pocket-sized creature with plenty of character.",
    image: "/assets/images/triceratops.jpg",
    imageAlt: "A handmade blue crochet triceratops",
    width: 3024,
    height: 2041,
  },
];

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const blendColor = (day, night, amount, alpha = 1) => {
  const mixed = day.map((value, index) =>
    Math.round(value + (night[index] - value) * amount),
  );

  return `rgb(${mixed.join(" ")} / ${alpha})`;
};

const buildPalette = (progress) => ({
  "--gallery-background": blendColor(
    DAY_PALETTE.background,
    NIGHT_PALETTE.background,
    progress,
  ),
  "--gallery-ink": blendColor(DAY_PALETTE.ink, NIGHT_PALETTE.ink, progress),
  "--gallery-muted": blendColor(
    DAY_PALETTE.muted,
    NIGHT_PALETTE.muted,
    progress,
  ),
  "--gallery-panel": blendColor(DAY_PALETTE.panel, NIGHT_PALETTE.panel, progress, 0.9),
  "--gallery-card": blendColor(DAY_PALETTE.card, NIGHT_PALETTE.card, progress),
  "--gallery-line": blendColor(DAY_PALETTE.line, NIGHT_PALETTE.line, progress, 0.7),
  "--gallery-glow": blendColor(DAY_PALETTE.glow, NIGHT_PALETTE.glow, progress, 0.86),
  "--gallery-shadow": blendColor(DAY_PALETTE.shadow, NIGHT_PALETTE.shadow, progress, 0.19),
});

const isCoarsePointer = (event) =>
  event.pointerType === "touch" ||
  (typeof window !== "undefined" &&
    window.matchMedia?.("(pointer: coarse)").matches);

const persistTheme = (isNight) => {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, isNight ? "night" : "day");
  } catch {
    // A private browsing policy should not prevent the visual control from working.
  }
};

const getSavedTheme = () => {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
};

function EclipseGlyph({ compact = false }) {
  return (
    <span
      aria-hidden="true"
      className={compact ? "eclipse-glyph eclipse-glyph--compact" : "eclipse-glyph"}
    >
      <span className="eclipse-glyph__sun" />
      <span className="eclipse-glyph__moon" />
      <span className="eclipse-glyph__crescent" />
    </span>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article
      className={[
        "project-card",
        project.featured ? "project-card--featured" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        aria-haspopup="dialog"
        className="project-card__button"
        onClick={() => onOpen(project)}
        type="button"
      >
        <span className="project-card__art-frame">
          <ProjectArtwork className="project-card__art" kind={project.art} />
        </span>
        <span className="project-card__content">
          <span className="project-card__eyebrow">{project.eyebrow}</span>
          <span className="project-card__title-row">
            <span className="project-card__title">{project.title}</span>
            <span aria-hidden="true" className="project-card__arrow">
              ↗
            </span>
          </span>
          <span className="project-card__summary">{project.summary}</span>
          <span aria-label="Project topics" className="project-card__tags">
            {project.tags.map((tag) => (
              <span className="project-card__tag" key={tag}>
                {tag}
              </span>
            ))}
          </span>
        </span>
      </button>
    </article>
  );
}

const EclipseGallery = () => {
  const [isNight, setIsNight] = useState(() => getSavedTheme() === "night");
  const [progress, setProgress] = useState(() =>
    getSavedTheme() === "night" ? 1 : 0,
  );
  const [isDragging, setIsDragging] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [activeProject, setActiveProject] = useState(null);
  const heroRef = useRef(null);
  const deviceRef = useRef(null);
  const dialogRef = useRef(null);
  const pointerRef = useRef({ pointerId: null, startX: 0, moved: false });
  const suppressClickRef = useRef(false);

  const normalizedProgress = clamp(progress, 0, 1);
  const galleryStyle = {
    "--eclipse-progress": normalizedProgress.toFixed(3),
    "--orb-offset": `${-74 + normalizedProgress * 114}%`,
    "--ambient-sun-opacity": (0.26 - normalizedProgress * 0.1).toFixed(3),
    "--ambient-night-opacity": (0.05 + normalizedProgress * 0.16).toFixed(3),
    "--ambient-shift": `${normalizedProgress * -8}rem`,
    "--mini-moon-left": `${8 + normalizedProgress * 42}%`,
    "--disc-opacity": (0.94 - normalizedProgress * 0.25).toFixed(3),
    "--orb-opacity": (0.94 - normalizedProgress * 0.08).toFixed(3),
    "--orb-reflection-opacity": (0.92 - normalizedProgress * 0.32).toFixed(3),
    "--orb-point-opacity": (0.74 - normalizedProgress * 0.48).toFixed(3),
    "--orb-light-opacity": (0.46 - normalizedProgress * 0.36).toFixed(3),
    "--orb-mid-opacity": (0.15 + normalizedProgress * 0.08).toFixed(3),
    "--orb-dark-opacity": (0.3 + normalizedProgress * 0.38).toFixed(3),
    "--orb-highlight-opacity": (0.78 - normalizedProgress * 0.45).toFixed(3),
    "--orb-inner-light-opacity": (0.33 - normalizedProgress * 0.23).toFixed(3),
    ...buildPalette(normalizedProgress),
  };

  const commitTheme = (nextIsNight) => {
    setIsNight(nextIsNight);
    setProgress(nextIsNight ? 1 : 0);
    persistTheme(nextIsNight);
  };

  const toggleTheme = () => commitTheme(!isNight);

  const getDragProgress = (clientX) => {
    const rect = deviceRef.current?.getBoundingClientRect();
    if (!rect) return normalizedProgress;

    const start = rect.left + rect.width * 0.18;
    const end = rect.left + rect.width * 0.82;
    return clamp((clientX - start) / (end - start), 0, 1);
  };

  const handlePointerDown = (event) => {
    if (isCoarsePointer(event)) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    pointerRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      moved: false,
    };
    setIsDragging(true);
    setProgress(getDragProgress(event.clientX));
  };

  const handlePointerMove = (event) => {
    if (pointerRef.current.pointerId !== event.pointerId) return;

    if (Math.abs(event.clientX - pointerRef.current.startX) > 5) {
      pointerRef.current.moved = true;
    }

    setProgress(getDragProgress(event.clientX));
  };

  const finishDrag = (event, cancelled = false) => {
    if (pointerRef.current.pointerId !== event.pointerId) return;

    const didMove = pointerRef.current.moved;
    const nextProgress = cancelled ? (isNight ? 1 : 0) : getDragProgress(event.clientX);
    const nextIsNight = nextProgress >= 0.5;

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    pointerRef.current = { pointerId: null, startX: 0, moved: false };
    setIsDragging(false);

    if (didMove) {
      if (!cancelled) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }
      commitTheme(nextIsNight);
      return;
    }

    setProgress(isNight ? 1 : 0);
  };

  const handleDeviceClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }

    toggleTheme();
  };

  useEffect(() => {
    document.body.classList.add("v2-page");
    document.documentElement.classList.add("v2-document");
    const previousTitle = document.title;
    document.title = "Zhuolin Li — Eclipse Gallery";

    return () => {
      document.body.classList.remove("v2-page");
      document.documentElement.classList.remove("v2-document");
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.intersectionRatio >= 0.18),
      { threshold: 0.18 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeProject && !dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    }

    if (!activeProject && dialog.open) {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }
  }, [activeProject]);

  const compactNav = !isHeroVisible;

  return (
    <div
      className={[
        "eclipse-gallery",
        isDragging ? "eclipse-gallery--dragging" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-theme={isNight ? "night" : "day"}
      style={galleryStyle}
    >
      <a className="eclipse-gallery__skip-link" href="#work">
        Skip to selected work
      </a>
      <div aria-hidden="true" className="eclipse-gallery__ambient" />

      <header className="gallery-header">
        <GlassSurface
          blur={16}
          className="gallery-nav-surface"
          opacity={0.78}
          radius="999px"
          refraction={5}
          saturation={1.08}
          tint={blendColor([255, 255, 255], [47, 51, 57], normalizedProgress, 0.52)}
        >
          <nav aria-label="Eclipse Gallery navigation" className="gallery-nav">
            <a className="gallery-nav__brand" href="#top">
              ZL<span aria-hidden="true">.</span>
            </a>
            <div className="gallery-nav__links">
              <a href="#work">Work</a>
              <a href="#curiosity">Curiosity</a>
              <a href="#contact">Contact</a>
            </div>
            {compactNav ? (
              <button
                aria-label={`Switch to ${isNight ? "day" : "night"} mode`}
                aria-pressed={isNight}
                className="gallery-nav__theme-button"
                onClick={toggleTheme}
                type="button"
              >
                <EclipseGlyph compact />
              </button>
            ) : null}
          </nav>
        </GlassSurface>
      </header>

      <main>
        <section className="eclipse-hero" id="top" ref={heroRef}>
          <div className="eclipse-hero__copy">
            <p className="section-kicker">Hello, I&apos;m</p>
            <h1>
              Zhuolin <span>Li</span>
            </h1>
            <p className="eclipse-hero__lead">
              A computer science student making considered tools for complex,
              human problems.
            </p>
            <p className="eclipse-hero__credentials">
              <span>UNSW · Advanced Computer Science</span>
              <span>ETH Zurich exchange</span>
              <span>him/they</span>
            </p>
            <a className="text-link" href="#work">
              Explore selected work <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="eclipse-hero__device-wrap">
            <button
              aria-label={`Eclipse control. ${
                isNight ? "Night mode is active." : "Day mode is active."
              } Drag horizontally or activate to switch lighting.`}
              aria-pressed={isNight}
              className="eclipse-device"
              onClick={handleDeviceClick}
              onPointerCancel={(event) => finishDrag(event, true)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              ref={deviceRef}
              type="button"
            >
              <span aria-hidden="true" className="eclipse-device__orbit" />
              <span aria-hidden="true" className="eclipse-device__disc" />
              <span aria-hidden="true" className="eclipse-device__disc-core" />
              <span aria-hidden="true" className="eclipse-device__orb">
                <span className="eclipse-device__orb-highlight" />
                <span className="eclipse-device__orb-reflection" />
              </span>
              <span aria-hidden="true" className="eclipse-device__crescent" />
              <span className="eclipse-device__instruction">
                <span className="eclipse-device__instruction-desktop">
                  Drag the glass across the light
                </span>
                <span className="eclipse-device__instruction-mobile">
                  Tap to change the light
                </span>
              </span>
            </button>
            <p aria-live="polite" className="eclipse-hero__state">
              {isNight ? "Night, held in a silver crescent." : "Day, before the eclipse."}
            </p>
          </div>
        </section>

        <section aria-labelledby="work-title" className="project-gallery" id="work">
          <div className="section-heading">
            <p className="section-kicker">Selected work</p>
            <h2 id="work-title">Tools with a point of view.</h2>
            <p>
              A small selection of systems, interfaces, and experiments I have
              enjoyed giving shape to.
            </p>
          </div>
          <div className="project-gallery__grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} onOpen={setActiveProject} project={project} />
            ))}
          </div>
        </section>

        <section aria-labelledby="curiosity-title" className="curiosity-section" id="curiosity">
          <div className="section-heading section-heading--split">
            <div>
              <p className="section-kicker">Private collection</p>
              <h2 id="curiosity-title">What keeps me curious.</h2>
            </div>
            <p>
              A few objects that make the gallery feel a little more like home.
            </p>
          </div>
          <div className="curiosity-grid">
            {curiosity.map((item) => (
              <article className="curiosity-item" key={item.id}>
                <div className="curiosity-item__art">
                  {item.image ? (
                    <img
                      alt={item.imageAlt}
                      height={item.height}
                      loading="lazy"
                      src={item.image}
                      width={item.width}
                    />
                  ) : (
                    <CuriosityArtwork className="curiosity-item__svg" kind={item.art} />
                  )}
                </div>
                <div className="curiosity-item__copy">
                  <h3>{item.label}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="gallery-footer" id="contact">
        <div>
          <p className="section-kicker">Contact</p>
          <h2>Let&apos;s make something thoughtful.</h2>
        </div>
        <div className="gallery-footer__links">
          <a href="https://github.com/Suzuran555" rel="noreferrer" target="_blank">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href="mailto:lizhuolin0516@icloud.com">
            Email <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="gallery-footer__note">Designed to be seen in a different light.</p>
      </footer>

      <dialog
        aria-labelledby={activeProject ? `${activeProject.id}-dialog-title` : undefined}
        className="project-dialog"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setActiveProject(null)}
        ref={dialogRef}
      >
        {activeProject ? (
          <GlassSurface
            blur={20}
            className="project-dialog__surface"
            opacity={0.88}
            radius="28px"
            refraction={6}
            saturation={1.08}
            tint={blendColor([255, 255, 255], [47, 51, 57], normalizedProgress, 0.62)}
          >
            <div className="project-dialog__body">
              <button
                aria-label="Close project details"
                className="project-dialog__close"
                onClick={() => dialogRef.current?.close()}
                type="button"
              >
                <span aria-hidden="true">×</span>
              </button>
              <div className="project-dialog__art-frame">
                <ProjectArtwork className="project-dialog__art" kind={activeProject.art} />
              </div>
              <div className="project-dialog__copy">
                <p className="section-kicker">{activeProject.eyebrow}</p>
                <h2 id={`${activeProject.id}-dialog-title`}>{activeProject.title}</h2>
                <p>{activeProject.detail}</p>
                <div aria-label="Project topics" className="project-dialog__tags">
                  {activeProject.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                {activeProject.href ? (
                  <a
                    className="project-dialog__link"
                    href={activeProject.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {activeProject.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
                <button
                  className="project-dialog__dismiss"
                  onClick={() => dialogRef.current?.close()}
                  type="button"
                >
                  Close details
                </button>
              </div>
            </div>
          </GlassSurface>
        ) : null}
      </dialog>
    </div>
  );
};

export default EclipseGallery;
