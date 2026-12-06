import Brands from "@/components/Brands";
import Contact from "@/components/Contact";
import FloatingCall from "@/components/FloatingCall";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Works from "@/components/Works";

export default function Home() {
  return (
    <>
      {/* Warm glow behind everything so the orange background has depth. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,var(--color-ember-300),transparent_55%),radial-gradient(ellipse_at_bottom_right,var(--color-orchid-500),transparent_60%)] opacity-70"
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-3 pb-24 pt-3 sm:px-6 sm:pb-10">
        <Header />
        <main className="flex flex-col gap-6">
          <Hero />
          <Services />
          <Brands />
          <Works />
          <Contact />
        </main>
        <footer className="text-center text-sm text-white/85">
          © {new Date().getFullYear()} JoJoCode | พัฒนาโดย โจ้ dev ชุมพร
        </footer>
      </div>

      <FloatingCall />
    </>
  );
}
