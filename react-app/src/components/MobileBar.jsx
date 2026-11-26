export default function MobileBar() {
  return (
    <div className="mobile-bar" role="region" aria-label="Accès rapide mobile">
      <a href="tel:0671429695" className="mobile-bar-link" id="mobile-call">
        <svg className="icon" aria-hidden="true"><use href="#icon-phone"></use></svg>
        Appeler
      </a>
      <a href="#contact" className="mobile-bar-link mobile-bar-primary" id="mobile-rdv">
        Prendre rendez-vous
      </a>
    </div>
  );
}
