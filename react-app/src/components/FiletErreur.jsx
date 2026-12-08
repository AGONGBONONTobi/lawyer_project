import { Component } from "react";

/**
 * Filet de sécurité : une erreur d'affichage (donnée inattendue, bug) affiche
 * un message et un chemin de retour au lieu d'une page blanche.
 */
export default class FiletErreur extends Component {
  constructor(props) {
    super(props);
    this.state = { erreur: null };
  }

  static getDerivedStateFromError(erreur) {
    return { erreur };
  }

  componentDidCatch(erreur) {
    console.error("Erreur d’affichage interceptée :", erreur);
  }

  render() {
    if (!this.state.erreur) return this.props.children;
    return (
      <div role="alert" style={{ maxWidth: 560, margin: "18vh auto", padding: "0 24px", fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
        <h1 style={{ fontSize: "1.6rem", fontWeight: 500 }}>Un problème d’affichage est survenu.</h1>
        <p>{this.props.message || "Rechargez la page. Si le problème continue, contactez le cabinet au 06 71 42 96 95."}</p>
        <p><a href={this.props.retour || "/"}>Revenir {this.props.retour ? "au tableau de bord" : "à l’accueil"}</a></p>
      </div>
    );
  }
}
