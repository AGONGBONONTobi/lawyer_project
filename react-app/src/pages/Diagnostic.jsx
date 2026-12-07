import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import LegalLayout from "./LegalLayout";
import PageMeta from "../components/PageMeta";
import { QUESTIONS, orienter, enregistrerDiagnostic } from "../lib/diagnostic";

const STEP_EASE = [0.22, 1, 0.36, 1];

function DiagnosticStep({ question, answer, onSelect, shouldFocus, animateEntrance }) {
  const headingRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldFocus) {
      headingRef.current?.focus();
    }
  }, [shouldFocus]);

  return (
    <motion.fieldset
      initial={reduceMotion || !animateEntrance ? false : { opacity: 0, x: 14 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -14 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: STEP_EASE }}
    >
      <legend ref={headingRef} tabIndex={-1}>{question.title}</legend>
      {question.hint && <p className="source-note">{question.hint}</p>}
      <div className="diagnostic-options">
        {question.options.map(([value, label]) => (
          <motion.label
            key={value}
            className={`diagnostic-option ${answer === value ? "is-selected" : ""}`}
            whileTap={reduceMotion ? undefined : { scale: 0.992 }}
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
          >
            <input
              type="radio"
              name={question.id}
              value={value}
              checked={answer === value}
              onChange={() => onSelect(value)}
              required
            />
            <span>{label}</span>
          </motion.label>
        ))}
      </div>
    </motion.fieldset>
  );
}

// Réponse à la 1re question choisie depuis la carte de l'accueil
// (DiagnosticNationalite). Seules les valeurs prévues sont acceptées.
function premiereReponse(state) {
  const valeur = state?.premiere;
  return QUESTIONS[0].options.some(([v]) => v === valeur) ? valeur : null;
}

