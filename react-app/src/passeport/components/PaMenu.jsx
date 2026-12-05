import { useRef } from "react";
import { Dialog } from "radix-ui";
import { Link } from "react-router-dom";
import { goTo } from "../lib/nav";

const LIENS = [
  ["Nationalité", "voies"],
  ["Séjour", "sejour"],
  ["OQTF", "oqtf"],
  ["Honoraires", "honoraires"],
  ["Cabinet", "contact"],
];

/** Menu plein cadre (Radix Dialog : focus piégé, Échap ferme, focus rendu au bouton). */
export default function PaMenu({ open, onOpenChange, container, returnFocus }) {
  // La navigation attend la fermeture (levée du verrou de défilement de Radix).
  const pending = useRef(null);
  const go = (id) => (e) => {
    e.preventDefault();
    pending.current = id;
    onOpenChange(false);
  };
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal container={container}>
        <Dialog.Content
          id="pa-menu"
          className="pa-menu"
          aria-label="Menu principal"
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            returnFocus?.();
            const id = pending.current;
            pending.current = null;
            if (id) {
              goTo(id);
              history.replaceState(null, "", `#${id}`);
            }
          }}
        >
          <Dialog.Title className="pa-sr-only">Menu principal</Dialog.Title>
          <div className="pa-menu-top">
            <span className="pa-bar-name">Maître Moradéké Badirou</span>
            <Dialog.Close className="pa-menu-btn">Fermer</Dialog.Close>
          </div>
          <nav aria-label="Menu principal">
            <ul className="pa-menu-links">
              {LIENS.map(([label, id]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={go(id)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="pa-menu-sub">
            <li>
              <Link to="/diagnostic" onClick={() => onOpenChange(false)}>
                Diagnostic gratuit · 12 questions, 3 minutes
              </Link>
            </li>
            <li>
              <a href="#contact" onClick={go("contact")}>Bilan nationalité — 150 € TTC</a>
            </li>
          </ul>
          <a className="pa-menu-tel" href="tel:0671429695">
            OQTF ? Appeler Maître Badirou : 06 71 42 96 95
          </a>
          <p className="pa-menu-langs">Consultations en français, anglais, italien</p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
