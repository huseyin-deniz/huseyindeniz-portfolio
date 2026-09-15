"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GraduationCap,
} from "lucide-react";
import { profile } from "./profile";

const system = [
  {
    name: "Physical hive",
    stack: "BME280 · HX711 · Gas sensors",
    text: "Temperature, humidity, weight and gas observations connect the physical hive to its digital representation. Field measurements remain the foundation of the system.",
  },
  {
    name: "Wireless & edge",
    stack: "LoRa · Raspberry Pi",
    text: "Four sensor-router nodes communicate through a LoRa star network. A Raspberry Pi gateway bridges field hardware and application services.",
  },
  {
    name: "Application & data",
    stack: ".NET 8 WebAPI · SQL Server",
    text: "REST endpoints ingest observations and expose hive-management data. Shared identifiers connect hive, sensor and measurement records. SignalR supports interface updates.",
  },
  {
    name: "Analysis & experience",
    stack: "Python / FastAPI · ML.NET · Web / Mobile",
    text: "Analytical services provide statistical baselines, forecasts and a health-score view. ASP.NET MVC and React Native interfaces bring measurements and interpretations together. GeoTwin adds environmental context.",
  },
];
const timeline = [
  {
    period: "2023 — Aug 2026",
    role: "Graduate Researcher",
    place: "Işık University · INTALA-LAB",
    text: "Built research prototypes where software meets physical systems: digital twins, IoT monitoring, environmental data and applied analytics. Contributed to research coordination, reporting and technical communication.",
    link: "#beetwin",
    action: "See the BeeTwin system",
  },
  {
    period: "2023 — 2026",
    role: "Research contributor",
    place: "BEE-OPTECH4Honey · TÜBİTAK–MCST",
    text: "Contributed to international smart-agriculture research through drone fieldwork, RGB and multispectral image processing, QGIS analysis and project reporting. Field studies covered Denizli, Kırklareli and Mersin.",
    link: "#work",
    action: "Explore the project worlds",
  },
  {
    period: "Jan 2023 — Jun 2026",
    role: "Teaching Assistant",
    place: "Işık University",
    text: "Led practical laboratory work and supported students in Introduction to Programming, SQL, Java, Web Design and Algorithms. Explained concepts through working code, exercises and individual guidance.",
  },
  {
    period: "Jun 2023",
    role: "Frontend Developer Intern",
    place: "Presidency of the Republic of Türkiye · Human Resources Office",
    text: "Contributed to frontend development tasks for institutional web applications.",
  },
];
const outputs = [
  {
    year: "2026",
    type: "Conference contribution",
    title:
      "GeoTwin: An Environmental Digital Twin Approach for Beekeeping Applications Using Remote Sensing and GIS",
    venue: "International Informatics Conference · IIC 2026",
    image: "earth-observation",
    theme: "Environmental digital twins",
  },
  {
    year: "2025",
    type: "Conference proceedings",
    title:
      "A Beehive Placement Decision Support System Based on Sunflower Mapping Using UAV and Sentinel-2 Imagery",
    venue: "18th International Istanbul Scientific Research Congress",
    image: "earth-observation",
    theme: "UAV + satellite imagery",
  },
  {
    year: "2025",
    type: "Workshop proceedings",
    title:
      "NDVI–Honey Production Paradox: A Satellite-Based Assessment of Turkish Beekeeping Regions (2013–2024)",
    venue: "FLOTECH-HONEY Proceedings",
    image: "digital-twin-lab",
    theme: "Vegetation & decision support",
  },
];

export function ProfileLinks() {
  return (
    <div className="profile-links">
      <a href={profile.github} target="_blank" rel="noopener noreferrer">
        GitHub
        <ArrowUpRight />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn
        <ArrowUpRight />
      </a>
      <a href={profile.scholar} target="_blank" rel="noopener noreferrer">
        <GraduationCap />
        Scholar
        <ArrowUpRight />
      </a>
    </div>
  );
}

