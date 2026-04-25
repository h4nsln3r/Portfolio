import { PROFILE } from '../../config/profile'
import './Manifesto.scss'

export function Manifesto() {
  return (
    <section id="about" className="manifesto">
      <div className="manifesto__wrap">
        <p className="manifesto__label" data-reveal>
          Om mig
        </p>
        <h2 className="manifesto__headline">
          <span data-reveal>Frontend med struktur.</span>
          <span data-reveal>Gränssnitt som håller.</span>
        </h2>
        <p className="manifesto__text" data-reveal>
          Jag heter {PROFILE.name} och jobbar som {PROFILE.title.toLowerCase()} med fokus på{' '}
          {PROFILE.tagline.toLowerCase()}. Jag gillar tydliga komponenter, bra tooling och när
          användaren märker att något är genomtänkt — utan att behöva tänka på det.
        </p>
        <p className="manifesto__text manifesto__text--second" data-reveal>
          På{' '}
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            GitHub ({PROFILE.githubHandle})
          </a>{' '}
          hittar du projekt jag lyft ut — bandsidor, e-handel och experiment. Säg gärna hej via
          mail om du vill prata samarbete eller bara jämföra favorit-PR:ar.
        </p>
      </div>
    </section>
  )
}
