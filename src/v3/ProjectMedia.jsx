import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./project-media.css";

function Arrow({ direction = "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d={direction === "left" ? "m12 5-5 5 5 5" : "m8 5 5 5-5 5"} />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4M7 7l-4-4m10 4 4-4M7 13l-4 4m10-4 4 4" />
    </svg>
  );
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ));

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = (event) => setReduced(event.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

/**
 * Locally hosted project images. `onExpand(item, index)` can replace the built-in
 * native image dialog. Exhibit previews never open a second overlay themselves.
 */
export default function ProjectMedia({
  media = [],
  title = "Project",
  variant = "exhibit",
  reducedMotion,
  onExpand,
  className = "",
}) {
  const rootRef = useRef(null);
  const dialogRef = useRef(null);
  const returnFocusRef = useRef(null);
  const captionId = useId();
  const expandedTitleId = useId();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => (
    typeof document === "undefined" || document.visibilityState === "visible"
  ));
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [announcement, setAnnouncement] = useState("");
  const preferredReducedMotion = useReducedMotion();
  const motionReduced = Boolean(reducedMotion || preferredReducedMotion);
  const count = media.length;
  const activeIndex = count ? index % count : 0;
  const active = media[activeIndex];

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.1);
    }, { threshold: [0, 0.1] });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    if (count < 2 || !visible || !pageVisible || hovered || focused || paused || expanded || motionReduced) {
      return undefined;
    }
    const timer = window.setInterval(() => setIndex((previous) => (previous + 1) % count), 5000);
    return () => window.clearInterval(timer);
  }, [count, expanded, focused, hovered, motionReduced, pageVisible, paused, visible]);

  useEffect(() => {
    if (!expanded) return undefined;
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      const previousFocus = returnFocusRef.current;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [expanded]);

  if (!active) return null;

  const select = (nextIndex, event) => {
    event?.stopPropagation();
    const next = (nextIndex + count) % count;
    setIndex(next);
    setAnnouncement(`Preview ${next + 1} of ${count}. ${media[next].caption || media[next].alt}`);
  };

  const expand = (event) => {
    event.stopPropagation();
    if (onExpand) {
      onExpand(active, activeIndex);
      return;
    }
    returnFocusRef.current = event.currentTarget;
    setExpanded(active);
  };

  const expandedView = expanded && typeof document !== "undefined" ? createPortal(
    <dialog
      aria-labelledby={expandedTitleId}
      className="v3-media-lightbox"
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setExpanded(null);
      }}
      onClick={(event) => {
        event.stopPropagation();
        if (event.target === event.currentTarget) setExpanded(null);
      }}
      onClose={() => setExpanded(null)}
      onKeyDown={(event) => event.stopPropagation()}
      ref={dialogRef}
    >
      <div className="v3-media-lightbox__panel">
        <header className="v3-media-lightbox__header">
          <h3 id={expandedTitleId}>{title}</h3>
          <button aria-label="Close full-size preview" onClick={() => setExpanded(null)} type="button">
            <span aria-hidden="true">×</span>
          </button>
        </header>
        <img alt={expanded.alt} height={expanded.height} src={expanded.src} width={expanded.width} />
        <div className="v3-media-lightbox__footer">
          <p>{expanded.caption}</p>
          <a download href={expanded.src}>Save image <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </dialog>,
    document.body,
  ) : null;

  return (
    <>
      <figure
        data-block-game-touch
        aria-label={`${title} previews`}
        aria-roledescription={count > 1 ? "carousel" : undefined}
        className={`v3-project-media v3-project-media--${variant}${motionReduced ? " is-motion-reduced" : ""} ${className}`}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
        onFocusCapture={() => setFocused(true)}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        ref={rootRef}
      >
        <div aria-describedby={active.caption ? captionId : undefined} className="v3-project-media__viewport">
          {media.map((item, itemIndex) => (
            <div
              aria-hidden={itemIndex !== activeIndex}
              className={`v3-project-media__slide${itemIndex === activeIndex ? " is-current" : ""}`}
              key={item.src}
            >
              <img
                alt={item.alt}
                decoding="async"
                draggable="false"
                height={item.height}
                loading="lazy"
                src={item.src}
                width={item.width}
              />
            </div>
          ))}
          {variant === "modal" && (
            <button
              aria-label={`View ${title} preview full size`}
              className="v3-project-media__expand"
              onClick={expand}
              type="button"
            >
              <ExpandIcon />
              <span>View full size</span>
            </button>
          )}
        </div>
        <figcaption className="v3-project-media__footer">
          <span className="v3-project-media__caption" id={captionId}>{active.caption || title}</span>
          {count > 1 && (
            <div aria-label="Preview controls" className="v3-project-media__controls">
              {!motionReduced && (
                <button
                  aria-label={paused ? "Play automatic slideshow" : "Pause automatic slideshow"}
                  aria-pressed={paused}
                  className="v3-project-media__play"
                  onClick={(event) => {
                    event.stopPropagation();
                    setPaused((previous) => !previous);
                  }}
                  type="button"
                >
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                    <path d={paused ? "m7 5 7 5-7 5Z" : "M7 5v10m6-10v10"} />
                  </svg>
                </button>
              )}
              <button aria-label="Previous preview" onClick={(event) => select(activeIndex - 1, event)} type="button">
                <Arrow direction="left" />
              </button>
              <div className="v3-project-media__dots">
                {media.map((item, itemIndex) => (
                  <button
                    aria-label={`Show preview ${itemIndex + 1} of ${count}`}
                    aria-pressed={itemIndex === activeIndex}
                    className={itemIndex === activeIndex ? "is-current" : ""}
                    key={item.src}
                    onClick={(event) => select(itemIndex, event)}
                    type="button"
                  >
                    <span />
                  </button>
                ))}
              </div>
              <button aria-label="Next preview" onClick={(event) => select(activeIndex + 1, event)} type="button">
                <Arrow />
              </button>
            </div>
          )}
        </figcaption>
        <span aria-live="polite" className="v3-project-media__announcement">{announcement}</span>
      </figure>
      {expandedView}
    </>
  );
}
