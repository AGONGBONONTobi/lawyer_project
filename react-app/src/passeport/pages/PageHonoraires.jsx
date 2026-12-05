import { useState } from "react";
import LinkText from "../components/LinkText";
import Perforation from "../components/Perforation";
import PriceRoll from "../components/PriceRoll";
import Switch from "../components/Switch";
import { useReveal } from "../lib/useReveal";
import { BILAN, FORFAIT, FRANCISATION, MENTIONS_RIN, RECOURS } from "../data/honoraires";

/** Page 05 — Honoraires. Fond Registre. */
export default function PageHonoraires() {
  const [done, setDone] = useState(false);
  const [rollOn, setRollOn] = useState(false);
  const [ref, seen] = useReveal({ threshold: 0.3 });
  const f = done ? FORFAIT.on : FORFAIT.off;
  return (
    <section
      id="honoraires"
      className={`pa-page pa-hon pa-reveal-lift${seen ? " is-in" : ""}`}
      data-pa-page="5"
      data-pa-theme="light"
      data-pa-registre="true"
      aria-labelledby="pa-hon-h"
      ref={ref}
    >
      <div className="pa-hon-grid">
        <div className="pa-hon-main">
          <h2 id="pa-hon-h" className="pa-h2">Des prix annoncés, par écrit.</h2>
          <p className="pa-hon-price">
            <PriceRoll value={`${f.prix}`} animate={rollOn} />
            <span className="pa-hon-ttc" aria-hidden="true">{"\u00A0€ TTC"}</span>
          </p>
          <p className="pa-hon-detail">
            {done ? `${f.deduction} · ${f.detail}` : f.detail}
          </p>
          <p className="pa-sr-only" aria-live="polite">{rollOn ? f.annonce : ""}</p>
        </div>

        <div className="pa-hon-side">
          <Switch
            checked={done}
            onChange={(v) => {
              setRollOn(true);
              setDone(v);
            }}
            label="Bilan de 150 € déjà effectué"
          />
          <dl className="pa-hon-lines">
            <div>
              <dt>Bilan nationalité · 1 h</dt>
              <dd className="pa-hon-amt">{BILAN.prix}</dd>
              <dd>{BILAN.note}</dd>
            </div>
            <div>
              <dt>Recours refus ou ajournement</dt>
              <dd className="pa-hon-amt">{RECOURS.prix}</dd>
              <dd>{RECOURS.note}</dd>
            </div>
          </dl>
          <p className="pa-hon-opt">{FRANCISATION}</p>
        </div>
      </div>

      <div className="pa-hon-links">
        <LinkText href="#contact">Réserver le Bilan nationalité — 150 € TTC →</LinkText>
        <LinkText to="/diagnostic">Faire le diagnostic gratuit →</LinkText>
      </div>
      <p className="pa-hon-mentions">{MENTIONS_RIN}</p>
      <div className="pa-hon-detach" aria-hidden="true">
        <Perforation />
      </div>
    </section>
  );
}
