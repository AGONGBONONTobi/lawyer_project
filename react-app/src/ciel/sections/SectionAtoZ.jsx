import Button from "../components/Button";
import Reveal from "../components/Reveal";
import { Stagger, StaggerItem } from "../components/Stagger";
import { ETAPES } from "../../lib/nationalite";
import { PORTRAIT } from "../lib/photos";

export default function SectionAtoZ() {
  return (
    <section id="accompagnement" aria-labelledby="titre-atoz" className="cl-section">
      <div className="cl-split">
        <figure className="cl-split-fig">
          <div className="cl-split-photo">
            <img
              src={PORTRAIT.src}
              alt="Maître Moradéké Badirou, avocate au Barreau de Paris"
              width={PORTRAIT.width}
              height={PORTRAIT.height}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "50% 30%" }}
            />
          </div>
          <figcaption>
            Maître Moradéké Badirou · Avocate au Barreau de Paris · Français, <span lang="en">English</span>, <span lang="it">Italiano</span>
          </figcaption>
        </figure>
        <div className="cl-split-txt cl-stack">
          <Reveal className="cl-stack">
            <h2 id="titre-atoz">Une seule interlocutrice&nbsp;: votre avocate</h2>
            <p className="cl-lead">
              Vous parlez directement à l’avocate qui suit votre dossier, du premier échange à la décision.
            </p>
          </Reveal>
          <Stagger as="ol" className="cl-etapes" gap={0.08}>
            {ETAPES.map(([nom, texte], i) => (
              <StaggerItem as="li" key={nom}>
                <span className="cl-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="cl-h4">{nom}</h3>
                  <p>{texte}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="cl-actions cl-actions--col">
            <Button variant="jaune" to="/diagnostic">
              Faire le diagnostic gratuit
            </Button>
            <Button variant="contour" href="#honoraires">
              Réserver le Bilan nationalité&nbsp;· 150&nbsp;€&nbsp;TTC
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
