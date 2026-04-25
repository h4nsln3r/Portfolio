import { PROFILE } from '../../config/profile'
import './FleetShowcase.scss'

const specs = [
  { k: 'GitHub', v: `@${PROFILE.githubHandle}` },
  { k: 'Fokus', v: 'UI · DX' },
  { k: 'Stack', v: 'TS · React' },
  { k: 'Repo', v: '9+' },
]

export function FleetShowcase() {
  return (
    <section id="focus" className="fleet">
      <div className="fleet__pin">
        <div className="fleet__grid">
          <div className="fleet__copy">
            <p className="fleet__label" data-reveal>
              Hur jag jobbar
            </p>
            <h2 className="fleet__title" data-reveal>
              Från idé till skarp build
            </h2>
            <p className="fleet__lead" data-reveal>
              Jag utgår från användaren och bygger uppåt: semantik, tillgänglighet och prestanda i samma
              iteration. Små detaljer i animation och typografi ska kännas av — utan att stjäla fokus
              från innehållet.
            </p>
            <ul className="fleet__specs">
              {specs.map((s) => (
                <li key={s.k} data-reveal>
                  <span>{s.k}</span>
                  <strong>{s.v}</strong>
                </li>
              ))}
            </ul>
          </div>
          <div className="fleet__visual" data-fleet-visual>
            <div className="fleet__frame">
              <div className="fleet__glow" aria-hidden="true" />
              <pre className="fleet__code" aria-hidden="true">
                <code>{`const ${PROFILE.githubHandle} = {\n  role: "${PROFILE.title}",\n  stack: [\n    "TypeScript",\n    "React",\n    "Vite",\n  ],\n};`}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
