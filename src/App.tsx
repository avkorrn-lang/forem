import { SmoothScrollProvider } from "./lib/SmoothScroll";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import Projects from "./components/Projects";
import About from "./components/About";
import Services from "./components/Services";
import Process from "./components/Process";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import LeadMagnet from "./components/LeadMagnet";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";

export default function App() {
  return (
    <SmoothScrollProvider>
      <div className="cursor-none-desktop relative bg-bg text-ink">
        <Preloader />
        <CustomCursor />
        <Header />
        <main>
          <Hero />
          <Philosophy />
          <Projects />
          <About />
          <Services />
          <Process />
          <Team />
          <Testimonials />
          <Contact />
          <LeadMagnet />
        </main>
        <Footer />
        <ScrollTop />
      </div>
    </SmoothScrollProvider>
  );
}
