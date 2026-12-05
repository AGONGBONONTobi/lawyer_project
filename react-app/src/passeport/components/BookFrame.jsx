/** Cadre photo « page de livret » (DESIGN.md 2.6) : 5:7, filet irisé 1 px, aucune ombre. */
export default function BookFrame({ children, caption, className = "", wide = false, ...rest }) {
  return (
    <figure className={`pa-bookwrap ${className}`} {...rest}>
      <div className={`pa-book${wide ? " pa-book--wide" : ""}`}>
        <div className="pa-book-media">{children}</div>
      </div>
      {caption ? <figcaption className="pa-caption">{caption}</figcaption> : null}
    </figure>
  );
}
