import AppWindow from "./components/AppWindow";
import CopyEmail from "./components/CopyEmail";
import ExperienceTabs from "./components/ExperienceTabs";
import LedgerFlow from "./components/LedgerFlow";
import LsmPlayground from "./components/LsmPlayground";
import Nav from "./components/Nav";
import Screens from "./components/Screens";
import Shots from "./components/Shots";
import Terminal from "./components/Terminal";
import {
  about,
  achievements,
  education,
  featured,
  moreProjects,
  profile,
  resumeUrl,
  skills,
  socials,
  stats,
  type Project,
} from "./data";

function ProjectLinks({ p }: { p: Project }) {
  return (
    <div className="links">
      {p.demo && (
        <a className="btn btn-primary btn-sm" href={p.demo} target="_blank" rel="noopener">
          {p.demoLabel ?? "Live demo"} <span className="arrow">↗</span>
        </a>
      )}
      {p.repo && (
        <a className="btn btn-sm" href={p.repo} target="_blank" rel="noopener">
          Code on GitHub <span className="arrow">↗</span>
        </a>
      )}
      {p.demoNote && <span className="note">{p.demoNote}</span>}
    </div>
  );
}

function Feature({ p, children }: { p: Project; children: React.ReactNode }) {
  return (
    <article className="feature" id={p.name.toLowerCase().replaceAll(" ", "-")}>
      <div>
        <h3>{p.name}</h3>
        <p className="blurb">{p.blurb}</p>
        {p.metrics && (
          <div className="metrics">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <b>{m.value}</b>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}
        <details className="implementation">
          <summary>How I built {p.name}</summary>
          <ul className="ticks">
            {p.points?.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
          <ul className="chips" aria-label="Technologies">
            {p.tech.map((t) => <li className="chip" key={t}>{t}</li>)}
          </ul>
        </details>
        <ProjectLinks p={p} />
      </div>
      {children}
    </article>
  );
}

// By name, so adding or reordering projects in data.ts can't put one project's text
// beside another's demo.
function project(name: string): Project {
  const found = featured.find((p) => p.name === name);
  if (!found) throw new Error(`data.ts has no featured project named "${name}"`);
  return found;
}

export default function Home() {
  const utter = project("Utter");
  const kaleido = project("Kaleido TV");
  const lsm = project("lsm-kv");
  const ledger = project("Loonie Ledger");
  const peeler = project("Happy Peeler");

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div>
              <div className="status">
                <span className="pulse" aria-hidden="true" />
                {profile.status}
              </div>
              <h1>{profile.name}<span>.</span></h1>
              <p className="role">{profile.role} · IBM</p>
              <p className="tagline">{profile.tagline} <a href="#happy-peeler">peel a planet</a>.</p>
              <div className="hero-ctas">
                <a className="btn btn-primary" href="#projects">
                  Try the demos <span aria-hidden="true">↓</span>
                </a>
                <a className="btn" href={resumeUrl} target="_blank" rel="noopener">
                  Résumé (PDF) <span className="arrow">↗</span>
                </a>
              </div>
              <div className="hero-meta">
                <span>{profile.location}</span>
                {socials.slice(0, 2).map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener">
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>
            <figure className="portrait">
              <img src="/profile.jpg" alt="Rajat Sharma" width={642} height={642} fetchPriority="high" />
              <figcaption>New Delhi <span>→</span> Montréal <span>→</span> Toronto</figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- Stats ---------- */}
        <div className="wrap">
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Projects ---------- */}
        <section className="section" id="projects">
          <div className="wrap">
            <p className="eyebrow">01 · projects</p>
            <h2 className="h2">Things I’ve built.</h2>
            <p className="lede">Try the database and bank simulations right here. Both run in your browser with sample data.</p>
            <nav className="project-index" aria-label="Jump to a project">
              {[lsm, ledger, utter, kaleido, peeler].map(p => (
                <a key={p.name} href={`#${p.name.toLowerCase().replaceAll(" ", "-")}`}>{p.name} ↓</a>
              ))}
            </nav>
            <Feature p={lsm}>
              <LsmPlayground />
            </Feature>
            <Feature p={ledger}>
              <LedgerFlow />
            </Feature>
            <Feature p={utter}>
              <Screens p={utter} />
            </Feature>
            <Feature p={kaleido}>
              <AppWindow p={kaleido} />
            </Feature>
            <Feature p={peeler}>
              <Shots p={peeler} />
            </Feature>

            <h3 className="sub-h">Earlier work</h3>
            <div className="grid-2">
              {moreProjects.map((p) => (
                <a className="card" key={p.name} href={p.repo} target="_blank" rel="noopener">
                  <h4>
                    {p.name} <span className="arrow" aria-hidden="true">↗</span>
                  </h4>
                  <p>{p.blurb}</p>
                  <ul className="chips" aria-label="Technologies">
                    {p.tech.map((t) => <li className="chip" key={t}>{t}</li>)}
                  </ul>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section className="section" id="about">
          <div className="wrap">
            <p className="eyebrow">02 · about</p>
            <h2 className="h2">From New Delhi to Toronto.</h2>
            <div className="about-grid">
              <div className="about-text">
                {about.map((p) => <p key={p}>{p}</p>)}
                <div className="edu">
                  {education.map((e) => (
                    <div className="mini" key={e.school}>
                      <small>{e.dates} · {e.place}</small>
                      <b>{e.degree}</b>
                      <p>{e.school} · {e.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <Terminal />
            </div>
          </div>
        </section>

        {/* ---------- Experience ---------- */}
        <section className="section" id="experience">
          <div className="wrap">
            <p className="eyebrow">03 · experience</p>
            <h2 className="h2">Where I’ve worked.</h2>
            <p className="lede">From telecom network management to ESG reporting to multi-tenant SaaS. Pick a role to see what I did there.</p>
            <ExperienceTabs />
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <section className="section" id="skills">
          <div className="wrap">
            <p className="eyebrow">04 · skills</p>
            <h2 className="h2">What I work with.</h2>
            <p className="lede">Tools I&apos;ve used in production or in the projects above.</p>
            <div className="skills">
              {skills.map((s) => (
                <div className="skill-card" key={s.group}>
                  <h4>{s.group}</h4>
                  <ul className="chips">
                    {s.items.map((i) => <li className="chip" key={i}>{i}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <h3 className="sub-h">Competitive programming &amp; awards</h3>
            <div className="ach">
              {achievements.map((a) => {
                const inner = (
                  <>
                    <b>{a.value}</b>
                    <span>{a.label}</span>
                    {a.sub && <small>{a.sub}</small>}
                  </>
                );
                return a.href ? (
                  <a key={a.label} href={a.href} target="_blank" rel="noopener">
                    {inner}
                  </a>
                ) : (
                  <div key={a.label} className="a">
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className="contact" id="contact">
          <div className="wrap">
            <p className="eyebrow">05 · contact</p>
            <h2 className="h2">Get in touch.</h2>
            <p className="lede">
              I&apos;m open to backend and platform roles in Toronto or remote. Email is the fastest way to reach me, and LinkedIn works too.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                Say hello <span className="arrow">↗</span>
              </a>
              <CopyEmail email={profile.email} />
            </div>
            <ul className="socials">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} {profile.name}. Built with Next.js.</span>
          <span>
            <a href="#top">Back to top ↑</a>
          </span>
        </div>
      </footer>
    </>
  );
}
