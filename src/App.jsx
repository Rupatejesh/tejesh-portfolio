
import Atmosphere from "./components/3d/Atmosphere";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code,
  Layers3,
  Sparkles,
  Menu,
} from "lucide-react";
import "./App.css";

export default function App() {
  return (
    <main className="portfolio">
      <Atmosphere />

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
          <a href="#creative">Creative Side</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-contact" href="#contact">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      <section className="hero" id="home">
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

          <div className="hero-actions">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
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
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="core-glow">
            <Code size={76} strokeWidth={1} />
          </div>
          <div className="floating-icon icon-one">
            <Sparkles />
          </div>
          <div className="floating-icon icon-two">
            <Code />
          </div>
          <span className="visual-label">CREATIVE MINDSET</span>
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
          <div className="about-photo">
            <div className="photo-frame">
              <img
                src="/images/tejesh-profile.jpg"
                alt="Tejesh profile"
              />
            </div>
            <div className="photo-caption">
              <span className="status-dot" />
              THE MIND BEHIND THE CODE
            </div>
          </div>

          <div className="about-content">
            <p className="about-greeting">HELLO AGAIN 👋</p>

            <h3>
              I'm Tejesh, an aspiring developer who believes
              technology should create meaningful change.
            </h3>

            <p>
              My journey combines technology, continuous learning
              and a passion for solving real-world problems.
              I'm exploring full-stack web development and
              Artificial Intelligence to transform ideas into
              useful digital experiences.
            </p>

            <p>
              I also believe technology can help bring opportunities
              and awareness to tribal communities. This motivation
              inspires projects like Adivasi Chronicles and
              Aarogya Drishti.
            </p>

            <div className="about-details">
              <div>
                <span>EDUCATION</span>
                <strong>Bachelor of Arts</strong>
              </div>
              <div>
                <span>LEARNING</span>
                <strong>MERN Stack & AI/ML</strong>
              </div>
              <div>
                <span>TRAINING</span>
                <strong>AI Aarohan Fellowship</strong>
              </div>
              <div>
                <span>BASED IN</span>
                <strong>Andhra Pradesh, India</strong>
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
          <p>Technologies I'm learning, exploring and building with.</p>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <div className="skill-card-icon">
              <Code size={28} />
            </div>
            <h3>Frontend Development</h3>
            <p>Creating responsive and interactive user experiences.</p>
            <div className="skill-tags">
              <span>HTML5</span>
              <span>CSS3</span>
              <span>JavaScript</span>
              <span>React.js</span>
              <span>Vite</span>
              <span>Framer Motion</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-icon">
              <Code size={28} />
            </div>
            <h3>Backend Development</h3>
            <p>Learning server-side development and REST APIs.</p>
            <div className="skill-tags">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>REST APIs</span>
              <span>JWT</span>
              <span>bcrypt</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-icon">
              <Layers3 size={28} />
            </div>
            <h3>Database & Tools</h3>
            <p>Managing data and building development workflows.</p>
            <div className="skill-tags">
              <span>MongoDB</span>
              <span>Mongoose</span>
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Postman</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-icon">
              <Sparkles size={28} />
            </div>
            <h3>AI & Machine Learning</h3>
            <p>Exploring intelligent systems and practical AI applications.</p>
            <div className="skill-tags">
              <span>Python Basics</span>
              <span>NumPy</span>
              <span>Pandas</span>
              <span>Scikit-learn</span>
              <span>EDA</span>
              <span>Generative AI</span>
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
            <div className="achievement-icon">🏆</div>
            <span className="achievement-year">2026</span>
            <h3>VBYLD Essay 2027</h3>
            <p>
              Completed the MY Bharat Viksit Bharat Young Leaders
              Dialogue essay challenge on Technology, Innovation
              and Future Readiness.
            </p>
            <span className="achievement-type">ESSAY PARTICIPATION</span>
          </article>

          <article className="achievement-card">
            <div className="achievement-icon">🎯</div>
            <span className="achievement-year">2026</span>
            <h3>VBYLD Quiz</h3>
            <p>
              Achieved 18 out of 20 marks, scoring 90% in the
              Viksit Bharat Young Leaders Dialogue quiz.
            </p>
            <span className="achievement-type">90% SCORE</span>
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
          </article>

        </div>
      </section>

      {/* CREATIVE SIDE SECTION */}
      <section className="creative-section" id="creative">
        <div className="section-heading">
          <span className="section-tag">05 — BEYOND TECHNOLOGY</span>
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
          </article>

          <article className="creative-card">
            <span className="creative-icon">🎵</span>
            <h3>Music & Creativity</h3>
            <p>Exploring music and experimenting with AI-assisted song creation.</p>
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

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="section-heading">
          <span className="section-tag">06 — LET'S CONNECT</span>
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
              href="https://www.instagram.com/charisma2618_/"
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <span>◎</span>
              <div>
                <small>INSTAGRAM</small>
                <strong>@charisma2618_</strong>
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
            <a
              href="mailto:tejeshd97@gmail.com?subject=Let's%20Connect"
              className="primary-btn"
            >
              Send Me an Email ↗
            </a>
          </div>
        </div>
      </section>
      
      {/* PREMIUM FOOTER */}
      <footer className="premium-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">T.</a>
            <h3>TEJESH</h3>
            <p>Beyond Code. Beyond Limits.</p>
          </div>

          <div className="footer-links">
            <h4>EXPLORE</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#achievements">Achievements</a>
            <a href="#creative">Creative Side</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-social">
            <h4>CONNECT</h4>
            <a href="mailto:tejeshd97@gmail.com">Email ↗</a>
            <a href="https://github.com/Rupatejesh" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/tejesh-d-971055434/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://www.instagram.com/charisma2618_/" target="_blank" rel="noreferrer">Instagram ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 TEJESH. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED TO THINK BEYOND LIMITS.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}

