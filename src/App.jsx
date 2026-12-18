import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import AboutMe from "./AboutMe";
import Projects from "./Projects";
import Hobbies from "./Hobbies";
import Music from "./Music";
import EclipseGallery from "./v2/EclipseGallery";

const DayNightPortfolio = lazy(() => import("./v3/DayNightPortfolio"));

const V3LoadingFallback = () => (
  <div
    aria-live="polite"
    role="status"
    style={{
      alignItems: "center",
      background: "#fff",
      color: "#111",
      display: "flex",
      flexDirection: "column",
      fontFamily: '"Patrick Hand", "Comic Sans MS", cursive',
      fontSize: "1.35rem",
      height: "100svh",
      justifyContent: "center",
    }}
  >
    <span aria-hidden="true" style={{ fontSize: "2rem", letterSpacing: "0.22em" }}>••</span>
    Loading...
  </div>
);

const getSavedLegacyTheme = () => {
  if (typeof window === "undefined") return false;

  try {
    return window.localStorage.getItem("darkToggled") === "on";
  } catch {
    return false;
  }
};

const LegacySite = () => {
  const [isDark, setIsDark] = useState(getSavedLegacyTheme);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDark);

    try {
      window.localStorage.setItem("darkToggled", isDark ? "on" : "off");
    } catch {
      // Theme preference remains usable even when persistence is unavailable.
    }

    return () => document.body.classList.remove("dark-mode");
  }, [isDark]);

  return (
    <main className="page-shell">
      <div className="bubble-container">
        <div className="box-row routed-page">
          <Routes>
            <Route path="/" element={<AboutMe isDark={isDark} />} />
            <Route path="/projects" element={<Projects isDark={isDark} />} />
            <Route path="/hobbies" element={<Hobbies isDark={isDark} />} />
            <Route path="/music" element={<Music isDark={isDark} />} />
          </Routes>
        </div>
      </div>

      <div id="bubble-closure">
        <img
          id="bubble-close-img"
          className="pixel"
          src={
            isDark
              ? "/assets/images/bubble_close_dark.png"
              : "/assets/images/bubble_close.png"
          }
          alt="bubble close"
          width="100%"
          height="auto"
        />
        <img
          id="tail"
          className="pixel bounce-anim"
          src={
            isDark
              ? "/assets/images/bubble_tail_dark.png"
              : "/assets/images/bubble_tail.png"
          }
          alt="bubble tail"
          width="5%"
        />
      </div>
      <footer>
        <button
          id="theme-toggle"
          aria-label="toggle dark mode"
          onClick={() => setIsDark((prev) => !prev)}
        >
          <img
            id="lamp-button"
            className="icon-links pixel"
            src={
              isDark
                ? "/assets/images/icons/lamp_icon_dark.png"
                : "/assets/images/icons/lamp_icon_lite.png"
            }
            alt="theme toggle"
          />
        </button>

        <Link to="/projects" aria-label="my projects">
          <img
            className="icon-links pixel"
            src="/assets/images/icons/yarn_icon.png"
            alt="projects"
          />
        </Link>

        <Link to="/" aria-label="home page">
          <img
            className="icon-links pixel"
            src="/assets/images/icons/mewo_icon.png"
            alt="home"
          />
        </Link>

        <Link to="/hobbies" aria-label="my hobbies">
          <img
            className="icon-links pixel"
            src="/assets/images/icons/game_icon.png"
            alt="hobbies"
          />
        </Link>

        <Link to="/music" aria-label="music!">
          <img
            className="icon-links pixel"
            src="/assets/images/icons/music_icon.png"
            alt="music"
          />
        </Link>
      </footer>
    </main>
  );
};

const App = () => (
  <Routes>
    <Route
      path="/v3/*"
      element={(
        <Suspense fallback={<V3LoadingFallback />}>
          <DayNightPortfolio />
        </Suspense>
      )}
    />
    <Route path="/v2/*" element={<EclipseGallery />} />
    <Route
      path="*"
      element={(
        <Suspense fallback={<V3LoadingFallback />}>
          <DayNightPortfolio />
        </Suspense>
      )}
    />
  </Routes>
);

export default App;
