/**
 * Original inline artwork for Eclipse Gallery v2.
 *
 * These illustrations deliberately use no raster assets, gradients, or external
 * dependencies so they remain crisp inside the responsive project cards.
 */

const svgProps = (className) => ({
  className,
  "aria-hidden": "true",
  focusable: "false",
  viewBox: "0 0 640 400",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
});

function UrbanTripArtwork({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect width="640" height="400" rx="24" fill="#E7ECE9" />
      <path
        d="M-8 306C90 248 131 258 210 208C289 158 327 179 387 127C450 72 521 103 654 31"
        stroke="#B8C4BE"
        strokeWidth="1.5"
      />
      <path
        d="M37 32L112 91L95 188L178 245L247 205L308 278L401 252L465 320L579 290"
        stroke="#C7D0CB"
        strokeWidth="1.5"
      />
      <path
        d="M50 330C130 289 162 322 222 270C288 212 356 261 411 192C466 124 529 158 603 85"
        stroke="#40534B"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="1 13"
      />
      <path
        d="M50 330C130 289 162 322 222 270C288 212 356 261 411 192C466 124 529 158 603 85"
        stroke="#31443B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="50" cy="330" r="9" fill="#F5F6F3" stroke="#31443B" strokeWidth="2" />
      <circle cx="222" cy="270" r="7" fill="#F5F6F3" stroke="#31443B" strokeWidth="2" />
      <circle cx="411" cy="192" r="7" fill="#F5F6F3" stroke="#31443B" strokeWidth="2" />
      <circle cx="603" cy="85" r="13" fill="#D5A84F" />
      <circle cx="603" cy="85" r="6" fill="#FFF9E9" />
      <rect x="50" y="48" width="176" height="74" rx="14" fill="#F6F8F5" stroke="#B8C4BE" />
      <path d="M74 76H125" stroke="#40534B" strokeWidth="3" strokeLinecap="round" />
      <path d="M74 94H184" stroke="#94A39B" strokeWidth="3" strokeLinecap="round" />
      <circle cx="196" cy="78" r="8" fill="#D5A84F" />
      <path d="M484 241H590" stroke="#40534B" strokeWidth="2" strokeLinecap="round" />
      <path d="M484 257H554" stroke="#94A39B" strokeWidth="2" strokeLinecap="round" />
      <path d="M484 273H570" stroke="#94A39B" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CohortArtwork({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect width="640" height="400" rx="24" fill="#E8EDF0" />
      <rect x="46" y="47" width="548" height="306" rx="17" fill="#F9FAF9" stroke="#BBC5C9" strokeWidth="2" />
      <path d="M46 103H594" stroke="#D4DADD" strokeWidth="2" />
      <circle cx="75" cy="75" r="7" fill="#B7C4C9" />
      <circle cx="98" cy="75" r="7" fill="#D4A755" />
      <path d="M133 70H279" stroke="#7D9094" strokeWidth="5" strokeLinecap="round" />
      <rect x="71" y="129" width="135" height="190" rx="10" fill="#EFF3F2" />
      <path d="M91 157H146" stroke="#4A6261" strokeWidth="4" strokeLinecap="round" />
      <path d="M91 184H169" stroke="#A6B5B6" strokeWidth="4" strokeLinecap="round" />
      <rect x="91" y="207" width="90" height="31" rx="8" fill="#DCE6E3" />
      <path d="M105 222H155" stroke="#56716D" strokeWidth="3" strokeLinecap="round" />
      <rect x="91" y="253" width="90" height="31" rx="8" fill="#E1E7E8" />
      <path d="M105 268H161" stroke="#768A8A" strokeWidth="3" strokeLinecap="round" />
      <path d="M232 294V157" stroke="#C6D0D1" strokeWidth="2" />
      <path d="M232 294H564" stroke="#C6D0D1" strokeWidth="2" />
      <path d="M255 263L308 232L360 250L419 180L479 204L540 143" stroke="#3F6964" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="255" cy="263" r="6" fill="#F9FAF9" stroke="#3F6964" strokeWidth="3" />
      <circle cx="308" cy="232" r="6" fill="#F9FAF9" stroke="#3F6964" strokeWidth="3" />
      <circle cx="360" cy="250" r="6" fill="#F9FAF9" stroke="#3F6964" strokeWidth="3" />
      <circle cx="419" cy="180" r="6" fill="#F9FAF9" stroke="#3F6964" strokeWidth="3" />
      <circle cx="479" cy="204" r="6" fill="#F9FAF9" stroke="#3F6964" strokeWidth="3" />
      <circle cx="540" cy="143" r="6" fill="#D4A755" />
      <path d="M255 311H329" stroke="#A3B1B3" strokeWidth="5" strokeLinecap="round" />
      <path d="M347 311H420" stroke="#A3B1B3" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function PortfolioArtwork({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect width="640" height="400" rx="24" fill="#E9E7E2" />
      <rect x="48" y="42" width="544" height="315" rx="18" fill="#F9F8F5" stroke="#C9C4BC" strokeWidth="2" />
      <path d="M48 101H592" stroke="#DDD9D2" strokeWidth="2" />
      <circle cx="78" cy="72" r="7" fill="#A7A199" />
      <circle cx="101" cy="72" r="7" fill="#D4A755" />
      <path d="M137 72H234" stroke="#8C8981" strokeWidth="4" strokeLinecap="round" />
      <path d="M86 138H276" stroke="#343B3B" strokeWidth="8" strokeLinecap="round" />
      <path d="M86 164H242" stroke="#343B3B" strokeWidth="8" strokeLinecap="round" />
      <path d="M86 202H204" stroke="#9B9B93" strokeWidth="4" strokeLinecap="round" />
      <path d="M86 221H239" stroke="#B3B1AA" strokeWidth="4" strokeLinecap="round" />
      <rect x="86" y="267" width="109" height="37" rx="18.5" fill="#394945" />
      <path d="M112 285H168" stroke="#F8F7F3" strokeWidth="3" strokeLinecap="round" />
      <circle cx="452" cy="212" r="99" fill="#D3D6D0" />
      <circle cx="424" cy="184" r="99" fill="#424846" />
      <circle cx="424" cy="184" r="73" fill="#313737" />
      <path d="M499 161C513 175 521 195 521 217C521 241 510 263 492 278" stroke="#F8F7F3" strokeWidth="4" strokeLinecap="round" />
      <path d="M462 301C477 293 490 283 501 269" stroke="#D4A755" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function UnknownProjectArtwork({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect width="640" height="400" rx="24" fill="#ECEBE7" />
      <circle cx="320" cy="200" r="91" stroke="#8D918C" strokeWidth="2" />
      <path d="M229 200H411M320 109V291" stroke="#B8BBB5" strokeWidth="2" />
      <circle cx="320" cy="200" r="16" fill="#D4A755" />
    </svg>
  );
}

/**
 * Abstract covers for work cards.
 * Valid kinds: urbantrip, cohort, portfolio.
 */
export function ProjectArtwork({ kind, className }) {
  switch (kind) {
    case "urbantrip":
      return <UrbanTripArtwork className={className} />;
    case "cohort":
      return <CohortArtwork className={className} />;
    case "portfolio":
      return <PortfolioArtwork className={className} />;
    default:
      return <UnknownProjectArtwork className={className} />;
  }
}

function GamesArtwork({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect width="640" height="400" rx="24" fill="#E7E5DF" />
      <path d="M91 114C92 82 118 59 150 59H490C522 59 548 82 549 114V286C548 318 522 341 490 341H150C118 341 92 318 91 286V114Z" fill="#F7F6F1" stroke="#B7B4AC" strokeWidth="2" />
      <rect x="127" y="99" width="386" height="153" rx="17" fill="#3C4947" />
      <path d="M154 222C195 181 239 197 275 172C314 144 348 159 379 135C415 108 457 129 487 110" stroke="#C6D2CC" strokeWidth="3" strokeLinecap="round" />
      <circle cx="201" cy="154" r="16" fill="#D2A651" />
      <path d="M388 206L403 191L418 206L433 191L448 206" stroke="#F6F4ED" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M217 312C198 338 167 340 143 326C116 311 109 271 132 252C150 237 170 244 193 262H447C470 244 490 237 508 252C531 271 524 311 497 326C473 340 442 338 423 312L391 272H249L217 312Z" fill="#C7CFCA" stroke="#50625D" strokeWidth="3" strokeLinejoin="round" />
      <path d="M187 282V310M173 296H201" stroke="#40534F" strokeWidth="7" strokeLinecap="round" />
      <circle cx="467" cy="287" r="7" fill="#D3A651" />
      <circle cx="489" cy="303" r="7" fill="#5E7770" />
      <path d="M300 296H340" stroke="#6D817B" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

function PianoArtwork({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect width="640" height="400" rx="24" fill="#E9E8E3" />
      <path d="M117 84H476C508 84 534 110 534 142V204C534 236 508 262 476 262H316L246 327H117V84Z" fill="#3B4442" />
      <path d="M131 99H474C497 99 516 118 516 141V200C516 223 497 242 474 242H310L239 307H131V99Z" fill="#56615D" />
      <path d="M131 211H516V249C516 273 497 292 474 292H310L239 357H131V211Z" fill="#F7F6F1" />
      <path d="M158 211V291M185 211V291M212 211V291M239 211V291M266 211V291M293 211V291M320 211V291M347 211V291M374 211V291M401 211V291M428 211V291M455 211V291M482 211V274" stroke="#B8B9B4" strokeWidth="2" />
      <path d="M173 211V254M226 211V254M279 211V254M332 211V254M385 211V254M438 211V254M491 211V254" stroke="#27302E" strokeWidth="15" strokeLinecap="round" />
      <path d="M159 293V336M457 293V336" stroke="#3B4442" strokeWidth="10" strokeLinecap="round" />
      <path d="M225 82V54C225 42 235 32 247 32C259 32 269 42 269 54V82" stroke="#D0A653" strokeWidth="6" strokeLinecap="round" />
      <path d="M269 54C269 73 286 82 302 82" stroke="#D0A653" strokeWidth="6" strokeLinecap="round" />
      <path d="M350 125V76C350 62 361 52 375 52C389 52 400 62 400 76V125" stroke="#84938C" strokeWidth="6" strokeLinecap="round" />
      <path d="M400 76C400 95 417 106 435 106" stroke="#84938C" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function UnknownCuriosityArtwork({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect width="640" height="400" rx="24" fill="#ECEBE7" />
      <path d="M181 267C205 201 250 168 320 168C390 168 435 201 459 267" stroke="#737A75" strokeWidth="4" strokeLinecap="round" />
      <circle cx="320" cy="150" r="24" fill="#D4A755" />
    </svg>
  );
}

/**
 * Original illustrations for the non-photographic curiosity exhibits.
 * Valid kinds: games, piano.
 */
export function CuriosityArtwork({ kind, className }) {
  switch (kind) {
    case "games":
      return <GamesArtwork className={className} />;
    case "piano":
      return <PianoArtwork className={className} />;
    default:
      return <UnknownCuriosityArtwork className={className} />;
  }
}
