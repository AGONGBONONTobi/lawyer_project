import { useEffect, useRef, useState } from "react";

const TEXTE = "BARREAU DE PARIS · 2 RUE MARIOTTE · 75017 ·";

/** Frise micro-texte de pied de hero : nombre entier de répétitions, reste centré. */
export default function Frise() {
  const boxRef = useRef(null);
  const measureRef = useRef(null);
  const [n, setN] = useState(1);
  useEffect(() => {
    const box = boxRef.current;
    const m = measureRef.current;
    if (!box || !m) return undefined;
    const compute = () => {
      const unit = m.getBoundingClientRect().width;
      if (unit > 0) setN(Math.max(1, Math.floor(box.clientWidth / unit)));
    };
    compute();
    document.fonts?.ready.then(compute);
    const ro = new ResizeObserver(compute);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="pa-frise" aria-hidden="true" ref={boxRef}>
      <span className="pa-frise-measure" ref={measureRef}>{TEXTE + " "}</span>
      <span className="pa-frise-line">{Array.from({ length: n }, () => TEXTE).join(" ")}</span>
    </div>
  );
}
