import { PROFILE } from '../../config/profile'
import './Header.scss'

const nav = [
  { href: '#about', label: 'Om' },
  { href: '#projects', label: 'Projekt' },
  { href: '#focus', label: 'Fokus' },
  { href: '#method', label: 'Metod' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Kontakt' },
]

export function Header() {
  const [firstName, ...rest] = PROFILE.name.split(' ')
  const lastName = rest.join(' ')

  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top">
        {firstName} <span>{lastName}</span>
      </a>
      <nav className="site-header__nav" aria-label="Huvudmeny">
        {nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="site-header__cta" href={`mailto:${PROFILE.email}`}>
        Säg hej
      </a>
    </header>
  )
}