export default function PortfolioStory() {
  const [node, setNode] = useState(0);
  const [copyState, setCopyState] = useState("Copy email");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("Copied");
    } catch {
      setCopyState("Select the email to copy");
    }
  }
  return (
    <div className="portfolio-story" id="portfolio-content">
      <section
        className="flagship editorial-section"
        id="beetwin"
        aria-labelledby="case-title"
      >
        <div className="section-kicker">
          <span>01 / Selected case study</span>
          <span>2024 — 2026 · MSc thesis</span>
        </div>
        <div className="case-intro">
          <h2 id="case-title">
            One hive.
            <br />
            An entire system.
          </h2>
          <div>
            <p className="section-lead">
              BeeTwin connects physical sensing, software services and
              environmental context in a smart-beekeeping research platform.
            </p>
            <p>
              Development of an Enhanced Smart Beekeeping Application Using
              Digital Twin Technology for Hive Monitoring and Simulation.
            </p>
            <span className="quiet-label">
              Işık University · Information Technologies
            </span>
          </div>
        </div>
        <nav className="case-index" aria-label="BeeTwin case study chapters">
          {[
            "Problem",
            "Architecture",
            "My Role",
            "Technologies",
            "Data",
            "Results",
            "Challenges",
            "What I learned",
          ].map((name, i) => (
            <a key={name} href={`#case-${i}`}>
              {String(i + 1).padStart(2, "0")} {name}
            </a>
          ))}
        </nav>
        <div className="case-chapter problem-chapter" id="case-0">
          <p className="chapter-label">01 / Problem</p>
          <h3>How do you understand a hive between inspections?</h3>
          <p>
            Periodic inspections offer only a momentary view. BeeTwin explores
            how environmental sensing, hive records and analytical services can
            bring those moments into a connected monitoring workflow, while
            keeping the limits of each data source visible.
          </p>
        </div>
        <div className="case-chapter" id="case-1">
          <p className="chapter-label">02 / Architecture</p>
          <h3>Follow an observation from field to interface.</h3>
          <p className="diagram-hint">
            Select a stage to inspect its responsibility.
          </p>
          <div className="system-flow" aria-label="BeeTwin data flow">
            {system.map((item, i) => (
              <button
                key={item.name}
                aria-pressed={node === i}
                onClick={() => setNode(i)}
                className={node === i ? "chosen" : ""}
              >
                <span>0{i + 1}</span>
                <strong>{item.name}</strong>
                <small>{item.stack}</small>
                {i < 3 && <ArrowDown aria-hidden="true" />}
              </button>
            ))}
          </div>
          <div className="system-explanation" aria-live="polite">
            <strong>{system[node].name}</strong>
            <p>{system[node].text}</p>
          </div>
          <div className="service-branches">
            <span>Analytics / ML.NET</span>
            <span>GeoTwin / FastAPI + Earth Engine</span>
            <span>Vision / OpenCV + DeepBee</span>
            <span>Assistant / RAG + ChromaDB</span>
          </div>
        </div>
        <div className="chapter-pair">
          <div className="case-chapter" id="case-2">
            <p className="chapter-label">03 / My role</p>
            <h3>Connecting the layers.</h3>
            <p>
              I designed the system architecture, developed backend and
              data-processing components, integrated the sensor network, and
              connected analytics with web and mobile experiences. The project
              brought together implementation, field observation and thesis
              research.
            </p>
          </div>
          <div className="case-chapter" id="case-3">
            <p className="chapter-label">04 / Technologies</p>
            <h3>Tools with a purpose.</h3>
            <dl className="case-stack">
              <div>
                <dt>Hardware</dt>
                <dd>Raspberry Pi · LoRa · BME280 · HX711</dd>
              </div>
              <div>
                <dt>Backend & data</dt>
                <dd>.NET 8 WebAPI · SQL Server · SignalR</dd>
              </div>
              <div>
                <dt>Interfaces</dt>
                <dd>ASP.NET MVC · React Native</dd>
              </div>
              <div>
                <dt>Analysis</dt>
                <dd>Python · FastAPI · ML.NET · OpenCV</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="case-chapter" id="case-4">
          <p className="chapter-label">05 / Data</p>
          <div className="field-numbers">
            <div>
              <strong>2,500+</strong>
              <span>field observations</span>
            </div>
            <div>
              <strong>2,536</strong>
              <span>temperature measurements</span>
            </div>
            <div>
              <strong>28.97°C</strong>
              <span>mean recorded temperature</span>
            </div>
          </div>
          <p className="data-note">
            14 June – 16 July 2026 · Temperature range: 21.22–38.76°C · A
            limited field dataset, not a population-wide colony study.
          </p>
        </div>
        <div className="chapter-pair">
          <div className="case-chapter" id="case-5">
            <p className="chapter-label">06 / Results</p>
            <h3>An integrated research prototype.</h3>
            <p>
              A connected path from sensing to stored observations and
              web/mobile monitoring. The platform includes a 0–100 health-score
              view, forecasting, notifications and a digital twin interface,
              alongside environmental, vision and assistant modules at differing
              stages of evaluation.
            </p>
            <p className="case-note">
              Evaluation focused on end-to-end operation and pilot feedback; it
              was not a controlled usability study.
            </p>
          </div>
          <div className="case-chapter" id="case-6">
            <p className="chapter-label">07 / Challenges</p>
            <h3>Reality shaped the architecture.</h3>
            <ul className="challenge-list">
              <li>In-hive lighting constrained computer-vision reliability.</li>
              <li>
                Limited field duration and history restricted forecasting
                evaluation.
              </li>
              <li>
                Connectivity and data consistency mattered across every service
                boundary.
              </li>
              <li>
                GeoTwin had runtime evaluation; the assistant remained a
                prototype.
              </li>
            </ul>
          </div>
        </div>
        <div className="learning-chapter case-chapter" id="case-7">
          <p className="chapter-label">08 / What I learned</p>
          <h3>
            Integration is only useful when the evidence behind it is clear.
          </h3>
          <p>
            This work reinforced the importance of traceable data, explicit
            service boundaries and honest evaluation. A useful digital twin
            needs a dependable connection to the physical system, as well as a
            clear account of what its models can and cannot explain.
          </p>
          <a
            href={profile.github}
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore my GitHub profile <ArrowUpRight />
          </a>
        </div>
      </section>

      <section
        className="about-section editorial-section"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="section-kicker">
          <span>02 / About Hüseyin</span>
          <span>Software + research</span>
        </div>
        <div className="about-grid">
          <div className="portrait-wrap">
            <img
              src="/images/huseyin-deniz.jpg"
              width="500"
              height="500"
              loading="lazy"
              alt="Hüseyin Deniz at an academic event"
            />
            <p>Istanbul, Türkiye</p>
          </div>
          <div>
            <h2 id="about-title">
              Curious about systems.
              <br />
              Committed to building them.
            </h2>
            <p className="section-lead">
              I am a software developer and researcher working where
              applications meet real-world data.
            </p>
            <p>
              My background in Management Information Systems led me into
              applied research at Işık University’s INTALA-LAB. I have worked
              across backend services, sensor networks, digital twins and
              geospatial analysis, alongside teaching programming laboratories.
              I recently completed my MSc in Information Technologies. Today, I
              am strengthening my full-stack engineering practice with NestJS,
              React and relational databases.
            </p>
            <div className="about-facts">
              <span>MSc · Information Technologies</span>
              <span>Software / Research / PhD opportunities</span>
            </div>
            <ProfileLinks />
            <a
              className="document-link"
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download />
              Download CV <span>PDF</span>
            </a>
          </div>
        </div>
      </section>

      <section
        className="experience-section editorial-section"
        id="experience"
        aria-labelledby="experience-title"
      >
        <div className="section-kicker">
          <span>03 / Experience</span>
          <span>Research, practice & teaching</span>
        </div>
        <h2 id="experience-title">
          Built in the lab.
          <br />
          Tested in the field.
          <br />
          Shared in the classroom.
        </h2>
        <ol className="career-timeline">
          {timeline.map((item) => (
            <li key={item.role}>
              <p className="timeline-date">{item.period}</p>
              <div>
                <h3>{item.role}</h3>
                <p className="timeline-place">{item.place}</p>
                <p>{item.text}</p>
                {item.link && (
                  <a href={item.link} className="text-link">
                    {item.action}
                    <ArrowUpRight />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="research-section editorial-section"
        id="research"
        aria-labelledby="research-title"
      >
        <div className="section-kicker">
          <span>04 / Research & publications</span>
          <a href={profile.scholar} target="_blank" rel="noopener noreferrer">
            Google Scholar <ArrowUpRight />
          </a>
        </div>
        <h2 id="research-title">Questions that leave the lab.</h2>
        <p className="section-lead">
          Selected outputs on digital twins, remote sensing and data-informed
          beekeeping.
        </p>
        <div className="publication-list">
          {outputs.map((item) => (
            <article key={item.title}>
              <div
                className="publication-visual"
                style={{ backgroundImage: `url(/images/${item.image}.png)` }}
                aria-hidden="true"
              />
              <div>
                <p className="publication-meta">
                  {item.year} / {item.type}
                </p>
                <h3>{item.title}</h3>
                <p>{item.venue}</p>
                <span className="quiet-label">{item.theme}</span>
              </div>
              <a
                href={profile.scholar}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View author profile for ${item.title}`}
              >
                <ArrowUpRight />
                <span>Author profile</span>
              </a>
            </article>
          ))}
        </div>
        <div className="thesis-row">
          <span>2026 / MSc thesis</span>
          <p>
            Development of an Enhanced Smart Beekeeping Application Using
            Digital Twin Technology for Hive Monitoring and Simulation
          </p>
          <a href="#beetwin">
            Read the case study <ArrowUpRight />
          </a>
        </div>
      </section>

      <section
        className="contact-section editorial-section"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="section-kicker">
          <span>05 / A conversation starts here</span>
          <span className="availability">Available for opportunities</span>
        </div>
        <h2 id="contact-title">
          Let’s build something
          <br />
          <em>meaningful.</em>
        </h2>
        <p>
          Software engineering, applied research or a PhD opportunity — I would
          be glad to hear what you are working on.
        </p>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
          <ArrowUpRight />
        </a>
        <div className="contact-actions">
          <button onClick={copyEmail}>
            {copyState === "Copied" ? <Check /> : <Copy />}
            <span aria-live="polite">{copyState}</span>
          </button>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer">
            <Download />
            Download CV
          </a>
        </div>
        <ProfileLinks />
      </section>
      <footer className="portfolio-footer">
        <span>Designed & built by Hüseyin Deniz · Istanbul · 2026</span>
        <a href="#work">Back to the worlds ↑</a>
      </footer>
    </div>
  );
}
