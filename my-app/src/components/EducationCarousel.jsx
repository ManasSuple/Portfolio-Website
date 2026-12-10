"use client";

import DossierCarousel from "@/components/DossierCarousel";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function EducationCarousel() {
  return (
    <DossierCarousel
      id="education"
      eyebrow="03 — Academic Dossier"
      title="Education."
      items={PORTFOLIO_DATA.education}
      scrollLabel="education"
    />
  );
}
