import Contact from "@/components/Contact";
import FloatingCall from "@/components/FloatingCall";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Works from "@/components/Works";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Works />
        <Contact />
      </main>
      <footer className="border-t border-white/5 bg-navy-950 py-8 pb-24 text-center text-sm text-white/40 sm:pb-8">
        © {new Date().getFullYear()} JoJoCode | พัฒนาโดย โจ้ dev ชุมพร
      </footer>
      <FloatingCall />
    </>
  );
}
