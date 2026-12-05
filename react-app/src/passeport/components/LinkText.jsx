import { Link } from "react-router-dom";
import { goTo } from "../lib/nav";

/**
 * Lien texte souligné 2 px, soulignement irisé 4 px au survol.
 * `to` : route interne ; `href="#ancre"` : ancre de la Home ; sinon lien externe.
 */
export default function LinkText({ to, href, children, className = "", onNavigate, ...rest }) {
  const cls = `pa-link ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  if (href && href.startsWith("#")) {
    return (
      <a
        href={href}
        className={cls}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
          e.preventDefault();
          onNavigate?.();
          goTo(href);
          history.replaceState(null, "", href);
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}
