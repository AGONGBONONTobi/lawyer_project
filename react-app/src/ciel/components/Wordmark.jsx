import { Link } from "react-router-dom";

export default function Wordmark({ blanc = false }) {
  return (
    <Link to="/" className={`cl-wordmark${blanc ? " cl-wordmark--blanc" : ""}`} aria-label={"Moradéké Badirou, avocate\u00A0: accueil"}>
      <strong>Moradéké Badirou</strong>
    </Link>
  );
}
