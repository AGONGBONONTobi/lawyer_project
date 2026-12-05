import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="cl-annonce">
      <Link to="/diagnostic">
        <span>Vérifiez si vous êtes déjà français&nbsp;: diagnostic en ligne</span>
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );
}
