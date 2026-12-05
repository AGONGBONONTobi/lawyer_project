import Button from "../components/Button";
import Reveal from "../components/Reveal";
import { Stagger, StaggerItem } from "../components/Stagger";
import Tag from "../components/Tag";
import { EMPLOYEURS } from "../../passeport/data/sejour";
import { PHOTO_EMPLOYEURS } from "../lib/photos";

export default function SectionEmployeurs() {
  return (
    <section id="employeurs" aria-labelledby="titre-employeurs" className="cl-section">
      <div className="cl-split">
        <div className="cl-split-photo">
          <img
            src={PHOTO_EMPLOYEURS.src}
            alt=""
            width={PHOTO_EMPLOYEURS.width}
            height={PHOTO_EMPLOYEURS.height}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: PHOTO_EMPLOYEURS.position }}
          />
        </div>
        <div className="cl-split-txt cl-stack">
          <Reveal className="cl-stack">
            <Tag>Employeurs et DRH</Tag>
            <h2 id="titre-employeurs">{EMPLOYEURS.heading}</h2>
            <p className="cl-lead">{EMPLOYEURS.text}</p>
          </Reveal>
          <Stagger className="cl-prix-lignes" gap={0.1}>
            <StaggerItem>
              <span className="cl-corps">Audit avant embauche (déduit)</span>
              <span className="cl-num">300&nbsp;€&nbsp;HT</span>
            </StaggerItem>
            <StaggerItem>
              <span className="cl-corps">Forfait changement de statut</span>
              <span className="cl-num">1&nbsp;500&nbsp;€&nbsp;HT</span>
            </StaggerItem>
          </Stagger>
          <Button
            variant="jaune"
            href="#contact"
            onClick={() => window.dispatchEvent(new CustomEvent("ciel:sujet", { detail: { sujet: "Employeur", message: "Audit RH" } }))}
          >
            Planifier un audit RH
          </Button>
        </div>
      </div>
    </section>
  );
}
