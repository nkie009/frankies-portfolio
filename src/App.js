import "./App.css";
import { profile, stats, studioFlow, studioWins, prompts, featured, previews, airport, threeD, experience, skills, education, languages } from "./data";
import { useReveal, FlexName, AdPlayground, PromptDemo, Gallery, RenderCompare } from "./components";
import { FlowGraphic, WinsGraphic } from "./workflow";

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
            <a href="#previews">Work</a>
            <a href="#ai">AI workflow</a>
            <a href="#experience">Experience</a>
            <a href="#3d">3D</a>
            <a href="#airport">Retail</a>
            <a href="#play">Playground</a>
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
              <p className="hero-role">{profile.role} <span>· Design, 3D, code and AI</span></p>
              <p className="hero-intro">{profile.intro}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={`mailto:${profile.email}`}>Get in touch</a>
                <a className="btn" href="Frankie-Tsoi-CV.pdf" download>Download CV ↓</a>
                <a className="btn btn-ghost" href="#previews">See my work</a>
              </div>
              <p className="hint">↖ Move your cursor over my name</p>
            </div>
            <div className="hero-photo">
              <img className="photo-bw" src="assets/frankie-bw.jpg" alt="Frankie Tsoi" />
              <img className="photo-colour" src="assets/frankie-colour.jpg" alt="" aria-hidden="true" />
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

        <Section id="previews" label="01 - Selected work" title="Selected work"
          intro="Some past campaigns I built. They open in the same preview page our clients see.">
          <a className="featured" href={featured.url} target="_blank" rel="noreferrer">
            <span className="featured-tag">Featured in {featured.source}</span>
            <h3>{featured.title}</h3>
            <p>{featured.body}</p>
            <span className="featured-link">Read the story ↗</span>
          </a>
          <div className="previews">
            {previews.map((p) => (
              <a key={p.url} className="preview" href={p.url} target="_blank" rel="noreferrer">
                {p.thumb && <img className="preview-thumb" src={p.thumb} alt="" loading="lazy" />}
                <div className="preview-text">
                  <span className="preview-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.meta}</p>
                </div>
                <span className="arrow">↗</span>
              </a>
            ))}
          </div>
        </Section>

        <Section id="ai" label="02 - AI workflow" title="How I build with AI"
          intro="I use Claude, connected to SeenThis Studio through its MCP, to brief, build, check and share ads by chatting.">
          <FlowGraphic steps={studioFlow} />
          <WinsGraphic wins={studioWins} />
          <div className="prompts-mini">
            <h3>A few prompts I use</h3>
            <PromptDemo prompts={prompts} />
          </div>
        </Section>

        <Section id="experience" label="03 - Experience" title="Work history">
          <ol className="timeline">
            {experience.filter((e) => !e.earlier).map((e) => (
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
          <div className="earlier">
            <h3 className="subhead">Earlier roles</h3>
            <ul>
              {experience.filter((e) => e.earlier).map((e) => (
                <li key={e.role + e.dates}>
                  <span className="earlier-role">{e.role}</span>
                  <span className="earlier-co">{e.company}</span>
                  <span className="earlier-dates">{e.dates}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="3d" label="04 - 3D design" title="SketchUp renders vs the real thing"
          intro="Before ads, I designed retail spaces in 3D. Clients approved my SketchUp renders, then the stores were built. Drag the slider to compare.">
          <div className="compares">
            {threeD.compare.map((c) => <RenderCompare key={c.title} item={c} />)}
          </div>
          <h3 className="subhead">More 3D work</h3>
          <Gallery items={threeD.projects} variant="grid3" />
        </Section>

        <Section id="airport" label="05 - Retail design" title="Sydney Airport pop-ups"
          intro="At Art & Soul I designed and looked after brand pop-ups at Sydney International Airport. Click a photo to see it bigger.">
          <Gallery items={airport} variant="six" />
        </Section>

        <Section id="play" label="06 - Playground" title="Try building a banner" tone="tone-blue"
          intro="This is the kind of HTML, CSS and JavaScript I write every day. Change the colour, headline or button effect, then have a look at the code.">
          <AdPlayground />
        </Section>

        <Section id="skills" label="07 - Skills" title="Skills">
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
            <p className="label">08 - Contact</p>
            <h2>Let's work together</h2>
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
