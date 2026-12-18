import { useId, useMemo, useState } from "react";

/**
 * A deliberately small, dependency-free glass wrapper inspired by React Bits'
 * GlassSurface component. Attribution and upstream licensing are recorded in
 * THIRD_PARTY_NOTICES.md.
 *
 * The SVG filter is progressive enhancement only: browsers that cannot apply
 * an SVG filter through backdrop-filter retain the readable frosted fallback.
 */

const toCssLength = (value) =>
  typeof value === "number" ? `${value}px` : value;

const supportsSvgBackdropFilters = () => {
  if (
    typeof window === "undefined" ||
    typeof document === "undefined" ||
    typeof window.SVGFEColorMatrixElement === "undefined"
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.backdropFilter = "url(#eclipse-glass-probe)";
  probe.style.webkitBackdropFilter = "url(#eclipse-glass-probe)";

  return (
    probe.style.backdropFilter.includes("url") ||
    probe.style.webkitBackdropFilter.includes("url")
  );
};

/**
 * @param {object} props
 * @param {React.ReactNode} props.children Content layered above the glass.
 * @param {string} [props.className] Classes added to the root element.
 * @param {React.CSSProperties} [props.style] Root element style overrides.
 * @param {React.CSSProperties} [props.surfaceStyle] Glass-pane style overrides.
 * @param {number|string} [props.radius="inherit"] Surface corner radius.
 * @param {number} [props.blur=18] Backdrop blur in pixels.
 * @param {number} [props.saturation=1.15] Backdrop saturation multiplier.
 * @param {number} [props.opacity=0.72] Tint opacity from zero to one.
 * @param {number} [props.refraction=8] SVG displacement scale; zero disables it.
 * @param {string} [props.tint] Translucent pane fill color.
 */
const GlassSurface = ({
  children,
  className = "",
  style,
  surfaceStyle,
  contentStyle,
  radius = "inherit",
  blur = 18,
  saturation = 1.15,
  opacity = 0.72,
  refraction = 8,
  tint = "rgba(255, 255, 255, 0.5)",
  ...rest
}) => {
  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const filterId = `eclipse-glass-filter-${generatedId}`;
  const [svgFilterSupported] = useState(supportsSvgBackdropFilters);

  const useSvgFilter = svgFilterSupported && Number(refraction) > 0;
  const radiusValue = toCssLength(radius);
  const opacityValue = Math.min(1, Math.max(0, Number(opacity) || 0));
  const blurValue = Math.max(0, Number(blur) || 0);
  const saturationValue = Math.max(0, Number(saturation) || 0);

  const backdropFilter = useMemo(() => {
    const frost = `blur(${blurValue}px) saturate(${saturationValue})`;

    // The SVG filter adds a subtle edge refraction in supporting Chromium
    // browsers. Keeping the CSS frost in the chain makes the fallback visual
    // equivalently legible when the SVG URL is ignored.
    return useSvgFilter ? `url(#${filterId}) ${frost}` : frost;
  }, [blurValue, filterId, saturationValue, useSvgFilter]);

  const rootStyle = {
    position: "relative",
    isolation: "isolate",
    overflow: "hidden",
    borderRadius: radiusValue,
    ...style,
  };

  const paneStyle = {
    position: "absolute",
    inset: 0,
    zIndex: -1,
    pointerEvents: "none",
    borderRadius: radiusValue,
    backgroundColor: tint,
    opacity: opacityValue,
    border: "1px solid rgba(255, 255, 255, 0.34)",
    boxShadow:
      "inset 0 1px 0 rgba(255, 255, 255, 0.42), inset 0 -1px 0 rgba(15, 19, 30, 0.08)",
    backdropFilter,
    WebkitBackdropFilter: backdropFilter,
    ...surfaceStyle,
  };

  return (
    <div
      {...rest}
      className={["eclipse-glass-surface", className].filter(Boolean).join(" ")}
      style={rootStyle}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        height="0"
        style={{ position: "absolute", pointerEvents: "none", width: 0 }}
        width="0"
      >
        <defs>
          <filter
            colorInterpolationFilters="sRGB"
            height="140%"
            id={filterId}
            width="140%"
            x="-20%"
            y="-20%"
          >
            <feTurbulence
              baseFrequency="0.012 0.02"
              numOctaves="2"
              result="noise"
              seed="17"
              type="fractalNoise"
            />
            <feColorMatrix
              in="noise"
              result="displacement"
              type="saturate"
              values="0"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="displacement"
              scale={Number(refraction) || 0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <span aria-hidden="true" className="eclipse-glass-surface__pane" style={paneStyle} />
      <span
        aria-hidden="true"
        className="eclipse-glass-surface__sheen"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",
          borderRadius: radiusValue,
          background:
            "linear-gradient(122deg, rgba(255, 255, 255, 0.26), transparent 33%, rgba(255, 255, 255, 0.04) 64%, transparent 78%)",
          mixBlendMode: "screen",
        }}
      />
      <div
        className="eclipse-glass-surface__content"
        style={{ position: "relative", zIndex: 0, ...contentStyle }}
      >
        {children}
      </div>
    </div>
  );
};

export default GlassSurface;
