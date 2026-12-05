import ItemPage from "../components/ItemPage";
import LinkText from "../components/LinkText";
import { VOIES } from "../../lib/nationalite";
import { VOIES_PHOTOS } from "../data/voies";

const ITEMS = VOIES.map((v, i) => ({
  title: v.title,
  article: v.article,
  short: v.short,
  text: v.text,
  source: v.source,
  photo: VOIES_PHOTOS[i],
}));

export default function PageVoies({ reduced }) {
  return (
    <ItemPage
      id="voies"
      alias="nationalite"
      page={2}
      title="Les 8 voies"
      intro="Le Code civil prévoit plusieurs chemins. Voyons lequel est le vôtre."
      items={ITEMS}
      reduced={reduced}
      foot={
        <div className="pa-items-foot">
          <p>Réforme 2026 : niveau B2 de français et examen civique exigés pour les demandes de naturalisation.</p>
          <LinkText to="/diagnostic">Faire le diagnostic gratuit →</LinkText>
        </div>
      }
    />
  );
}
