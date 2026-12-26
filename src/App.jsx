import { Insurance, Booking, Delivery, Exam } from './ProjectPreview'
import './App.css'
import Sky from './Sky'
import './space.css'

const projects = [
  {
    Preview: Insurance,
    theme: 'indigo',
    platform: 'Android',
    title: 'RoboSoftware',
    category: 'Insurance management',
    description:
      'Built the agent app from scratch, connecting customer records, policies and premium tracking to REST APIs. Managed ongoing Google Play releases.',
    tags: ['Flutter', 'REST API', 'Play Store'],
  },
  {
    Preview: Booking,
    theme: 'green',
    platform: 'Mobile',
    title: 'JustTurf',
    category: 'Sports booking',
    description:
      'Connected venue discovery and live availability to a booking flow with payments, booking history and real-time notifications.',
    tags: ['Flutter', 'Firebase', 'Payments'],
  },
  {
    Preview: Delivery,
    theme: 'orange',
    platform: 'Mobile',
    title: 'Qiklet',
    category: 'Delivery platform',
    description:
      'Integrated Google Maps to show nearby shops and track deliveries in real time. Connected product search and ordering to REST APIs.',
    tags: ['Google Maps', 'Firebase', 'REST API'],
  },
  {
    Preview: Exam,
    theme: 'purple',
    platform: 'Web',
    title: 'Exam Portal',
    category: 'Education technology',
    description:
      'Developed timed mock tests in Flutter Web with question navigation, score summaries and progress reports.',
    tags: ['Flutter Web', 'Real-time', 'Analytics'],
  },
]

const experience = [
  {
    period: 'MAR 2026 — PRESENT',
    role: 'Flutter Developer',
    company: 'Freelance',
    location: 'Remote',
    tasks: [
      'Build background services and secure API integrations for enterprise Flutter apps.',
      'Improve accessibility and performance, then prepare and publish releases for Google Play and the App Store.',
    ],
  },
  {
    period: 'OCT 2025 — FEB 2026',
    role: 'Flutter Developer',
    company: 'Orbosis Global',
    tasks: [
      'Built Android and iOS modules for file uploads, notifications and local storage.',
      'Integrated Firebase, REST APIs and location services into mobile workflows.',
    ],
  },
  {
    period: 'JUL 2024 — AUG 2025',
    role: 'Flutter Developer',
    company: 'Dream-Filler',
    tasks: [
      'Built responsive Flutter screens that display application data across device sizes.',
      'Investigated slow screens, fixed crashes and resolved layout inconsistencies.',
    ],
  },
]

const skillGroups = [
  {
    title: 'App development',
    items: ['Flutter & Dart', 'Flutter Web', 'Java', 'Accessibility'],
  },
  {
    title: 'Architecture',
    items: ['Provider', 'Riverpod', 'GetX', 'MVC'],
  },
  {
    title: 'Data & services',
    items: ['REST APIs', 'Firebase Auth', 'Cloud Firestore', 'Google Maps'],
  },
  {
    title: 'Delivery',
    items: ['Play Store', 'App Store', 'Git', 'GitHub'],
  },
]

function App() {
  return (
    <main id="top">
      <nav aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Siddharth Soni home">
          <svg viewBox="0 0 13 9" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M2 0h1v1H2zm8 0h1v1h-1zM3 1h1v1H3zm6 0h1v1H9zM3 2h7v1h2v1h1v4h-1V6h-1v2H9V7H4v1H2V6H1v2H0V4h1V3h2zm0 2v1h2V4zm5 0v1h2V4zM3 8h2v1H3zm5 0h2v1H8z"/></svg>
          sidsony<span>.dart</span>
        </a>
        <div className="links">
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
        </div>
        <a className="contact" href="#contact">Get in touch ↗</a>
      </nav>
      <section className="hero">
        <Sky />
        <div className="intro">
          <p className="status"><i /> Open to freelance work</p>
          <h1>Siddharth <span>Soni</span></h1>
          <h2>Flutter Developer<span className="cursor" /></h2>
          <p className="summary">
            I build and ship Android and iOS apps with Flutter and Dart.
            My work spans real-time location tracking, payments, background services and app store releases.
          </p>
          <div className="actions">
            <a className="primary" href={import.meta.env.BASE_URL + 'Siddharth-Soni-Resume.pdf'} download>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" /></svg>
              Download resume
            </a>
            <a href="#work">View projects ↓</a>
          </div>
        </div>
      </section>
      <section id="work">
        <h2><span>01 /</span> Selected projects</h2>
        <p className="demo-note">Try the interactive previews below. Each uses sample data.</p>
        <div className="project-grid">
          {projects.map(({ title, category, description, tags, theme, platform, Preview }) => (
            <article className={`showcase ${theme}`} key={title} aria-label={title}>
              <div className="stage">
                <div className="prototype">
                  <div className="app-title"><i aria-hidden="true">{title[0]}</i>{title}<span aria-hidden="true">•••</span></div>
                  <Preview />
                </div>
              </div>
              <div className="project-copy">
                <p className="platform">{platform} / {category}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="tags">
                  {tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience">
        <h2><span>02 /</span> Engineering experience</h2>
        <ol className="timeline">
          {experience.map(item => (
            <li key={item.company}>
              <div className="dates">{item.period}</div>
              <div className="position">
                <h3>{item.company}</h3>
                <p className="role">{item.role}{item.location && ' · Remote'}</p>
                <ul>{item.tasks.map(task => <li key={task}>{task}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section id="skills">
        <h2><span>03 /</span> Technical skills</h2>
        <div className="skills">
          {skillGroups.map((group) => (
            <article key={group.title}>
              <h3>{group.title}</h3>
              {group.items.map((item) => <p key={item}>{item}</p>)}
            </article>
          ))}
        </div>
        <div className="education">
          <h3>B.Tech in Computer Science</h3>
          <p>Vindhya Institute of Technology and Science · Satna, Madhya Pradesh</p>
          <p>2020 – 2024 · CGPA 7.56/10</p>
        </div>
      </section>
      <footer id="contact">
        <h2><span>04 /</span> Get in touch</h2>
        <a className="email" href="mailto:sidsony860@gmail.com">sidsony860@gmail.com ↗</a>
        <div className="social">
          <a href="tel:+916263948334">+91 6263948334</a>
          <a href="https://www.linkedin.com/in/siddharth-soni-54439b201/">LinkedIn ↗</a>
          <a href="https://github.com/sidsony">GitHub ↗</a>
        </div>
      </footer>
    </main>
  )
}

export default App
