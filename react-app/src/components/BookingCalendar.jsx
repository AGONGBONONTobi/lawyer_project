import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

const parisDay = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" });
const clock = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", timeStyle: "short" });
const monthName = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });
const fullDay = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeZone: "UTC" });

const CALENDAR_EASE = [0.22, 1, 0.36, 1];
const TAP_SPRING = { type: "spring", stiffness: 500, damping: 30 };

export default function BookingCalendar({ slots, selected, onSelect }) {
  const reduceMotion = useReducedMotion();
  const days = new Map();
  for (const slot of slots) {
    const key = parisDay.format(new Date(slot.debut));
    if (!days.has(key)) days.set(key, []);
    days.get(key).push(slot);
  }
  const months = [...new Set([...days.keys()].map(key => key.slice(0, 7)))].sort();
  const [day, setDay] = useState([...days.keys()][0]);
  const month = day.slice(0, 7);
  const monthIndex = months.indexOf(month);
  const first = new Date(month + "-01T12:00:00Z");
  const count = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();

  function chooseDay(key) {
    setDay(key);
    onSelect("");
  }
  function move(offset) {
    chooseDay([...days.keys()].find(key => key.startsWith(months[monthIndex + offset])));
  }

  return (
    <div className="booking-calendar">
      <div className="calendar-heading">
        <h4 aria-live="polite">{monthName.format(first)}</h4>
        <div>
          <button
            type="button"
            aria-label="Mois disponible précédent"
            disabled={monthIndex === 0}
            onClick={() => move(-1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Mois disponible suivant"
            disabled={monthIndex === months.length - 1}
            onClick={() => move(1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={month}
          className="calendar-days"
          role="group"
          aria-label="Choisir un jour disponible"
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.18, ease: CALENDAR_EASE }}
        >
          {["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"].map(d => (
            <span aria-hidden="true" key={d}>{d}</span>
          ))}
          {Array.from({ length: (first.getUTCDay() + 6) % 7 }, (_, i) => (
            <span aria-hidden="true" key={"pad" + i} />
          ))}
          {Array.from({ length: count }, (_, i) => {
            const key = month + "-" + String(i + 1).padStart(2, "0");
            const available = days.has(key);
            return (
              <motion.button
                type="button"
                key={key}
                disabled={!available}
                aria-pressed={key === day}
                aria-label={
                  fullDay.format(new Date(key + "T12:00:00Z")) +
                  (available ? ", disponible" : ", indisponible")
                }
                onClick={() => chooseDay(key)}
                whileTap={!reduceMotion && available ? { scale: 0.96 } : undefined}
                transition={TAP_SPRING}
              >
                {i + 1}
                {available && <i aria-hidden="true" />}
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      <fieldset className="calendar-times">
        <legend>Horaires du {fullDay.format(new Date(day + "T12:00:00Z"))}</legend>
        <p>Heure de Paris</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={day}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: CALENDAR_EASE }}
          >
            {days.get(day)?.map(slot => (
              <motion.label
                key={slot.id}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                transition={TAP_SPRING}
              >
                <input
                  type="radio"
                  name="creneau"
                  value={slot.id}
                  checked={selected === slot.id}
                  required
                  onChange={() => onSelect(slot.id)}
                />
                <span>
                  {selected === slot.id && <Check size={15} aria-hidden="true" />}
                  {clock.format(new Date(slot.debut))}
                </span>
              </motion.label>
            ))}
          </motion.div>
        </AnimatePresence>
      </fieldset>
    </div>
  );
}
