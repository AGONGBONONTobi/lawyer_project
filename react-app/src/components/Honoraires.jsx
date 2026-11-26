import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const BILAN_POINTS = [
  "Analyse de vos actes d’état civil et justificatifs",
  "Vérification des 8 voies du Code civil (Art. 18 à 21-15)",
  "Devis écrit préalable remis à l’issue de l’entretien",
];

const SEGMENTS_3X = [
  { step: "1/3 Ouverture", amount: "720 €" },
  { step: "2/3 Constitution", amount: "720 €" },
  { step: "3/3 Dépôt", amount: "720 €" },
];

export default function Honoraires({ sectionRef }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="kuem-section" id="honoraires" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-section-head">
          <div>
            <span className="kuem-eyebrow">03 · HONORAIRES TRANSPARENTS</span>
            <h2 className="kuem-title">3 prix clairs. Zéro surprise.</h2>
          </div>

          <span className="kuem-pill-badge is-outline">
            + 360 € TTC Francisation (300 € HT)
          </span>
        </div>

        {/* Diptyque Prestige asymétrique (5fr / 7fr) */}
        <div className="kuem-fees-diptych">
          {/* Gauche (5fr) : Carte Maîtresse Vert Forêt #1B312A */}
          <motion.article
            className="kuem-fee-master"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: 0.45, ease: SMOOTH_EASE }
            }
          >
            <div className="kuem-fee-master-photo">
              <img
                src="/assets/img/cabinet-paris17-salon.jpg"
                alt="Salon de consultation du cabinet de Maître Moradéké Badirou à Paris 17e"
                loading="lazy"
              />
              <span className="kuem-fee-photo-tag">2 Rue Mariotte, Paris 17e &amp; Visio</span>
            </div>

            <div className="kuem-fee-top">
              <span className="kuem-fee-num is-gold">01 · POINT D’ENTRÉE</span>
              <span className="kuem-fee-badge is-gold-badge">100 % DÉDUIT DU FORFAIT</span>
            </div>

            <div className="kuem-fee-master-body">
              <h3 className="kuem-fee-master-title">Bilan nationalité (1h)</h3>

              <p className="kuem-fee-master-price">
                150 € <span>TTC</span>
              </p>

              <p className="kuem-fee-master-lead">
                1 heure pour tout clarifier — 100 % déduit du forfait
              </p>

              <ul className="kuem-fee-checklist">
                {BILAN_POINTS.map((pt) => (
                  <li key={pt}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a href="#contact" className="kuem-cta-pill is-sun kuem-fee-master-cta">
              Réserver mon Bilan <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.article>

          {/* Droite (7fr) : 2 cartes architecturales empilées sur fond blanc pur #FFFFFF */}
          <div className="kuem-fees-stack">
            <motion.article
              className="kuem-fee-arch-card"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.45, delay: 0.08, ease: SMOOTH_EASE }
              }
            >
              <div className="kuem-fee-top">
                <span className="kuem-fee-num">02 · NATURALISATION</span>
                <span className="kuem-fee-badge is-forest-soft">PAIEMENT EN 3× SANS FRAIS</span>
              </div>

              <div className="kuem-fee-arch-split">
                <div>
                  <h3 className="kuem-fee-arch-title">Forfait naturalisation</h3>
                  <p className="kuem-fee-arch-desc">
                    Constitution complète, dépôt, suivi &amp; préparation d’entretien.
                  </p>
                </div>
                <p className="kuem-fee-arch-price">
                  2 160 € <span>TTC · 1 800 € HT</span>
                </p>
              </div>

              {/* Barre visuelle 3× sans frais */}
              <div className="kuem-fee-3x-meter" aria-label="Échéancier en 3 fois sans frais">
                <div className="kuem-fee-3x-track" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="kuem-fee-segments">
                  {SEGMENTS_3X.map((seg) => (
                    <div key={seg.step} className="kuem-fee-segment">
                      <span>{seg.step}</span>
                      <strong>{seg.amount} TTC</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="kuem-fee-arch-footer">
                <a href="#contact" className="kuem-cta-pill is-dark-pill">
                  Préparer mon dossier <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.article>

            <motion.article
              className="kuem-fee-arch-card"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.45, delay: 0.14, ease: SMOOTH_EASE }
              }
            >
              <div className="kuem-fee-top">
                <span className="kuem-fee-num">03 · CONTENTIEUX</span>
                <span className="kuem-fee-badge is-forest-soft">CONTENTIEUX &amp; RECOURS</span>
              </div>

              <div className="kuem-fee-arch-split">
                <div>
                  <h3 className="kuem-fee-arch-title">Recours refus / ajournement</h3>
                  <p className="kuem-fee-arch-desc">
                    Ajournement, irrecevabilité, refus de naturalisation ou de CNF.
                  </p>
                </div>
                <p className="kuem-fee-arch-price">
                  Dès 1 800 € <span>TTC · 1 500 € HT</span>
                </p>
              </div>

              <div className="kuem-fee-recours-pills" aria-label="Étapes du recours">
                <span>Analyse de la décision</span>
                <span>Recours préalable (RAPO)</span>
                <span>Requête tribunal</span>
              </div>

              <div className="kuem-fee-arch-footer">
                <a href="#contact" className="kuem-cta-pill is-dark-pill">
                  Faire examiner ma décision <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          </div>
        </div>

        <p className="kuem-rin-footnote">
          Convention d’honoraires écrite préalable (RIN) · CNF, réintégration et déclarations sur
          devis après Bilan · Hors frais administratifs &amp; traductions · Aucun résultat garanti.
        </p>
      </div>
    </section>
  );
}
