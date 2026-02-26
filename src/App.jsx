import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Scrollsection from "./components/Scrollsection";
import AppShowcase from "./components/AppShowcase";
import Freesection from "./components/Freesection";
import Footer from "./components/Footer";
import Particles from "./components/Particles";
import MusicPlayer from "./components/MusicPlayer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Cursor glow effect
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);

    const onMouseMove = (e) => {
      gsap.to(glow, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power3.out",
      });
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (document.body.contains(glow)) document.body.removeChild(glow);
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, [loaded]);

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      {/* Global particle overlay — always on top, covers all sections */}
      {loaded && <Particles />}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.6s ease",
          visibility: loaded ? "visible" : "hidden",
        }}
      >
        <Navbar />
        <Hero preloaderComplete={loaded} />
        <Scrollsection />
        <AppShowcase />
        <Freesection />
        <Footer />
        <MusicPlayer />
      </div>
    </>
  );
}
