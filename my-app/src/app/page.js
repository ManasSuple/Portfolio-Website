import TransitionEffect from "@/components/TransitionEffect";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStackTrace from "@/components/TechStackTrace";
import ExperienceCarousel from "@/components/ExperienceCarousel";
import EducationCarousel from "@/components/EducationCarousel";
import FeaturedProjects from "@/components/FeaturedProjects";
import BeyondCodeDeck from "@/components/BeyondCodeDeck";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <TransitionEffect />
      <Navbar />
      <Hero />
      <TechStackTrace />
      <ExperienceCarousel />
      <EducationCarousel />
      <FeaturedProjects />
      <BeyondCodeDeck />
      <Footer />
    </main>
  );
}
