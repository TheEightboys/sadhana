import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollParticleImage from "./ScrollParticleImage";

gsap.registerPlugin(ScrollTrigger);

export default function Freesection() {
    const sectionRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(
            textRef.current.children,
            { y: 45, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1, stagger: 0.14, ease: "expo.out",
                scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
            }
        );
    }, []);

    return (
        <section ref={sectionRef} id="involved" style={st.section}>
            {/* Chariot background with particle formation effect */}
            <div style={st.bgWrap}>
                <ScrollParticleImage
                    src="/chariot.png"
                    triggerRef={sectionRef}
                    objectPosition="right center"
                    style={{ mixBlendMode: "multiply", opacity: 0.8 }}
                />
            </div>

            <div className="noise-overlay" />
            <div style={st.overlay} />

            {/* Content — matching sadhana.app exactly */}
            <div ref={textRef} className="app-content" style={st.content}>
                <h2 style={st.heading}>
                    It's possible with<br />Sadhana
                </h2>
                <p style={st.sub}>
                    Created to serve humanity. 100% free. No subscription, no paywall, no restrictions. No advertisements.
                </p>
                <a href="#" style={st.link}>
                    GET INVOLVED
                    <span className="readMoreLine" style={st.linkLine} />
                </a>
            </div>

            <div className="scroll-indicator">
                <span>SCROLL TO EXPLORE</span>
                <span className="diamond">◆</span>
            </div>
            <div className="music-icon">♪</div>
        </section>
    );
}

const st = {
    section: {
        position: "relative",
        minHeight: "100vh",
        display: "flex", alignItems: "center",
        overflow: "hidden",
        background: "#dcc9a3",
    },
    bgWrap: {
        position: "absolute",
        inset: "-10% 0",
        willChange: "transform",
    },
    overlay: {
        position: "absolute", inset: 0, zIndex: 2,
        background: "linear-gradient(110deg, rgba(220,201,163,0.92) 0%, rgba(220,201,163,0.6) 45%, rgba(220,201,163,0.35) 100%)",
    },
    content: {
        position: "relative", zIndex: 10,
        maxWidth: "480px",
        padding: "0 8vw",
        display: "flex", flexDirection: "column", gap: "1.2rem",
    },
    heading: {
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(2.2rem, 4.2vw, 3.8rem)",
        fontWeight: 400, fontStyle: "italic",
        color: "#3b2613", lineHeight: 1.15,
    },
    sub: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.92rem", fontWeight: 400,
        color: "#4b3621", lineHeight: 1.8, maxWidth: "380px",
    },
    link: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.72rem", fontWeight: 600,
        color: "#4b3621", letterSpacing: "0.2em",
        textDecoration: "none",
        display: "inline-flex", flexDirection: "column",
        gap: "0.3rem", alignSelf: "flex-start", marginTop: "0.5rem",
    },
    linkLine: {
        display: "block", width: "100%",
        height: "1px", background: "#4b3621",
    },
};
