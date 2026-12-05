
import { useRef, useState } from "react";
import Atmosphere from "./components/3d/Atmosphere";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code,
  Layers3,
  Pause,
  Play,
  Sparkles,
  Menu,
} from "lucide-react";
import "./App.css";

const recognitionHighlights = [
  {
    title: "AI Aarohan — my design",
    category: "DESIGN / AI AAROHAN",
    description: "A visual concept connecting AI, community health and a healthier tomorrow.",
    image: "/images/ai-aarohan-design.jpeg",
    alt: "AI Aarohan design featuring Paderu and a healthier tomorrow",
    featured: true,
  },
  {
    title: "ITDA Paderu",
    category: "COMMUNITY / ITDA",
    description: "The Integrated Tribal Development Agency emblem from Paderu.",
    image: "/images/itda-paderu-logo.jpeg",
    alt: "ITDA Paderu emblem displayed at a community event",
    portrait: true,
    fit: "contain",
  },
  {
    title: "Aarogya Drishti recognition",
    category: "TEAM / HACKATHON 2026",
    description: "A team moment from the Aarogya Drishti hackathon.",
    image: "/images/aarogya-drishti-recognition.jpeg",
    alt: "Aarogya Drishti team celebrating recognition at the event",
  },
  {
    title: "Aarogya Drishti prize cheque",
    category: "MILESTONE / AWARD",
    description: "A proud milestone from the project; account and cheque identifiers are redacted.",
    image: "/images/aarogya-prize-cheque-redacted.jpg",
    alt: "Aarogya Drishti prize cheque with bank details and cheque identifiers redacted",
    fit: "contain",
  },
  {
    title: "AI Aarohan top performers",
    category: "AI AAROHAN / SEPTEMBER",
    description: "A feature celebrating the fellowship's top performers and learning community.",
    image: "/images/ai-aarohan-top-performers.jpeg",
    alt: "AI Aarohan Fellowship 2026 top performers feature",
    featured: true,
    portrait: true,
    fit: "contain",
  },
  {
    title: "A moment of recognition",
    category: "FYNITY INNOVATIONS",
    description: "A certificate presentation during my learning journey with Fynity Innovations.",
    image: "/images/fynity-excellence-presentation.jpeg",
    alt: "Tejesh receiving a Certificate of Excellence at Fynity Innovations",
  },
];

const crayonColors = ["#ff5d73", "#ffcb55", "#4fc3e8", "#66cf9e", "#a58bff", "#ff8c56"];
const mogguPositions = [90, 235, 380, 525, 670, 815];

