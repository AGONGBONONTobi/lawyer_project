import { Accordion } from "radix-ui";
import { FAQ_ITEMS } from "../data/faq";

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
}).replace(/</g, "\\u003c");

/** FAQ en accordéon (contenu de components/FAQ.jsx). Filets 1 px, Atkinson, aucune ombre. */
export default function PageFaq() {
  return (
    <section className="pa-page pa-faq" data-pa-page="6" data-pa-theme="light" aria-labelledby="pa-faq-h">
      <span id="faq" className="pa-anchor" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <div className="pa-faq-in">
        <h2 id="pa-faq-h" className="pa-h3">Questions fréquentes</h2>
        <Accordion.Root type="single" collapsible className="pa-faq-list">
          {FAQ_ITEMS.map((it) => (
            <Accordion.Item key={it.value} value={it.value} className="pa-faq-item">
              <Accordion.Header asChild>
                <h3 className="pa-faq-h">
                  <Accordion.Trigger className="pa-faq-trigger">
                    <span>{it.question}</span>
                    <span className="pa-faq-icon" aria-hidden="true" />
                  </Accordion.Trigger>
                </h3>
              </Accordion.Header>
              <Accordion.Content className="pa-faq-content">
                <p>{it.answer}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
