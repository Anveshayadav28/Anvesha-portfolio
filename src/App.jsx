import { useCallback, useRef, useState } from "react";
import Desk from "@/Desk";
import Contact from "@/Contact";
import { about, chai, experience, hero, links, projects, skills } from "@/content";

const Out = ({ href, children, ...rest }) => <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;

export default function App() {
  const api = useRef(null);
  const [lamp, setLamp] = useState(true);
  const onLamp = useCallback((on) => setLamp(on), []);
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <Desk api={api} onLamp={onLamp} />
      <header>
        <a href="#top">Anvesha</a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button type="button" className="lamp" role="switch" aria-checked={lamp} aria-label="Desk lamp" onClick={() => api.current?.toggleLamp()}><span /></button>
      </header>
      <main>
        <section className="hero" id="top" data-stop="hero">
          <h1>Anvesha Yadav</h1>
          <p>{hero.lead}</p>
          <a className="btn" href="#work">See my work</a>
        </section>

        <section className="stop long" data-stop="chai">
          <div className="say">
            <h2>{chai.title}</h2>
            <p>{chai.text}</p>
          </div>
        </section>

        <div id="work">
          {projects.map((p) => (
            <section className="stop" key={p.id} data-stop={p.id} aria-label={p.title}>
              <div className="say">
                <h2>{p.title}</h2>
                <p>{p.text}</p>
                <p className="tech">{p.tech}</p>
                {(p.live || p.code) && (
                  <p className="go">
                    {p.live && <Out className="btn" href={p.live} aria-label={`Open ${p.title}`}>Open it</Out>}
                    {p.code && <Out className="btn quiet" href={p.code} aria-label={`${p.title} code on GitHub`}>Code</Out>}
                  </p>
                )}
              </div>
            </section>
          ))}
        </div>

        <section className="stop" id="experience" data-stop="experience">
          <div className="say">
            <h2>Pinned to the wall</h2>
            <ol>
              {experience.map((e) => (
                <li key={e.title}>
                  <h3>{e.title}</h3>
                  <p className="tech">{e.role}, {e.when}</p>
                  <p>{e.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="stop" id="about" data-stop="about">
          <div className="say">
            <h2>{about.title}</h2>
            {about.text.map((t) => <p key={t}>{t}</p>)}
            <dl>
              {Object.entries(skills).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(", ")}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="stop" id="contact" data-stop="contact">
          <Contact links={links} Out={Out} />
        </section>
      </main>
    </>
  );
}
