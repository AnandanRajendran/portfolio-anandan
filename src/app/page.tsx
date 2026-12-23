import { ContactSection } from "@/components/contact/contact-section";
import { ExperienceSection } from "@/components/experience/experience-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HomeScroll } from "@/components/home-scroll";
import { Nav } from "@/components/nav";
import { Showcase } from "@/components/showcase/showcase";
import { StackSection } from "@/components/stack/stack-section";

export default function Home() {
  return (
    <>
      <HomeScroll />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Showcase />
        <StackSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
