
import './App.css'

const profile = {
  name: 'Yuvraj Rajoriya',
  university: 'VIT Bhopal University',
  degree: 'B.Tech · Computer Science',
  github: 'https://github.com/Yuvraj-exe01',
  linkedin: 'https://www.linkedin.com/in/yuvraj-rajoriya-20b590323/',
  leetcode: 'https://leetcode.com/u/9wqGRcSrMa/',
  email: 'rajoriyayuvraj455@gmail.com',
}

const projects = [
  {
    number: '01',
    name: 'Village Land Record Management System',
    description:
      'A project focused on organizing village land records and making record management more accessible.',
    tags: ['Web Development', 'Database'],
    url: 'https://github.com/Yuvraj-exe01/VLRMS',
  },
  {
    number: '02',
    name: 'Handwriting Assignment Generator',
    description:
      'A tool that converts digital assignment content into handwritten-style pages using a web interface and image processing.',
    tags: ['React', 'Node.js', 'Python'],
    url: 'https://github.com/Yuvraj-exe01',
  },
  {
    number: '03',
    name: 'Frontend Experiments',
    description:
      'Smaller projects for practicing interface design, JavaScript logic, and interactive web development.',
    tags: ['JavaScript', 'CSS', 'Web'],
    url: 'https://github.com/Yuvraj-exe01',
  },
]

