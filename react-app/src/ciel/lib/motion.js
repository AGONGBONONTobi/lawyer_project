// Réglages d'animation partagés (Motion). Durées courtes, easing « out expo » doux.
export const EASE = [0.22, 1, 0.36, 1];
export const VIEW = { once: true, amount: 0.2, margin: "0px 0px -6% 0px" };

export const ITEM = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export const container = (stagger = 0.09, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
