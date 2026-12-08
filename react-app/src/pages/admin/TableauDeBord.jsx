import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AdminShell } from "./AdminLayout";
import { fetchDiagnostics } from "../../lib/diagnostic";
import { lireContenu } from "../../lib/contenu";
import { SECTIONS_CONTENU } from "../../lib/contenuSchema";

const carte = "rounded-sm border border-[var(--line)] bg-white p-6";

function dateCourte(iso) {
  try {
    return new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
  } catch {
    return "";
  }
}

/** Page d'accueil du back office : ce qui demande l'attention de l'avocate. */
export default function TableauDeBord() {
  const [diagnostics, setDiagnostics] = useState(null);
  const [erreurDiag, setErreurDiag] = useState("");
  const [sectionsModifiees, setSectionsModifiees] = useState([]);

  useEffect(() => {
    fetchDiagnostics()
      .then((liste) => setDiagnostics(liste || []))
      .catch(() => {
        setDiagnostics([]);
        setErreurDiag("Les diagnostics n’ont pas pu être chargés.");
      });
    lireContenu().then((m) => setSectionsModifiees(Object.keys(m)));
  }, []);

  const nouveaux = (diagnostics || []).filter((d) => d.statut === "nouveau");
  const recents = (diagnostics || []).slice(0, 4);

  return (
    <AdminShell titre="Bonjour Maître Badirou" sousTitre="Voici ce qui vous attend aujourd’hui.">
      <div className="grid gap-6 md:grid-cols-3">
        <Link to="/admin/diagnostics" className={`${carte} no-underline hover:border-[var(--ribbon)]`}>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">Nouveaux diagnostics</p>
          <p className="mt-3 font-serif text-5xl text-[var(--text)]" data-testid="nb-nouveaux">
            {diagnostics === null ? "…" : nouveaux.length}
          </p>
          <p className="mt-2 text-sm text-[var(--muted-ink)]">à consulter · {diagnostics?.length ?? 0} au total</p>
        </Link>

        <Link to="/admin/contenu" className={`${carte} no-underline hover:border-[var(--ribbon)]`}>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">Contenu du site</p>
          <p className="mt-3 font-serif text-5xl text-[var(--text)]">{sectionsModifiees.length}</p>
          <p className="mt-2 text-sm text-[var(--muted-ink)]">
            section{sectionsModifiees.length > 1 ? "s" : ""} personnalisée{sectionsModifiees.length > 1 ? "s" : ""} sur {SECTIONS_CONTENU.length}
          </p>
        </Link>

        <Link to="/admin/agenda" className={`${carte} no-underline hover:border-[var(--ribbon)]`}>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">Agenda</p>
          <p className="mt-3 font-serif text-2xl text-[var(--text)]">Rendez-vous</p>
          <p className="mt-2 text-sm text-[var(--muted-ink)]">Voir les demandes et créneaux</p>
        </Link>
      </div>

      <section className={`${carte} mt-8`} aria-labelledby="derniers-diag">
        <div className="mb-4 flex items-baseline gap-3">
          <h2 id="derniers-diag" className="font-serif text-xl">Derniers diagnostics reçus</h2>
          <Link to="/admin/diagnostics" className="ml-auto text-sm text-[var(--accent-ink)] underline underline-offset-4">
            Tout voir
          </Link>
        </div>
        {erreurDiag && <p className="text-sm text-[#B42318]">{erreurDiag}</p>}
        {diagnostics !== null && recents.length === 0 && !erreurDiag && (
          <p className="text-sm text-[var(--muted-ink)]">Aucun diagnostic reçu pour l’instant.</p>
        )}
        <ul className="divide-y divide-[var(--line)]">
          {recents.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
              <span className="font-medium">{d.nom}</span>
              <span className="text-sm text-[var(--muted-ink)]">{dateCourte(d.created_at)}</span>
              {d.statut === "nouveau" && (
                <span className="rounded-full bg-[var(--muted)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-ink)]">
                  nouveau
                </span>
              )}
              {(d.pistes || []).some((p) => p.urgent) && (
                <span className="rounded-full bg-[#FEE4E2] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#B42318]">
                  urgent
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className={`${carte} mt-8`} aria-labelledby="raccourcis">
        <h2 id="raccourcis" className="mb-4 font-serif text-xl">Modifier rapidement</h2>
        <div className="flex flex-wrap gap-2">
          {SECTIONS_CONTENU.map((s) => (
            <Link
              key={s.id}
              to={`/admin/contenu?section=${s.id}`}
              className="rounded-sm border border-[var(--line)] px-3 py-1.5 text-sm no-underline hover:border-[var(--ribbon)]"
            >
              {s.titre}
            </Link>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
