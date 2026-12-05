import PhotoCard from "../components/PhotoCard";
import Reveal from "../components/Reveal";
import TitleBand from "../components/TitleBand";
import { VOIES } from "../../lib/nationalite";
import { VOIES_PHOTOS, VOIES_POSITIONS } from "../lib/photos";

export default function SectionVoies() {
  return (
    <section id="voies" aria-labelledby="titre-voies">
      <TitleBand id="titre-voies" titre="Huit voies vers la nationalité" bouton="Faire le diagnostic gratuit" to="/diagnostic" />
      <div className="cl-wide">
        <Reveal className="cl-voies-intro">
          <p className="cl-lead">
            Il existe plusieurs façons de devenir français. Le cabinet vérifie les conditions avec vous.
          </p>
          <p className="cl-mention">
            {/* TODO à valider par Maître Badirou : niveau B2 et dispenses (non modifiés). */}
            Depuis le 1<sup>er</sup> janvier 2026&nbsp;: niveau B2 requis pour la naturalisation, la réintégration par décret et le mariage (hors dispenses légales).
          </p>
        </Reveal>
        <div className="cl-voies-grid">
          {VOIES.map((v, i) => (
            <PhotoCard
              key={v.id}
              compact
              etiquette={v.article}
              titre={v.title}
              accroche={v.short}
              src={VOIES_PHOTOS[i]}
              position={VOIES_POSITIONS[i]}
              delay={(i % 4) * 0.08}
              width={1600}
              height={i === 7 ? 2607 : 893}
              to={`/nationalite#${v.id}`}
            />
          ))}
        </div>
        <p className="cl-mention cl-voies-fin">Ces descriptions sont des pistes à étudier, pas une liste exhaustive des conditions. Aucun résultat garanti.</p>
      </div>
    </section>
  );
}
