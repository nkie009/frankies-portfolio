import "./App.css";
import { profile, stats, studioFlow, studioWins, prompts, featured, previews, airport, threeD, experience, projects, skills, education, languages } from "./data";
import { useReveal, FlexName, AdPlayground, PromptDemo, Gallery, RenderCompare } from "./components";

const year = new Date().getFullYear();

function Section({ id, label, title, intro, children, tone }) {
  return (
    <section id={id} className={`section ${tone || ""}`}>
      <div className="wrap">
        <div className="section-head reveal">
          <p className="label">{label}</p>
          <h2>{title}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </div>
        <div className="reveal">{children}</div>
      </div>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <header className="header">
        <div className="wrap header-inner">
          <a href="#top" className="logo">F<span>.</span>T</a>
          <nav>
            <a href="#ai">AI workflow</a>
            <a href="#play">Playground</a>
            <a href="#3d">3D</a>
            <a href="#airport">Retail</a>
            <a href="#experience">Experience</a>
            <a href="#contact" className="nav-cta">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="eyebrow"><span className="dot" />{profile.location}</p>
              <FlexName text={profile.name} />
              <p className="hero-role">{profile.role} <span>· design × 3D × code × AI</span></p>
              <p className="hero-intro">{profile.intro}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={`mailto:${profile.email}`}>Get in touch</a>
                <a className="btn" href="Frankie-Tsoi-CV.pdf" download>Download CV ↓</a>
                <a className="btn btn-ghost" href="#play">Try the playground</a>
              </div>
              <p className="hint">↖ Move your cursor over my name</p>
            </div>
            <div className="hero-photo">
              <img src="assets/frankie_pic_v2.jpg" alt="Frankie Tsoi" />
            </div>
          </div>
          <div className="wrap">
            <ul className="stats">
              {stats.map((s) => (
                <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <Section id="ai" label="01 — AI workflow" title="How I use the Studio MCP every day."
          intro="The Studio MCP connects Claude to SeenThis Studio, so I can brief, build, check and share ads in a conversation instead of clicking through every size by hand.">
          <ol className="flow">
            {studioFlow.map((f, i) => (
              <li key={f.step}>
                <span className="flow-num">{i + 1}</span>
                <h3>{f.step}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ol>
          <div className="wins">
            {studioWins.map((w) => (
              <article key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="prompts" label="02 — Prompting" title="Prompts I actually write."
          intro="Good results come from good briefs. Pick a prompt to watch what it kicks off.">
          <PromptDemo prompts={prompts} />
        </Section>

        <Section id="play" label="03 — Playground" title="Build a banner, live." tone="tone-blue"
          intro="A small taste of the HTML, CSS and JavaScript I write every day. Change the theme, headline or button effect, then peek at the code.">
          <AdPlayground />
        </Section>

        <Section id="previews" label="04 — Selected work" title="Selected work."
          intro="A featured campaign, plus past builds you can open in the same preview viewer clients use.">
          <a className="featured" href={featured.url} target="_blank" rel="noreferrer">
            <span className="featured-tag">Featured in {featured.source}</span>
            <h3>{featured.title}</h3>
            <p>{featured.body}</p>
            <span className="featured-link">Read the story ↗</span>
          </a>
          <div className="previews">
            {previews.map((p) => (
              <a key={p.url} className="preview" href={p.url} target="_blank" rel="noreferrer">
                <div>
                  <span className="preview-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.meta}</p>
                </div>
                <span className="arrow">↗</span>
              </a>
            ))}
          </div>
        </Section>

        <Section id="3d" label="05 — 3D design" title="SketchUp: from render to reality."
          intro="Before ads, I designed retail spaces in 3D. Clients signed off on my SketchUp renders, then the real thing was built. Drag the slider to compare.">
          <div className="compares">
            {threeD.compare.map((c) => <RenderCompare key={c.title} item={c} />)}
          </div>
          <h3 className="subhead">More 3D work</h3>
          <Gallery items={threeD.projects} variant="grid3" />
        </Section>

        <Section id="airport" label="06 — Retail design" title="Sydney Airport pop-ups."
          intro="Before ad tech, I designed and produced luxury brand activations at Sydney International Airport with Art & Soul Creations. Click any photo to enlarge.">
          <Gallery items={airport} />
        </Section>

        <Section id="experience" label="07 — Experience" title="Where I've worked.">
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.dates}>
                <div className="t-dates">{e.dates}</div>
                <div className="t-body">
                  <h3>{e.role}</h3>
                  <p className="t-company">{e.company}</p>
                  <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="code" label="08 — Code projects" title="Where the coding started.">
          <div className="projects">
            {projects.map((p) => (
              <a key={p.title} className="project" href={p.link} target="_blank" rel="noreferrer">
                <div className="project-img"><img src={p.img} alt={p.title} loading="lazy" /></div>
                <div className="project-text">
                  <p className="project-tags">{p.tags}</p>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                  <span className="project-link">{p.linkLabel} →</span>
                </div>
              </a>
            ))}
          </div>
        </Section>

        <Section id="skills" label="09 — Skills" title="Toolkit.">
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <ul className="chips">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="edu">
            <h3 className="subhead">Education</h3>
            <ul>
              {education.map((e) => (
                <li key={e.school}>
                  <span className="edu-school">{e.school}</span>
                  <span className="edu-detail">{e.detail}</span>
                  <span className="edu-dates">{e.dates}</span>
                </li>
              ))}
            </ul>
            <p className="languages">Languages: {languages}</p>
          </div>
        </Section>

        <section id="contact" className="contact">
          <div className="wrap">
            <p className="label">10 — Contact</p>
            <h2>Let's build something.</h2>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="contact-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="Frankie-Tsoi-CV.pdf" download>Download CV ↓</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer wrap">© {year} Frankie Tsoi · Sydney</footer>
    </>
  );
}
