import { useEffect, useRef, useState } from "react";
import { Dialog } from "radix-ui";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
import Button from "./Button";
import Wordmark from "./Wordmark";
import { EASE } from "../lib/motion";
import { NAV_LINKS, TEL_AFFICHE, TEL_HREF } from "../lib/nav";

const MENU = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28, ease: EASE, staggerChildren: 0.04, delayChildren: 0.06 } },
  exit: { opacity: 0, y: 8, transition: { duration: 0.18, ease: "easeIn" } },
};
const LIEN = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
};

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const bouton = useRef(null);
  const reduit = useReducedMotion();
  const { scrollY } = useScroll();
  const ombre = useTransform(scrollY, [0, 96], [0, 1]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const Item = reduit ? "li" : motion.li;
  const itemProps = reduit ? {} : { variants: LIEN };

  return (
    <header className={`cl-header${scrolled ? " is-scrolled" : ""}`}>
      <motion.span className="cl-header-ombre" aria-hidden="true" style={{ opacity: ombre }} />
      <div className="cl-header-in">
        <Wordmark />
        <nav className="cl-nav" aria-label="Principal">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="cl-header-cta">
          <Button variant="contour" href="#contact">
            Prendre rendez-vous
          </Button>
          <Button variant="jaune" to="/diagnostic">
            Faire le diagnostic gratuit
          </Button>
        </div>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button ref={bouton} type="button" className="cl-menu-btn">
              <Menu size={22} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </Dialog.Trigger>
          <AnimatePresence>
            {open && (
              <Dialog.Portal forceMount>
                <Dialog.Content forceMount asChild aria-describedby={undefined}>
                  <motion.div
                    className="ciel cl-menu"
                    {...(reduit ? {} : { variants: MENU, initial: "hidden", animate: "show", exit: "exit" })}
                  >
                    <Dialog.Title className="cl-sr">Menu</Dialog.Title>
                    <div className="cl-menu-top">
                      <Wordmark />
                      <Dialog.Close asChild>
                        <button type="button" className="cl-menu-btn">
                          <X size={22} aria-hidden="true" />
                          <span>Fermer</span>
                        </button>
                      </Dialog.Close>
                    </div>
                    <nav aria-label="Menu mobile">
                      <ul>
                        {NAV_LINKS.map((l) => (
                          <Item key={l.href} {...itemProps}>
                            <a href={l.href} onClick={() => setOpen(false)}>
                              {l.label}
                            </a>
                          </Item>
                        ))}
                      </ul>
                    </nav>
                    <div className="cl-menu-actions">
                      <Button variant="jaune" to="/diagnostic" onClick={() => setOpen(false)}>
                        Faire le diagnostic gratuit
                      </Button>
                      <Button variant="contour" href={TEL_HREF}>
                        Appeler le {TEL_AFFICHE}
                      </Button>
                    </div>
                  </motion.div>
                </Dialog.Content>
              </Dialog.Portal>
            )}
          </AnimatePresence>
        </Dialog.Root>
      </div>
    </header>
  );
}
