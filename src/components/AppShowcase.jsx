import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollParticleImage from "./ScrollParticleImage";

gsap.registerPlugin(ScrollTrigger);

export default function AppShowcase() {
    const sectionRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        // Text entrance
        gsap.fromTo(
            textRef.current.children,
            { y: 40, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.15,
                ease: "expo.out",
                scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
            }
        );
    }, []);

    return (
        <section ref={sectionRef} id="blog" style={st.section}>
            {/* Temple city background with particle formation effect */}
            <div style={st.bgWrap}>
                <ScrollParticleImage
                    src="/temple-city.png"
                    triggerRef={sectionRef}
                    objectPosition="center"
                    style={{ mixBlendMode: "multiply", opacity: 0.65 }}
                />
            </div>

            <div className="noise-overlay" />

            {/* Gradient overlay for readability */}
            <div style={st.overlay} />

            {/* Content */}
            <div ref={textRef} className="app-content" style={st.content}>
                <h2 style={st.heading}>
                    Return to your<br />glorious past
                </h2>
                <p style={st.sub}>
                    Discover perfect inner balance and harmony through the timeless wisdom of Vedic traditions. Reconnect with the ancient practices that have guided seekers for thousands of years.
                </p>
                <a href="#" style={st.readMore}>
                    READ MORE
                    <span style={st.readMoreLine} />
                </a>
            </div>

            {/* Scroll indicator */}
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
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "#dcc9a3",
    },
    bgWrap: {
        position: "absolute",
        inset: "-10% 0",
        willChange: "transform",
    },
    overlay: {
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, rgba(220,201,163,0.3) 0%, rgba(220,201,163,0.75) 60%, rgba(220,201,163,0.95) 100%)",
        zIndex: 2,
    },
    content: {
        position: "relative",
        zIndex: 10,
        maxWidth: "580px",
        padding: "0 8vw",
        display: "flex",
        flexDirection: "column",
        gap: "1.2rem",
    },
    heading: {
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
        fontWeight: 400,
        fontStyle: "italic",
        color: "#3b2613",
        lineHeight: 1.15,
    },
    sub: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.92rem",
        fontWeight: 400,
        color: "#4b3621",
        lineHeight: 1.8,
        maxWidth: "420px",
    },
    readMore: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.75rem",
        fontWeight: 600,
        color: "#4b3621",
        letterSpacing: "0.2em",
        textDecoration: "none",
        display: "inline-flex",
        flexDirection: "column",
        gap: "0.3rem",
        alignSelf: "flex-start",
        marginTop: "0.5rem",
    },
    readMoreLine: {
        display: "block",
        width: "100%",
        height: "1px",
        background: "#4b3621",
    },
};
