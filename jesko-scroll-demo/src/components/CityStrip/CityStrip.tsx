import './CityStrip.scss'

const stack = [
  'TypeScript',
  'React',
  'Vite',
  'SCSS',
  'Node',
  'GSAP',
  'Accessibility',
  'Git',
]

export function CityStrip() {
  const doubled = [...stack, ...stack]

  return (
    <section id="stack" className="city-strip" aria-label="Teknik">
      <div className="city-strip__label" data-reveal>
        Verktyg &amp; teknik
      </div>
      <div className="city-strip__marquee" aria-hidden="true">
        <div className="city-strip__track">
          {doubled.map((item, i) => (
            <span key={`${item}-${i}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
