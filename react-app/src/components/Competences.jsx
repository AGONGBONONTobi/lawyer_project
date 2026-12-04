import DomainCards from "./DomainCards";

export default function Competences({ sectionRef }) {
  return (
    <section className="kuem-section mpe-section-cream" id="competences" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-section-head">
          <div>
            <span className="kuem-eyebrow">AUTRES COMPÉTENCES DU CABINET</span>
            <h2 className="kuem-title">
              Droit commercial, famille &amp; droit des étrangers.
            </h2>
          </div>

          <p className="kuem-sejour-hint">
            Sélectionnez un domaine pour afficher le détail.
          </p>
        </div>

        <DomainCards />
      </div>
    </section>
  );
}