function MogguVine({ side }) {
  return (
    <svg
      className={`moggu-vine moggu-vine-${side}`}
      viewBox="0 0 64 900"
      preserveAspectRatio="none"
    >
      <path className="moggu-stem" d="M32 -20 C8 80 54 150 32 240 S8 400 32 480 S56 640 32 720 S8 850 32 920" />
      {mogguPositions.map((y, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        const budX = 32 + direction * 24;
        return (
          <g className="moggu-sprig" key={y}>
            <path
              className="moggu-branch"
              d={`M32 ${y} Q${32 + direction * 15} ${y - 8} ${budX} ${y - 24}`}
            />
            <g transform={`translate(${budX} ${y - 26}) rotate(${direction * 20})`}>
              <path className="moggu-bud" d="M0 10 C-13 3 -8 -12 0 -21 C8 -12 13 3 0 10Z" />
              <path className="moggu-leaf" d="M-1 5 C-14 -1 -21 4 -24 12 C-14 14 -6 11 -1 5Z" />
              <path className="moggu-leaf" d="M1 5 C14 -1 21 4 24 12 C14 14 6 11 1 5Z" />
              <circle className="moggu-bud-tip" cx="0" cy="-13" r="2" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export default function App() {
  const [hasLaunched, setHasLaunched] = useState(false);
  const [curtainDone, setCurtainDone] = useState(false);
  const [crayonBursts, setCrayonBursts] = useState([]);
  const crayonBurstId = useRef(0);
  const backgroundMusicRef = useRef(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState("");
  const [contactStatus, setContactStatus] = useState("idle");
  const [contactMessage, setContactMessage] = useState("");

  async function toggleBackgroundMusic() {
    const audio = backgroundMusicRef.current;
    if (!audio) {
      console.error("Background music player is unavailable.");
      setMusicError("The music player is unavailable.");
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setMusicError("");
      } catch (error) {
        console.error("Background music could not start:", error);
        setMusicError("Music could not start. Press play to try again.");
      }
    } else {
      audio.pause();
    }
  }

  function handleBackgroundMusicError(event) {
    console.error("Background music failed to load:", event.currentTarget.error);
    setMusicPlaying(false);
    setMusicError("Tejesh's song could not be loaded.");
  }

  function handleCrayonClick(event) {
    if (!(event.target instanceof Element)) {
      return;
    }

    const control = event.target.closest("button, a");
    if (!control) {
      return;
    }

    const rect = control.getBoundingClientRect();
    const burst = {
      id: ++crayonBurstId.current,
      x: event.clientX || rect.left + rect.width / 2,
      y: event.clientY || rect.top + rect.height / 2,
    };

    setCrayonBursts((current) => [...current.slice(-2), burst]);
    window.setTimeout(() => {
      setCrayonBursts((current) => current.filter((item) => item.id !== burst.id));
    }, 1400);
  }

  async function handleContactSubmit(event) {
    event.preventDefault();
    setContactStatus("sending");
    setContactMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your message.");
      }

      form.reset();
      setContactStatus("success");
      setContactMessage("Thanks for reaching out. Your message has been received.");
    } catch (error) {
      setContactStatus("error");
      setContactMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your message. Please try again.",
      );
    }
  }

  return (
    <main
      className={`portfolio${hasLaunched ? " portfolio-open" : " portfolio-launching"}`}
      onClick={handleCrayonClick}
    >
      <Atmosphere />
      <audio
        ref={backgroundMusicRef}
        src="/audio/tejesh-song.mpeg"
        preload="none"
        loop
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => {
          setMusicPlaying(true);
          setMusicError("");
        }}
        onPause={() => setMusicPlaying(false)}
        onError={handleBackgroundMusicError}
      />
      <div className="background-music-control" role="group" aria-label="Portfolio background music controls">
        <button
          type="button"
          className="background-music-toggle"
          aria-pressed={musicPlaying}
          aria-label={musicPlaying ? "Pause background music" : "Play background music"}
          onClick={toggleBackgroundMusic}
        >
          {musicPlaying ? <Pause size={17} /> : <Play size={17} />}
          <span>{musicPlaying ? "Pause music" : "Play music"}</span>
        </button>
        <span className="background-music-track">TEJESH'S SONG</span>
        {musicError && <span className="background-music-error" role="status">{musicError}</span>}
      </div>
      {hasLaunched && (
        <div className="moggu-sides" aria-hidden="true">
          <MogguVine side="left" />
          <MogguVine side="right" />
        </div>
      )}
      <div className="crayon-bursts" aria-hidden="true">
        {crayonBursts.map((burst) => (
          <div
            className="crayon-burst"
            key={burst.id}
            style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
          >
            {crayonColors.map((color, index) => (
              <span
                className="falling-crayon"
                key={color}
                style={{
                  "--crayon-color": color,
                  "--crayon-drift": `${(index - 2.5) * 22}px`,
                  "--crayon-delay": `${index * 35}ms`,
                  left: `${(index - 2.5) * 8}px`,
                }}
              />
            ))}
          </div>
        ))}
      </div>

      {!hasLaunched && (
        <motion.div
          className="launch-screen"
          role="dialog"
          aria-modal="true"
          aria-labelledby="launch-title"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: "easeInOut" }}
        >
          <div className="launch-backdrop" aria-hidden="true">
            <img src="/images/asr-district-gemini.jpg" alt="" />
          </div>
          <div className="launch-flower-field" aria-hidden="true">
            {[7, 18, 30, 43, 56, 68, 80, 92].map((left, index) => (
              <span
                className="launch-flower"
                key={left}
                style={{
                  left: `${left}%`,
                  animationDelay: `${index * -1.15}s`,
                  animationDuration: `${8 + (index % 4)}s`,
                }}
              >
                ✿
              </span>
            ))}
          </div>
          <div className="launch-content">
            <p className="launch-greeting" lang="te">జోరా · నమస్కారం</p>
            <span className="launch-eyebrow">ALLURI SITA RAMA RAJU DISTRICT · ITDA PADERU</span>
            <p className="launch-intro">A JOURNEY OF LEARNING, SERVICE & POSSIBILITY</p>
            <h1 id="launch-title">TEJESH<span>.</span></h1>
            <h2>Rooted in the hills.<br />Building a future of service.</h2>
            <p className="launch-description">
              Technology, public service and a dream to create more
              opportunities for my tribal community.
            </p>
            <button
              className="launch-button"
              type="button"
              onClick={() => {
                setCurtainDone(false);
                setHasLaunched(true);
              }}
            >
              Launch Portfolio <ArrowUpRight size={19} />
            </button>
            <span className="launch-signoff">MADE WITH PURPOSE · FROM ASR DISTRICT</span>
          </div>
          <div className="launch-portrait" aria-hidden="true">
            <img src="/images/tejesh-hills-hand-neck.jpeg" alt="" />
            <span>MY HOME · MY INSPIRATION</span>
          </div>
          <div className="launch-mascot" aria-hidden="true">
            <span className="mascot-wave-arm"><i /></span>
            <span className="mascot-head">
              <span className="mascot-hair" />
              <i /><i />
            </span>
            <span className="mascot-body"><i>✦</i></span>
            <span className="mascot-leg mascot-leg-left" />
            <span className="mascot-leg mascot-leg-right" />
          </div>
        </motion.div>
      )}

      {hasLaunched && !curtainDone && (
        <div className="curtain-transition" aria-hidden="true">
          <div className="curtain-panel curtain-panel-left" />
          <div
            className="curtain-panel curtain-panel-right"
            onAnimationEnd={() => setCurtainDone(true)}
          />
        </div>
      )}

      <div className={`site-content${hasLaunched ? " site-content-open" : ""}`} inert={!hasLaunched}>
      <nav className="navbar">
        <a className="logo" href="#home">
          T<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#highlights">Highlights</a>
          <a href="#websites">Websites</a>
          <a href="#creative">Creative Side</a>
          <a href="#vlogs">Vlogs</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-contact" href="#contact">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      <div className="upcoming-strip" aria-label="Upcoming website">
        <div className="upcoming-track">
          <div className="upcoming-group">
            <a
              className="upcoming-link"
              href="https://www.instagram.com/charisma_2618/reel/DgiUL0mSsG9/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="upcoming-label">COMING SOON</span>
              <strong>Mana Ooru · Salugu Velugu</strong>
              <span>Gram Panchayat e-Governance for tribal communities</span>
              <ArrowUpRight size={16} />
            </a>
            <span className="upcoming-divider" aria-hidden="true">✦</span>
            <span className="upcoming-note">DIGITAL ACCESS, ROOTED IN COMMUNITY</span>
          </div>
          <div className="upcoming-group" aria-hidden="true">
            <span className="upcoming-link">
              <span className="upcoming-label">COMING SOON</span>
              <strong>Mana Ooru · Salugu Velugu</strong>
              <span>Gram Panchayat e-Governance for tribal communities</span>
              <ArrowUpRight size={16} />
            </span>
            <span className="upcoming-divider">✦</span>
            <span className="upcoming-note">DIGITAL ACCESS, ROOTED IN COMMUNITY</span>
          </div>
        </div>
      </div>

      <section className="hero" id="home">
        <div className="hero-landscape" aria-hidden="true">
          <img src="/images/asr-district-gemini.jpg" alt="" fetchPriority="high" />
        </div>
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="availability">
            <span className="status-dot" />
            BUILDING THE FUTURE WITH TECHNOLOGY
          </div>

          <p className="hero-intro">HELLO, WORLD. I'M</p>

          <h1>
            TEJESH<span>.</span>
          </h1>

          <h2>
            Beyond Code.
            <br />
            <span>Beyond Limits.</span>
          </h2>

          <p className="hero-description">
            Aspiring Full-Stack Developer and AI/ML learner.
            Building meaningful digital experiences through
            creativity, technology and innovation.
          </p>

          <div className="hero-identity" aria-label="My interests and goals">
            <span>IAS · UPSC SOCIOLOGY</span>
            <span>SPACE LOVER · INSPIRED BY KALPANA CHAWLA</span>
            <span>FOOTBALL LOVER</span>
            <span>TRIBAL WELFARE</span>
          </div>

          <div className="hero-actions">
            <a href="#about" className="primary-btn">
              Explore My Story <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
            <a href="/documents/tejesh-resume.pdf" className="secondary-btn" download>
              Download Resume <ArrowUpRight size={17} />
            </a>
          </div>
        <div className="social-links">
  <a
    href="https://github.com/Rupatejesh"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
  >
    GitHub ↗
  </a>

  <a
    href="https://www.linkedin.com/in/tejesh-d-971055434/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    LinkedIn ↗
  </a>
  <a
    href="https://www.instagram.com/charisma_2618/"
    target="_blank"
    rel="noreferrer"
    aria-label="Instagram"
  >
    Instagram ↗
  </a>

  <span className="social-caption">
    CONNECT WITH ME
  </span>
</div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="hero-scene">
            <div className="hero-scene-orbit" aria-hidden="true" />
            <div className="hero-energy-slash" aria-hidden="true" />
            <div className="hero-person-card">
              <img
                src="/images/tejesh-hills-hand-neck.jpeg"
                alt="Tejesh smiling in the hills of the ASR District"
                fetchPriority="high"
              />
              <div className="hero-person-caption">
                <span className="status-dot" />
                <span>ROOTED IN ASR DISTRICT</span>
              </div>
            </div>
            <div className="hero-place-label">
              <span>HILLS · HERITAGE · HOME</span>
              <strong>ITDA PADERU</strong>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="section-heading">
          <span className="section-tag">01 — GET TO KNOW ME</span>
          <h2>More Than Just <span>Code.</span></h2>
          <p>A journey driven by curiosity, creativity and purpose.</p>
        </div>

        <div className="about-grid">
          <div className="about-photo about-photo-family">
            <div className="photo-frame">
              <img
                src="/images/tejesh-and-mother.jpeg"
                alt="Tejesh smiling beside his mother"
                loading="lazy"
              />
            </div>
            <blockquote className="mother-photo-quote">
              <p>
                “If you see the wrong path, turn away. If your thoughts wander,
                pause—and always remember your promise to me.”
              </p>
              <cite>A lesson from my mother</cite>
            </blockquote>
            <div className="photo-caption">
              <span className="status-dot" />
              MY BIGGEST SOURCE OF STRENGTH
            </div>
          </div>

          <div className="about-content">
            <p className="about-greeting">HELLO AGAIN 👋</p>

            <h3>
              I'm Tejesh. I want to serve my community and use technology
              to make a positive difference.
            </h3>

            <p>
              My long-term dream is to become an IAS officer and support
              the welfare of tribal people in Alluri Sita Rama Raju
              District. I am preparing for the UPSC Civil Services
              Examination, with Sociology as my optional subject.
            </p>

            <p>
              I keep learning new skills alongside my UPSC preparation.
              I wrote the entrance exam for AI Aarohan at ITDA Paderu,
              a program that helps tribal learners explore Artificial
              Intelligence. I am now pursuing the program and learning
              about AI and Machine Learning.
            </p>

            <p>
              I am also growing my skills in full-stack web development.
              I want to build clear, useful digital experiences that
              help people find information, services and opportunities.
              This goal inspires projects such as Adivasi Chronicles and
              Aarogya Drishti.
            </p>

            <p>
              Outside technology, I enjoy dancing to movie songs and
              performing Dhimsa, our tribal traditional dance. I love
              playing football, and I dream of becoming an archery player.
            </p>

            <p className="about-gratitude">
              I created this portfolio after joining AI Aarohan. I am
              grateful to Fynity Innovations, ITDA Paderu, YTC Chintapalli
              and AI Aarohan for their support and for giving me the chance
              to keep learning.
            </p>

            <div className="about-details">
              <div>
                <span>FUTURE GOAL</span>
                <strong>IAS aspirant</strong>
              </div>
              <div>
                <span>UPSC OPTIONAL</span>
                <strong>Sociology</strong>
              </div>
              <div>
                <span>CURRENT LEARNING</span>
                <strong>AI Aarohan · ITDA Paderu</strong>
              </div>
              <div>
                <span>HOME</span>
                <strong>Alluri Sita Rama Raju District</strong>
              </div>
            </div>

            <a
              href="https://github.com/Rupatejesh"
              target="_blank"
              rel="noreferrer"
              className="primary-btn about-btn"
            >
              Explore My GitHub <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills-section" id="skills">
        <div className="section-heading">
          <span className="section-tag">02 — MY TECH STACK</span>
          <h2>Tools That Bring <span>Ideas to Life.</span></h2>
          <p>Four areas I am learning and growing in, one project at a time.</p>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <div className="skill-card-icon">
              <Layers3 size={28} />
            </div>
            <h3>MERN Stack</h3>
            <p>Learning to build full-stack applications from the interface to the database.</p>
            <div className="skill-tags">
              <span>MongoDB</span>
              <span>Express.js</span>
              <span>React.js</span>
              <span>Node.js</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-icon">
              <Sparkles size={28} />
            </div>
            <h3>UI/UX Designer</h3>
            <p>Exploring simple, welcoming layouts that make websites easy to use.</p>
            <div className="skill-tags">
              <span>Visual hierarchy</span>
              <span>Responsive layouts</span>
              <span>Accessibility</span>
              <span>Design systems</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-icon">
              <Code size={28} />
            </div>
            <h3>Web Developer</h3>
            <p>Building useful websites that bring design, content and technology together.</p>
            <div className="skill-tags">
              <span>HTML5</span>
              <span>CSS3</span>
              <span>JavaScript</span>
              <span>Git & GitHub</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-icon">
              <Sparkles size={28} />
            </div>
            <h3>Frontend Developer</h3>
            <p>Creating responsive, interactive pages with care for every detail.</p>
            <div className="skill-tags">
              <span>React.js</span>
              <span>Vite</span>
              <span>Framer Motion</span>
              <span>Git</span>
              <span>Accessibility</span>
            </div>
          </div>
        </div>

        <div className="skills-note">
          <Sparkles size={18} />
          <p>
            Always learning. Always experimenting.
            Every new skill is another step forward.
          </p>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects-section" id="projects">
        <div className="section-heading">
          <span className="section-tag">03 — SELECTED WORK</span>
          <h2>Ideas Into <span>Reality.</span></h2>
          <p>Projects driven by curiosity, innovation and real-world impact.</p>
        </div>

        <div className="projects-grid">

          {/* PROJECT 1 */}
          <article className="project-card">
            <div className="project-number">01 / WEB DEVELOPMENT</div>
            <div className="project-art adivasi-art">
              <span className="project-symbol">◈</span>
              <span className="project-art-title">ADIVASI<br />CHRONICLES</span>
              <span className="project-art-caption">CULTURE · HERITAGE · IDENTITY</span>
            </div>
            <div className="project-info">
              <span className="project-status">PERSONAL PROJECT</span>
              <h3>Adivasi Chronicles</h3>
              <p>
                A digital platform celebrating tribal culture, heritage,
                tourism and constitutional awareness in the
                Alluri Sitarama Raju region.
              </p>
              <div className="project-tech">
                <span>React</span>
                <span>Node.js</span>
                <span>Express</span>
                <span>MongoDB</span>
              </div>
              <a
                href="https://github.com/Rupatejesh/Adivasi-Chronicles"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Repository <ArrowUpRight size={17} />
              </a>
            </div>
          </article>

          {/* PROJECT 2 */}
          <article className="project-card">
            <div className="project-number">02 / HEALTH TECHNOLOGY</div>
            <div className="project-art aarogya-art">
              <span className="project-symbol">✚</span>
              <span className="project-art-title">AAROGYA<br />DRISHTI</span>
              <span className="project-art-caption">AI · HEALTHCARE · ACCESS</span>
            </div>
            <div className="project-info">
              <span className="project-status">HACKATHON PROJECT</span>
              <h3>Aarogya Drishti</h3>
              <p>
                A tribal healthcare technology initiative designed
                to support community health workers, screening,
                referrals and access to healthcare services.
              </p>
              <div className="project-tech">
                <span>React</span>
                <span>Node.js</span>
                <span>Express</span>
                <span>MongoDB</span>
              </div>
              <a
                href="https://github.com/Rupatejesh/aarogya-drishti"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Repository <ArrowUpRight size={17} />
              </a>
            </div>
          </article>

          {/* PROJECT 3 */}
          <article className="project-card">
            <div className="project-number">03 / SAAS DEVELOPMENT</div>
            <div className="project-art saas-art">
              <span className="project-symbol">◉</span>
              <span className="project-art-title">SPEND<br />OPTIMIZER</span>
              <span className="project-art-caption">SMARTER · SUBSCRIPTIONS</span>
            </div>
            <div className="project-info">
              <span className="project-status">IN DEVELOPMENT</span>
              <h3>Subscription SaaS Spend Optimizer</h3>
              <p>
                A software project focused on helping users
                understand and optimize their recurring
                subscription spending.
              </p>
              <div className="project-tech">
                <span>React</span>
                <span>Node.js</span>
                <span>Express</span>
                <span>MongoDB</span>
              </div>
              <a
                href="https://github.com/Rupatejesh/subscription-saas-spend-optimizer"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Repository <ArrowUpRight size={17} />
              </a>
            </div>
          </article>

          {/* PROJECT 4 */}
          <article className="project-card">
            <div className="project-number">04 / AI APPLICATION</div>
            <div className="project-art interview-art">
              <span className="project-symbol">✧</span>
              <span className="project-art-title">AI MOCK<br />INTERVIEW</span>
              <span className="project-art-caption">LEARN · PRACTICE · IMPROVE</span>
            </div>
            <div className="project-info">
              <span className="project-status">CONTRIBUTOR</span>
              <h3>AI Mock Interview</h3>
              <p>
                A collaborative project exploring AI-assisted
                mock interview experiences. My contribution
                focuses on backend development.
              </p>
              <div className="project-tech">
                <span>Backend</span>
                <span>Node.js</span>
                <span>REST APIs</span>
                <span>GitHub</span>
              </div>
              <a
                href="https://github.com/nagesh855/Mock-interview"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Repository <ArrowUpRight size={17} />
              </a>
            </div>
          </article>

        </div>

        <div className="all-projects">
          <p>More ideas. More experiments. More possibilities.</p>
          <a
            href="https://github.com/Rupatejesh"
            target="_blank"
            rel="noreferrer"
            className="primary-btn"
          >
            Explore All GitHub Projects <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
            {/* ACHIEVEMENTS SECTION */}
      <section className="achievements-section" id="achievements">
        <div className="section-heading">
          <span className="section-tag">04 — MILESTONES</span>
          <h2>Learning. Growing. <span>Achieving.</span></h2>
          <p>
            Every milestone is a reminder that progress comes
            from curiosity, consistency and courage.
          </p>
        </div>

        <div className="achievements-grid">

          <article className="achievement-card">
            <div className="achievement-icon">🎯</div>
            <span className="achievement-year">2026</span>
            <h3>VBYLD Quiz</h3>
            <p>
              Achieved 18 out of 20 marks, scoring 90% in the
              Viksit Bharat Young Leaders Dialogue quiz.
            </p>
            <span className="achievement-type">90% SCORE</span>
            <a
              className="achievement-proof"
              href="/images/mybharat-quiz-certificate.jpeg"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="/images/mybharat-quiz-certificate.jpeg"
                alt="MY Bharat Viksit Bharat Young Leaders Dialogue quiz certificate"
                loading="lazy"
              />
              <span>MY BHARAT QUIZ CERTIFICATE ↗</span>
            </a>
          </article>

          <article className="achievement-card">
            <div className="achievement-icon">🤖</div>
            <span className="achievement-year">2026</span>
            <h3>AI Aarohan Fellowship</h3>
            <p>
              Selected for AI and Machine Learning training
              through the ITDA Paderu initiative.
            </p>
            <span className="achievement-type">AI & ML TRAINING</span>
          </article>

          <article className="achievement-card">
            <div className="achievement-icon">📜</div>
            <span className="achievement-year">COMPLETED</span>
            <h3>Infosys Certification</h3>
            <p>
              Completed an Infosys certificate course as part
              of my continuous learning journey.
            </p>
            <span className="achievement-type">CERTIFICATION</span>
            <div className="achievement-downloads">
              <a href="/documents/infosys-mongodb-certificate.pdf" download>
                MongoDB certificate <ArrowUpRight size={14} />
              </a>
              <a href="/documents/infosys-nodejs-certificate.pdf" download>
                Node.js certificate <ArrowUpRight size={14} />
              </a>
            </div>
          </article>

          <article className="achievement-card">
            <div className="achievement-icon">🌿</div>
            <span className="achievement-year">2026</span>
            <h3>Aarogya Drishti Hackathon</h3>
            <p>
              Recognized for the project at the Aarogya Drishti Hackathon
              grand finale by ITDA Paderu.
            </p>
            <span className="achievement-type">CERTIFICATE OF MERIT</span>
            <a
              className="achievement-proof"
              href="/images/itda-merit-certificate.jpg"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="/images/itda-merit-certificate.jpg"
                alt="Aarogya Drishti Hackathon Certificate of Merit from ITDA Paderu"
                loading="lazy"
              />
              <span>VIEW CERTIFICATE ↗</span>
            </a>
          </article>

          <article className="achievement-card">
            <div className="achievement-icon">✨</div>
            <span className="achievement-year">SEPTEMBER</span>
            <h3>Fynity Excellence</h3>
            <p>
              Recognized as a top performer in the MERN Stack Development
              Program by Fynity Innovations.
            </p>
            <span className="achievement-type">CERTIFICATE OF EXCELLENCE</span>
            <a
              className="achievement-proof"
              href="/images/fynity-excellence-september.jpeg"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="/images/fynity-excellence-september.jpeg"
                alt="September Certificate of Excellence from Fynity Innovations"
                loading="lazy"
              />
              <span>VIEW CERTIFICATE ↗</span>
            </a>
          </article>

        </div>
      </section>

      <section className="highlights-section" id="highlights">
        <div className="section-heading">
          <span className="section-tag">05 — RECOGNITION & STORIES</span>
          <h2>Moments That <span>Matter.</span></h2>
          <p>
            A few people, projects and milestones that keep me moving forward.
          </p>
        </div>

        <div className="highlights-grid">
          {recognitionHighlights.map((highlight) => (
            <article
              className={`highlight-card${highlight.featured ? " highlight-card-featured" : ""}${highlight.portrait ? " highlight-card-portrait" : ""}`}
              key={highlight.title}
            >
              <a
                className={`highlight-image-link${highlight.fit === "contain" ? " highlight-image-contain" : ""}`}
                href={highlight.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open full image: ${highlight.title}`}
              >
                <img
                  src={highlight.image}
                  alt={highlight.alt}
                  loading="lazy"
                />
                <span aria-hidden="true">↗</span>
              </a>
              <div className="highlight-copy">
                <span className="highlight-category">{highlight.category}</span>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </div>
            </article>
          ))}
          <article className="highlight-card highlight-quick-card">
            <div className="quick-card-art quick-card-profile">
              <span>GOVERNMENT OF INDIA</span>
              <strong>MY BHARAT<br />YOUTH PROFILE</strong>
              <i>YOUNG LEADER · ASR DISTRICT</i>
            </div>
            <div className="highlight-copy">
              <span className="highlight-category">MY BHARAT / YOUTH PROFILE</span>
              <h3>My Bharat Profile</h3>
              <p>Visit my official youth profile and see my participation in the Viksit Bharat journey.</p>
              <a
                className="highlight-action"
                href="https://mybharat.gov.in/ypp/youth-public-profile/details/duppa04213"
                target="_blank"
                rel="noreferrer"
              >
                Open my profile <ArrowUpRight size={16} />
              </a>
            </div>
          </article>

          <article className="highlight-card highlight-quick-card">
            <div className="quick-card-art quick-card-certificate">
              <span>MY BHARAT</span>
              <strong>REGISTRATION<br />CERTIFICATE</strong>
              <i>VIKSIT BHARAT · YOUTH PARTICIPATION</i>
            </div>
            <div className="highlight-copy">
              <span className="highlight-category">MY BHARAT / CERTIFICATE</span>
              <h3>Registration Certificate</h3>
              <p>My certificate for registering on My Bharat and taking the Viksit Bharat pledge.</p>
              <a
                className="highlight-action"
                href="/documents/mybharat-registration-certificate.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View certificate <ArrowUpRight size={16} />
              </a>
              <a
                className="highlight-download"
                href="/documents/mybharat-registration-certificate.pdf"
                download
              >
                Download PDF
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="websites-section" id="websites">
        <div className="section-heading">
          <span className="section-tag">06 — DIGITAL PLACES</span>
          <h2>Websites Built for <span>Community.</span></h2>
          <p>
            Two visual snapshots of digital work focused on the Alluri Sitarama Raju region.
          </p>
        </div>

        <article className="coming-trailer">
          <div className="coming-trailer-copy">
            <span className="highlight-category">COMING SOON · PROJECT TRAILER</span>
            <h3>Mana Ooru · Salugu Velugu</h3>
            <p>
              A village e-governance idea to help tribal communities find
              local services and information. Watch the public trailer.
            </p>
            <a
              className="creative-card-link"
              href="https://www.instagram.com/charisma_2618/reel/DgiUL0mSsG9/"
              target="_blank"
              rel="noreferrer"
            >
              Open trailer on Instagram <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="coming-trailer-frame">
            <iframe
              src="https://www.instagram.com/reel/DgiUL0mSsG9/embed"
              title="Mana Ooru Salugu Velugu project trailer"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </article>

        <div className="website-grid">
          <article className="website-card">
            <a
              className="website-image-link"
              href="/images/alluri-sitarama-raju-forever.jpeg"
              target="_blank"
              rel="noreferrer"
              aria-label="Open the Alluri Sita Rama Raju Forever website preview"
            >
              <img
                src="/images/alluri-sitarama-raju-forever.jpeg"
                alt="Website preview of Alluri Sita Rama Raju Forever"
                loading="lazy"
              />
              <span>OPEN PREVIEW ↗</span>
            </a>
            <div className="website-copy">
              <span className="highlight-category">HERITAGE / COMMUNITY</span>
              <h3>Alluri Sita Rama Raju Forever</h3>
              <p>A community-focused digital experience for local stories, culture and opportunity.</p>
            </div>
          </article>

          <article className="website-card">
            <a
              className="website-image-link"
              href="/images/asr-geo.jpeg"
              target="_blank"
              rel="noreferrer"
              aria-label="Open the ASR Geo website preview"
            >
              <img
                src="/images/asr-geo.jpeg"
                alt="Website preview of ASR Geo, a geography experience for Alluri Sita Rama Raju District"
                loading="lazy"
              />
              <span>OPEN PREVIEW ↗</span>
            </a>
            <div className="website-copy">
              <span className="highlight-category">GEOGRAPHY / ASR DISTRICT</span>
              <h3>ASR Geo</h3>
              <p>A visual geography concept celebrating the landscapes and communities of the district.</p>
            </div>
          </article>
        </div>
      </section>

      {/* CREATIVE SIDE SECTION */}
      <section className="creative-section" id="creative">
        <div className="section-heading">
          <span className="section-tag">07 — BEYOND TECHNOLOGY</span>
          <h2>My Creative <span>Side.</span></h2>
          <p>
            Different passions. One curious mind.
            Life is about creating, exploring and expressing.
          </p>
        </div>

        <div className="creative-grid">
          <article className="creative-card">
            <span className="creative-icon">💃</span>
            <h3>Dance & Performance</h3>
            <p>Expressing energy, rhythm and creativity through movement.</p>
            <a
              className="creative-card-link"
              href="https://www.instagram.com/charisma_2618/reel/DdPBfCkJTxC/"
              target="_blank"
              rel="noreferrer"
            >
              Watch dance reel <ArrowUpRight size={15} />
            </a>
          </article>

          <article className="creative-card">
            <span className="creative-icon">🎵</span>
            <h3>Music & Creativity</h3>
            <p>Listen to a song from my own creative journey.</p>
            <button
              type="button"
              className="creative-card-link music-card-toggle"
              aria-pressed={musicPlaying}
              onClick={toggleBackgroundMusic}
            >
              {musicPlaying ? "Pause my song" : "Play my song"}
              {musicPlaying ? <Pause size={15} /> : <Play size={15} />}
            </button>
          </article>

          <article className="creative-card">
            <span className="creative-icon">🏔️</span>
            <h3>Trekking & Exploration</h3>
            <p>Discovering nature, hills and the beauty of my surroundings.</p>
          </article>

          <article className="creative-card">
            <span className="creative-icon">🎥</span>
            <h3>Vlogging & Storytelling</h3>
            <p>Capturing experiences and sharing stories through videos.</p>
            <a
              className="creative-card-link"
              href="https://www.instagram.com/charisma_2618/reel/DgIyeuTpd3m/"
              target="_blank"
              rel="noreferrer"
            >
              Watch vlog reel <ArrowUpRight size={15} />
            </a>
          </article>

          <article className="creative-card">
            <span className="creative-icon">⚽</span>
            <h3>Football</h3>
            <p>Building teamwork, discipline and determination through sport.</p>
          </article>

          <article className="creative-card">
            <span className="creative-icon">🏹</span>
            <h3>Archery</h3>
            <p>Practising patience, concentration and precision.</p>
          </article>
        </div>
      </section>

      <section className="vlog-section" id="vlogs">
        <div className="section-heading">
          <span className="section-tag">08 — STORIES IN MOTION</span>
          <h2>A Little More <span>Personal.</span></h2>
          <p>A vlog from my camera roll—press play to watch.</p>
        </div>
        <div className="vlog-player">
          <video
            controls
            preload="metadata"
            playsInline
            aria-label="Tejesh's vlog video"
          >
            <source src="/videos/tejesh-vlog-nov-2026.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          <div className="vlog-caption">
            <span className="highlight-category">VLOG / NOVEMBER 2026</span>
            <p>Tejesh D — a video from November 26, 2026.</p>
            <a
              className="creative-card-link"
              href="https://www.instagram.com/charisma_2618/reel/DgIyeuTpd3m/"
              target="_blank"
              rel="noreferrer"
            >
              Watch my Instagram vlog <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="resources-section" id="resources">
        <div className="section-heading">
          <span className="section-tag">09 — DOCUMENTS</span>
          <h2>Credentials & <span>Downloads.</span></h2>
          <p>Resume and certificates are available as PDF downloads.</p>
        </div>
        <div className="resource-grid">
          <article className="resource-card">
            <span className="resource-type">PDF / RESUME</span>
            <h3>Tejesh Resume</h3>
            <p>My current resume and experience.</p>
            <a href="/documents/tejesh-resume.pdf" download>
              Download resume <ArrowUpRight size={17} />
            </a>
          </article>
          <article className="resource-card">
            <span className="resource-type">PDF / CERTIFICATE</span>
            <h3>MongoDB Certificate</h3>
            <p>Infosys MongoDB course certificate.</p>
            <a href="/documents/infosys-mongodb-certificate.pdf" download>
              Download certificate <ArrowUpRight size={17} />
            </a>
          </article>
          <article className="resource-card">
            <span className="resource-type">PDF / CERTIFICATE</span>
            <h3>Node.js Certificate</h3>
            <p>Infosys Node.js course certificate.</p>
            <a href="/documents/infosys-nodejs-certificate.pdf" download>
              Download certificate <ArrowUpRight size={17} />
            </a>
          </article>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="section-heading">
          <span className="section-tag">10 — LET'S CONNECT</span>
          <h2>Have an Idea? <span>Let's Talk.</span></h2>
          <p>
            Have a project, opportunity or just want to connect?
            My inbox is always open.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's create something meaningful.</h3>
            <p>
              I'm always interested in learning, collaborating
              and exploring opportunities that make a difference.
            </p>

            <a href="mailto:tejeshd97@gmail.com" className="contact-item">
              <span>✉</span>
              <div>
                <small>EMAIL ME</small>
                <strong>tejeshd97@gmail.com</strong>
              </div>
            </a>

            <a
              href="https://www.instagram.com/charisma_2618/"
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <span>◎</span>
              <div>
                <small>INSTAGRAM</small>
                <strong>@charisma_2618</strong>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/tejesh-d-971055434/"
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <span>in</span>
              <div>
                <small>LINKEDIN</small>
                <strong>Connect professionally</strong>
              </div>
            </a>

            <a
              href="https://github.com/Rupatejesh"
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <span>⌘</span>
              <div>
                <small>GITHUB</small>
                <strong>Explore my repositories</strong>
              </div>
            </a>
          </div>

          <div className="contact-message">
            <span className="section-tag">OPEN TO OPPORTUNITIES</span>
            <h3>Let's build the future together.</h3>
            <p>
              Technology becomes powerful when it creates
              opportunities and meaningful change.
            </p>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  maxLength="100"
                  required
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength="254"
                  required
                />
              </label>
              <label>
                Message
                <textarea name="message" rows="4" maxLength="5000" required />
              </label>
              <label className="contact-form-trap" aria-hidden="true">
                Website
                <input name="website" tabIndex="-1" autoComplete="off" />
              </label>
              <button
                className="primary-btn"
                type="submit"
                disabled={contactStatus === "sending"}
              >
                {contactStatus === "sending" ? "Sending..." : "Send Message"}
                {contactStatus !== "sending" && <ArrowUpRight size={18} />}
              </button>
              <p
                className={`contact-form-status ${contactStatus}`}
                aria-live="polite"
                role={contactStatus === "error" ? "alert" : "status"}
              >
                {contactMessage}
              </p>
            </form>
          </div>
        </div>
      </section>
      
      <footer className="premium-footer">
        <div className="footer-pattern" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo" aria-label="Tejesh, back to home">
              T<span>.</span>
            </a>
            <p>INDEPENDENT DEVELOPER<br />EST. 2026</p>
          </div>

          <div className="footer-manifesto">
            <span className="footer-eyebrow">GOOD IDEAS DESERVE GOOD BUILDERS</span>
            <h2>Let&apos;s make something <em>meaningful.</em></h2>
            <a className="footer-cta" href="mailto:tejeshd97@gmail.com?subject=Let's%20Build%20Something">
              Start a conversation <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="footer-directory">
          <p className="footer-note">Built with curiosity. Rooted in craft.</p>
          <div className="footer-columns">
            <div className="footer-links">
              <h3>EXPLORE</h3>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#achievements">Achievements</a>
              <a href="#highlights">Highlights</a>
              <a href="#websites">Websites</a>
              <a href="#creative">Creative side</a>
              <a href="#vlogs">Vlogs</a>
              <a href="#resources">Downloads</a>
            </div>

            <div className="footer-social">
              <h3>FIND ME ELSEWHERE</h3>
              <a href="mailto:tejeshd97@gmail.com">Email <ArrowUpRight size={14} /></a>
              <a href="https://github.com/Rupatejesh" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
              <a href="https://www.linkedin.com/in/tejesh-d-971055434/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
              <a href="https://www.instagram.com/charisma_2618/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 TEJESH / ALL RIGHTS RESERVED</span>
          <span className="footer-signoff">DESIGNED TO THINK BEYOND LIMITS</span>
          <a href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
      </div>
    </main>
  );
}

