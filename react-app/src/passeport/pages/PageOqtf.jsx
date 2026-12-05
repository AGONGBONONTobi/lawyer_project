import { useEffect, useState } from "react";
import { Collapsible } from "radix-ui";
import { useMedia } from "../lib/useReducedMotionPA";
import { useReveal } from "../lib/useReveal";
import GuillocheBand from "../components/GuillocheBand";
import MechanicalCounter from "../components/MechanicalCounter";
import { OQTF_DELAIS, OQTF_GLOSSAIRE, OQTF_REFLEXES } from "../data/oqtf";
// OQTF_EFFET_SUSPENSIF_A_VALIDER (data/oqtf.js) : définition à valider par Maître Badirou avant
// toute mise en production (marquage visible volontairement non affiché, voir DESIGN.md 12.1).

function UrgentStamp() {
  return (
    <svg className="pa-urgent" viewBox="0 0 160 160" width="160" height="160" aria-hidden="true" focusable="false">
      <g transform="rotate(-6 80 80)">
        <rect x="10" y="48" width="140" height="64" fill="none" stroke="var(--pa-saumon)" strokeWidth="2" />
        <text
          x="80"
          y="92"
          textAnchor="middle"
          fill="var(--pa-saumon)"
          fontFamily="var(--pa-font-text)"
          fontWeight="700"
          fontSize="30"
          letterSpacing="3"
        >
          URGENT
        </text>
      </g>
    </svg>
  );
}

/** Page 04 — OQTF. Fond Encre, texte Papier. */
export default function PageOqtf({ reduced }) {
  const desktop = useMedia("(min-width: 768px)", true);
  const [ref, seen] = useReveal({ threshold: 0, rootMargin: "0px 0px -20% 0px" });
  const [counted, setCounted] = useState(false);
  const [glossOpen, setGlossOpen] = useState(undefined);
  const open = glossOpen === undefined ? desktop : glossOpen;
  // Les chiffres démarrent à la fin du volet (700 ms).
  const [go, setGo] = useState(false);
  useEffect(() => {
    if (!seen) return undefined;
    const t = window.setTimeout(() => setGo(true), reduced ? 0 : 700);
    return () => window.clearTimeout(t);
  }, [seen, reduced]);

  return (
    <div ref={ref}>
    <section
      id="oqtf"
      className={`pa-page pa-oqtf pa-reveal-volet${seen ? " is-in" : ""}${counted ? " is-counted" : ""}`}
      data-pa-page="4"
      data-pa-theme="dark"
      aria-labelledby="pa-oqtf-h"
    >
      <span id="sejour-oqtf" className="pa-anchor" />
      <GuillocheBand className="pa-band--dark" />
      <div className="pa-oqtf-in">
        <div className="pa-oqtf-head">
          <h2 id="pa-oqtf-h" className="pa-h2">Vous avez reçu une OQTF : le délai court déjà.</h2>
          <UrgentStamp />
        </div>

        <ul className="pa-delais">
          {OQTF_DELAIS.map((d, i) => (
            <li key={d.id} className="pa-delai">
              <div className="pa-delai-num">
                <MechanicalCounter
                  className="pa-delai-val"
                  value={d.value}
                  run={go}
                  delay={i * 0.12}
                  reduced={reduced}
                  label={d.label}
                  onDone={i === 0 ? () => setCounted(true) : undefined}
                />
                <span className="pa-delai-unit" aria-hidden="true">{" "}{d.unit}</span>
              </div>
              <div className="pa-delai-text">
                <h3 className="pa-delai-titre">{d.titre}</h3>
                <p>{d.procedure}</p>
                <p className="pa-juri">{d.juridiction}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="pa-reflexes">
          <h3 className="pa-h3">Trois réflexes</h3>
          <ol>
            {OQTF_REFLEXES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ol>
        </div>

        <Collapsible.Root className="pa-clair" open={open} onOpenChange={setGlossOpen}>
          <Collapsible.Trigger className="pa-clair-btn">En clair : recours, effet suspensif</Collapsible.Trigger>
          <Collapsible.Content className="pa-detail-content">
            <ul className="pa-clair-list">
              {OQTF_GLOSSAIRE.map((g) => (
                <li key={g.t}>
                  <strong>{g.t}</strong> : {g.d}
                </li>
              ))}
            </ul>
          </Collapsible.Content>
        </Collapsible.Root>

        <a className="pa-call" href="tel:0671429695">
          <span>Appeler Maître Badirou :</span> <span>06 71 42 96 95</span>
        </a>
        <p className="pa-nuance">Les délais dépendent de votre situation : vérifiez la mention figurant sur l’arrêté.</p>
      </div>
    </section>
    </div>
  );
}
