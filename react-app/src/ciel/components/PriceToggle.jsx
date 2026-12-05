import { Switch } from "radix-ui";
import { motion, useReducedMotion } from "motion/react";

/** Interrupteur « Bilan déjà effectué ? » : libellé visible + états écrits Non / Oui. La pastille glisse en spring. */
export default function PriceToggle({ checked, onChange }) {
  const reduit = useReducedMotion();
  return (
    <div className="cl-toggle">
      <label htmlFor="cl-bilan-switch">Bilan de 150&nbsp;€ déjà effectué&nbsp;?</label>
      <div className="cl-toggle-etat">
        <span aria-hidden="true">Non</span>
        <Switch.Root id="cl-bilan-switch" className="cl-switch" checked={checked} onCheckedChange={onChange}>
          <Switch.Thumb asChild>
            <motion.span
              className="cl-switch-thumb"
              initial={false}
              animate={{ x: checked ? 27 : 3 }}
              transition={reduit ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 30 }}
            />
          </Switch.Thumb>
        </Switch.Root>
        <span aria-hidden="true">Oui</span>
      </div>
    </div>
  );
}
