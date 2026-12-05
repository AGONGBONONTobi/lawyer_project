import { Fragment } from "react";

/** « 1er » → 1<sup>er</sup> dans un texte courant (les chaînes des données restent en texte brut). */
export function fr(texte) {
  if (typeof texte !== "string") return texte;
  return texte.split(/(\b1er\b)/).map((part, i) =>
    part === "1er" ? (
      <Fragment key={i}>
        1<sup>er</sup>
      </Fragment>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}
