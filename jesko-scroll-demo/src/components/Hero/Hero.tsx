import { PROFILE } from '../../config/profile'
import './Hero.scss'

export function Hero() {
  return (
    <section id="top" className="hero" aria-label="Introduktion">
      <div className="hero__viewport" data-hero-viewport>
        <div className="hero__media-anchor">
          <div className="hero__media" data-hero-zoom>
            <div className="hero__bg-layer hero__bg-layer--1" data-hero-layer-far aria-hidden="true" />
            <div className="hero__bg-layer hero__accent" data-hero-layer-near aria-hidden="true" />
          </div>
        </div>
        <div className="hero__tunnel" aria-hidden="true" data-hero-tunnel />
        <div className="hero__bg-vignette" aria-hidden="true" />
        <div className="hero__inner">
          <div className="hero__phase hero__phase--intro" data-hero-phase-intro>
            <div className="hero__intro-main">
              <div className="hero__intro-copy">
                <p className="hero__eyebrow" data-hero-reveal>
                  {PROFILE.title}
                </p>
                <h1 className="hero__title">
                  <span className="hero__line" data-hero-reveal>
                    {PROFILE.name}
                  </span>
                  <span className="hero__line hero__line--accent" data-hero-reveal>
                    {PROFILE.tagline}
                  </span>
                </h1>
                <p className="hero__lead" data-hero-reveal>
                  Jag bygger gränssnitt med fokus på tydlighet, prestanda och bra känsla i detaljerna —
                  från idé till produktion.
                </p>
              </div>
              <figure className="hero__portrait" data-hero-reveal>
                <div className="hero__portrait-frame">
                  <img
                    src={PROFILE.portraitSrc}
                    width={400}
                    height={400}
                    alt={`Porträtt av ${PROFILE.name}`}
                    draggable={false}
                  />
                </div>
              </figure>
            </div>
            <div className="hero__scroll-hint" data-hero-reveal aria-hidden="true">
              <span>Scrolla in</span>
              <span className="hero__scroll-line" />
            </div>
          </div>

          <div className="hero__phase hero__phase--depth" data-hero-phase-depth aria-hidden="true">
            <p className="hero__depth-eyebrow">Närmare</p>
            <h2 className="hero__depth-title">Du är inne i projektet</h2>
            <p className="hero__depth-copy">
              Kod, design och användning hänger ihop — så här vill jag att en sajt ska kännas när man
              väl är mitt i den.
            </p>
            <p className="hero__depth-hint">
              Fortsätt nedåt <span aria-hidden="true">↓</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
