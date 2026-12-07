import { useMemo, useRef } from "react";
import { AnimatedNavFramer } from "../components/ui/navigation-menu";
import { ScrollGoldBar } from "../components/motion/MotionPrimitives";
import Hero from "../components/Hero";
import DiagnosticNationalite from "../components/DiagnosticNationalite";
import Presentation from "../components/Presentation";
import NoteHonoraires from "../components/NoteHonoraires";
import Competences from "../components/Competences";
import Contact from "../components/Contact";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import MobileBar from "../components/MobileBar";
import BackToTop from "../components/BackToTop";
import { useScrollEffects } from "../hooks/useScrollEffects";
import { NationalityPaths, TitresSejour } from "../components/Nationalite";
import PageMeta from "../components/PageMeta";
import { useScrollSpy } from "../hooks/useScrollSpy";

export default function Home() {
  const backToTopRef = useRef(null);

  const heroSectionRef = useRef(null);
  const diagSectionRef = useRef(null);
  const nationalitySectionRef = useRef(null);
  const titresSectionRef = useRef(null);
  const competencesSectionRef = useRef(null);
  const presentationSectionRef = useRef(null);
  const honorairesSectionRef = useRef(null);
  const faqSectionRef = useRef(null);
  const contactSectionRef = useRef(null);

  useScrollEffects({ backToTopRef });
  const sectionRefs = useMemo(
    () => [
      heroSectionRef,
      diagSectionRef,
      nationalitySectionRef,
      titresSectionRef,
      competencesSectionRef,
      presentationSectionRef,
      honorairesSectionRef,
      faqSectionRef,
      contactSectionRef,
    ],
    []
  );
  const activeSection = useScrollSpy(sectionRefs);

  return (
    <>
      <PageMeta
        title="Maître Moradéké Badirou, Avocate en nationalité française et droit des étrangers | Paris 17e"
        description="Devenez français, ou vérifiez si vous l’êtes déjà. Diagnostic nationalité gratuit, naturalisation, déclaration, certificat de nationalité : Maître Moradéké Badirou vous accompagne à Paris 17e et à distance."
      />
      <a className="skip-link" href="#main">Aller au contenu</a>
      <ScrollGoldBar />

      <AnimatedNavFramer activeSection={activeSection} />

      <main id="main">
        <Hero sectionRef={heroSectionRef} />
        <DiagnosticNationalite sectionRef={diagSectionRef} />
        <NationalityPaths sectionRef={nationalitySectionRef} />
        <TitresSejour sectionRef={titresSectionRef} />
        <Competences sectionRef={competencesSectionRef} />
        <Presentation sectionRef={presentationSectionRef} />
        <NoteHonoraires sectionRef={honorairesSectionRef} />
        <FAQ sectionRef={faqSectionRef} />
        <Contact sectionRef={contactSectionRef} />
      </main>

      <Footer />
      <MobileBar />
      <BackToTop backToTopRef={backToTopRef} />
    </>
  );
}
