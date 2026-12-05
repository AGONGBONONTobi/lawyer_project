import Button from "../components/Button";
import Reveal from "../components/Reveal";
import { Stagger, StaggerItem } from "../components/Stagger";
import { SEJOUR_GLOSSAIRE, SEJOUR_GLOSSAIRE_A_VALIDER, SEJOUR_SITUATIONS } from "../../passeport/data/sejour";
import { PHOTO_SEJOUR_SPLIT } from "../lib/photos";

// SEJOUR_GLOSSAIRE_A_VALIDER reste à true : texte à valider par Maître Badirou avant mise en ligne.
const GLOSSAIRE_A_VALIDER = SEJOUR_GLOSSAIRE_A_VALIDER;

export default function SectionSejour() {
  return (
    <section id="sejour" aria-labelledby="titre-sejour" className="cl-section" data-a-valider={GLOSSAIRE_A_VALIDER ? "glossaire" : undefined}>
      <div className="cl-split cl-split--reverse">
        <div className="cl-split-photo">
          <img
            src={PHOTO_SEJOUR_SPLIT.src}
            alt=""
            width={PHOTO_SEJOUR_SPLIT.width}
            height={PHOTO_SEJOUR_SPLIT.height}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: PHOTO_SEJOUR_SPLIT.position }}
          />
        </div>
        <div className="cl-split-txt cl-split-txt--large cl-stack">
          <Reveal className="cl-stack">
            <h2 id="titre-sejour">Titres de séjour</h2>
            <p className="cl-lead">
              Votre titre arrive à expiration&nbsp;? La préfecture ne répond pas&nbsp;? Le cabinet monte le dossier et suit son instruction.
            </p>
          </Reveal>
          <Stagger className="cl-sejour-liste" gap={0.08}>
            {SEJOUR_SITUATIONS.map((s) => (
              <StaggerItem key={s.id}>
                <h3 className="cl-h4">{s.title}</h3>
                <p className="cl-corps">{s.short}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="cl-mention cl-glossaire">{SEJOUR_GLOSSAIRE}</p>
          <Button variant="jaune" href="#contact">
            Prendre rendez-vous
          </Button>
        </div>
      </div>
    </section>
  );
}
