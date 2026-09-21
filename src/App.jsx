import React, { useState } from "react";
import { openingProbability } from "./probability.js";

const External = ({ href, children, className = "" }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">
    {children} <span aria-hidden="true">↗</span>
  </a>
);
const labels = ["Systems", "Strategy", "Motion"];

function Orbit({ variant = 0 }) {
  return (
    <svg viewBox="0 0 240 240" fill="none" aria-hidden="true">
      <circle cx="120" cy="120" r="86" />
      {[0, 30, 60, 90, 120, 150].map((angle) => (
        <ellipse
          key={angle}
          cx="120"
          cy="120"
          rx={variant === 1 ? 38 : 86}
          ry="32"
          transform={`rotate(${angle} 120 120)`}
        />
      ))}
      <circle cx="120" cy="120" r="8" fill="currentColor" />
    </svg>
  );
}

function HeroObject() {
  const [active, setActive] = useState(1);
  const [rotation, setRotation] = useState(0);
  return (
    <div className="hero-exhibit">
      <div className="exhibit-heading">
        <span>THE BUILDER’S MINDSET</span>
        <span>FIG. 01 — 03</span>
      </div>
      <div className="object-stage" style={{ "--rotation": `${rotation}deg` }}>
        <div className="object-shadow" />
        <div className="object-fan">
          {labels.map((label, index) => (
            <button
              key={label}
              className={`object-card object-${index} ${active === index ? "selected" : ""}`}
              onClick={() => setActive(index)}
              aria-label={`Explore ${label.toLowerCase()}`}
              aria-pressed={active === index}
            >
              <span className="object-number">
                0{index + 1}
                <span>KG / WORK</span>
              </span>
              <Orbit variant={index} />
              <span className="object-name">
                {label}
                <span>↗</span>
              </span>
              <span className="object-fineprint">
                {
                  ["MAKE IT FAST.", "FIND THE ADVANTAGE.", "MAKE IT MOVE."][
                    index
                  ]
                }
              </span>
            </button>
          ))}
        </div>
        <span className="axis axis-x">X</span>
        <span className="axis axis-y">Y</span>
        <span className="axis axis-z">Z</span>
      </div>
      <div className="exhibit-controls">
        <div className="object-tabs" aria-label="Choose an exhibit">
          {labels.map((label, index) => (
            <button
              key={label}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
            >{`0${index + 1}`}</button>
          ))}
        </div>
        <label>
          ROTATE{" "}
          <input
            aria-label="Rotate 3D exhibit"
            type="range"
            min="-18"
            max="18"
            value={rotation}
            onChange={(e) => setRotation(Number(e.target.value))}
          />
        </label>
      </div>
      <p className="exhibit-caption" aria-live="polite">
        {
          [
            "Low-latency systems. Every microsecond matters.",
            "Better tools. Better decisions. A competitive edge.",
            "Code that reaches beyond the screen.",
          ][active]
        }
      </p>
    </div>
  );
}

function DeckLab() {
  const [copies, setCopies] = useState(6);
  return (
    <div className="deck-lab">
      <div className="visual-topline">
        <span>THE OPENING HAND LAB</span>
        <span>INTERACTIVE ↙</span>
      </div>
      <div className="mini-hand" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className={`playing-card playing-card-${i}`}>
            <span>KG</span>
            <div className="card-sigil">{i === 2 ? "✦" : "◇"}</div>
            <span>THE NEXT MOVE</span>
          </div>
        ))}
      </div>
      <div className="probability">
        <span>
          <strong>
            {openingProbability(copies).toFixed(1)}
            <small>%</small>
          </strong>
          <span>chance to open a starter</span>
        </span>
        <span className="probability-note">
          40-card deck
          <br />
          5-card hand
        </span>
      </div>
      <label className="lab-slider">
        <span>
          Starter cards in deck <strong>{copies}</strong>
        </span>
        <input
          type="range"
          min="1"
          max="15"
          value={copies}
          onChange={(e) => setCopies(Number(e.target.value))}
          aria-label="Number of starter cards"
        />
      </label>
      <p className="visual-footnote">
        Exact probability of drawing at least one starter, without replacement.
        An illustration of the math behind deck building.
      </p>
    </div>
  );
}

