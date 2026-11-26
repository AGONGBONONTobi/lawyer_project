import { useMemo, useRef } from "react";
import { AnimatedNavFramer } from "../components/ui/navigation-menu";
import ScrollProgressBar from "../components/ScrollProgressBar";
import Hero from "../components/Hero";
import ScrollStoryShowcase from "../components/ScrollStoryShowcase";
import Presentation from "../components/Presentation";
import Competences from "../components/Competences";
import Honoraires from "../components/Honoraires";
import Contact from "../components/Contact";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import MobileBar from "../components/MobileBar";
import BackToTop from "../components/BackToTop";
import { useScrollEffects } from "../hooks/useScrollEffects";
import { NationalityPaths, SejourOQTF, TitresSejour, Employers } from "../components/Nationalite";
import PageMeta from "../components/PageMeta";
import { useScrollSpy } from "../hooks/useScrollSpy";

export default function Home() {
  const backToTopRef = useRef(null);

  const heroSectionRef = useRef(null);
  const nationalitySectionRef = useRef(null);
  const sejourSectionRef = useRef(null);
  const titresSectionRef = useRef(null);
  const employersSectionRef = useRef(null);
  const competencesSectionRef = useRef(null);
  const honorairesSectionRef = useRef(null);
  const presentationSectionRef = useRef(null);
  const faqSectionRef = useRef(null);
  const contactSectionRef = useRef(null);

  useScrollEffects({ backToTopRef });
  const sectionRefs = useMemo(
    () => [
      heroSectionRef,
      sejourSectionRef,
      titresSectionRef,
      nationalitySectionRef,
      employersSectionRef,
      competencesSectionRef,
      honorairesSectionRef,
      presentationSectionRef,
      faqSectionRef,
      contactSectionRef,
    ],
    []
  );
  const activeSection = useScrollSpy(sectionRefs);

  return (
    <>
      <PageMeta
        title="Avocate nationalité française et naturalisation – Paris 17e | Maître Moradéké Badirou"
        description="Naturalisation, certificat de nationalité, réintégration, titres de séjour et OQTF. Maître Moradéké Badirou vous accompagne à Paris 17e et à distance. Diagnostic gratuit."
      />
      <a className="skip-link" href="#main">Aller au contenu</a>

      <ScrollProgressBar />
      <AnimatedNavFramer activeSection={activeSection} />

      <main id="main">
        <Hero sectionRef={heroSectionRef} />
        <ScrollStoryShowcase />
        <SejourOQTF sectionRef={sejourSectionRef} />
        <TitresSejour sectionRef={titresSectionRef} />
        <NationalityPaths sectionRef={nationalitySectionRef} />
        <Employers sectionRef={employersSectionRef} />
        <Competences sectionRef={competencesSectionRef} />
        <Honoraires sectionRef={honorairesSectionRef} />
        <Presentation sectionRef={presentationSectionRef} />
        <FAQ sectionRef={faqSectionRef} />
        <Contact sectionRef={contactSectionRef} />
      </main>

      <Footer />
      <MobileBar />
      <BackToTop backToTopRef={backToTopRef} />
    </>
  );
}
