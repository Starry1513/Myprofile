import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { getContent } from "./content";
import { EXHIBIT_LAYOUT, TILE_WIDTH, TRACK_LENGTH } from "./worldLayout";
import { CircularSlot, WorldHtml } from "./WorldPrimitives";
import { ReferenceModel } from "./ReferenceModels";
import { StoneBox, AwardObject } from "./ExhibitShapes";
import { EntityReveal } from "./SceneMaterials";
import { NearbyInteractions, ProximityPrompt } from "./NearbyInteractions";
import HeroExhibit from "./HeroExhibit";
import PlayerCat from "./CatCharacter";
import ProjectMedia from "./ProjectMedia";
function Frame({
  activeNight,
  width,
  height,
  children,
  reducedMotion,
  ...props
}) {
  return <group {...props}>
    <EntityReveal reducedMotion={reducedMotion}>
      <StoneBox activeNight={activeNight} color="#c2baad" position={[0, 0, -0.09]} scale={[width + 0.22, height + 0.22, 0.14]} />
      <StoneBox activeNight={activeNight} color={activeNight ? "#3d3d3d" : "#fff"} position={[0, 0, 0]} scale={[width, height, 0.05]} />
    </EntityReveal>
    {children}
  </group>;
}
function DirectionSign({
  activeNight,
  label,
  reducedMotion,
  ...props
}) {
  return <group {...props}>
    <ReferenceModel kind="sign" activeNight={activeNight} reducedMotion={reducedMotion} reveal />
    <WorldHtml activeNight={activeNight} className="v3-world-sign" distanceFactor={5} position={[0, 1.24, 0.09]}><span>{label} →</span></WorldHtml>
  </group>;
}
function Keycap({
  activeNight,
  label,
  index,
  reducedMotion
}) {
  const group = useRef(null);
  useFrame(({
    clock
  }) => {
    if (group.current) group.current.position.y = reducedMotion ? 0 : -Math.max(0, Math.sin(clock.elapsedTime * 2 - index * 0.7)) * 0.08;
  });
  return <group position={[index * 1.42 + (index > 1 ? 0.6 : 0), 0, 0]}><group ref={group}>
    <ReferenceModel kind="keycap" activeNight={activeNight} scale={0.46} />
    <Html center transform rotation={[-Math.PI / 2, 0, 0]} distanceFactor={5} position={[0, 0.29, 0.08]} zIndexRange={[0, 0]}><span className="v3-keycap-label" aria-hidden="true">{label}</span></Html>
  </group></group>;
}
function HomeControls({
  activeNight,
  reducedMotion
}) {
  const {
    size
  } = useThree();
  if (size.width < 700 || size.height < 500) return null;
  return <group position={[-3.5, 0, 5.1]}>
    {["A", "D", "←", "→"].map((label, index) => <Keycap key={label} label={label} index={index} activeNight={activeNight} reducedMotion={reducedMotion} />)}
    <WorldHtml activeNight={activeNight} className="v3-world-mouse-hint" distanceFactor={8} position={[6.7, 0.42, 0]}><span>or</span><i aria-hidden="true" /><span className="v3-sr-only">Use A and D, arrow keys, or scroll to move.</span></WorldHtml>
  </group>;
}
function Education({
  activeNight,
  profile,
  reducedMotion
}) {
  const {
    size
  } = useThree();
  return <Frame scale={size.width < 700 ? 0.72 : 1} activeNight={activeNight} reducedMotion={reducedMotion} width={10.5} height={7.4} position={[0, 6.8, -11.8]}>
    <WorldHtml activeNight={activeNight} className="v3-world-education" distanceFactor={9} position={[0, 0, 0.12]}>
      <p className="v3-world-eyebrow">A little about me</p><h2>Always learning.</h2>
      <p>{profile.introduction}</p>
      {profile.education.map(item => <section key={item.institution}><h3>{item.institution}</h3><p>{item.program}</p><p className="v3-world-meta">{item.period} · {item.detail}</p></section>)}
    </WorldHtml>
  </Frame>;
}
function LightSwitch({
  activeNight,
  reducedMotion,
  onToggleTheme
}) {
  return <group>
    <group position={[0, 0, -2.5]} onClick={event => {
      event.stopPropagation();
      onToggleTheme();
    }}>
      <ReferenceModel kind="lever" activeNight={activeNight} reducedMotion={reducedMotion} scale={1.4} reveal />
    </group>
    <WorldHtml activeNight={activeNight} className="v3-light-label" distanceFactor={8} position={[0, 2.3, -3.8]}><span>Make yourself at home.</span><button data-block-game-touch type="button" aria-label="Toggle gallery lighting" aria-pressed={activeNight} onClick={onToggleTheme}>{activeNight ? "Lights on ☼" : "Lights off ☾"}</button></WorldHtml>
    <ProximityPrompt id="lighting" activeNight={activeNight} position={[3, 1.2, -2]} />
  </group>;
}
function AwardExhibit({
  award,
  activeNight,
  reducedMotion,
  onOpen
}) {
  return <group>
    <group position={[0, 0, -2.8]} onClick={event => {
      event.stopPropagation();
      onOpen(award);
    }}>
      <ReferenceModel kind="pedestal" activeNight={activeNight} reducedMotion={reducedMotion} reveal />
      <AwardObject kind={award.exhibit} activeNight={activeNight} reducedMotion={reducedMotion} />
    </group>
    <WorldHtml activeNight={activeNight} className="v3-world-award-label" distanceFactor={7} position={[0, 4.4, -9]}><p>{award.placement}</p><h2>{award.title}</h2><span>{award.date}</span></WorldHtml>
    <ProximityPrompt id={award.id} activeNight={activeNight} position={[2.8, 1.8, -1.6]} />
  </group>;
}
function AwardWall({
  award,
  activeNight,
  reducedMotion
}) {
  return <Frame activeNight={activeNight} reducedMotion={reducedMotion} width={8.7} height={5.3} position={[0, 8.9, -11.8]}>
    <WorldHtml activeNight={activeNight} className="v3-award-poster" distanceFactor={9} position={[0, 0, 0.12]}>
      <p className="v3-world-eyebrow">Selected milestone · {award.date}</p>
      <div className="v3-award-poster__body"><span aria-hidden="true">{award.posterRank ?? "1"}<sup>{award.posterSup ?? "st"}</sup></span><div><h2>{award.title}</h2><p>{award.organization}</p></div></div>
      <p className="v3-award-poster__caption">{award.posterCaption ?? award.detail}</p>
    </WorldHtml>
  </Frame>;
}
function ProjectExhibit({
  project,
  activeNight,
  reducedMotion,
  onOpen
}) {
  const {
    size
  } = useThree();
  const mobile = size.width < 700;
  const frameWidth = mobile ? 7.5 : 10;
  const frameHeight = mobile ? 5.25 : 7;
  const frameX = mobile ? 0 : -3.7;
  return <group>
    <Frame activeNight={activeNight} reducedMotion={reducedMotion} width={frameWidth} height={frameHeight} position={[frameX, mobile ? 8.4 : 7.1, -11.8]}>
      <WorldHtml activeNight={activeNight} className="v3-world-project-media" distanceFactor={8} position={[0, 0, 0.15]}>
        <div style={{
          width: frameWidth * 50 - 16,
          height: frameHeight * 50 - 16
        }}><ProjectMedia media={project.media} title={project.title} reducedMotion={reducedMotion} /></div>
      </WorldHtml>
    </Frame>
    <WorldHtml activeNight={activeNight} className={`v3-world-project ${mobile ? "is-compact" : ""}`} distanceFactor={mobile ? 7 : 8} position={[mobile ? 0 : 6.9, mobile ? 3.7 : 7.1, -11.4]}>
      <p className="v3-world-eyebrow">{project.eyebrow}</p><h2>{project.title}</h2><p>{project.summary}</p>
      <ul aria-label={`${project.title} technologies`}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <div className="v3-world-project-actions"><button type="button" data-block-game-touch onClick={() => onOpen(project)}>Explore project ↗</button>{project.links.map(link => <a data-block-game-touch key={link.href} href={link.href} rel="noreferrer" target="_blank">{link.label} ↗</a>)}</div>
    </WorldHtml>
    <ProximityPrompt id={project.id} activeNight={activeNight} position={[mobile ? 2.6 : 5, 1.65, -2.8]} />
  </group>;
}
function ExperienceExhibit({
  experience,
  index,
  activeNight,
  reducedMotion,
  onOpen
}) {
  const {
    size
  } = useThree();
  const scale = size.width < 700 ? 0.73 : 1;
  return <group>
    <group position={[0, 6.8, -11.8]} scale={scale}>
      <Frame activeNight={activeNight} reducedMotion={reducedMotion} width={11} height={7}>
        <WorldHtml activeNight={activeNight} className="v3-world-experience" distanceFactor={9} position={[0, 0, 0.1]}>
          <p className="v3-world-eyebrow">{String(index + 1).padStart(2, "0")} / Experience</p><h2>{experience.title}</h2><p className="v3-experience-org">{experience.organization}</p><p className="v3-world-meta">{experience.location} · {experience.date}</p><p>{experience.summary}</p><button data-block-game-touch type="button" aria-label={`Open ${experience.title} details`} onClick={() => onOpen(experience)}>View details ↗</button>
        </WorldHtml>
      </Frame>
    </group>
    <ProximityPrompt id={experience.id} activeNight={activeNight} />
  </group>;
}
export default function GalleryWorld({
  activeNight,
  lang = "zh",
  motionRef,
  playerRef,
  reducedMotion,
  blocked,
  onOpenAward,
  onOpenExperience,
  onOpenProject,
  onToggleTheme
}) {
  const { awards, experiences, profile, projects } = useMemo(() => getContent(lang), [lang]);
  const entries = useMemo(() => [{
    id: "lighting",
    x: 24,
    title: "Light switch",
    action: "Flip",
    label: "Flip gallery light switch",
    onInteract: onToggleTheme
  }, ...awards.map((item, index) => ({
    id: item.id,
    x: EXHIBIT_LAYOUT.awards.items[index],
    title: item.title,
    label: `Open ${item.title} details`,
    onInteract: () => onOpenAward(item)
  })), ...projects.map((item, index) => ({
    id: item.id,
    x: EXHIBIT_LAYOUT.projects.items[index],
    title: item.title,
    label: `Open ${item.title} details`,
    onInteract: () => onOpenProject(item)
  })), ...experiences.map((item, index) => ({
    id: item.id,
    x: EXHIBIT_LAYOUT.experience.items[index],
    title: item.title,
    label: `Open ${item.title} details`,
    onInteract: () => onOpenExperience(item)
  }))], [awards, experiences, onOpenAward, onOpenExperience, onOpenProject, onToggleTheme, projects]);
  return <NearbyInteractions entries={entries} playerRef={playerRef} blocked={blocked}>
    {Array.from({
      length: TRACK_LENGTH / TILE_WIDTH
    }, (_, index) => <CircularSlot baseX={index * TILE_WIDTH} playerRef={playerRef} key={index}><ReferenceModel kind="alley" activeNight={activeNight} scale={12} rotation={[0, Math.PI, 0]} /></CircularSlot>)}
    <CircularSlot baseX={0} playerRef={playerRef}><HeroExhibit activeNight={activeNight} profile={profile} reducedMotion={reducedMotion} /><HomeControls activeNight={activeNight} reducedMotion={reducedMotion} /><DirectionSign activeNight={activeNight} label="Explore" reducedMotion={reducedMotion} position={[3, 0, -1.6]} /></CircularSlot>
    <CircularSlot baseX={EXHIBIT_LAYOUT.home.education} playerRef={playerRef}><Education activeNight={activeNight} profile={profile} reducedMotion={reducedMotion} /></CircularSlot>
    <CircularSlot baseX={24} playerRef={playerRef}><LightSwitch activeNight={activeNight} reducedMotion={reducedMotion} onToggleTheme={onToggleTheme} /></CircularSlot>
    {["awards", "projects", "experience"].map(id => <CircularSlot key={id} baseX={EXHIBIT_LAYOUT[id].sign} playerRef={playerRef}><DirectionSign activeNight={activeNight} reducedMotion={reducedMotion} label={id[0].toUpperCase() + id.slice(1)} position={[0, 0, -2.8]} /></CircularSlot>)}
    {awards.map((award, index) => <CircularSlot key={award.id} baseX={EXHIBIT_LAYOUT.awards.items[index]} playerRef={playerRef}><AwardExhibit award={award} activeNight={activeNight} reducedMotion={reducedMotion} onOpen={onOpenAward} /></CircularSlot>)}
    {awards.filter((award) => award.posterRank).map((award, index) => <CircularSlot key={`poster-${award.id}`} baseX={46 + index * 11} playerRef={playerRef}><AwardWall award={award} activeNight={activeNight} reducedMotion={reducedMotion} /></CircularSlot>)}
    {projects.map((project, index) => <CircularSlot key={project.id} baseX={EXHIBIT_LAYOUT.projects.items[index]} playerRef={playerRef}><ProjectExhibit project={project} activeNight={activeNight} reducedMotion={reducedMotion} onOpen={onOpenProject} /></CircularSlot>)}
    {experiences.map((experience, index) => <CircularSlot key={experience.id} baseX={EXHIBIT_LAYOUT.experience.items[index]} playerRef={playerRef}><ExperienceExhibit experience={experience} index={index} activeNight={activeNight} reducedMotion={reducedMotion} onOpen={onOpenExperience} /></CircularSlot>)}
    <PlayerCat activeNight={activeNight} motionRef={motionRef} playerRef={playerRef} reducedMotion={reducedMotion} />
  </NearbyInteractions>;
}