function OrderBook() {
  const [step, setStep] = useState(0);
  const sizes = [
    [32, 55, 83, 68, 42, 23],
    [51, 72, 40, 89, 65, 35],
    [75, 43, 61, 35, 79, 56],
  ][step];
  return (
    <div className="order-visual">
      <div className="visual-topline">
        <span>PRICE–TIME PRIORITY</span>
        <span>C++ / TCP</span>
      </div>
      <div className="book-head">
        <span>SIZE</span>
        <span>PRICE</span>
        <span>SIDE</span>
      </div>
      <div className="book-rows">
        {sizes.map((size, i) => (
          <div className={`book-row ${i < 3 ? "ask" : "bid"}`} key={i}>
            <div
              className="depth-bar"
              style={{ transform: `scaleX(${size / 100})` }}
            />
            <span>{size * 10}</span>
            <strong>{(100.03 - i * 0.01).toFixed(2)}</strong>
            <span>{i < 3 ? "ASK" : "BID"}</span>
          </div>
        ))}
      </div>
      <div className="book-bottom">
        <span>Illustrative market depth</span>
        <button onClick={() => setStep((step + 1) % 3)}>
          Next snapshot <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

function RouteMap() {
  return (
    <div className="route-visual">
      <div className="visual-topline">
        <span>LOCATION → RESPONSE</span>
        <span>NARCOMPASS</span>
      </div>
      <svg
        viewBox="0 0 500 270"
        role="img"
        aria-label="Illustration of routing a nearby responder to an emergency"
      >
        <g className="map-streets">
          <path d="M0 60h500M0 120h500M0 180h500M0 240h500M60 0v270M130 0v270M200 0v270M270 0v270M340 0v270M410 0v270M480 0v270" />
        </g>
        <path className="map-river" d="M320 -20C180 80 400 190 275 300" />
        <path className="map-route" d="M60 180H130V60H270V120H410" />
        <circle className="map-point" cx="60" cy="180" r="9" />
        <circle className="map-destination" cx="410" cy="120" r="14" />
        <path d="M403 120h14m-7-7v14" stroke="var(--paper)" strokeWidth="3" />
        <text x="30" y="218">
          RESPONDER
        </text>
        <text x="353" y="160">
          EMERGENCY
        </text>
      </svg>
      <p className="visual-footnote">
        A schematic of location-aware emergency routing.
      </p>
    </div>
  );
}

function RobotDiagram() {
  const [angle, setAngle] = useState(25);
  return (
    <div className="robot-visual">
      <div className="visual-topline">
        <span>FROM CODE TO MOTION</span>
        <span>FRC / 341</span>
      </div>
      <div className="robot-stage">
        <div className="robot-chassis">
          <div className="chassis-inner">
            <span>341</span>
            <span>MISS DAISY</span>
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`wheel wheel-${i}`}
              style={{ "--steering": `${angle}deg` }}
            />
          ))}
          <div className="robot-direction">↑</div>
        </div>
        <div className="robot-orbit" />
      </div>
      <label className="lab-slider">
        <span>
          Explore swerve steering <strong>{angle}°</strong>
        </span>
        <input
          aria-label="Swerve wheel angle"
          type="range"
          min="-45"
          max="45"
          value={angle}
          onChange={(e) => setAngle(Number(e.target.value))}
        />
      </label>
      <p className="visual-footnote">
        Conceptual swerve-drive illustration; not a robot simulation.
      </p>
    </div>
  );
}

