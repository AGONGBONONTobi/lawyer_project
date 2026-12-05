import PhotoCard from "../components/PhotoCard";
import { PHOTO_CARTES } from "../lib/photos";

export default function SectionCards() {
  const c = PHOTO_CARTES;
  return (
    <section id="nationalite" aria-labelledby="titre-domaines" className="cl-frame cl-trois">
      <h2 id="titre-domaines" className="cl-sr">
        Nationalité, titres de séjour, urgence OQTF
      </h2>
      <PhotoCard
        etiquette="Nationalité"
        titre="Devenir français, ou savoir si vous l’êtes"
        accroche={"Par vos parents, par mariage, par naturalisation\u00A0: le cabinet cherche la voie qui vous concerne."}
        src={c.nationalite.src}
        position={c.nationalite.position}
        href="#voies"
        lazy={false}
        delay={0}
      />
      <PhotoCard
        etiquette="Titres de séjour"
        titre="Renouveler ou changer de titre"
        accroche={"Dépôt sur l’ANEF, récépissé, retards de la préfecture\u00A0: le cabinet prépare et suit votre dossier."}
        src={c.sejour.src}
        position={c.sejour.position}
        width={1000}
        height={1630}
        href="#sejour"
        delay={0.1}
      />
      <PhotoCard
        etiquette="Urgence OQTF"
        titre="J’ai reçu une OQTF"
        accroche="Vous avez peu de jours pour agir. Photographiez l’arrêté et appelez le cabinet."
        src={c.oqtf.src}
        position={c.oqtf.position}
        href="#oqtf"
        delay={0.2}
      />
    </section>
  );
}
