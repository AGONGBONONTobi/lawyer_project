// Envoi EmailJS : logique et identifiants par défaut repris tels quels de components/Contact.jsx.
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_3zcdv5d";
const EMAILJS_FALLBACK_SERVICE_ID = "service_j4t067u";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_xenqup4";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "3yD_3mK4P-9lXu5mf";
const DESTINATAIRE = "moradeke.badirou@avocat.fr";

async function envoyerRequeteEmailJS(serviceId, templateParams) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: templateParams,
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(errText || `Erreur EmailJS (${res.status})`);
  }
}

export async function envoyerAvecEmailJS({ nom, email, telephone, sujet, message }) {
  const templateParams = {
    to_name: "Maître Badirou",
    from_name: nom,
    name: nom,
    email,
    from_email: email,
    reply_to: email,
    phone: telephone || "Non renseigné",
    subject: sujet,
    message,
    to_email: DESTINATAIRE,
  };
  try {
    await envoyerRequeteEmailJS(EMAILJS_SERVICE_ID, templateParams);
  } catch (firstErr) {
    if (EMAILJS_SERVICE_ID !== EMAILJS_FALLBACK_SERVICE_ID) {
      await envoyerRequeteEmailJS(EMAILJS_FALLBACK_SERVICE_ID, templateParams);
    } else {
      throw firstErr;
    }
  }
}
