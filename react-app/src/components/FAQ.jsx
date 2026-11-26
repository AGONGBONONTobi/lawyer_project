import { useEffect, useMemo, useState } from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Phone, Plus } from "lucide-react";
import { SPRING_PILL, revealProps, swapProps } from "../lib/motion";
import { TextMaskReveal } from "./motion/MotionPrimitives";

const CONFIRM = " Selon votre situation, le cabinet confirme au rendez-vous.";

const FAQ_FILTERS = [
  {
    id: "sejour",
    label: "Séjour & OQTF",
    title: "sur le séjour et l’OQTF",
    intent: "Décision de la préfecture, OQTF, titre de séjour.",
  },
  {
    id: "nationalite",
    label: "Nationalité",
    title: "sur la nationalité",
    intent: "Filiation, réforme 2026, examen civique, recours.",
  },
  {
    id: "cout",
    label: "Coût",
    title: "sur le coût et les rendez-vous",
    intent: "Bilan de 1 h, forfait et rendez-vous à distance.",
  },
];

// Sources : réponses reprises de l'ancien FAQ.jsx ou de Nationalite.jsx
// (OQTF_DELAIS, SEJOUR_SITUATIONS, glossaire « En clair »).
// TODO (à valider par la cliente, aucun prix OQTF dans new_direction/) :
//   question « Combien coûte un recours OQTF ? » — NE PAS publier sans réponse validée.
const FAQ_ITEMS = [
  {
    value: "urgence-oqtf",
    category: "sejour",
    urgent: true,
    question: "J’ai reçu une OQTF : que faire maintenant ?",
    answer:
      "Photographiez l’arrêté complet (recto/verso et mention d’heure de remise) et appelez le cabinet sans attendre." +
      CONFIRM,
  },
  {
    value: "titre-expire",
    category: "sejour",
    question: "Mon titre expire et la préfecture ne répond pas : que faire ?",
    answer:
      "Dépôt ANEF ou guichet, rupture de récépissé, retard d’instruction, mise en demeure préfectorale : ces situations de renouvellement font partie de celles que le cabinet traite. ANEF : la plateforme en ligne de l’administration pour déposer sa demande de titre de séjour. Récépissé : le document remis en préfecture qui prouve le dépôt de votre demande." +
      CONFIRM,
  },
  {
    value: "delai-oqtf",
    category: "sejour",
    question: "Quel délai pour contester une OQTF ?",
    answer:
      "Trois cas existent : 48 heures en cas de placement en rétention ; 7 jours en cas d’assignation à résidence ou de détention (jugement en 15 jours, à juge unique) ; 1 mois dans le cas général (jugement en 6 mois, en formation collégiale). Ces délais sont très courts et dépendent de votre situation : vérifiez la mention qui figure sur l’arrêté. Régime particulier pour les personnes déboutées de l’asile : à vérifier au rendez-vous." +
      CONFIRM,
  },
  {
    value: "effet-suspensif",
    category: "sejour",
    question: "Que veut dire « effet suspensif » ?",
    answer:
      "Effet suspensif : tant que le délai de recours court, puis tant que le tribunal saisi n’a pas jugé, la mesure d’éloignement ne peut pas être exécutée." +
      CONFIRM,
  },
  {
    value: "etudiant-contrat",
    category: "sejour",
    question: "Je suis étudiant et j’ai un contrat : quel titre ?",
    answer:
      "Le cabinet accompagne le passage du statut étudiant à salarié, la carte de séjour talent, l’autorisation de travail et le contrat. Une offre dédiée aux employeurs existe aussi (section Employeurs)." +
      CONFIRM,
  },
  {
    value: "carte-resident",
    category: "sejour",
    question: "Comment accéder à la carte de résident 10 ans ?",
    answer:
      "Carte de résident 10 ans, ou « résidence longue » : le cabinet vérifie vos conditions de séjour régulier et d’intégration pour y accéder. Une première carte exige notamment le niveau B1 de français et l’examen civique (dispense à partir de 65 ans)." +
      CONFIRM,
  },
  {
    value: "deja-francais",
    category: "nationalite",
    question: "Comment savoir si je suis déjà français ?",
    answer:
      "Par filiation (parent français) : le cabinet vérifie vos actes d’état civil pour demander un Certificat de Nationalité Française (CNF). Le certificat de nationalité française est délivré par le directeur des services de greffe judiciaires du tribunal judiciaire (art. 31 C. civ.).",
  },
  {
    value: "niveau-2026",
    category: "nationalite",
    question: "Quel niveau de français faut-il en 2026 ?",
    answer:
      "Depuis le 1er janvier 2026 : niveau B2 requis pour la naturalisation, la réintégration par décret et le mariage (hors dispenses légales).",
  },
  {
    value: "examen-civique",
    category: "nationalite",
    question: "Qui doit passer l’examen civique ?",
    answer:
      "En matière de nationalité : la naturalisation et la réintégration par décret. Les déclarations familiales (mariage, ascendant, frère ou sœur) en sont dispensées. Depuis le 1er janvier 2026, un examen civique est aussi exigé pour une première carte de séjour pluriannuelle ou une carte de résident.",
  },
  {
    value: "frere-soeur",
    category: "nationalite",
    question: "Mon frère ou ma sœur est français : suis-je éligible ?",
    answer:
      "Possible par déclaration (Art. 21-13-2 C. civ.), sous conditions : être majeur, résider en France de façon habituelle et régulière depuis l’âge de 6 ans, y avoir suivi sa scolarité obligatoire, et avoir un frère ou une sœur né en France et devenu français (art. 21-7 ou 21-11)." +
      CONFIRM,
  },
  {
    value: "ajournee-refusee",
    category: "nationalite",
    question: "Demande ajournée ou refusée : quel délai ?",
    answer:
      "Un recours administratif préalable obligatoire (RAPO) est à adresser au ministre dans les 2 mois suivant la notification. Transmettez la décision immédiatement au cabinet.",
  },
  {
    value: "bilan-150",
    category: "cout",
    question: "Comment fonctionnent les 150 € TTC déduits ?",
    answer:
      "Le Bilan (1h · 150 € TTC) est intégralement déduit de votre forfait (ex. Naturalisation 2 160 € TTC payable en 3× sans frais). Hors débours et traductions. Convention d’honoraires écrite préalable (RIN).",
  },
  {
    value: "visio-cabinet",
    category: "cout",
    question: "Visio ou cabinet ?",
    answer:
      "Les deux : rendez-vous au cabinet (2 Rue Mariotte, 75017 Paris) ou en visioconférence, en français, anglais ou italien.",
  },
];

