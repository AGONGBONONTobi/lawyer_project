import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CONSENT_KEY = "badirou_consent_v1";
const LANG_KEY = "badirou_lang_v1";
const SIX_MONTHS_MS = 180 * 24 * 60 * 60 * 1000;

function detectBrowserLang() {
  if (typeof navigator === "undefined") return "fr";
  const raw = (navigator.language || navigator.languages?.[0] || "fr").toLowerCase();
  return raw.startsWith("en") ? "en" : "fr";
}

export function readConsent() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.savedAt || Date.now() - parsed.savedAt > SIX_MONTHS_MS) {
      localStorage.removeItem(CONSENT_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export const TRANSLATIONS = {
  fr: {
    skip: "Aller au contenu",
    nav: {
      accompagnement: "Accompagnement",
      diagnostic: "Diagnostic",
      honoraires: "Honoraires",
      nationalite: "Nationalité",
      sejour: "Titres de séjour",
      domaines: "Domaines",
      cabinet: "Le cabinet",
      questions: "Questions",
      rdv: "Rendez-vous",
      prendreRdv: "Prendre rendez-vous",
      appeler: "Appeler · 06 71 42 96 95",
    },
    hero: {
      kicker: "NATIONALITÉ FRANÇAISE · BARREAU DE PARIS",
      title: "Maître Moradéké Badirou",
      accroche: "Devenez français, ou vérifiez si vous l’êtes déjà.",
      lead: "Maître Moradéké Badirou étudie votre situation avec vous, constitue votre dossier et vous suit personnellement jusqu’à la décision, à Paris 17e ou en visioconférence.",
      ctaPrimary: "Prendre rendez-vous",
      ctaDiag: "Faire mon diagnostic gratuit",
      ctaDiagMeta: "12 questions · 3 min",
      foot1: "8 VOIES VERS LA NATIONALITÉ & RÉFORME 2026",
      foot2: "DIAGNOSTIC GRATUIT EN 3 MINUTES",
      foot3: "PARIS 17E & VISIOCONFÉRENCE · FR · EN · IT",
    },
    diag: {
      eyebrow: "DIAGNOSTIC NATIONALITÉ · GRATUIT",
      title: "Êtes-vous déjà français, ou pouvez-vous le devenir ?",
      lead: "Certaines personnes sont françaises sans le savoir, par un parent ou par leur histoire familiale. D’autres remplissent déjà les conditions d’une déclaration ou d’une naturalisation. Le diagnostic vous pose douze questions simples sur votre parcours et fait ressortir les pistes à examiner en priorité.",
      steps: [
        { num: "01", title: "Vous répondez", desc: "Naissance, famille, résidence, démarches passées : douze questions, environ trois minutes, sans créer de compte." },
        { num: "02", title: "Vous découvrez vos pistes", desc: "Jusqu’à trois voies du Code civil à étudier, expliquées simplement. C’est une orientation, pas une décision." },
        { num: "03", title: "Le cabinet prépare votre bilan", desc: "Si vous le souhaitez, vos réponses sont transmises au cabinet pour préparer le bilan d’une heure avec Maître Badirou." },
      ],
      cta: "Commencer le diagnostic",
      ctaBilan: "Réserver le bilan · 150 € TTC",
      note: "Orientation indicative, qui ne remplace pas une consultation. Aucun résultat n’est garanti.",
      cardStep: "Question 1 sur 12",
      cardHint: "Choisissez une réponse pour commencer",
      cardFoot: "Gratuit · Sans engagement · Environ 3 minutes",
    },
    honoraires: {
      eyebrow: "NOTE D’HONORAIRES",
      title: "Une facturation claire, expliquée avant chaque mission",
      intro: "Le montant des honoraires varie en fonction de la nature de la prestation, de la complexité de l’affaire et des enjeux du litige. Les honoraires sont fixés en toute transparence dès le premier rendez-vous, et une convention d’honoraires est systématiquement conclue avec le client avant le début des diligences.",
      modesLabel: "MODES DE FACTURATION",
      modes: [
        { title: "Facturation au temps passé", text: "Honoraires calculés sur la base du temps effectivement consacré au dossier." },
        { title: "Facturation au forfait", text: "Montant global défini à l’avance pour une prestation clairement délimitée." },
        { title: "Honoraires de résultat", text: "Complément d’honoraires convenu en fonction du résultat obtenu." },
        { title: "Abonnement", text: "Accompagnement juridique régulier, adapté aux besoins récurrents." },
      ],
      slipLabel: "CONSULTATION JURIDIQUE",
      slipText: "Le client expose sa problématique de manière exhaustive afin d’obtenir les premiers conseils et les solutions envisageables.",
      price: "150 €",
      priceDetail1: "TTC · 1 heure",
      priceDetail2: "Présentiel ou visioconférence",
      cta: "Réserver ma consultation",
      diagLink: "Pas encore sûr de votre situation ? Commencez par le diagnostic gratuit",
    },
    accomp: {
      eyebrow: "ACCOMPAGNEMENT",
      caption: "MAÎTRE MORADÉKÉ BADIROU · SUIVI PERSONNEL AU CABINET OU EN VISIO",
      title: "Un seul avocat à vos côtés, du premier rendez-vous jusqu’à la décision.",
      lead: "Les démarches en préfecture ou sur l’ANEF sont souvent longues et difficiles à lire. Au cabinet, vous échangez directement avec Maître Moradéké Badirou : chaque pièce est vérifiée ensemble et chaque courrier de l’administration vous est expliqué simplement.",
      cta: "Prendre rendez-vous pour un premier bilan",
      steps: [
        {
          num: "01",
          title: "Écoute et bilan d’une heure",
          desc: "On fait le point sur votre parcours, vos actes d’état civil et les voies ouvertes. Vous repartez avec une feuille de route claire et personnalisée.",
          detail: "Au cabinet (Paris 17e) ou en visioconférence, en français, anglais ou italien.",
        },
        {
          num: "02",
          title: "Constitution du dossier",
          desc: "Liste précise des justificatifs adaptés à votre situation, contrôle des traductions et rédaction juridique avant tout envoi.",
          detail: "Chaque pièce est relue avec vous pour éviter les motifs de refus ou d’irrecevabilité dès le dépôt.",
        },
        {
          num: "03",
          title: "Dépôt et suivi en préfecture",
          desc: "Dépôt sur l’ANEF ou en préfecture, suivi des délais, relances quand le dossier bloque et réponse aux demandes complémentaires.",
          detail: "Chaque courrier de l’administration vous est expliqué simplement, avec la marche à suivre immédiate.",
        },
        {
          num: "04",
          title: "Préparation d’entretien ou recours",
          desc: "Entraînement concret pour l’entretien d’assimilation et les règles 2026 (niveau B2, examen civique), ou recours en cas de refus ou d’ajournement.",
          detail: "Maître Badirou vous représente aussi devant le tribunal administratif si la décision doit être contestée.",
        },
      ],
    },
    voies: {
      eyebrow: "01 · NATIONALITÉ FRANÇAISE",
      title: "Huit voies vers la nationalité.",
      ctaDiag: "Faire le diagnostic gratuit",
      lead: "Il existe plusieurs façons de devenir français. Le cabinet vérifie les conditions avec vous.",
      note: "Depuis le 1er janvier 2026 : niveau B2 requis pour la naturalisation, la réintégration par décret et le mariage (hors dispenses légales).",
      disclaimer: "Ces descriptions sont des pistes à étudier, pas une liste exhaustive des conditions. Aucun résultat garanti.",
      items: [
        { title: "Filiation", short: "Vous avez au moins un parent français." },
        { title: "Possession d’état", short: "Vous avez été considéré comme Français pendant dix ans." },
        { title: "Réintégration", short: "Vous avez possédé la nationalité française dans le passé." },
        { title: "Ascendant de Français", short: "Vous avez au moins 65 ans, un enfant français et 25 ans de résidence." },
        { title: "Frère ou sœur de Français", short: "Vous résidez en France depuis l’âge de 6 ans avec un frère ou une sœur français." },
        { title: "Mariage", short: "Vous êtes marié à un conjoint français depuis au moins 4 ans." },
        { title: "Enfant adopté ou recueilli", short: "Adoption simple ou recueil en France pendant au moins 3 ou 5 ans." },
        { title: "Naturalisation par décret", short: "Vous résidez en France de manière régulière et continue (en principe 5 ans)." },
      ],
    },
    sejour: {
      eyebrow: "02 · TITRES DE SÉJOUR",
      title: "Titres de séjour : 4 situations fréquentes.",
      hint: "Accompagnement complet du dépôt en préfecture jusqu’au recours contentieux.",
      faqLink: "Questions fréquentes sur le séjour",
      cta: "Consulter",
      items: [
        {
          title: "Renouvellement",
          badge: "ANEF · Récépissé",
          detail: "Dépôt ANEF ou guichet, rupture de récépissé, retard d’instruction ou mise en demeure préfectorale.",
        },
        {
          title: "Vie familiale",
          badge: "Conjoint · Parent · Attaches",
          detail: "Carte vie privée et familiale (conjoint de Français, parent d’enfant français, liens personnels).",
        },
        {
          title: "Salarié & Statut",
          badge: "Étudiant → Salarié · Carte de séjour talent",
          detail: "Passage du statut étudiant à salarié, carte de séjour talent, autorisation de travail et contrat.",
        },
        {
          title: "Carte de résident",
          badge: "10 ans · Résidence longue",
          detail: "Accès à la carte de résident 10 ans, vérification des conditions de séjour régulier et d’intégration. Une première carte exige notamment le niveau B1 de français et l’examen civique (dispense à partir de 65 ans).",
        },
      ],
    },
    competences: {
      eyebrow: "03 · DOMAINES D’INTERVENTION",
      title: "Droit des étrangers & droit de la famille.",
      hint: "Sélectionnez un domaine pour afficher le détail.",
      cta: "Consulter",
    },
    cabinet: {
      eyebrow: "LE CABINET · MAÎTRE MORADÉKÉ BADIROU",
      title: "Avocate au Barreau de Paris, engagée à vos côtés.",
      bio: "Diplômée de l’EMLYON et d’un Master 2 en droit européen (Cergy), Maître Moradéké Badirou a prêté serment au Barreau de Paris en février 2024. Elle suit personnellement chaque dossier, en français, en anglais ou en italien, au cabinet rue Mariotte ou en visioconférence.",
      photo: "/assets/img/moradeke-badirou-portrait.jpg",
      badges: [
        { label: "Barreau de Paris", sub: "CAPA 2022 · Serment février 2024" },
        { label: "EMLYON & M2 Cergy", sub: "Juriste Manager International · Droit européen" },
        { label: "FR · EN · IT", sub: "Consultations en trois langues" },
        { label: "2 Rue Mariotte, Paris 17e", sub: "Au cabinet ou en visioconférence" },
      ],
      ctaRdv: "Prendre rendez-vous",
    },
    presentation: {
      eyebrow: "LE CABINET · MAÎTRE MORADÉKÉ BADIROU",
      title: "Défendre avec rigueur, conseiller avec clarté.",
      lead: "Chaque dossier est suivi personnellement par Maître Moradéké Badirou, du premier bilan jusqu’à la décision.",
      cta: "Prendre rendez-vous",
    },
    faq: {
      eyebrow: "QUESTIONS FRÉQUENTES",
      sideBadge: "Paris 17e · Visio · FR / EN / IT",
      sideTitle: "Une situation particulière ?",
      sideDesc: "Nous faisons le point sur votre parcours, vérifions vos pièces et définissons ensemble les démarches adaptées à votre situation.",
      sideCta: "Prendre rendez-vous",
      sidePhone: "ou appelez le 06 71 42 96 95",
    },
    contact: {
      eyebrow: "PRENDRE RENDEZ-VOUS",
      title: "Prendre rendez-vous.",
      ctaSlot: "Choisir un créneau",
      slotTitle: "Choisissez un créneau",
      slotNote: "Rendez-vous au cabinet (2 rue Mariotte, 75017 Paris) ou en visioconférence.",
      slotIntro: "Appelez le cabinet ou écrivez-nous : Maître Moradéké Badirou vous propose un créneau adapté, au cabinet à Paris 17e ou en visioconférence.",
      callCta: "Appeler le 06 71 42 96 95",
      formTitle: "Écrire au cabinet",
      nameLabel: "Nom complet",
      emailLabel: "Email",
      phoneLabel: "Téléphone",
      subjectLabel: "Sujet",
      messageLabel: "Message",
      sendCta: "Envoyer ma demande",
      sending: "Envoi en cours...",
      note1: "En envoyant ce formulaire, votre demande sera directement transmise à Maître Badirou.",
      note2Prefix: "Vos données servent uniquement à traiter votre demande et ne sont jamais cédées. Sans suite, elles sont supprimées dans un délai maximal de 3 ans. En savoir plus : ",
      privacyLink: "politique de confidentialité",
      infos: [
        { titre: "Par téléphone", texte: "06 71 42 96 95" },
        { titre: "Par e-mail", texte: "moradeke.badirou@avocat.fr" },
        { titre: "Au cabinet", texte: "2 rue Mariotte, 75017 Paris" },
        { titre: "En visio", texte: "Rendez-vous en ligne, en français, anglais ou italien" },
      ],
      subjects: [
        "Nationalité française (naturalisation, CNF…)",
        "Titre de séjour",
        "Ajournement ou refus",
        "Droit des étrangers",
        "Droit de la famille",
        "Autre demande",
      ],
    },
    footer: {
      role: "Avocate au Barreau de Paris",
      tagline: "Nationalité française, naturalisation et droit des étrangers. Chaque dossier suivi personnellement.",
      col1: "Nationalité",
      col2: "Le cabinet",
      col3: "Coordonnées",
      voies: "Les voies d’accès",
      diag: "Diagnostic gratuit",
      sejour: "Titres de séjour",
      rdv: "Prendre rendez-vous",
      domaines: "Domaines d’intervention",
      faq: "Questions fréquentes",
      disclaimer: "Les informations présentées sur ce site sont fournies à titre indicatif et ne constituent pas une consultation juridique.",
      mentions: "Mentions légales",
      privacy: "Politique de confidentialité",
      cookies: "Gérer les cookies",
    },
    cookies: {
      kicker: "COOKIES & PRÉFÉRENCES",
      title: "Vos préférences de navigation",
      text: "Ce site utilise des cookies essentiels à son fonctionnement et, avec votre accord, mémorise votre langue de navigation (Français / English) selon les réglages de votre navigateur ainsi que les services de prise de rendez-vous.",
      acceptAll: "Tout accepter",
      rejectAll: "Refuser",
      customize: "Personnaliser",
      save: "Enregistrer mes choix",
      essentialTitle: "Essentiels",
      essentialDesc: "Sécurité et fonctionnement technique du site (toujours actifs).",
      prefsTitle: "Préférences de langue (FR / EN)",
      prefsDesc: "Adapte automatiquement le site à la langue de votre navigateur et mémorise votre choix.",
      thirdPartyTitle: "Prise de rendez-vous en ligne",
      thirdPartyDesc: "Permet l’affichage du calendrier interactif de réservation.",
      alwaysOn: "Toujours actif",
      policy: "Politique de confidentialité",
    },
  },

  en: {
    skip: "Skip to content",
    nav: {
      accompagnement: "Guidance",
      diagnostic: "Assessment",
      honoraires: "Fees",
      nationalite: "Citizenship",
      sejour: "Residence Permits",
      domaines: "Practice Areas",
      cabinet: "The Firm",
      questions: "FAQ",
      rdv: "Book a Visit",
      prendreRdv: "Book an Appointment",
      appeler: "Call · +33 6 71 42 96 95",
    },
    hero: {
      kicker: "FRENCH CITIZENSHIP · PARIS BAR",
      title: "Maître Moradéké Badirou",
      accroche: "Become French, or verify whether you already are.",
      lead: "Maître Moradéké Badirou reviews your situation with you, prepares your file and guides you personally until the decision, in Paris 17th or by video call.",
      ctaPrimary: "Book an Appointment",
      ctaDiag: "Take the free assessment",
      ctaDiagMeta: "12 questions · 3 min",
      foot1: "8 PATHS TO FRENCH CITIZENSHIP & 2026 REFORM",
      foot2: "FREE 3-MINUTE ASSESSMENT",
      foot3: "PARIS 17TH & VIDEO CONSULTATION · FR · EN · IT",
    },
    diag: {
      eyebrow: "CITIZENSHIP ASSESSMENT · FREE",
      title: "Are you already French, or could you become French?",
      lead: "Some people are French without knowing it, through a parent or their family history. Others already meet the conditions for a declaration or naturalisation. The assessment asks twelve simple questions about your background and highlights the paths to examine first.",
      steps: [
        { num: "01", title: "You answer", desc: "Birth, family, residence, past applications: twelve questions, about three minutes, no account needed." },
        { num: "02", title: "You see your paths", desc: "Up to three Civil Code paths to examine, explained in plain words. It is guidance, not a decision." },
        { num: "03", title: "The firm prepares your review", desc: "If you wish, your answers are sent to the firm to prepare your one-hour review with Maître Badirou." },
      ],
      cta: "Start the assessment",
      ctaBilan: "Book the review · €150 incl. VAT",
      note: "Indicative guidance only; it does not replace a consultation. No outcome is guaranteed.",
      cardStep: "Question 1 of 12",
      cardHint: "Pick an answer to begin",
      cardFoot: "Free · No commitment · About 3 minutes",
    },
    honoraires: {
      eyebrow: "FEES",
      title: "Clear billing, explained before every engagement",
      intro: "Fees depend on the nature of the service, the complexity of the matter and what is at stake. They are set transparently from the first meeting, and a fee agreement is always signed with the client before any work begins.",
      modesLabel: "BILLING METHODS",
      modes: [
        { title: "Hourly billing", text: "Fees based on the time actually spent on the file." },
        { title: "Flat fee", text: "A global amount agreed in advance for a clearly defined service." },
        { title: "Success fee", text: "An additional fee agreed according to the result obtained." },
        { title: "Retainer", text: "Regular legal support, suited to recurring needs." },
      ],
      slipLabel: "LEGAL CONSULTATION",
      slipText: "You set out your situation in full to receive initial advice and the options available.",
      price: "€150",
      priceDetail1: "Incl. VAT · 1 hour",
      priceDetail2: "In person or by video call",
      cta: "Book my consultation",
      diagLink: "Not sure about your situation yet? Start with the free assessment",
    },
    accomp: {
      eyebrow: "PERSONAL GUIDANCE",
      caption: "MAÎTRE MORADÉKÉ BADIROU · PARIS OFFICE OR VIDEO CALL",
      title: "One dedicated attorney by your side, from first review to final decision.",
      lead: "Prefecture and ANEF procedures are often lengthy and complex. At the firm, you speak directly with Maître Moradéké Badirou: every document is reviewed together and every official letter is clearly explained.",
      cta: "Book an initial consultation",
      steps: [
        {
          num: "01",
          title: "One-hour review & listening",
          desc: "We review your background, civil status records, and eligible legal pathways so you leave with a clear, tailored roadmap.",
          detail: "In-person in Paris 17th or by video consultation, in French, English, or Italian.",
        },
        {
          num: "02",
          title: "File preparation",
          desc: "Exact list of supporting documents tailored to your case, verification of translations, and legal drafting prior to submission.",
          detail: "Every document is reviewed with you to prevent inadmissibility or refusal grounds from the outset.",
        },
        {
          num: "03",
          title: "Filing & prefecture follow-up",
          desc: "Submission via ANEF or at the prefecture, deadline tracking, follow-ups if delayed, and responses to additional requests.",
          detail: "Every administrative notice is explained in plain language with immediate next steps.",
        },
        {
          num: "04",
          title: "Interview preparation or appeal",
          desc: "Hands-on preparation for the assimilation interview and 2026 rules (B2 French level, civic exam), or appeals in case of refusal or deferral.",
          detail: "Maître Badirou also represents you before the administrative court whenever a decision must be challenged.",
        },
      ],
    },
    voies: {
      eyebrow: "01 · FRENCH CITIZENSHIP",
      title: "Eight paths to French citizenship.",
      ctaDiag: "Take the free assessment",
      lead: "There are several legal ways to become French. The firm verifies your eligibility with you.",
      note: "Since January 1, 2026: B2 French level required for naturalization, reintegration by decree, and marriage (unless legally exempt).",
      disclaimer: "These descriptions are legal avenues to examine, not an exhaustive list of conditions. No outcome is guaranteed.",
      items: [
        { title: "By descent (Filiation)", short: "At least one of your parents is French." },
        { title: "Possession of status", short: "You have been treated as French for at least ten years." },
        { title: "Reintegration", short: "You previously held French nationality." },
        { title: "Parent of a French citizen", short: "Age 65+, French child, and 25 years of residence in France." },
        { title: "Sibling of a French citizen", short: "Living in France since age 6 with a French brother or sister." },
        { title: "By marriage", short: "Married to a French spouse for at least 4 years." },
        { title: "Adopted or fostered child", short: "Simple adoption or care in France for at least 3 or 5 years." },
        { title: "Naturalization by decree", short: "Regular and continuous residence in France (generally 5 years)." },
      ],
    },
    sejour: {
      eyebrow: "02 · RESIDENCE PERMITS",
      title: "Residence permits: 4 common situations.",
      hint: "Full legal support from prefecture filing through administrative litigation.",
      faqLink: "Residence permit FAQ",
      cta: "Inquire",
      items: [
        {
          title: "Renewal",
          badge: "ANEF · Receipt (Récépissé)",
          detail: "ANEF or prefecture filing, expired receipt, processing delays, or formal notice to the prefecture.",
        },
        {
          title: "Family life",
          badge: "Spouse · Parent · Ties",
          detail: "Private and family life permit (spouse of French citizen, parent of French child, personal ties).",
        },
        {
          title: "Employee & Status",
          badge: "Student → Employee · Talent Permit",
          detail: "Change of status from student to employee, Talent residence permit, work authorization, and contract.",
        },
        {
          title: "Resident card",
          badge: "10 years · Long-term residence",
          detail: "10-year resident card eligibility, verification of lawful stay and integration (B1 level & civic exam, exempt at 65+).",
        },
      ],
    },
    competences: {
      eyebrow: "03 · PRACTICE AREAS",
      title: "Immigration law & family law.",
      hint: "Select a practice area to view details.",
      cta: "Inquire",
    },
    cabinet: {
      eyebrow: "THE FIRM · MAÎTRE MORADÉKÉ BADIROU",
      title: "Paris Bar attorney, committed to your case.",
      bio: "A graduate of EMLYON and of a Master’s degree in European law (Cergy), Maître Moradéké Badirou was sworn in at the Paris Bar in February 2024. She personally handles every case, in French, English or Italian, at the rue Mariotte office or by video call.",
      photo: "/assets/img/moradeke-badirou-portrait.jpg",
      badges: [
        { label: "Paris Bar", sub: "CAPA 2022 · Sworn in February 2024" },
        { label: "EMLYON & Master’s, Cergy", sub: "International Legal Manager · European law" },
        { label: "FR · EN · IT", sub: "Consultations in three languages" },
        { label: "2 Rue Mariotte, Paris 17th", sub: "At the office or by video call" },
      ],
      ctaRdv: "Book an Appointment",
    },
    presentation: {
      eyebrow: "THE FIRM · MAÎTRE MORADÉKÉ BADIROU",
      title: "Rigorous defense, clear legal counsel.",
      lead: "Every case is handled personally by Maître Moradéké Badirou, from the first review to the final decision.",
      cta: "Book an Appointment",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      sideBadge: "Paris 17th · Video · FR / EN / IT",
      sideTitle: "Have a specific situation?",
      sideDesc: "We review your background, verify your supporting documents, and map out the right legal steps for your case.",
      sideCta: "Book an Appointment",
      sidePhone: "or call +33 6 71 42 96 95",
    },
    contact: {
      eyebrow: "BOOK AN APPOINTMENT",
      title: "Book an appointment.",
      ctaSlot: "Choose a time slot",
      slotTitle: "Choose a time slot",
      slotNote: "Appointments at the office (2 rue Mariotte, 75017 Paris) or by video call.",
      slotIntro: "Call or write to the firm: Maître Moradéké Badirou will offer a convenient time slot, at the Paris 17th office or by video call.",
      callCta: "Call +33 6 71 42 96 95",
      formTitle: "Write to the firm",
      nameLabel: "Full name",
      emailLabel: "Email",
      phoneLabel: "Phone",
      subjectLabel: "Subject",
      messageLabel: "Message",
      sendCta: "Send my inquiry",
      sending: "Sending...",
      note1: "By submitting this form, your message is sent directly to Maître Badirou.",
      note2Prefix: "Your data is used solely to process your request and is never shared. If no follow-up occurs, it is deleted within 3 years. Learn more: ",
      privacyLink: "privacy policy",
      infos: [
        { titre: "By phone", texte: "+33 6 71 42 96 95" },
        { titre: "By email", texte: "moradeke.badirou@avocat.fr" },
        { titre: "At the office", texte: "2 rue Mariotte, 75017 Paris" },
        { titre: "By video call", texte: "Online consultation in French, English, or Italian" },
      ],
      subjects: [
        "French citizenship (naturalization, CNF…)",
        "Residence permit",
        "Deferral or refusal appeal",
        "Immigration law",
        "Family law",
        "Other inquiry",
      ],
    },
    footer: {
      role: "Paris Bar Attorney",
      tagline: "French citizenship, naturalization, and immigration law. Every case handled personally.",
      col1: "Citizenship",
      col2: "The Firm",
      col3: "Contact",
      voies: "Legal pathways",
      diag: "Free assessment",
      sejour: "Residence permits",
      rdv: "Book an appointment",
      domaines: "Practice areas",
      faq: "FAQ",
      disclaimer: "The information on this website is provided for general guidance and does not constitute legal advice.",
      mentions: "Legal notice",
      privacy: "Privacy policy",
      cookies: "Cookie settings",
    },
    cookies: {
      kicker: "COOKIES & PREFERENCES",
      title: "Your browsing preferences",
      text: "This website uses essential cookies for technical operation and, with your consent, remembers your preferred language (Français / English) based on your browser settings as well as online booking tools.",
      acceptAll: "Accept all",
      rejectAll: "Decline",
      customize: "Customize",
      save: "Save my choices",
      essentialTitle: "Essential",
      essentialDesc: "Security and core technical operation (always active).",
      prefsTitle: "Language preferences (FR / EN)",
      prefsDesc: "Automatically matches your browser language and remembers your choice.",
      thirdPartyTitle: "Online booking calendar",
      thirdPartyDesc: "Enables the interactive appointment scheduling widget.",
      alwaysOn: "Always active",
      policy: "Privacy policy",
    },
  },
};

const I18nContext = createContext(null);

export function LanguageProvider({ children }) {
  const [consent, setConsent] = useState(() => readConsent());
  const [bannerOpen, setBannerOpen] = useState(() => !readConsent());
  const [lang, setLangState] = useState(() => {
    const savedConsent = readConsent();
    if (savedConsent?.preferences) {
      const stored = localStorage.getItem(LANG_KEY);
      if (stored === "en" || stored === "fr") return stored;
      return detectBrowserLang();
    }
    return "fr";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback(
    (nextLang) => {
      if (nextLang !== "fr" && nextLang !== "en") return;
      setLangState(nextLang);
      try {
        localStorage.setItem(LANG_KEY, nextLang);
      } catch {
        // ignore storage errors
      }
    },
    []
  );

  const saveConsent = useCallback(({ preferences, thirdParty }) => {
    const next = {
      essential: true,
      preferences: Boolean(preferences),
      thirdParty: Boolean(thirdParty),
      savedAt: Date.now(),
    };
    setConsent(next);
    setBannerOpen(false);
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
      if (next.preferences) {
        const resolved = detectBrowserLang();
        setLangState(resolved);
        localStorage.setItem(LANG_KEY, resolved);
      } else {
        setLangState("fr");
        localStorage.removeItem(LANG_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const openCookieSettings = useCallback(() => {
    setBannerOpen(true);
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: TRANSLATIONS[lang] || TRANSLATIONS.fr,
      consent,
      saveConsent,
      bannerOpen,
      setBannerOpen,
      openCookieSettings,
    }),
    [lang, setLang, consent, saveConsent, bannerOpen, openCookieSettings]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    return {
      lang: "fr",
      setLang: () => {},
      t: TRANSLATIONS.fr,
      consent: null,
      saveConsent: () => {},
      bannerOpen: false,
      setBannerOpen: () => {},
      openCookieSettings: () => {},
    };
  }
  return ctx;
}
