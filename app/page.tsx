import Navbar from "@/components/ui/Navbar";
import HeroVideo from "@/components/hero/HeroVideo";
import Problema from "@/components/sections/Problema";
import Virada from "@/components/sections/Virada";
import Produtos from "@/components/sections/Produtos";
import Time from "@/components/sections/Time";
import StatsPartners from "@/components/sections/StatsPartners";
import Adapta from "@/components/sections/Adapta";
import Senna from "@/components/sections/Senna";
import Tribo from "@/components/sections/Tribo";
import Contact from "@/components/sections/Contact";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <HeroVideo />
        <Problema />
        <Virada />
        <Produtos />
        <Time />
        <StatsPartners />
        <Adapta />
        <Senna />
        <Tribo />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
