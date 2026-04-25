import './FeatureGrid.scss'

const items = [
  {
    title: 'Komponenttänk',
    body: 'Återanvändbara byggstenar, tydliga props och förutsägbara gränssnitt — lättare att iterera och testa.',
  },
  {
    title: 'Prestanda',
    body: 'Lazy loading, delad bundle-strategi och mätning där det gör skillnad — inte optimering för optimeringens skull.',
  },
  {
    title: 'Rörelse',
    body: 'Scroll och övergångar som stödjer innehållet. GSAP och CSS där det passar, inte glitter för sakens skull.',
  },
  {
    title: 'Samarbete',
    body: 'Git-flöde, kodgranskning och tydliga PR:ar — så teamet kan bygga vidare utan att gissa.',
  },
]

export function FeatureGrid() {
  return (
    <section className="features" id="method" aria-label="Arbetssätt">
      <div className="features__intro" data-reveal>
        <h2>Det här får du med</h2>
        <p>
          Detaljer jag bryr mig om när jag bygger produktionssäkra gränssnitt — oavsett om det är en
          landningssida eller en större applikation.
        </p>
      </div>
      <ul className="features__grid">
        {items.map((item) => (
          <li key={item.title} data-reveal>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
