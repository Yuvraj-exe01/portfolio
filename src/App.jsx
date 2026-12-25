
import './App.css'

const projects = [
  {
    number: '01',
    name: 'Village Land Record Management System',
    description:
      'A web application for organizing and managing village land records with a focus on usability and controlled access.',
    tags: ['React', 'Node.js', 'Database'],
    github: 'https://github.com/Yuvraj-exe01/VLRMS',
  },
  {
    number: '02',
    name: 'Handwriting Assignment Generator',
    description:
      'A tool for turning digital assignment content into handwritten-style pages, with a focus on document generation.',
    tags: ['React', 'Node.js', 'Python'],
    github: 'https://github.com/Yuvraj-exe01',
  },
  {
    number: '03',
    name: 'More projects coming soon',
    description:
      'A space for the next project you build, experiment you run, or technical problem you solve.',
    tags: ['Learning', 'Building', 'Improving'],
    github: 'https://github.com/Yuvraj-exe01',
  },
]

const skills = [
  { category: 'Languages', items: 'Java, JavaScript' },
  { category: 'Frontend', items: 'HTML, CSS, React' },
  { category: 'Backend', items: 'Node.js, Express' },
  { category: 'Core CS', items: 'Data Structures & Algorithms, OOP' },
  { category: 'Tools', items: 'Git, GitHub, VS Code' },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function App() {
  return (
    <>
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Home">
          Yuvraj Rajoriya<span>.</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
        </nav>

        <a className="nav-contact" href="#contact">
          Let's connect <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot" />
              COMPUTER SCIENCE STUDENT
            </div>

            <h1>
              Building things
              <br />
              with <span className="accent-text">purpose.</span>
            </h1>

            <p className="hero-description">
              Hi, I'm Yuvraj — a computer science student interested in
              software development, problem-solving, and turning ideas
              into useful products.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-secondary" href="#contact">
                Get in touch
              </a>
            </div>

            <div className="hero-meta">
              <span>Currently learning and building</span>
              <span className="meta-separator">/</span>
              <a
                href="https://github.com/Yuvraj-exe01"
                target="_blank"
                rel="noreferrer"
              >
                GitHub profile ↗
              </a>
            </div>
          </div>

          <aside className="hero-card">
            <div className="card-topline">
              <span> A LITTLE ABOUT ME</span>
              <span className="card-index">01 / 04</span>
            </div>

            <div className="monogram">Y<span>.</span></div>

            <h2>Curious by nature.<br />Developer in progress.</h2>
            <p>
              I enjoy understanding how things work, learning by building,
              and improving a little with every project.
            </p>

            <div className="card-bottom">
              <span>BASED IN INDIA</span>
              <span className="card-arrow">↗</span>
            </div>
          </aside>
        </section>

        <section className="intro-strip">
          <div className="container intro-inner">
            <span className="strip-label">MY APPROACH</span>
            <p>
              Learn the fundamentals. Build real projects. Keep getting better.
            </p>
          </div>
        </section>

        <section className="section container" id="about">
          <SectionHeading
            eyebrow="01 — ABOUT"
            title="A little more about me."
            description="I'm interested in understanding the why behind the code, not just making things work."
          />

          <div className="about-grid">
            <div className="about-copy">
              <p>
                I'm a computer science student working towards becoming a
                stronger software developer. I like breaking down problems,
                exploring technologies, and applying what I learn to practical
                projects.
              </p>
              <p>
                Right now, I'm strengthening my programming fundamentals,
                learning through hands-on development, and building a body of
                work that reflects my progress.
              </p>
            </div>

            <div className="principles">
              <div className="principle">
                <span className="principle-number">01</span>
                <div>
                  <h3>Understand deeply</h3>
                  <p>Focus on fundamentals, not just shortcuts.</p>
                </div>
              </div>
              <div className="principle">
                <span className="principle-number">02</span>
                <div>
                  <h3>Build practically</h3>
                  <p>Turn concepts into working projects.</p>
                </div>
              </div>
              <div className="principle">
                <span className="principle-number">03</span>
                <div>
                  <h3>Improve consistently</h3>
                  <p>Learn from feedback and keep refining.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <SectionHeading
              eyebrow="02 — SELECTED WORK"
              title="Things I've built."
              description="A collection of projects, experiments, and ideas brought to life through code."
            />

            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <a
                      className="project-link"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.name} on GitHub`}
                    >
                      ↗
                    </a>
                  </div>

                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    className="text-link"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on GitHub <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="skills">
          <SectionHeading
            eyebrow="03 — TOOLKIT"
            title="Skills & technologies."
            description="Technologies I'm using and concepts I'm developing my understanding of."
          />

          <div className="skills-list">
            {skills.map((skill, index) => (
              <div className="skill-row" key={skill.category}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{skill.category}</h3>
                <p>{skill.items}</p>
              </div>
            ))}
          </div>
          <p className="skills-note">
            This list should reflect what you can actually explain and use.
          </p>
        </section>

        <section className="section education-section" id="education">
          <div className="container">
            <SectionHeading
              eyebrow="04 — EDUCATION"
              title="Where I'm learning."
              description="My academic background and ongoing learning journey."
            />

            <div className="education-card">
              <div className="education-marker">ED</div>
              <div className="education-details">
                <span className="education-type">UNDERGRADUATE</span>
                <h3>B.Tech in Computer Science</h3>
                <p>VIT Bhopal University</p>
                <span className="education-note">
                  Add your expected graduation year and any relevant
                  coursework or academic achievements here.
                </span>
              </div>
              <span className="education-period">B.TECH</span>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
            <h2>Let's make something<br /><span>worth building.</span></h2>
            <p>
              Open to learning opportunities, interesting projects, and
              conversations about technology.
            </p>

            <div className="contact-actions">
              <a className="button button-primary" href="mailto:YOUR_EMAIL@example.com">
                Email me <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button button-secondary"
                href="www.linkedin.com/in/yuvraj-rajoriya-20b590323"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home">Y<span>.</span></a>
          <p>Designed and built with care.</p>
          <a href="#home">Back to top ↑</a>
          <span className="copyright">© {new Date().getFullYear()} Yuvraj</span>
        </div>
      </footer>
    </>
  )
}

export default App