const skillGroups = [
  { title: 'Programming', skills: ['Java', 'JavaScript'] },
  { title: 'Frontend', skills: ['HTML', 'CSS', 'React'] },
  { title: 'Backend', skills: ['Node.js', 'Express'] },
  { title: 'Computer Science', skills: ['DSA', 'OOP'] },
  { title: 'Tools', skills: ['Git', 'GitHub', 'VS Code'] },
]

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function App() {
  return (
    <>
      <header className="navbar">
        <a className="brand" href="#home">Yuvraj<span>.</span></a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#resume">Resume</a>
        </nav>

        <a className="nav-contact" href="#contact">
          Contact <span>↗</span>
        </a>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot" />
              COMPUTER SCIENCE UNDERGRADUATE
            </div>

            <h1>
              Hi, I'm Yuvraj.
              <br />
              I build <span className="accent-text">with purpose.</span>
            </h1>

            <p className="hero-description">
              I'm a Computer Science student at VIT Bhopal University,
              interested in software development, problem-solving, and
              understanding how technology can solve real problems.
              I'm currently strengthening my programming fundamentals
              and building practical projects.
            </p>

            <div className="hero-facts">
              <div>
                <span>STUDYING</span>
                <strong>Computer Science</strong>
              </div>
              <div>
                <span>FOCUSING ON</span>
                <strong>Software Development</strong>
              </div>
            </div>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my projects ↗
              </a>
              <a className="button button-secondary" href="#resume">
                View my resume ↓
              </a>
            </div>

            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={profile.leetcode} target="_blank" rel="noreferrer">
                LeetCode ↗
              </a>
            </div>
          </div>

          <aside className="profile-panel">
            <span className="eyebrow">PROFILE</span>
            <h2>{profile.name}</h2>
            <p className="profile-degree">{profile.degree}</p>
            <p className="profile-university">{profile.university}</p>

            <div className="profile-divider" />

            <div className="profile-detail">
              <span>INTERESTS</span>
              <p>Software Engineering · Problem Solving</p>
            </div>
            <div className="profile-detail">
              <span>APPROACH</span>
              <p>Learn the fundamentals. Build. Improve.</p>
            </div>

            <a className="profile-resume-link" href="#resume">
              Explore my background <span>↗</span>
            </a>
          </aside>
        </section>

        <section className="intro-strip">
          <div className="container intro-inner">
            <span className="strip-label">MY APPROACH</span>
            <p>Understand the problem. Build a solution. Learn from the process.</p>
          </div>
        </section>

        <section className="section container" id="about">
          <SectionHeading
            label="01 — ABOUT ME"
            title="A developer in progress, by choice."
            description="I'm focused on developing the skills to turn ideas into reliable, useful software."
          />

          <div className="about-grid">
            <div className="about-copy">
              <p>
                My computer science journey is about more than learning
                syntax. I want to understand how software works, why
                particular approaches are used, and how to make sensible
                engineering decisions.
              </p>
              <p>
                Through personal projects and programming practice, I'm
                working on my ability to break down problems, write
                maintainable code, and take an idea from concept to
                implementation.
              </p>
              <p>
                I'm also exploring different areas of software development
                to discover where I can make the strongest contribution.
              </p>
            </div>

            <div className="principles">
              <article className="principle">
                <span className="principle-number">01</span>
                <div>
                  <h3>Strong fundamentals</h3>
                  <p>Programming, problem-solving, and core CS concepts.</p>
                </div>
              </article>
              <article className="principle">
                <span className="principle-number">02</span>
                <div>
                  <h3>Practical development</h3>
                  <p>Learning by implementing and improving real projects.</p>
                </div>
              </article>
              <article className="principle">
                <span className="principle-number">03</span>
                <div>
                  <h3>Continuous improvement</h3>
                  <p>Reviewing my work and learning from what doesn't work.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <SectionHeading
              label="02 — PROJECTS"
              title="Work that puts learning into practice."
              description="Projects and experiments that demonstrate my growing development skills."
            />

            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <a
                      className="project-link"
                      href={project.url}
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
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on GitHub ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="skills">
          <SectionHeading
            label="03 — SKILLS"
            title="My technical toolkit."
            description="Technologies and concepts I've been learning and using. This list should grow with demonstrated experience."
          />

          <div className="skills-list">
            {skillGroups.map((group, index) => (
              <div className="skill-row" key={group.title}>
                <span className="skill-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{group.title}</h3>
                <div className="tag-list">
                  {group.skills.map((skill) => (
                    <span className="tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="container">
            <SectionHeading
              label="04 — EDUCATION"
              title="Academic background."
            />

            <article className="education-card">
              <div className="education-marker">CS</div>
              <div className="education-details">
                <span className="education-type">UNDERGRADUATE DEGREE</span>
                <h3>B.Tech in Computer Science</h3>
                <p>{profile.university}</p>
                <span className="education-note">
                  2024-2028 
                </span>
              </div>
            </article>
          </div>
        </section>

        <section className="section resume-section" id="resume">
          <div className="container">
            <SectionHeading
              label="05 — RESUME"
              title="A closer look at my experience."
              description="View or download my resume for a concise overview of my education, technical skills, and projects."
            />

            <div className="resume-toolbar">
              <div>
                <strong>Yuvraj Rajoriya — Resume</strong>
                <p>PDF document · Opens in your browser</p>
              </div>
              <a
                className="button button-primary"
                href={resumeUrl}
                download="Yuvraj_Rajoriya_Resume.pdf"
              >
                Download resume ↓
              </a>
            </div>

            <div className="resume-viewer">
              <iframe
                src={resumeUrl}
                title="Yuvraj Rajoriya resume"
                width="100%"
                height="720"
              />
            </div>

            <p className="resume-fallback">
              If the PDF doesn't appear in your browser,{' '}
              <a href={resumeUrl} target="_blank" rel="noreferrer">
                open the resume separately ↗
              </a>.
            </p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>Let's connect and<br /><span>build something useful.</span></h2>
            <p>
              Interested in software development, learning opportunities,
              and conversations about technology.
            </p>

            <div className="contact-actions">
              <a
                className="button button-primary"
                href={`mailto:${profile.email}`}
              >
                Email me ↗
              </a>
              <a
                className="button button-secondary"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn ↗
              </a>
            </div>

            <div className="contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode ↗</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home">Yuvraj<span>.</span></a>
          <p>Designed and built by Yuvraj Rajoriya.</p>
          <a href="#home">Back to top ↑</a>
          <span className="copyright">© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </>
  )
}

export default App
