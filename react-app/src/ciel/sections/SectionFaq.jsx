import { useState } from "react";
import { Accordion } from "radix-ui";
import { motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import Button from "../components/Button";
import Reveal from "../components/Reveal";
import { Stagger, StaggerItem } from "../components/Stagger";
import { EASE } from "../lib/motion";
import { fr } from "../lib/typo";
import { FAQ_ITEMS } from "../../passeport/data/faq";

export default function SectionFaq() {
  const [ouvert, setOuvert] = useState("");
  const reduit = useReducedMotion();
  const duree = reduit ? 0 : 0.32;
  return (
    <section id="faq" aria-labelledby="titre-faq" className="cl-section">
      <div className="cl-wrap">
        <Reveal className="cl-faq-tete">
          <h2 id="titre-faq">Questions fréquentes</h2>
        </Reveal>
        <Accordion.Root type="single" collapsible className="cl-faq" value={ouvert} onValueChange={setOuvert} asChild>
          <Stagger gap={0.05}>
            {FAQ_ITEMS.map((q) => {
              const est = ouvert === q.value;
              return (
                <Accordion.Item key={q.value} value={q.value} className="cl-faq-item" asChild>
                  <StaggerItem>
                    <Accordion.Header asChild>
                      <h3>
                        <Accordion.Trigger className="cl-faq-trigger">
                          <span>{q.question}</span>
                          <motion.span className="cl-faq-icone" aria-hidden="true" initial={false} animate={{ rotate: est ? 45 : 0 }} transition={{ duration: duree, ease: EASE }}>
                            <Plus size={24} />
                          </motion.span>
                        </Accordion.Trigger>
                      </h3>
                    </Accordion.Header>
                    <Accordion.Content forceMount asChild>
                      <motion.div
                        className="cl-faq-content"
                        initial={false}
                        animate={
                          est
                            ? { height: "auto", opacity: 1, visibility: "visible" }
                            : { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }
                        }
                        transition={{ duration: duree, ease: EASE }}
                      >
                        <p>{fr(q.answer)}</p>
                      </motion.div>
                    </Accordion.Content>
                  </StaggerItem>
                </Accordion.Item>
              );
            })}
          </Stagger>
        </Accordion.Root>
        <p className="cl-mention cl-faq-phrase">Chaque situation est différente&nbsp;: nous la vérifions ensemble au rendez-vous.</p>
        <div className="cl-actions cl-faq-fin">
          <Button variant="jaune" to="/diagnostic">
            Faire le diagnostic gratuit
          </Button>
          <Button variant="contour" href="#contact">
            Prendre rendez-vous
          </Button>
        </div>
      </div>
    </section>
  );
}
