import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const FAQ_FILTERS = [
  { id: "all", label: "Toutes" },
  { id: "nationalite", label: "Nationalité & 2026" },
  { id: "tarifs", label: "Tarifs & Recours" },
];

const FAQ_ITEMS = [
  {
    value: "nationalite-1",
    category: "nationalite",
    tag: "FILIATION & CNF",
    question: "Comment savoir si je suis déjà français ?",
    answer:
      "Par filiation (parent français) ou possession d’état : le cabinet vérifie vos actes d’état civil pour demander un Certificat de Nationalité Française (CNF).",
  },
  {
    value: "nationalite-2",
    category: "nationalite",
    tag: "RÉFORME 2026 · B2",
    question: "Quel niveau de français faut-il en 2026 ?",
    answer:
      "Depuis le 1er janvier 2026 : niveau B2 requis pour la naturalisation, la réintégration par décret et le mariage (hors dispenses légales).",
  },
  {
    value: "nationalite-5",
    category: "nationalite",
    tag: "RÉFORME 2026 · CIVIQUE",
    question: "Qui doit passer l’examen civique ?",
    answer:
      "Uniquement la naturalisation et la réintégration par décret. Les déclarations familiales (mariage, ascendant, frère/sœur) en sont dispensées.",
  },
  {
    value: "nationalite-3",
    category: "tarifs",
    tag: "RECOURS",
    question: "Demande ajournée ou refusée : quel délai ?",
    answer:
      "Le délai court dès la notification (recours hiérarchique RAPO ou tribunal selon l’acte). Transmettez la décision immédiatement au cabinet.",
  },
  {
    value: "nationalite-4",
    category: "nationalite",
    tag: "FRÈRE OU SŒUR",
    question: "Mon frère ou ma sœur est français : suis-je éligible ?",
    answer:
      "Oui par déclaration (Art. 21-13-2 C. civ.) si vous êtes majeur, résidez en France depuis l’âge de 6 ans et y avez suivi votre scolarité obligatoire.",
  },
  {
    value: "nationalite-6",
    category: "tarifs",
    tag: "TARIFS & 3×",
    question: "Comment fonctionnent les 150 € TTC déduits ?",
    answer:
      "Le Bilan (1h · 150 € TTC) est intégralement déduit de votre forfait (ex. Naturalisation 2 160 € TTC payable en 3× sans frais). Hors débours et traductions.",
  },
  {
    value: "nationalite-7",
    category: "tarifs",
    tag: "PARIS 17E & VISIO",
    question: "Peut-on tout faire à distance ?",
    answer:
      "Oui : rendez-vous au cabinet (2 Rue Mariotte, 75017 Paris) ou en visioconférence, en français, anglais ou italien.",
  },
];

export default function FAQ({ sectionRef }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const reduceMotion = useReducedMotion();

  const filteredItems =
    activeFilter === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section className="kuem-section" id="faq" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-section-head">
          <div>
            <span className="kuem-eyebrow">05 · RÉPONSES DIRECTES (FAQ)</span>
            <h2 className="kuem-title">7 réponses claires avant de démarrer.</h2>
          </div>

          <div
            className="kuem-filter-pills"
            role="group"
            aria-label="Filtrer les questions par thème"
          >
            {FAQ_FILTERS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`kuem-filter-pill ${isSelected ? "is-selected" : ""}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "kuem-faq-filter-pill"}
                      className="kuem-filter-pill-bg"
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  <span className="kuem-filter-pill-label">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="kuem-faq-spread">
          {/* Carte latérale sticky sur fond Vert Forêt #1B312A */}
          <aside className="kuem-faq-sticky-col" aria-label="Prendre rendez-vous">
            <div className="kuem-faq-sticky-card">
              <span className="kuem-faq-sticky-eyebrow">UNE SITUATION PARTICULIÈRE ?</span>
              <h3 className="kuem-faq-sticky-title">Bilan nationalité 1h · 150 € TTC</h3>
              <p className="kuem-faq-sticky-desc">
                Analyse complète de votre parcours et devis écrit préalable — 100 % déduit du
                forfait.
              </p>

              <div className="kuem-faq-sticky-actions">
                <a href="#contact" className="kuem-cta-pill is-sun">
                  Choisir un créneau <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href="tel:0671429695" className="kuem-faq-phone-link">
                  <Phone size={15} aria-hidden="true" /> 06 71 42 96 95
                </a>
              </div>
            </div>
          </aside>

          {/* Accordéon épuré avec transition AnimatePresence */}
          <div className="kuem-faq-list-col">
            <div className="kuem-faq-accordion-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFilter}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={
                    reduceMotion ? { duration: 0 } : { duration: 0.2, ease: SMOOTH_EASE }
                  }
                >
                  <Accordion type="multiple" className="kuem-faq-accordion">
                    {filteredItems.map((item) => (
                      <AccordionItem
                        key={item.value}
                        value={item.value}
                        className="kuem-faq-item"
                      >
                        <AccordionTrigger className="kuem-faq-trigger">
                          <span className="kuem-faq-trigger-inner">
                            <span className="kuem-faq-item-tag">{item.tag}</span>
                            <span>{item.question}</span>
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="kuem-faq-content">
                          {item.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
