import { Suspense, lazy } from "react";
import { useSpaceScroll } from "../../hooks/useSpaceScroll";
import { VOYAGE_SCROLL } from "../../components/SolarSystem/voyage";
import "./start.scss";

const SolarSystem = lazy(() => import("../../components/SolarSystem"));

const Start = () => {
  const rootRef = useSpaceScroll();
  const year = new Date().getFullYear();

  return (
    <div className="start-page" ref={rootRef}>
      <Suspense fallback={<div className="solar-placeholder" aria-hidden />}>
        <SolarSystem />
      </Suspense>

      <div className="voyage" style={{ height: `${VOYAGE_SCROLL * 100}vh` }} aria-hidden="true" />

      <footer className="voyage-footer">
        <div className="voyage-footer__inner">
          <p className="voyage-footer__kicker">längst ut</p>
          <p>
            En portfolio byggd som ett solsystem. Planeterna är projekt, profil och
            brev — klicka på en för att landa. Scrollar du vidare lämnar kameran
            systemet och åker längre och längre ut, tills grannsystemen syns runt
            omkring.
          </p>
          <p className="voyage-footer__meta">React · TypeScript · Three.js · SCSS</p>
          <a href="mailto:hannes.linner@gmail.com">hannes.linner@gmail.com</a>
          <p className="voyage-footer__copy">© {year} Hannes Linnér</p>
        </div>
      </footer>
    </div>
  );
};

export default Start;
