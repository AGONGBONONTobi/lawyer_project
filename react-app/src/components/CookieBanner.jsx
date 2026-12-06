import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Cookie, Globe, SlidersHorizontal } from "lucide-react";
import { useI18n } from "../lib/i18n";
import { MOTION_EASE } from "../lib/motion";

export default function CookieBanner() {
  const { t, consent, saveConsent, bannerOpen } = useI18n();
  const reduceMotion = Boolean(useReducedMotion());
  const [showDetails, setShowDetails] = useState(false);
  const [prefs, setPrefs] = useState(consent?.preferences ?? true);
  const [thirdParty, setThirdParty] = useState(consent?.thirdParty ?? true);

  const c = t.cookies;

  return (
    <AnimatePresence>
      {bannerOpen && (
        <motion.aside
          className="mpe-cookie-banner"
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-banner-title"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 18 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.32, ease: MOTION_EASE }}
        >
          <div className="mpe-cookie-head">
            <span className="mpe-cookie-kicker">
              <Cookie size={14} aria-hidden="true" />
              {c.kicker}
            </span>
            <h2 id="cookie-banner-title" className="mpe-cookie-title">
              {c.title}
            </h2>
          </div>

          <p className="mpe-cookie-text">
            {c.text}{" "}
            <Link to="/confidentialite" className="mpe-cookie-link">
              {c.policy}
            </Link>
            .
          </p>

          <AnimatePresence initial={false}>
            {showDetails && (
              <motion.div
                className="mpe-cookie-prefs"
                initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: MOTION_EASE }}
              >
                <div className="mpe-cookie-row">
                  <div>
                    <strong>{c.essentialTitle}</strong>
                    <p>{c.essentialDesc}</p>
                  </div>
                  <span className="mpe-cookie-badge">{c.alwaysOn}</span>
                </div>

                <label className="mpe-cookie-row mpe-cookie-toggle">
                  <div>
                    <strong>
                      <Globe size={13} aria-hidden="true" style={{ marginRight: 6, verticalAlign: "-2px" }} />
                      {c.prefsTitle}
                    </strong>
                    <p>{c.prefsDesc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={prefs}
                    onChange={(e) => setPrefs(e.target.checked)}
                  />
                </label>

                <label className="mpe-cookie-row mpe-cookie-toggle">
                  <div>
                    <strong>{c.thirdPartyTitle}</strong>
                    <p>{c.thirdPartyDesc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={thirdParty}
                    onChange={(e) => setThirdParty(e.target.checked)}
                  />
                </label>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mpe-cookie-actions">
            <button
              type="button"
              className="mpe-cookie-btn mpe-cookie-btn-primary"
              onClick={() => saveConsent({ preferences: true, thirdParty: true })}
            >
              {c.acceptAll}
            </button>

            <button
              type="button"
              className="mpe-cookie-btn mpe-cookie-btn-secondary"
              onClick={() => saveConsent({ preferences: false, thirdParty: false })}
            >
              {c.rejectAll}
            </button>

            {showDetails ? (
              <button
                type="button"
                className="mpe-cookie-btn mpe-cookie-btn-ghost"
                onClick={() => saveConsent({ preferences: prefs, thirdParty })}
              >
                {c.save}
              </button>
            ) : (
              <button
                type="button"
                className="mpe-cookie-btn mpe-cookie-btn-ghost"
                onClick={() => setShowDetails(true)}
              >
                <SlidersHorizontal size={13} aria-hidden="true" />
                <span>{c.customize}</span>
              </button>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
