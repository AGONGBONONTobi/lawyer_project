import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Accordion, Collapsible } from "radix-ui";
import BookFrame from "./BookFrame";
import GuillocheBand from "./GuillocheBand";
import Stamp from "./Stamp";
import { useMedia } from "../lib/useReducedMotionPA";
import { useReveal } from "../lib/useReveal";

const CAPTION = "Photographie d’illustration, Paris";

function Detail({ item }) {
  if (!item.text) return null;
  return (
    <Collapsible.Root className="pa-detail">
      <Collapsible.Trigger className="pa-detail-btn">Lire le détail</Collapsible.Trigger>
      <Collapsible.Content className="pa-detail-content">
        <div className="pa-detail-inner">
          <p>{item.text}</p>
          <p className="pa-source">
            {item.source ? (
              <>
                Source :{" "}
                <a href={item.source} target="_blank" rel="noreferrer">
                  service-public.gouv.fr<span className="pa-sr-only"> (nouvelle fenêtre)</span>
                </a>
              </>
            ) : (
              "Source : service-public.gouv.fr"
            )}
          </p>
        </div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

function Glossaire({ text }) {
  return (
    <Collapsible.Root className="pa-detail pa-gloss">
      <Collapsible.Trigger className="pa-detail-btn">En clair : ANEF, récépissé</Collapsible.Trigger>
      <Collapsible.Content className="pa-detail-content">
        <div className="pa-detail-inner">
          <p>{text}</p>
        </div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

/** Photo à iris : l'image entrante s'ouvre en cercle au-dessus de l'ancienne. */
function PhotoStack({ photos, active, reduced }) {
  const counter = useRef(0);
  const [layers, setLayers] = useState([{ i: 0, k: 0, fresh: false }]);
  useEffect(() => {
    setLayers((ls) => {
      if (ls[ls.length - 1].i === active) return ls;
      counter.current += 1;
      const next = { i: active, k: counter.current, fresh: !reduced };
      return reduced ? [next] : [...ls.slice(-1), next];
    });
    // Pré-chargement des deux voisines.
    [active - 1, active + 1].forEach((n) => {
      if (photos[n]) new Image().src = photos[n];
    });
  }, [active, reduced, photos]);
  return (
    <>
      {layers.map((l, idx) => (
        <img
          key={l.k}
          className={`pa-photo${l.fresh ? " is-iris" : ""}`}
          src={photos[l.i]}
          alt=""
          width="1600"
          height="1067"
          loading={l.k === 0 ? "eager" : "lazy"}
          decoding="async"
          onAnimationEnd={() => idx > 0 && setLayers((ls) => ls.slice(-1).map((x) => ({ ...x, fresh: false })))}
        />
      ))}
    </>
  );
}

/**
 * Page de 8 voies / 4 situations : liste active + photo sticky (desktop), accordéon (mobile).
 * `mirror` : photo à gauche (page 03).
 */
export default function ItemPage({
  id,
  page,
  title,
  intro,
  items,
  mirror = false,
  foot,
  glossary,
  after,
  reduced,
  revealClip = false,
  alias,
}) {
  const desktop = useMedia("(min-width: 768px)", true);
  const [active, setActive] = useState(0);
  const lockUntil = useRef(0);
  const rowsRef = useRef([]);
  const baseId = useId();
  const [sectionRef, seen] = useReveal({ threshold: 0, rootMargin: "0px 0px -20% 0px" });
  const [stampRef, stampSeen] = useReveal({ threshold: 0, rootMargin: "0px 0px -30% 0px" });
  const photos = items.map((it) => it.photo);

  // Voie active = ligne qui coupe le centre du viewport (sauf action utilisateur récente).
  useEffect(() => {
    if (!desktop) return undefined;
    let frame = 0;
    const compute = () => {
      frame = 0;
      if (performance.now() < lockUntil.current) return;
      const mid = window.innerHeight / 2;
      const rows = rowsRef.current;
      let hit = -1;
      rows.forEach((r, i) => {
        if (!r) return;
        const b = r.getBoundingClientRect();
        if (b.top <= mid && b.bottom > mid) hit = i;
      });
      if (hit >= 0) setActive((a) => (a === hit ? a : hit));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [desktop]);

  const choose = useCallback((i) => {
    lockUntil.current = performance.now() + 1500;
    setActive(i);
  }, []);

  const onKeyDown = (e, i) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const n = Math.max(0, Math.min(items.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)));
      rowsRef.current[n]?.querySelector("button")?.focus();
    }
  };

  const [mobileOpen, setMobileOpen] = useState("");

  return (
    <div ref={sectionRef}>
    <section
      id={id}
      className={`pa-page pa-items${revealClip ? " pa-reveal-clip" : ""}${seen ? " is-in" : ""}`}
      data-pa-page={page}
      data-pa-theme="light"
      aria-labelledby={`${baseId}-h`}
    >
      {alias ? <span id={alias} className="pa-anchor" /> : null}
      <GuillocheBand />
      <div className={`pa-items-grid${mirror ? " is-mirror" : ""}`}>
        <div className="pa-items-main">
          <h2 id={`${baseId}-h`} className="pa-h2">{title}</h2>
          <p className="pa-lead">{intro}</p>

          {desktop ? (
            <ol className="pa-rows">
              {items.map((it, i) => {
                const on = i === active;
                const panelId = `${baseId}-p${i}`;
                return (
                  <li
                    key={it.title}
                    className={`pa-row${on ? " is-active" : ""}`}
                    ref={(el) => {
                      rowsRef.current[i] = el;
                    }}
                  >
                    <button
                      type="button"
                      className="pa-row-btn"
                      aria-expanded={on}
                      aria-controls={panelId}
                      onClick={() => choose(i)}
                      onFocus={() => choose(i)}
                      onKeyDown={(e) => onKeyDown(e, i)}
                    >
                      <span className="pa-row-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      <span className="pa-row-title">{it.title}</span>
                      <span className="pa-row-art">{it.article}</span>
                    </button>
                    <div id={panelId} className="pa-row-panel" inert={!on}>
                      <div className="pa-row-panel-inner">
                        <p className="pa-row-short">{it.short}</p>
                        <Detail item={it} />
                      </div>
                    </div>
                    {i === 0 && glossary ? <Glossaire text={glossary} /> : null}
                  </li>
                );
              })}
            </ol>
          ) : (
            <>
              <Accordion.Root
                type="single"
                collapsible
                className="pa-acc"
                value={mobileOpen}
                onValueChange={setMobileOpen}
              >
                {items.map((it, i) => (
                  <Accordion.Item key={it.title} value={String(i)} className="pa-acc-item">
                    <Accordion.Header asChild>
                      <h3 className="pa-acc-h">
                        <Accordion.Trigger className="pa-acc-trigger">
                          <span className="pa-row-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                          <span className="pa-row-title">{it.title}</span>
                          <span className="pa-row-art">{it.article}</span>
                        </Accordion.Trigger>
                      </h3>
                    </Accordion.Header>
                    <Accordion.Content className="pa-acc-content">
                      <div className="pa-acc-inner">
                        <p className="pa-row-short">{it.short}</p>
                        <Detail item={it} />
                        <BookFrame wide caption={CAPTION}>
                          <img
                            className="pa-photo is-iris"
                            src={it.photo}
                            alt=""
                            width="1600"
                            height="900"
                            loading="lazy"
                            decoding="async"
                          />
                        </BookFrame>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
              {glossary ? <Glossaire text={glossary} /> : null}
            </>
          )}

          {foot}
        </div>

        {desktop ? (
          <aside className="pa-items-photo" ref={stampRef} aria-hidden="false">
            <div className="pa-sticky">
              <BookFrame caption={CAPTION}>
                <PhotoStack photos={photos} active={active} reduced={reduced} />
              </BookFrame>
              <Stamp className={`pa-stamp-pos${stampSeen ? " is-in" : ""}`} size={140} />
            </div>
          </aside>
        ) : null}
      </div>
      {after}
    </section>
    </div>
  );
}
