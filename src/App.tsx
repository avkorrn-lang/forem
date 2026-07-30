import { lazy, Suspense } from "react";
import { SmoothScrollProvider } from "./lib/SmoothScroll";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";

const Philosophy = lazy(() => import("./components/Philosophy"));
const Projects = lazy(() => import("./components/Projects"));
const About = lazy(() => import("./components/About"));
const Services = lazy(() => import("./components/Services"));
const Process = lazy(() => import("./components/Process"));
const Team = lazy(() => import("./components/Team"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const Contact = lazy(() => import("./components/Contact"));
const LeadMagnet = lazy(() => import("./components/LeadMagnet"));

function SectionFallback() {
  return <div className="h-48 bg-bg" />;
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <div className="cursor-none-desktop relative bg-bg text-ink">
        <Preloader />
        <CustomCursor />
        <Header />
        <main>
          <Hero />
          <Suspense fallback={<SectionFallback />}>
            <Philosophy />
            <Projects />
            <About />
            <Services />
            <Process />
            <Team />
            <Testimonials />
            <Contact />
            <LeadMagnet />
          </Suspense>
        </main>
        <Footer />
        <ScrollTop />
      </div>
    </SmoothScrollProvider>
  );
}
