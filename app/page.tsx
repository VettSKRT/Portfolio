import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import RoadmapSection from "@/components/RoadmapSection";
import ProjectsSection from "@/components/ProjectsSection";
import GallerySection from "@/components/GallerySection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <Navbar />
      <HeroSection />
      <RoadmapSection />
      <ProjectsSection />
      <GallerySection />
      <AboutSection />
      <Footer />
    </div>
  );
}