const Tags = ({ values }) => (
  <ul className="tags" aria-label="Technologies">
    {values.map((value) => (
      <li key={value}>{value}</li>
    ))}
  </ul>
);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Kevin Gao home">
          KEVIN GAO<span>✳</span>
        </a>
        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close −" : "Menu +"}
        </button>
        <nav
          id="navigation"
          className={menuOpen ? "nav-open" : ""}
          aria-label="Main navigation"
        >
          <a onClick={() => setMenuOpen(false)} href="#work">
            Selected work <span>04</span>
          </a>
          <a onClick={() => setMenuOpen(false)} href="#about">
            About
          </a>
          <a onClick={() => setMenuOpen(false)} href="#contact">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>
      <main id="main">
        <section id="home" className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> GEORGIA TECH · COMPUTER SCIENCE
            </p>
            <h1>
              Engineering
              <br />
              an <em>edge.</em>
            </h1>
            <p className="hero-intro">
              I’m Kevin. I build systems, explore ideas,
              <br className="desktop-break" /> and turn a competitive streak
              into useful software.
            </p>
            <a className="primary-link" href="#work">
              Explore my work <span aria-hidden="true">↘</span>
            </a>
            <div className="hero-note">
              <span>BASED IN ATLANTA, GA</span>
              <span>ALWAYS CURIOUS.</span>
            </div>
          </div>
          <HeroObject />
        </section>
        <div className="discipline-strip">
          <span>SOFTWARE ENGINEERING</span>
          <span aria-hidden="true">✳</span>
          <span>APPLIED AI</span>
          <span aria-hidden="true">✳</span>
          <span>COMPETITIVE STRATEGY</span>
          <span aria-hidden="true">✳</span>
          <span>ROBOTICS</span>
        </div>
        <section id="work" className="work section-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / SELECTED WORK</p>
              <h2>Ideas, put to work.</h2>
            </div>
            <p>
              A few things I’ve built.
              <br />
              And what happened next.
            </p>
          </div>
          <article className="project featured" id="yugioh">
            <div className="project-copy">
              <p className="project-index">01 / STRATEGY + STATISTICS</p>
              <h3>
                Better decks.
                <br />
                Real results.
              </h3>
              <p className="project-subtitle">
                Yu-Gi-Oh! Statistical Deck Optimizer
              </p>
              <p>
                Competitive play is a game of decisions. I built statistical
                tools to test deck configurations, understand opening hands, and
                bring more evidence to tournament preparation.
              </p>
              <div className="tournament-results">
                <div>
                  <strong>
                    9th<span>/ 3,000</span>
                  </strong>
                  <span>YCS Richmond · personal finish</span>
                </div>
                <div>
                  <strong>16th</strong>
                  <span>WCQ 2026 · personal finish</span>
                </div>
              </div>
              <p className="collaborator-result">
                <span aria-hidden="true">↗</span> Also used by the{" "}
                <strong>22nd- and 33rd-place finishers</strong> at WCQ 2026 to
                support their preparation.
              </p>
              <Tags
                values={["Statistical modeling", "Deck analysis", "Full-stack"]}
              />
              <External
                href="https://github.com/Pudging/hand-stats"
                className="text-link"
              >
                Explore the code
              </External>
            </div>
            <DeckLab />
          </article>
          <article className="project" id="systems">
            <OrderBook />
            <div className="project-copy">
              <p className="project-index">02 / SYSTEMS ENGINEERING</p>
              <h3>
                Every microsecond
                <br />
                has a job.
              </h3>
              <p className="project-subtitle">
                High-Performance Order Matching Engine
              </p>
              <p>
                A multithreaded Level 2 limit order book built around price–time
                priority. Lock-free data handling and asynchronous TCP
                connectivity bring market data, matching, and systems
                programming together.
              </p>
              <Tags
                values={["C++17/20", "Boost.Asio", "TCP", "Multithreading"]}
              />
              <details>
                <summary>
                  Inside the build <span aria-hidden="true">+</span>
                </summary>
                <p>
                  Concurrent order processing, market-depth updates, and a TCP
                  server for connected clients. The challenge: keeping ordering
                  predictable while reducing contention in the hot path.
                </p>
              </details>
              <External
                href="https://github.com/Pudging/LowLatencyMatchingEngine"
                className="text-link"
              >
                Explore the code
              </External>
            </div>
          </article>
          <article className="project" id="narcompass">
            <div className="project-copy">
              <p className="project-index">03 / SOFTWARE WITH PURPOSE</p>
              <h3>
                A shorter route
                <br />
                to helping.
              </h3>
              <p className="project-subtitle">Narcompass</p>
              <p>
                Led full-stack development of an app for rapid Narcan
                distribution. Real-time geolocation and Haversine-based routing
                help connect an emergency with a nearby responder.
              </p>
              <p className="project-recognition">
                Wolfram Award · Top 8 at PennApps
                <br />
                Diamond Challenge semifinalist
              </p>
              <Tags
                values={[
                  "React Native",
                  "Firebase",
                  "AWS Amplify",
                  "Google Maps",
                ]}
              />
              <details>
                <summary>
                  Inside the build <span aria-hidden="true">+</span>
                </summary>
                <p>
                  Coordinated a five-person development team across the mobile
                  interface, location services, and cloud backend. Routing work
                  focused on reducing estimated response time using GPS data.
                </p>
              </details>
            </div>
            <RouteMap />
          </article>
          <article className="project" id="robotics">
            <RobotDiagram />
            <div className="project-copy">
              <p className="project-index">04 / ROBOTICS + LEADERSHIP</p>
              <h3>
                Software.
                <br />
                Meet the real world.
              </h3>
              <p className="project-subtitle">FRC Team 341 · Miss Daisy</p>
              <p>
                As programming lead, I worked on robot software where perception
                and motion have to agree. AprilTag localization, Kalman-filtered
                odometry, and vision-guided targeting turn sensor data into
                action.
              </p>
              <p className="project-recognition">
                Programming lead, 2023–2025
                <br />
                Team world ranking: 175th (2022) → 20th (2025)
              </p>
              <Tags values={["Java", "WPILib", "Python", "OpenCV"]} />
              <details>
                <summary>
                  Inside the build <span aria-hidden="true">+</span>
                </summary>
                <p>
                  Led software development and coordinated the robot code
                  project. Work included autonomous state machines, swerve
                  kinematics, and integrating computer vision with real-time
                  control.
                </p>
              </details>
            </div>
          </article>
          <div className="more-work">
            <p>There’s always another experiment.</p>
            <External href="https://github.com/Pudging" className="text-link">
              More on GitHub
            </External>
          </div>
        </section>
        <section id="about" className="about-section">
          <div className="section-shell about-layout">
            <div>
              <p className="eyebrow">02 / THE PERSON BEHIND THE PROJECTS</p>
              <h2>
                Curiosity is
                <br />
                the throughline.
              </h2>
              <div className="about-monogram" aria-hidden="true">
                K<span>G</span>
                <div className="monogram-orbit" />
              </div>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                From a tournament table to a robot field, I like problems that
                push back.
              </p>
              <p>
                I’m Kevin Ketong Gao, a computer science student at Georgia
                Tech. My work spans full-stack development, AI research, and
                systems programming. I’m especially drawn to the point where a
                technical idea becomes something people can actually use.
              </p>
              <dl className="education-row">
                <div>
                  <dt>EDUCATION</dt>
                  <dd>
                    Georgia Institute of Technology
                    <br />
                    B.S. Computer Science · 4.0 GPA
                  </dd>
                </div>
                <div>
                  <dt>GRADUATING</dt>
                  <dd>December 2027</dd>
                </div>
              </dl>
              <div className="experience-row">
                <span>2025</span>
                <div>
                  <h3>AI Researcher · Inspirit AI</h3>
                  <p>
                    Decision-tree models, XGBoost ensembles, and hyperparameter
                    optimization on public health data.
                  </p>
                </div>
              </div>
              <div className="experience-row">
                <span>2022</span>
                <div>
                  <h3>Software Instructor · CodeNinjas</h3>
                  <p>
                    Taught programming across Python, Lua, Java, and JavaScript,
                    and led a free HTML/CSS course at a local library.
                  </p>
                </div>
              </div>
              <p className="beyond-work">
                Beyond the code: competitive Yu-Gi-Oh!, robotics, teaching, and
                bringing people together to build.
              </p>
            </div>
          </div>
        </section>
        <section id="contact" className="contact-section section-shell">
          <p className="eyebrow">03 / WHAT’S NEXT?</p>
          <div className="contact-heading">
            <h2>
              Let’s build
              <br />
              something <em>good.</em>
            </h2>
            <a
              className="contact-arrow"
              href="mailto:kgao67@gatech.edu"
              aria-label="Email Kevin Gao"
            >
              ↗
            </a>
          </div>
          <div className="contact-bottom">
            <a href="mailto:kgao67@gatech.edu">kgao67@gatech.edu</a>
            <p>
              Internships, collaborations,
              <br />
              or an interesting problem. I’m listening.
            </p>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Kevin Ketong Gao</span>
        <div>
          <External href="https://github.com/Pudging">GitHub</External>
          <External href="https://linkedin.com/in/kevin-gao-ba753a328/">
            LinkedIn
          </External>
          <a href="#home">Back to top ↑</a>
        </div>
        <span>BUILT WITH INTENT.</span>
      </footer>
    </>
  );
}
