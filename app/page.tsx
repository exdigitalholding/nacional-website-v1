import Navbar from "@/components/ui/Navbar";
import HeroVideo from "@/components/hero/HeroVideo";
import Problema from "@/components/sections/Problema";
import Virada from "@/components/sections/Virada";
import Produtos from "@/components/sections/Produtos";
import Senna from "@/components/sections/Senna";
import Tribo from "@/components/sections/Tribo";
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
        <Senna />
        <Tribo />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