const FAQ_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
}).replace(/</g, "\\u003c");

export default function FAQ({ sectionRef }) {
  const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState("sejour");
  const [openValue, setOpenValue] = useState("");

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
        FAQ_FILTERS.map((f) => [f.id, FAQ_ITEMS.filter((i) => i.category === f.id).length])
      ),
    []
  );
  const filter = FAQ_FILTERS.find((f) => f.id === activeFilter) ?? FAQ_FILTERS[0];
  const items = FAQ_ITEMS.filter((item) => item.category === filter.id);
  const n = items.length;
  const urgent = items.find((i) => i.urgent);
  const regular = items.filter((i) => !i.urgent);

  return (
    <section className="kuem-section faq2-section" id="faq" ref={sectionRef}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: FAQ_JSON_LD }} />

      <div className="kuem-hero-shell faq2-shell">
        <span id="faq-sejour" className="faq2-anchor" aria-hidden="true" />
        <motion.div {...revealProps(reduceMotion)}>
          <span className="kuem-eyebrow">05 · QUESTIONS FRÉQUENTES</span>
          <TextMaskReveal as="h2" className="faq2-title">
            {n} question{n > 1 ? "s" : ""} {filter.title}
          </TextMaskReveal>
        </motion.div>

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
                    layoutId={reduceMotion ? undefined : "faq2-filter-active"}
                    className="faq2-filter-active-bg"
                    aria-hidden="true"
                    transition={reduceMotion ? { duration: 0 } : SPRING_PILL}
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
                    <a href="tel:0671429695" className="faq2-call">
                      <Phone size={18} aria-hidden="true" /> Appeler le 06 71 42 96 95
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

          <aside className="faq2-bilan" aria-label="Prendre rendez-vous">
            <div className="faq2-bilan-media">
              <img
                src="/assets/img/cabinet-paris17-salon.jpg"
                alt="Salon lumineux du cabinet de Maître Moradéké Badirou à Paris 17e"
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
                Analyse complète de votre parcours et devis écrit préalable — 100 % déduit du
                forfait.
              </p>
              <a href="#contact" className="faq2-bilan-cta">
                Bilan 150 € TTC <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href="tel:0671429695" className="faq2-bilan-phone">
                ou appelez le 06 71 42 96 95
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
