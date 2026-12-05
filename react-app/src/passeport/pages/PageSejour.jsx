import ItemPage from "../components/ItemPage";
import LinkText from "../components/LinkText";
import { EMPLOYEURS, SEJOUR_GLOSSAIRE, SEJOUR_SITUATIONS } from "../data/sejour";

// SEJOUR_GLOSSAIRE : texte à valider par Maître Badirou avant mise en ligne (DESIGN.md 11.3).

export default function PageSejour({ reduced }) {
  return (
    <ItemPage
      id="sejour"
      page={3}
      title="Titres de séjour"
      intro="Renouvellement, vie familiale, salarié et Passeport Talent, carte de résident 10 ans."
      items={SEJOUR_SITUATIONS}
      mirror
      glossary={SEJOUR_GLOSSAIRE}
      reduced={reduced}
      revealClip
      foot={
        <div className="pa-items-foot">
          <LinkText href="#contact">Prendre rendez-vous →</LinkText>
          <LinkText to="/diagnostic">Faire le diagnostic gratuit →</LinkText>
        </div>
      }
      after={
        <div className="pa-employeurs" id="employeurs">
          <div className="pa-employeurs-in">
            <h3 className="pa-h3">{EMPLOYEURS.title}</h3>
            <p className="pa-lead">{EMPLOYEURS.text}</p>
            <ul className="pa-employeurs-prix">
              {EMPLOYEURS.prix.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <LinkText href="#contact">{EMPLOYEURS.cta}</LinkText>
          </div>
        </div>
      }
    />
  );
}