export default function Diagnostic() {
  const location = useLocation();
  const [step, setStep] = useState(() => (premiereReponse(location.state) ? 1 : 0));
  const [answers, setAnswers] = useState(() => {
    const valeur = premiereReponse(location.state);
    return valeur ? { [QUESTIONS[0].id]: valeur } : {};
  });
  const [finished, setFinished] = useState(false);
  const [transmitting, setTransmitting] = useState(false);
  const [transmittedId, setTransmittedId] = useState(null);
  const [transmitError, setTransmitError] = useState("");
  const [hasInteracted, setHasInteracted] = useState(false);
  const resultsHeading = useRef(null);
  const reduceMotion = useReducedMotion();
  const question = QUESTIONS[step];

  useEffect(() => {
    if (finished) {
      resultsHeading.current?.focus();
    }
  }, [finished]);

  function next(e) {
    e.preventDefault();
    if (!answers[question.id]) return;
    setHasInteracted(true);
    if (step === QUESTIONS.length - 1) setFinished(true);
    else setStep(s => s + 1);
  }

  function prev() {
    setHasInteracted(true);
    setStep(s => Math.max(0, s - 1));
  }

  async function handleTransmettre(e) {
    e.preventDefault();
    if (transmitting) return;
    setTransmitError("");
    setTransmitting(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const id = await enregistrerDiagnostic({
        nom: data.nom,
        email: data.email,
        telephone: data.telephone,
        commentaire: data.commentaire,
        reponses: answers,
        pistes: orienter(answers)
      });
      setTransmittedId(id);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("cabinet-dernier-diagnostic", JSON.stringify({
          id,
          nom: data.nom,
          email: data.email
        }));
      }
    } catch {
      setTransmitError("La transmission n’a pas pu aboutir. Vérifiez votre connexion ou contactez le cabinet.");
    } finally {
      setTransmitting(false);
    }
  }

  function restart() {
    setHasInteracted(true);
    setAnswers({});
    setStep(0);
    setFinished(false);
    setTransmittedId(null);
    setTransmitError("");
  }

  return (
    <LegalLayout eyebrow="Diagnostic gratuit · Environ 3 minutes" title="Commençons par votre situation.">
      <PageMeta title="Diagnostic nationalité gratuit | Maître Moradéké Badirou" description="12 questions pour identifier des pistes à examiner avec une avocate. Diagnostic indicatif et gratuit sur la nationalité française, sans engagement." />
      <div className="diagnostic-shell">
        <p className="diagnostic-disclaimer">Ce diagnostic n’est pas une consultation juridique. Il propose des pistes à vérifier, sans confirmer votre nationalité ni votre éligibilité.</p>
        <p className="source-note">Vos réponses restent dans votre navigateur pendant le questionnaire. À l’issue, vous pourrez choisir de les transmettre à l’avocate pour préparer votre Bilan, ou simplement les consulter sans enregistrement.</p>

        <AnimatePresence mode="wait" initial={false}>
          {finished ? (
            <motion.div
              key="results"
              className="diagnostic-results"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: STEP_EASE }}
            >
              <h2 ref={resultsHeading} tabIndex={-1}>Vos premières pistes</h2>
              {orienter(answers).map(piste => (
                <article key={piste.id} className={`diagnostic-result ${piste.urgent ? "is-urgent" : ""}`}>
                  {piste.urgent && <p className="eyebrow">À examiner rapidement</p>}
                  <h3>{piste.title}</h3>
                  <p>{piste.text}</p>
                </article>
              ))}
              <p className="diagnostic-bilan-note">Le Bilan nationalité permet d’examiner les pièces et les conditions propres à votre dossier, au cabinet à Paris 17e ou en visioconférence.</p>

              {transmittedId ? (
                <div className="diagnostic-confirm-box mt-8 border border-[var(--success-border)] bg-[var(--success-bg)] p-6 text-[var(--success-ink)]" role="status">
                  <h3 className="mb-2 font-serif text-xl font-medium text-[var(--success-ink)]">Réponses transmises au cabinet</h3>
                  <p className="mb-4 text-sm text-[var(--text)]">
                    Votre diagnostic a été enregistré dans le système du cabinet sous la référence <strong>#{transmittedId.slice(0, 8).toUpperCase()}</strong>. Maître Badirou pourra s’appuyer sur vos réponses pour préparer votre rendez-vous.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Link className="btn btn-primary" to="/#contact">Réserver mon Bilan nationalité <span aria-hidden="true">↗</span></Link>
                  </div>
                </div>
              ) : (
                <div className="diagnostic-transmit-box mt-8 border border-[var(--line)] bg-[var(--parchment-warm)] p-6">
                  <h3 className="mb-2 font-serif text-xl font-medium">Transmettre ces éléments à Maître Badirou</h3>
                  <p className="mb-4 text-sm text-[var(--muted-ink)]">
                    Facultatif · Permet à l’avocate de prendre connaissance de votre situation avant votre Bilan nationalité.
                  </p>
                  <form onSubmit={handleTransmettre} className="diagnostic-transmit-form grid gap-3">
                    <div>
                      <label htmlFor="diag-nom" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--muted-ink)]">Nom complet *</label>
                      <input id="diag-nom" name="nom" required maxLength={120} autoComplete="name" placeholder="Ex. Marie Dupont" className="w-full" />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="diag-email" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--muted-ink)]">Adresse e-mail *</label>
                        <input id="diag-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="votre@email.fr" className="w-full" />
                      </div>
                      <div>
                        <label htmlFor="diag-tel" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--muted-ink)]">Téléphone (facultatif)</label>
                        <input id="diag-tel" name="telephone" type="tel" maxLength={30} autoComplete="tel" placeholder="06 00 00 00 00" className="w-full" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="diag-commentaire" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--muted-ink)]">Précisions ou questions (facultatif)</label>
                      <textarea id="diag-commentaire" name="commentaire" rows={3} maxLength={1000} placeholder="Date de décision, démarches déjà entreprises, documents disponibles…" className="w-full" />
                    </div>
                    <label className="diagnostic-consent mt-1 flex cursor-pointer items-start gap-2.5 text-xs text-[var(--muted-ink)]">
                      <input type="checkbox" required name="consent" className="mt-0.5" />
                      <span>J’accepte de transmettre ces informations au Cabinet Badirou afin de préparer mon dossier. <Link to="/confidentialite" className="text-[var(--patina-ink)] underline underline-offset-2">Confidentialité</Link>.</span>
                    </label>
                    {transmitError && <p className="text-xs font-medium text-[var(--error-ink)]" role="alert">{transmitError}</p>}
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <button type="submit" disabled={transmitting} className="btn btn-primary">
                        {transmitting ? "Transmission en cours…" : "Transmettre mes réponses au cabinet"}
                      </button>
                      <Link className="btn btn-outline" to="/#contact">Réserver sans transmettre <span aria-hidden="true">↗</span></Link>
                    </div>
                  </form>
                </div>
              )}

              <button type="button" className="diagnostic-restart text-link" onClick={restart}>Recommencer le diagnostic</button>
            </motion.div>
          ) : (
            <motion.form
              key="quiz"
              className="diagnostic-form"
              onSubmit={next}
              initial={false}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.16 }}
            >
              <div className="diagnostic-progress">
                <span id="diagnostic-progress-label" className="diagnostic-progress-label">
                  Question {String(step + 1).padStart(2, "0")} / {QUESTIONS.length}
                </span>
                <div className="diagnostic-progress-track" aria-hidden="true">
                  <motion.div
                    className="diagnostic-progress-fill"
                    initial={false}
                    animate={{ scaleX: (step + 1) / QUESTIONS.length }}
                    transition={reduceMotion ? { duration: 0 } : { duration: 0.3, ease: "easeOut" }}
                  />
                </div>
                <progress
                  className="visually-hidden"
                  aria-labelledby="diagnostic-progress-label"
                  value={step + 1}
                  max={QUESTIONS.length}
                />
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <DiagnosticStep
                  key={question.id}
                  question={question}
                  answer={answers[question.id]}
                  onSelect={(val) => setAnswers(a => ({ ...a, [question.id]: val }))}
                  shouldFocus={hasInteracted}
                  animateEntrance={hasInteracted}
                />
              </AnimatePresence>

              <div className="diagnostic-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={step === 0}
                  onClick={prev}
                >
                  Précédent
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={!answers[question.id]}
                >
                  {step === QUESTIONS.length - 1 ? "Voir mes pistes" : "Continuer"} <span aria-hidden="true">→</span>
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </LegalLayout>
  );
}
