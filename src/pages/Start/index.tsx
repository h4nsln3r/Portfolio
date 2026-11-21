import { Suspense, lazy } from "react";
import { useSpaceScroll } from "../../hooks/useSpaceScroll";
import { VOYAGE_SCROLL } from "../../components/SolarSystem/voyage";
import { useLang, type Lang } from "../../i18n/language";
import "./start.scss";

const SolarSystem = lazy(() => import("../../components/SolarSystem"));

const copy: Record<Lang, { kicker: string; text: string }> = {
  sv: {
    kicker: "längst ut",
    text: "En portfolio byggd som ett solsystem. Planeterna är projekt, profil och brev — klicka på en för att landa. Scrollar du vidare lämnar kameran systemet och åker längre och längre ut, tills grannsystemen syns runt omkring.",
  },
  en: {
    kicker: "far out",
    text: "A portfolio built as a solar system. The planets are projects, profile and letters — click one to land. Keep scrolling and the camera leaves the system, travelling further and further out until the neighbouring systems appear around you.",
  },
};

const Start = () => {
  const rootRef = useSpaceScroll();
  const t = copy[useLang().lang];
  const year = new Date().getFullYear();

  return (
    <div className="start-page" ref={rootRef}>
      <Suspense fallback={<div className="solar-placeholder" aria-hidden />}>
        <SolarSystem />
      </Suspense>

      <div className="voyage" style={{ height: `${VOYAGE_SCROLL * 100}vh` }} aria-hidden="true" />

      <footer className="voyage-footer">
        <div className="voyage-footer__inner">
          <p className="voyage-footer__kicker">{t.kicker}</p>
          <p>{t.text}</p>
          <p className="voyage-footer__meta">React · TypeScript · Three.js · SCSS</p>
          <a href="mailto:hannes.linner@gmail.com">hannes.linner@gmail.com</a>
          <p className="voyage-footer__copy">© {year} Hannes Linnér</p>
        </div>
      </footer>
    </div>
  );
};

export default Start;
