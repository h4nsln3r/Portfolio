import { PROFILE } from '../../config/profile'
import './SiteFooter.scss'

export function SiteFooter() {
  return (
    <footer id="contact" className="site-footer">
      <div className="site-footer__inner" data-reveal>
        <h2>Hör av dig</h2>
        <p>
          Nyfiken på samarbete, freelance eller bara snack om frontend? Skriv en rad — jag svarar så
          snart jag kan.
        </p>
        <div className="site-footer__actions">
          <a className="site-footer__primary" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <a
            className="site-footer__secondary"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
          >
            github.com/{PROFILE.githubHandle}
          </a>
        </div>
      </div>
    </footer>
  )
}
