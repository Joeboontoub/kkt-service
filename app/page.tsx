import Brands from "@/components/Brands";
import Contact from "@/components/Contact";
import FloatingCall from "@/components/FloatingCall";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Brands />
        <Services />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 pb-24 text-center text-xs text-muted sm:pb-8">
        © {new Date().getFullYear()} JoJoCode | พัฒนาโดย โจ้ dev ชุมพร
      </footer>
      <FloatingCall />
    </>
  );
}
