import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Layers3, Gauge, Users, Download } from 'lucide-react'
import { useState } from 'react'

const skills = [
  { title: 'Frontend', items: ['React.js', 'TypeScript', 'JavaScript ES6+', 'Redux', 'React Hooks', 'HTML5', 'CSS3', 'Responsive UI'] },
  { title: 'Backend & Data', items: ['Node.js', 'Java', 'Spring Framework', 'Hibernate', 'REST APIs', 'SQL', 'MySQL', 'PostgreSQL'] },
  { title: 'Quality Engineering', items: ['Jest', 'React Testing Library', 'Enzyme', 'JUnit', 'Snapshot Testing', 'Accessibility · NVDA'] },
  { title: 'Delivery & Tools', items: ['Git', 'Jenkins', 'CI/CD', 'Dynatrace', 'Rancher', 'HashiCorp Vault', 'JIRA', 'AWS'] },
]

const experience = [
  {
    role: 'Lead Software Engineer', company: 'Virtusa', period: 'Aug 2021 — Present',
    detail: 'Client engagement: HSBC · Aug 2021 — Mar 2026',
    bullets: [
      'Led a team of 5 developers, coordinating delivery, task planning and code reviews for enterprise applications.',
      'Built and maintained React, TypeScript, Redux and Node.js applications, creating 20+ reusable components shared across 3 applications.',
      'Improved page-load performance by approximately 30% through refactoring and performance tuning.',
      'Raised unit-test coverage from 60% to 85% using Jest, Enzyme, React Testing Library and JUnit.',
      'Contributed to Java services with Spring and Hibernate, SQL data access, third-party API integrations and accessible responsive UI.'
    ]
  },
  {
    role: 'Senior Web Developer & UX Designer', company: 'Wipro', period: 'May 2020 — Aug 2021',
    bullets: [
      'Developed eCommerce features including inventory, quick-view and checkout experiences using React.',
      'Created reusable UI components and managed application state with Redux.',
      'Built touchscreen-friendly interfaces and supported quality through Jest and Enzyme tests.'
    ]
  },
  {
    role: 'Web Developer & DevOps Engineer', company: 'Wipro', period: 'Dec 2018 — May 2020',
    bullets: [
      'Introduced Dynatrace monitoring to improve visibility into application and service health.',
      'Built modular responsive templates and React codebases in collaboration with client stakeholders.',
      'Worked with Jenkins, Rancher, HashiCorp Vault and related delivery tooling.'
    ]
  },
  {
    role: 'Web Developer & UX Designer', company: 'Wipro', period: 'Jun 2016 — Dec 2018',
    bullets: [
      'Developed eCommerce experiences using React, HTML, CSS, JavaScript, jQuery, AJAX and JSON.',
      'Designed interactive screens and maintained product documentation through the development lifecycle.'
    ]
  }
]

