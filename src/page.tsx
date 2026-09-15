"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ImmersiveScene from "./immersive-scene";
import Soundscape from "./soundscape";
import PortfolioStory from "./portfolio-story";
import { profile } from "./profile";

const worlds = [
  {
    label: "Digital Twin",
    index: "01",
    title: "A living twin of a real beehive.",
    text: "Sensors, field hardware, backend services and analytics meet in one monitoring and simulation platform.",
    meta: ".NET 8 · React · Python · IoT",
  },
  {
    label: "Earth Observation",
    index: "02",
    title: "Seeing the field from above.",
    text: "Drone imagery, NDVI and geospatial analysis reveal how data can guide smarter agricultural decisions.",
    meta: "DJI Mavic 3M · QGIS · Remote sensing",
  },
  {
    label: "Software Systems",
    index: "03",
    title: "Architecture made tangible.",
    text: "Modular APIs, authentication, databases and interfaces designed as one maintainable full-stack system.",
    meta: "NestJS · TypeScript · Prisma · PostgreSQL",
  },
];
const featureData: Record<
  number,
  Record<string, { label: string; value: string; description: string }>
> = {
  0: {
    temperature: {
      label: "Hive temperature",
      value: "28.97°C",
      description: "Field mean across 2,536 temperature observations.",
    },
    humidity: {
      label: "Humidity",
      value: "BME280",
      description: "Environmental conditions captured at the physical hive.",
    },
    weight: {
      label: "Hive weight",
      value: "HX711",
      description:
        "Load-cell measurements support production and colony-change monitoring.",
    },
    gas: {
      label: "Gas sensing",
      value: "MICS-4514",
      description:
        "Gas observations extend the environmental picture of the hive.",
    },
  },
  1: {
    drone: {
      label: "Multispectral flight",
      value: "Mavic 3M",
      description:
        "Field imagery collected across agricultural sites for vegetation analysis.",
    },
    ndvi: {
      label: "Vegetation signal",
      value: "NDVI + VARI",
      description:
        "Plant-vigour indicators interpreted as evidence—not as a direct nectar measurement.",
    },
    satellite: {
      label: "Satellite context",
      value: "Sentinel-2",
      description:
        "Earth Engine imagery adds regional and seasonal context around apiary locations.",
    },
    route: {
      label: "Spatial decisions",
      value: "Distance",
      description:
        "Coordinate and distance analyses contribute to forage-site and beekeeper-route research.",
    },
  },
  2: {
    interface: {
      label: "Client layer",
      value: "React",
      description:
        "Responsive web and mobile interfaces turn system capabilities into clear workflows.",
    },
    api: {
      label: "Service layer",
      value: ".NET 8",
      description:
        "REST endpoints, authentication and real-time updates connect clients to domain services.",
    },
    data: {
      label: "Data layer",
      value: "SQL + Prisma",
      description:
        "Relational models preserve identities, measurements and application history.",
    },
    intelligence: {
      label: "Applied intelligence",
      value: "Python",
      description:
        "FastAPI, computer vision and analytical services extend the core platform.",
    },
  },
};
const details = [
  {
    eyebrow: "MSc Thesis · Işık University · 2026",
    title: "BeeTwin",
    hint: "Move your cursor to rotate the hive. Select a glowing sensor point.",
    journey: [
      ["Hive sensors", "Environment · gas · weight"],
      ["LoRa network", "Four field router nodes"],
      ["Raspberry Pi", "Edge gateway"],
      [".NET 8 API", "REST · SignalR · SQL Server"],
      ["Digital services", "Analytics · GeoTwin · DeepBee · RAG"],
    ],
    evidence: [
      ["2,500+", "field observations"],
      ["0–100", "hive health score"],
      ["Web + Mobile", "monitoring clients"],
    ],
  },
  {
    eyebrow: "BEE-OPTECH4Honey · Field Research · 2024–2026",
    title: "Geo Field",
    hint: "Move around the Earth. Follow the scanning footprint, then select a data layer. Illustrative acquisition sequence.",
    journey: [
      ["Field mission", "Multispectral + RGB flights"],
      ["Photogrammetry", "WebODM processing"],
      ["Spatial analysis", "QGIS · NDVI · VARI"],
      ["Regional context", "Sentinel-2 · Earth Engine"],
      ["Decision layer", "Forage-site + route research"],
    ],
    evidence: [
      ["3 regions", "field study context"],
      ["Drone + Satellite", "combined observation"],
      ["NDVI / VARI", "vegetation indicators"],
    ],
  },
  {
    eyebrow: "Full-stack Engineering · Current Practice",
    title: "System Core",
    hint: "Move through the service constellation. Select a node to reveal its responsibility.",
    journey: [
      ["Experience", "React · React Native"],
      ["API boundary", ".NET 8 · NestJS"],
      ["Domain logic", "Modular services"],
      ["Persistence", "SQL Server · PostgreSQL"],
      ["Intelligence", "Python · ML.NET · OpenCV"],
    ],
    evidence: [
      ["REST + Realtime", "service communication"],
      ["Web + Mobile", "client experiences"],
      ["Modular", "maintainable structure"],
    ],
  },
];
function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13m-5-5 5 5-5 5" />
    </svg>
  );
}
export default function Home() {
  const [active, setActive] = useState(0),
    [detail, setDetail] = useState(false),
    [feature, setFeature] = useState("temperature");
  const detailPanelRef = useRef<HTMLElement>(null);
  const exploreRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!detail) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    detailPanelRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const exit = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDetail(false);
        exploreRef.current?.focus();
      }
      if (e.key === "Tab") {
        const controls =
          detailPanelRef.current?.querySelectorAll<HTMLElement>(
            "button,a[href]",
          );
        if (!controls?.length) return;
        const first = controls[0],
          last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", exit);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", exit);
    };
  }, [detail]);
  const readCase = () => {
    setDetail(false);
    requestAnimationFrame(() =>
      document
        .getElementById("beetwin")
        ?.scrollIntoView({ behavior: "smooth" }),
    );
  };
  const select = useCallback((i: number) => {
    setActive(i);
    setFeature(Object.keys(featureData[i])[0]);
    setDetail(false);
  }, []);
  const selectFeature = useCallback((key: string) => setFeature(key), []),
    world = worlds[active],
    content = details[active],
    features = featureData[active],
    current = features[feature] ?? Object.values(features)[0];
  const detailClass = useMemo(() => `detail-panel detail-${active}`, [active]);
  return (
    <main className={`world world-${active} ${detail ? "detail-open" : ""}`}>
      <div className="panorama" aria-hidden="true">
        {["digital-twin-lab", "earth-observation", "software-studio"].map(
          (name, i) => (
            <div
              key={name}
              className={
                active === i ? "panorama-layer visible" : "panorama-layer"
              }
              style={{ backgroundImage: `url(/images/${name}.png)` }}
            />
          ),
        )}
      </div>
      <ImmersiveScene
        active={active}
        detail={detail}
        onSelect={select}
        onFeature={selectFeature}
      />
      <div className="atmosphere" aria-hidden="true" />
      <header
        className="site-header"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setDetail(false);
        }}
      >
        <a href="#work" className="brand">
          Hüseyin Deniz
        </a>
        <nav className="primary-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#research">Research</a>
          <a href="#about">About</a>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer">
            CV ↗
          </a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <Soundscape active={active} detail={detail} feature={feature} />
          <details className="mobile-menu">
            <summary>Menu</summary>
            <nav
              aria-label="Mobile navigation"
              onClick={(e) => {
                const menu = e.currentTarget
                  .parentElement as HTMLDetailsElement;
                menu.open = false;
              }}
            >
              <a href="#work">Work</a>
              <a href="#research">Research</a>
              <a href="#about">About</a>
              <a href="#experience">Experience</a>
              <a href={profile.cv} target="_blank" rel="noopener noreferrer">
                Download CV
              </a>
              <a href="#contact">Contact</a>
            </nav>
          </details>
        </div>
      </header>
      <section id="work" className="experience" aria-label="Selected work">
        <div className="identity">
          <div>
            <span>Software Developer</span>
            <span>Researcher</span>
            <span>Builder</span>
          </div>
          <p>
            I build software systems at the intersection of web technologies,
            IoT, data and digital twins.
          </p>
          <div className="hero-profile-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href={profile.scholar} target="_blank" rel="noopener noreferrer">
              Scholar ↗
            </a>
          </div>
        </div>
        <div className="story">
          <p className="chapter">
            {world.index} / {world.label}
          </p>
          <h1>{world.title}</h1>
          <p className="summary">{world.text}</p>
          <p className="meta">{world.meta}</p>
          <div className="hero-ctas">
            <button
              ref={exploreRef}
              className="explore"
              onClick={() => setDetail(true)}
            >
              Explore my work <Arrow />
            </button>
            <a
              className="hero-cv"
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV ↗
            </a>
          </div>
        </div>
        <div className="scene-nav" aria-label="Choose a project world">
          {worlds.map((item, i) => (
            <button
              key={item.label}
              onClick={() => select(i)}
              className={i === active ? "active" : ""}
            >
              <span>{item.index}</span>
              {item.label}
            </button>
          ))}
        </div>
        <p className="instruction">
          <i />{" "}
          <span className="pointer-hint">Move your cursor to look around</span>
          <span className="touch-hint">
            Touch and drag to look around
          </span> · <a href="#beetwin">Discover the story below ↓</a>
        </p>
      </section>
      {detail && (
        <section
          ref={detailPanelRef}
          role="dialog"
          aria-modal="true"
          className={detailClass}
          aria-label={`${content.title} project details`}
        >
          <button className="close-detail" onClick={() => setDetail(false)}>
            ← Return to overview · Esc
          </button>
          <div className="detail-title">
            <p>{content.eyebrow}</p>
            <h2>{content.title}</h2>
            <span>{content.hint}</span>
            {active === 0 && (
              <button className="read-case" onClick={readCase}>
                Read the full case study ↓
              </button>
            )}
          </div>
          <div className="sensor-readout">
            <small>SELECTED LAYER</small>
            <strong>{current.value}</strong>
            <h3>{current.label}</h3>
            <p>{current.description}</p>
            <div className="sensor-buttons">
              {Object.keys(features).map((key) => (
                <button
                  className={feature === key ? "active" : ""}
                  onClick={() => setFeature(key)}
                  key={key}
                >
                  {features[key].label}
                </button>
              ))}
            </div>
          </div>
          <div className="architecture">
            <small>
              {active === 1
                ? "ANALYSIS JOURNEY"
                : active === 2
                  ? "SYSTEM FLOW"
                  : "SYSTEM JOURNEY"}
            </small>
            {content.journey.map(([name, note], i) => (
              <div key={name}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <p>
                  {name}
                  <small>{note}</small>
                </p>
              </div>
            ))}
          </div>
          <div className="evidence-bar">
            {content.evidence.map(([value, label]) => (
              <div key={value}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
      )}
      <PortfolioStory />
    </main>
  );
}
