/**
 * Envoi d'e-mails via EmailJS — partagé par le formulaire de contact et, tant
 * que Supabase n'est pas activé, par la transmission des diagnostics.
 *
 * Mêmes service, modèle et clé publique que le formulaire de contact
 * d'origine (identifiants publics par nature, pas des secrets), avec le
 * service de secours si le principal échoue.
 */
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_3zcdv5d";
const SERVICE_SECOURS = "service_j4t067u";
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_xenqup4";
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "3yD_3mK4P-9lXu5mf";
export const DESTINATAIRE = "moradeke.badirou@avocat.fr";

async function requete(serviceId, templateParams) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: TEMPLATE_ID,
      user_id: PUBLIC_KEY,
      template_params: templateParams,
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(detail || `Erreur EmailJS (${res.status})`);
  }
}

/** Envoie le modèle EmailJS du cabinet ; bascule sur le service de secours. */
export async function envoyerEmail(templateParams) {
  const params = { to_name: "Maître Badirou", to_email: DESTINATAIRE, ...templateParams };
  try {
    await requete(SERVICE_ID, params);
  } catch (erreur) {
    if (SERVICE_ID === SERVICE_SECOURS) throw erreur;
    await requete(SERVICE_SECOURS, params);
  }
}
