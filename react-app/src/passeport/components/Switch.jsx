import { useId } from "react";

/** Interrupteur role="switch" : piste + pastille, un seul libellé. Cible 56 x 44 min. */
export default function Switch({ checked, onChange, label }) {
  const id = useId();
  return (
    <div className="pa-switch-row">
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className="pa-switch"
        onClick={() => onChange(!checked)}
      >
        <span className="pa-switch-thumb" />
      </button>
      <label htmlFor={id} className="pa-switch-label" aria-hidden="true">{label}</label>
    </div>
  );
}
