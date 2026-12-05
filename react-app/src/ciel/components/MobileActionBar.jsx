import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import Button from "./Button";
import { TEL_HREF } from "../lib/nav";

/** Barre fixe < 768 px, visible après la sortie du hero (DESIGN.md 5.3). */
export default function MobileActionBar() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setOn(!e.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`cl-actionbar${on ? " is-on" : ""}`} role="region" aria-label="Actions rapides" aria-hidden={!on}>
      <Button variant="jaune" to="/diagnostic" tabIndex={on ? 0 : -1}>
        Diagnostic gratuit
      </Button>
      <Button variant="contour" href={TEL_HREF} icon={<Phone size={18} aria-hidden="true" />} tabIndex={on ? 0 : -1} aria-label="Appeler le cabinet">
        Appeler
      </Button>
    </div>
  );
}
