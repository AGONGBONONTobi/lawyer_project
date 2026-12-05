import PageMeta from "../components/PageMeta";
import CielHome from "../ciel/CielHome";

/**
 * Home — direction « Ciel de Paris » (DESIGN.md, branche refonte-v3).
 * Le SEO est inchangé : même titre, même description.
 */
export default function Home() {
  return (
    <>
      <PageMeta
        title="Avocate nationalité française et naturalisation – Paris 17e | Maître Moradéké Badirou"
        description="Naturalisation, certificat de nationalité, réintégration, titres de séjour et OQTF. Maître Moradéké Badirou vous accompagne à Paris 17e et à distance. Diagnostic gratuit."
      />
      <CielHome />
    </>
  );
}
