import { useMemo } from "react";
import { CalendarDays, ExternalLink, Phone } from "lucide-react";
import { useCoordonnees } from "../lib/ContenuContext";

const RAW_CALENDLY_URL = (import.meta.env.VITE_CALENDLY_URL || "").trim();

function buildCalendlyUrl(rawUrl, diagInfo) {
  if (!rawUrl) return null;
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }
  const host = parsed.hostname.toLowerCase();
  if (parsed.protocol !== "https:" || (host !== "calendly.com" && !host.endsWith(".calendly.com"))) {
    return null;
  }

  const embed = new URL(parsed.toString());
  if (typeof window !== "undefined" && window.location.host) {
    embed.searchParams.set("embed_domain", window.location.host);
  }
  embed.searchParams.set("embed_type", "Inline");
  embed.searchParams.set("hide_gdpr_banner", "1");
  embed.searchParams.set("hide_landing_page_details", "1");
  embed.searchParams.set("background_color", "fdfaf5");
  embed.searchParams.set("text_color", "111111");
  embed.searchParams.set("primary_color", "8a6e2a");

  if (diagInfo?.nom) embed.searchParams.set("name", diagInfo.nom);
  if (diagInfo?.email) embed.searchParams.set("email", diagInfo.email);

  return {
    directUrl: parsed.toString(),
    embedUrl: embed.toString(),
  };
}

/**
 * Widget Calendly inline aux couleurs du cabinet (#FAF8F4 / #1B312A / #141413).
 * Piloté par `VITE_CALENDLY_URL` (HTTPS calendly.com uniquement).
 * Si la variable n'est pas encore renseignée, affiche un état de repli propre
 * avec prise de rendez-vous directe par téléphone.
 */
export default function CalendlyEmbed() {
  const coord = useCoordonnees();
  const diagInfo = useMemo(() => {
    if (typeof window === "undefined") return null;
    try {
      return JSON.parse(sessionStorage.getItem("cabinet-dernier-diagnostic") || "null");
    } catch {
      return null;
    }
  }, []);

  const urls = useMemo(() => buildCalendlyUrl(RAW_CALENDLY_URL, diagInfo), [diagInfo]);

  if (!urls) {
    return (
      <div className="kuem-calendly-fallback" role="region" aria-label="Agenda Calendly en attente de configuration">
        <div className="kuem-calendly-fallback-icon" aria-hidden="true">
          <CalendarDays size={24} />
        </div>
        <h3>Agenda Calendly prêt à être connecté</h3>
        <p>
          Renseignez <code>VITE_CALENDLY_URL</code> (ex.{" "}
          <code>https://calendly.com/moradeke-badirou/bilan-1h</code>) dans votre fichier{" "}
          <code>.env</code> pour afficher les créneaux Calendly en direct ici.
        </p>
        <div className="kuem-calendly-fallback-actions">
          <a href={coord.telHref} className="kuem-cta-pill is-dark-pill">
            <Phone size={16} aria-hidden="true" />
            <span>Appeler le cabinet · {coord.telephone}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="kuem-calendly-wrap">
      {diagInfo?.id && (
        <p className="kuem-calendly-diag-note">
          Vos coordonnées issues du diagnostic (Réf. #{diagInfo.id.slice(0, 8).toUpperCase()}) sont pré-remplies dans Calendly.
        </p>
      )}

      <div className="kuem-calendly-frame-shell">
        <iframe
          title="Réserver un Bilan nationalité (1h) avec Maître Moradéké Badirou via Calendly"
          src={urls.embedUrl}
          className="kuem-calendly-iframe"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      <div className="kuem-calendly-footer">
        <span>Agenda sécurisé via Calendly · Confirmation immédiate par e-mail</span>
        <a
          href={urls.directUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="kuem-calendly-ext-link"
        >
          <span>Ouvrir dans un nouvel onglet</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
