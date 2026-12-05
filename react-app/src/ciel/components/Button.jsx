import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

const MotionLink = motion.create(Link);
const SPRING = { type: "spring", stiffness: 520, damping: 30 };

/** Bouton / lien stylé. `to` = route interne, `href` = ancre ou lien externe, sinon <button>. Micro-interaction hover / tap (transform seul). */
export default function Button({ variant = "jaune", to, href, children, className = "", icon, ...rest }) {
  const reduit = useReducedMotion();
  const cls = `cl-btn cl-btn-${variant}${className ? ` ${className}` : ""}`;
  const gestes = reduit || rest.disabled ? {} : { whileHover: { scale: 1.025 }, whileTap: { scale: 0.97 }, transition: SPRING };
  const contenu = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );
  if (to) {
    return (
      <MotionLink to={to} className={cls} {...gestes} {...rest}>
        {contenu}
      </MotionLink>
    );
  }
  if (href) {
    return (
      <motion.a href={href} className={cls} {...gestes} {...rest}>
        {contenu}
      </motion.a>
    );
  }
  return (
    <motion.button type="button" className={cls} {...gestes} {...rest}>
      {contenu}
    </motion.button>
  );
}
