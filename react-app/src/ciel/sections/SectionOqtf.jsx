import Button from "../components/Button";
import CountUp from "../components/CountUp";
import Reveal from "../components/Reveal";
import { Stagger, StaggerItem } from "../components/Stagger";
import Tag from "../components/Tag";
import { OQTF_DELAIS, OQTF_EFFET_SUSPENSIF_A_VALIDER, OQTF_GLOSSAIRE, OQTF_REFLEXES } from "../../passeport/data/oqtf";
import { TEL_AFFICHE, TEL_HREF } from "../lib/nav";

const UNITES = { H: "heures", JOURS: "jours", MOIS: "mois" };

export default function SectionOqtf() {
  return (
    <section id="oqtf" aria-labelledby="titre-oqtf" className="cl-vert cl-sombre" data-a-valider={OQTF_EFFET_SUSPENSIF_A_VALIDER ? "effet-suspensif" : undefined}>
      <div className="cl-wide">
        <Reveal className="cl-stack">
          <Tag>Urgence OQTF</Tag>
          <h2 id="titre-oqtf" style={{ maxWidth: "20ch" }}>
            Vous avez reçu une OQTF&nbsp;? Le délai court déjà.
          </h2>
          <p className="cl-lead">
            Le délai de recours dépend de votre situation. Lisez la mention qui figure sur l’arrêté, puis appelez le cabinet sans attendre.
          </p>
        </Reveal>

        <Stagger as="ul" className="cl-delais" gap={0.12}>
          {OQTF_DELAIS.map((d) => (
            <StaggerItem as="li" key={d.id}>
              <div className="cl-delai-val">
                <span className="cl-xl">
                  <CountUp to={d.value} />
                </span>
                <span className="cl-num">{UNITES[d.unit] ?? d.unit.toLowerCase()}</span>
              </div>
              <h3 className="cl-h4">{d.titre}</h3>
              <p className="cl-oqtf-proc">{d.procedure}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Stagger as="ol" className="cl-reflexes" gap={0.1}>
          {OQTF_REFLEXES.map((r, i) => (
            <StaggerItem as="li" key={r}>
              <span className="cl-num" aria-hidden="true">
                {i + 1}
              </span>
              <p>{r}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="cl-enclair" stagger={false}>
          {OQTF_GLOSSAIRE.map((g) => (
            <p key={g.t}>
              <strong>{g.t}</strong>&nbsp;: {g.d}
            </p>
          ))}
        </Reveal>

        <div className="cl-oqtf-actions">
          <div className="cl-actions cl-actions--col">
            <Button variant="jaune" href={TEL_HREF}>
              Appeler le {TEL_AFFICHE}
            </Button>
            <Button variant="clair" href="#contact">
              Écrire au cabinet
            </Button>
          </div>
          <p className="cl-mention">Délais indicatifs, à vérifier sur l’arrêté. Aucun résultat garanti.</p>
        </div>
      </div>
    </section>
  );
}
