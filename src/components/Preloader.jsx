import { useEffect, useRef } from "react";
import gsap from "gsap";

/*
  Preloader matching sadhana.app:
  - Full-screen parchment background
  - The crest starts as a faint sketch and "fills in" to its full metallic look
  - A progress / loading bar at the bottom center
  - Ambient music auto-plays
  - After ~3.5s the whole preloader fades out
*/

export default function Preloader({ onComplete }) {
  const overlayRef = useRef(null);
  const crestRef = useRef(null);
  const progressRef = useRef(null);
  const progressFillRef = useRef(null);
  const loadTextRef = useRef(null);

  useEffect(() => {
    // Attempt ambient music
    try {
      const audio = new Audio("/music.mp3");
      audio.loop = true;
      audio.volume = 0.25;
      audio.play().catch(() => { });
      // Store on window so it persists
      window.__sadhanaAudio = audio;
    } catch (_) { }

    const master = gsap.timeline({
      onComplete: () => {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 1,
          ease: "power2.inOut",
          onComplete,
        });
      },
    });

    // 1. Crest fades in faintly
    master.fromTo(
      crestRef.current,
      {
        scale: 0.8,
        opacity: 0,
      },
      {
        scale: 0.95,
        opacity: 0.3,
        duration: 1,
        ease: "power2.out",
      }
    );

    // 2. Progress bar fills
    master.to(
      progressFillRef.current,
      { width: "100%", duration: 2, ease: "power1.inOut" },
      0.2
    );

    // 3. Crest becomes fully opaque
    master.to(
      crestRef.current,
      {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
      },
      1
    );

    // 4. Loading text fades
    master.to(loadTextRef.current, { opacity: 0, duration: 0.5 }, 2);

    // 5. Pulse crest slightly before exit
    master.to(crestRef.current, {
      scale: 1.03,
      duration: 0.3,
      ease: "power1.inOut",
      yoyo: true,
      repeat: 1,
    });
  }, [onComplete]);

  return (
    <div ref={overlayRef} style={st.overlay}>
      {/* Parchment noise */}
      <div className="noise-overlay" />

      {/* Decorative corner elements */}
      <div style={{ ...st.corner, top: "3rem", left: "3rem" }}>✦</div>
      <div style={{ ...st.corner, top: "3rem", right: "3rem" }}>✦</div>
      <div style={{ ...st.corner, bottom: "3rem", left: "3rem" }}>✦</div>
      <div style={{ ...st.corner, bottom: "3rem", right: "3rem" }}>✦</div>

      {/* Outer decorative ring */}
      <div style={st.outerRing} />

      {/* Crest image */}
      <img
        ref={crestRef}
        src="/crest.png"
        alt="Sadhana"
        style={st.crest}
      />

      {/* Loading bar */}
      <div style={st.loadWrap}>
        <div ref={progressRef} style={st.progressTrack}>
          <div ref={progressFillRef} style={st.progressFill} />
        </div>
        <p ref={loadTextRef} style={st.loadText}>
          Loading sacred experience...
        </p>
      </div>
    </div>
  );
}

const st = {
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: 9000,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "2rem",
    background: "var(--parchment)",
  },
  corner: {
    position: "absolute",
    fontFamily: "serif",
    fontSize: "0.6rem",
    color: "rgba(75,54,33,0.2)",
    zIndex: 1,
  },
  outerRing: {
    position: "absolute",
    width: "clamp(300px, 35vw, 440px)",
    height: "clamp(300px, 35vw, 440px)",
    borderRadius: "50%",
    border: "1px solid rgba(184,134,11,0.15)",
    pointerEvents: "none",
  },
  crest: {
    width: "clamp(180px, 24vw, 320px)",
    height: "auto",
    objectFit: "contain",
    position: "relative",
    zIndex: 2,
    filter: "drop-shadow(0 4px 20px rgba(0,0,0,0.1))",
  },
  loadWrap: {
    position: "absolute",
    bottom: "clamp(3rem, 6vh, 5rem)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.6rem",
    zIndex: 2,
  },
  progressTrack: {
    width: "120px",
    height: "2px",
    background: "rgba(75,54,33,0.15)",
    borderRadius: "2px",
    overflow: "hidden",
  },
  progressFill: {
    width: "0%",
    height: "100%",
    background: "linear-gradient(90deg, #b8860b, #4b3621)",
    borderRadius: "2px",
  },
  loadText: {
    fontFamily: "'Raleway', sans-serif",
    fontSize: "0.65rem",
    letterSpacing: "0.2em",
    color: "rgba(75,54,33,0.45)",
    textTransform: "uppercase",
  },
};
