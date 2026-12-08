import { useEffect, useMemo, useState } from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Phone, Plus } from "lucide-react";
import { revealProps, swapProps } from "../lib/motion";
import { useContenu, useCoordonnees } from "../lib/ContenuContext";


const FAQ_FILTERS = [
  {
    id: "nationalite",
    label: "Nationalité",
    title: "sur la nationalité",
    intent: "Filiation, réforme 2026, examen civique, recours.",
  },
  {
    id: "sejour",
    label: "Séjour & OQTF",
    title: "sur le séjour et l’OQTF",
    intent: "Décision de la préfecture, OQTF, titre de séjour.",
  },
  {
    id: "rdv",
    label: "Rendez-vous",
    title: "sur les rendez-vous",
    intent: "Premier entretien, cabinet Paris 17e et visioconférence.",
  },
];


// Données structurées Google (FAQPage), recalculées si la FAQ est modifiée.
function faqJsonLd(items) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }).replace(/</g, "\\u003c");
}

export default function FAQ({ sectionRef }) {
  const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState("nationalite");
  const [openValue, setOpenValue] = useState("");
  const coord = useCoordonnees();
  const { items: faqItems } = useContenu("faq");
  // Identifiant stable par position : les questions saisies au back office n'en ont pas.
  const allItems = useMemo(
    () => (Array.isArray(faqItems) ? faqItems : []).map((item, i) => ({ ...item, value: `q-${i}` })),
    [faqItems]
  );
  const jsonLd = useMemo(() => faqJsonLd(allItems), [allItems]);

  // Lien « Questions fréquentes sur le séjour » (#faq-sejour) : active le filtre Séjour.
  useEffect(() => {
    const apply = () => {
      if (window.location.hash === "#faq-sejour") {
        setActiveFilter("sejour");
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  // Le bouton « retour en haut » s'efface quand la carte Bilan est à l'écran (desktop).
  useEffect(() => {
    const card = document.querySelector(".faq2-bilan");
    if (!card || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("faq-bilan-visible", entry.isIntersecting);
    });
    observer.observe(card);
    return () => {
      observer.disconnect();
      document.body.classList.remove("faq-bilan-visible");
    };
  }, []);

  // Ouvrir une question en referme une autre (souvent au-dessus) : le contenu glisse sous le doigt.
  // On garde la question touchée à la même hauteur d'écran pendant l'animation (pas de saut).
  function handleValueChange(value) {
    const trigger = document.activeElement?.closest?.(".faq2-trigger");
    setOpenValue(value);
    if (!trigger) return;
    const top = trigger.getBoundingClientRect().top;
    const start = performance.now();
    const keep = () => {
      const delta = trigger.getBoundingClientRect().top - top;
      if (Math.abs(delta) > 0.5) window.scrollBy({ top: delta, behavior: "instant" });
      if (performance.now() - start < 320) requestAnimationFrame(keep);
    };
    requestAnimationFrame(keep);
  }

  const counts = useMemo(
    () =>
      Object.fromEntries(
        FAQ_FILTERS.map((f) => [f.id, allItems.filter((i) => i.category === f.id).length])
      ),
    [allItems]
  );
  const filter = FAQ_FILTERS.find((f) => f.id === activeFilter) ?? FAQ_FILTERS[0];
  const items = allItems.filter((item) => item.category === filter.id);
  const n = items.length;
  const urgent = items.find((i) => i.urgent);
  // Une seule question en encadré « urgence » ; les autres restent dans la liste.
  const regular = items.filter((i) => i !== urgent);

  return (
    <section className="kuem-section faq2-section" id="faq" ref={sectionRef}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <div className="kuem-hero-shell faq2-shell">
        <span id="faq-sejour" className="faq2-anchor" aria-hidden="true" />
        <div>
          <span className="kuem-eyebrow">QUESTIONS FRÉQUENTES</span>
          <h2 className="faq2-title">
            {n} question{n > 1 ? "s" : ""} {filter.title}
          </h2>
        </div>

        <div className="faq2-filters" role="group" aria-label="Filtrer les questions par thème">
          {FAQ_FILTERS.map((tab) => {
            const isSelected = tab.id === activeFilter;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`faq2-filter ${isSelected ? "is-selected" : ""}`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="faq-active-tab"
                    className="mpe-21-tab-bg"
                    transition={{ type: "spring", stiffness: 400, damping: 33, mass: 0.85 }}
                    aria-hidden="true"
                  />
                )}
                <span className="faq2-filter-label">{tab.label}</span>
                <span className="faq2-filter-count">{counts[tab.id]}</span>
              </button>
            );
          })}
        </div>

        <div className="faq2-grid">
          <div className="faq2-col">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={filter.id}
                {...swapProps(reduceMotion)}
              >
                {urgent && (
                  <div className="faq2-item is-urgent">
                    <span className="faq2-urgent-badge">
                      <span className="faq2-urgent-dot" aria-hidden="true" />
                      URGENCE
                    </span>
                    <h3 className="faq2-urgent-q">{urgent.question}</h3>
                    <p className="faq2-urgent-a">{urgent.answer}</p>
                    <a href={coord.telHref} className="faq2-call">
                      <Phone size={18} aria-hidden="true" /> Appeler le {coord.telephone}
                    </a>
                  </div>
                )}
                <AccordionPrimitive.Root
                  type="single"
                  collapsible
                  value={openValue}
                  onValueChange={handleValueChange}
                  className="faq2-list"
                >
                  {regular.map((item) => (
                    <AccordionPrimitive.Item
                      key={item.value}
                      value={item.value}
                      className="faq2-item"
                    >
                      <AccordionPrimitive.Header className="faq2-header">
                        <AccordionPrimitive.Trigger className="faq2-trigger">
                          <span className="faq2-question">{item.question}</span>
                          <span className="faq2-orb" aria-hidden="true">
                            <Plus size={18} strokeWidth={2.25} className="faq2-orb-icon" />
                          </span>
                        </AccordionPrimitive.Trigger>
                      </AccordionPrimitive.Header>
                      {/* forceMount : la réponse reste dans le DOM (masquée à l'écran et aux lecteurs d'écran) */}
                      <AccordionPrimitive.Content forceMount className="faq2-content">
                        <div className="faq2-answer">
                          <p>{item.answer}</p>
                        </div>
                      </AccordionPrimitive.Content>
                    </AccordionPrimitive.Item>
                  ))}
                </AccordionPrimitive.Root>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.aside
            className="faq2-bilan"
            aria-label="Prendre rendez-vous"
            {...revealProps(Boolean(reduceMotion), { delay: 0.12, y: 20 })}
          >
            <div className="faq2-bilan-media">
              <img
                src="/assets/img/hero-palais-justice.jpg"
                alt="Colonnade en pierre du Palais de Justice de Paris"
                width="1600"
                height="1067"
                loading="lazy"
                decoding="async"
                className="faq2-bilan-photo"
              />
              <div className="faq2-bilan-fade" aria-hidden="true" />
            </div>
            <div className="faq2-bilan-body">
              <span className="faq2-bilan-badge">Paris 17e · Visio · FR / EN / IT</span>
              <h3 className="faq2-bilan-title">Une situation particulière ?</h3>
              <p className="faq2-bilan-desc">
                Nous faisons le point sur votre parcours, vérifions vos pièces et définissons
                ensemble les démarches adaptées à votre situation.
              </p>
              <a href="#contact" className="faq2-bilan-cta">
                Prendre rendez-vous <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href={coord.telHref} className="faq2-bilan-phone">
                ou appelez le {coord.telephone}
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
