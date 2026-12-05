import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import "./ciel.css";
import AnnouncementBar from "./components/AnnouncementBar";
import MobileActionBar from "./components/MobileActionBar";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import Hero from "./hero/Hero";
import SectionAtoZ from "./sections/SectionAtoZ";
import SectionCards from "./sections/SectionCards";
import SectionContact from "./sections/SectionContact";
import SectionEmployeurs from "./sections/SectionEmployeurs";
import SectionFaq from "./sections/SectionFaq";
import SectionHonoraires from "./sections/SectionHonoraires";
import SectionOqtf from "./sections/SectionOqtf";
import SectionSejour from "./sections/SectionSejour";
import SectionVoies from "./sections/SectionVoies";
import fraunces from "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2?url";

/** Home « Ciel de Paris » (DESIGN.md, branche refonte-v3). */
export default function CielHome() {
  useEffect(() => {
    document.body.classList.add("ciel-home");
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "font";
    link.type = "font/woff2";
    link.crossOrigin = "anonymous";
    link.href = fraunces;
    document.head.appendChild(link);
    return () => {
      document.body.classList.remove("ciel-home");
      link.remove();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="ciel">
        <a href="#contenu" className="cl-skip">
          Aller au contenu
        </a>
        <AnnouncementBar />
        <SiteHeader />
        <main id="contenu" className="cl-main">
          <div className="cl-frame">
            <Hero />
          </div>
          <SectionCards />
          <SectionAtoZ />
          <SectionVoies />
          <SectionSejour />
          <SectionOqtf />
          <SectionEmployeurs />
          <SectionHonoraires />
          <SectionFaq />
          <SectionContact />
        </main>
        <SiteFooter />
        <MobileActionBar />
      </div>
    </MotionConfig>
  );
}
