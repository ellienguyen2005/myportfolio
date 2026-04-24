import Hero from "@/components/Hero";
import BentoAbout from "@/components/BentoAbout";
import PassportTimeline from "@/components/PassportTimeline";
import ProjectFooter from "@/components/ProjectFooter";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="w-full relative">
      <Navbar />
      <Hero />
      <BentoAbout />
      <PassportTimeline />
      <ProjectFooter />
    </main>
  );
}