const focusAreas = [
  { icon: Layers3, title: 'Reusable architecture', text: 'Component-driven UI foundations designed to support consistency and reuse across applications.' },
  { icon: Gauge, title: 'Performance engineering', text: 'Practical refactoring and tuning to make complex interfaces faster and more responsive.' },
  { icon: Users, title: 'Technical leadership', text: 'Team coordination, thoughtful code reviews and delivery ownership with a collaborative approach.' },
  { icon: Code2, title: 'Quality & accessibility', text: 'Testing practices and accessible, responsive experiences built into the development process.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>Selva<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {[['About', '#about'], ['Expertise', '#expertise'], ['Experience', '#experience'], ['Contact', '#contact']].map(([label, href]) =>
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          )}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line"/> LEAD SOFTWARE ENGINEER · FULL-STACK DEVELOPER</p>
            <h1>Building thoughtful<br/><em>digital experiences.</em></h1>
            <p className="hero-intro">I'm Selva Siva Kumari Lingam — a software engineer with 10 years of experience creating responsive, accessible and scalable web applications across banking and eCommerce.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#experience">Explore my work <ArrowRight size={16}/></a>
              <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16}/></a>
            </div>
            <div className="hero-meta">
              <span><i className="status-dot"/> Open to meaningful opportunities</span>
              <span>Based in India</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract minimal architectural illustration">
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
            <div className="art-card">
              <span className="art-label">A decade of building</span>
              <strong>10<span>+</span></strong>
              <span className="art-caption">years in software<br/>engineering</span>
              <div className="art-rule"/>
              <div className="art-stack"><b>REACT</b><b>TYPESCRIPT</b><b>FULL-STACK</b></div>
            </div>
            <div className="art-stamp">DESIGN<br/>WITH<br/>PURPOSE</div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-band" id="about">
          <div className="section-wrap intro-grid">
            <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
            <div>
              <h2>Engineering with a balance of <em>craft, clarity and care.</em></h2>
              <p className="body-large">I bring together frontend engineering, full-stack understanding and a UX design perspective to build products that work well for both people and businesses.</p>
              <p className="body-copy">Across my career at Virtusa and Wipro, I've worked on enterprise banking and eCommerce applications — from building reusable interfaces and integrating APIs to improving performance, strengthening test coverage and supporting delivery teams.</p>
            </div>
          </div>
        </section>

        <section className="section-wrap expertise-section" id="expertise">
          <div className="section-heading">
            <div><p className="eyebrow">02 / WHAT I BRING</p><h2>Areas of <em>expertise.</em></h2></div>
            <p className="heading-note">A practical mix of engineering depth, product thinking and collaborative leadership.</p>
          </div>
          <div className="focus-grid">
            {focusAreas.map((item, i) => {
              const Icon = item.icon
              return <article className="focus-card" key={item.title}><div className="focus-top"><span>0{i+1}</span><Icon size={21} strokeWidth={1.5}/></div><h3>{item.title}</h3><p>{item.text}</p></article>
            })}
          </div>
          <div className="skills-block">
            <div className="skills-heading"><p className="eyebrow">TECHNICAL TOOLKIT</p><span>Tools I work with</span></div>
            <div className="skills-grid">
              {skills.map(group => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></div>)}
            </div>
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <div className="section-heading">
              <div><p className="eyebrow">03 / CAREER JOURNEY</p><h2>Experience that <em>adds up.</em></h2></div>
              <p className="heading-note">Growing from hands-on web development into technical leadership and full-stack delivery.</p>
            </div>
            <div className="timeline">
              {experience.map((job, i) => <article className="timeline-item" key={job.role}>
                <div className="timeline-marker">{String(i+1).padStart(2, '0')}</div>
                <div className="timeline-main">
                  <div className="job-heading"><div><h3>{job.role}</h3><p className="company">{job.company}</p></div><span className="period">{job.period}</span></div>
                  {job.detail && <p className="job-detail">{job.detail}</p>}
                  <ul>{job.bullets.map(b => <li key={b}>{b}</li>)}</ul>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="credentials section-wrap">
          <div><p className="eyebrow">04 / LEARNING & CREDENTIALS</p><h2>Grounded in <em>continuous learning.</em></h2></div>
          <div className="credential-list">
            <div><span>2022</span><strong>AWS Certified Associate</strong></div>
            <div><span>2019</span><strong>DevOps Certified Professional</strong></div>
            <div><span>2017</span><strong>Web Development Certification</strong></div>
            <div><span>2016</span><strong>B.E. · Electronics & Communication</strong></div>
            <div><span>2018</span><strong>MBA · Human Resource Management</strong></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <p className="eyebrow">05 / HAVE A PROJECT IN MIND?</p>
            <h2>Let's build something<br/><em>meaningful together.</em></h2>
            <p>I'm always happy to connect about engineering challenges, product ideas and opportunities to create better digital experiences.</p>
            <a className="button button-light" href="mailto:dhivya695@gmail.com">Start a conversation <ArrowUpRight size={16}/></a>
            <div className="contact-links">
              <a href="mailto:dhivya695@gmail.com"><Mail size={16}/> dhivya695@gmail.com</a>
              <a href="https://www.linkedin.com/in/selvasivakumari-lingam-60b168bb/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a>
              <a href="https://github.com/selvalinga/" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer"><a className="wordmark" href="#home">Selva<span>.</span></a><span>Designed & built with care.</span><span>© {new Date().getFullYear()} Selva Siva Kumari Lingam</span></footer>
    </div>
  )
}

export default App
