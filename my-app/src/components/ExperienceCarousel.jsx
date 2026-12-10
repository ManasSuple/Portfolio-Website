"use client";

import DossierCarousel from "@/components/DossierCarousel";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ExperienceCarousel() {
  return (
    <DossierCarousel
      id="experience"
      eyebrow="02 — Experience Dossier"
      title="Roles & Experience."
      items={PORTFOLIO_DATA.experience}
      scrollLabel="experience"
    />
  );
}
