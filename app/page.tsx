import Brands from "@/components/Brands";
import Contact from "@/components/Contact";
import FloatingCall from "@/components/FloatingCall";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PointerLight from "@/components/PointerLight";
import Services from "@/components/Services";
import Works from "@/components/Works";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Brands />
        <Services />
        <Works />
        <Contact />
      </main>
      <footer className="border-t border-white/5 py-8 pb-24 text-center sm:pb-8">
        <p className="text-sm text-white/40">© {new Date().getFullYear()} JoJoCode | พัฒนาโดย โจ้ dev ชุมพร</p>
      </footer>
      <FloatingCall />
      <PointerLight />
    </>
  );
}
