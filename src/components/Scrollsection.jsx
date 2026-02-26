import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PRACTICES = [
    {
        id: "yagna",
        img: "yagna.png", // The only actual icon provided
        title: "YAGNA",
        desc: "Perform guided fire offerings to the deity of your choice in the beautiful ancient Himalayas.",
    },
    {
        id: "abhishekam",
        img: "1.png", // Placeholder from public folder
        title: "ABHISHEKAM",
        desc: "Witness sacred bathing rituals of temple deities performed with devotion and ancient mantras.",
    },
    {
        id: "japa",
        img: "temple.png", // Placeholder from public folder
        title: "JAPA",
        desc: "Practice sacred mantra repetition with guided beads counting and personalized mantra selection.",
    },
    {
        id: "puja",
        img: "himalaya.png", // Placeholder from public folder
        title: "PUJA",
        desc: "Participate in traditional worship ceremonies dedicated to various deities of the Hindu pantheon.",
    },
    {
        id: "sadhana",
        img: "temple-city.png", // Placeholder from public folder
        title: "SADHANA",
        desc: "Embark on personalized spiritual practices tailored to your inner growth and awakening.",
    },
];



export default function Scrollsection() {
    const sectionRef = useRef(null);
    const headRef = useRef(null);
    const sliderRef = useRef(null);
    const [active, setActive] = useState(0);
    const shivaBgRef = useRef(null);

    const [dir, setDir] = useState(1);

    const practice = PRACTICES[active];

    const goTo = (step) => {
        setDir(step);
        setActive((prev) => {
            const next = prev + step;
            if (next < 0) return PRACTICES.length - 1;
            if (next >= PRACTICES.length) return 0;
            return next;
        });
    };

    useEffect(() => {
        gsap.fromTo(
            headRef.current.children,
            { y: 45, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "expo.out",
                scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
            }
        );

        gsap.fromTo(
            sliderRef.current,
            { y: 40, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1, ease: "power3.out",
                scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
            }
        );

        // Shiva BG: scroll-triggered sketch → color
        if (shivaBgRef.current) {
            gsap.fromTo(
                shivaBgRef.current,
                { filter: "grayscale(1) brightness(1.2) contrast(0.8)", opacity: 0.2 },
                {
                    filter: "grayscale(0) brightness(1) contrast(1)", opacity: 0.65,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "center center",
                        scrub: 1.5,
                    },
                }
            );
        }
    }, []);

    // Animate practice change
    useEffect(() => {
        const desc = document.querySelector(".pd-desc");
        const circle = document.querySelector(".pd-circle");

        if (desc) {
            gsap.fromTo(desc, { x: -15, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "power2.out" });
        }

        if (circle) {
            // "Ferris Wheel" circular rotation: moves up/out or down/out
            gsap.fromTo(circle,
                {
                    rotation: dir === 1 ? -90 : 90,
                    y: dir === 1 ? 200 : -200,
                    opacity: 0,
                    scale: 0.6
                },
                {
                    rotation: 0,
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 1.2,
                    ease: "power4.out"
                }
            );
        }
    }, [active, dir]);

    return (
        <section ref={sectionRef} id="about" className="ss-section" style={st.section}>
            <div className="noise-overlay" />

            {/* Faint Shiva background - Soft pencil sketch look */}
            <img ref={shivaBgRef} src="/shiva-bg.png" alt="" style={{ ...st.shivaBg, opacity: 0.12 }} />

            <div className="ss-container" style={st.container}>
                {/* Heading */}
                <div ref={headRef} className="ss-head-wrap" style={st.headWrap}>
                    <h2 style={st.h}>Awaken</h2>
                    <h2 style={st.h}>Yourself</h2>
                    <p style={st.subH}>Learn, practice, and experience the power of Vedic traditions.</p>
                </div>

                {/* Slider */}
                <div ref={sliderRef} className="ss-slider" style={st.slider}>
                    {/* Left: description */}
                    <div className="pd-desc ss-left" key={active} style={st.left}>
                        <h3 style={st.pTitle}>{practice.title}</h3>
                        <p style={st.pDesc}>{practice.desc}</p>
                        <div style={st.dots}>
                            {PRACTICES.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        setDir(i > active ? 1 : -1);
                                        setActive(i);
                                    }}
                                    style={{
                                        ...st.dot,
                                        background: i === active ? "#4b3621" : "transparent",
                                        borderColor: i === active ? "#4b3621" : "#9a8060",
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right: circular golden frame with static image */}
                    <div style={st.right}>
                        <button className="ss-arrow-prev" onClick={() => goTo(-1)} style={{ ...st.arrow, left: "-4rem" }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
                        </button>

                        <div style={st.ring}>
                            {/* Glow */}
                            <div style={st.glow} />
                            {/* Particle circle image */}
                            <div className="pd-circle" key={active} style={st.imgCircle}>
                                <div style={st.innerMandala}>✦</div>
                                <img src={`/${practice.img}`} onError={(e) => e.target.src = "/yagna.png"} alt={practice.title} style={{ width: "95%", height: "95%", objectFit: "contain", position: "relative", zIndex: 2 }} />
                            </div>
                        </div>

                        <button className="ss-arrow-next" onClick={() => goTo(1)} style={{ ...st.arrow, right: "-4rem" }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
                        </button>
                    </div>
                </div>
            </div>

            <div className="scroll-indicator">
                <span>SCROLL TO EXPLORE</span>
                <span className="diamond">◆</span>
            </div>
        </section>
    );
}

const st = {
    section: {
        position: "relative",
        minHeight: "100vh",
        padding: "7rem 5vw 5rem",
        background: "#dcc9a3",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
    },
    shivaBg: {
        position: "absolute",
        right: "-10%", top: "50%",
        transform: "translateY(-40%)",
        height: "145%", width: "auto",
        objectFit: "contain",
        opacity: 0.65,
        mixBlendMode: "multiply",
        pointerEvents: "none",
    },
    container: {
        position: "relative", zIndex: 5,
        width: "100%", maxWidth: "1200px",
        margin: "0 auto",
        display: "flex", flexDirection: "column", gap: "2rem",
        paddingLeft: "4vw",
    },
    headWrap: { display: "flex", flexDirection: "column", gap: "0.15rem" },
    h: {
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(2.8rem, 5vw, 4.5rem)",
        fontWeight: 400, color: "#3b2613", lineHeight: 1.08, margin: 0,
    },
    subH: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.9rem", fontWeight: 400, color: "#5a3e28",
        lineHeight: 1.7, marginTop: "0.8rem", maxWidth: "340px",
    },
    slider: {
        display: "flex", alignItems: "center", gap: "5rem", flexWrap: "wrap",
    },
    left: {
        flex: "1 1 260px",
        display: "flex", flexDirection: "column", gap: "0.9rem",
    },
    pTitle: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.95rem", fontWeight: 600, color: "#a06b2f",
        letterSpacing: "0.22em", textTransform: "uppercase", margin: 0,
    },
    pDesc: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.9rem", fontWeight: 400, color: "#4b3621",
        lineHeight: 1.75, maxWidth: "310px",
    },
    dots: { display: "flex", gap: "0.45rem", marginTop: "0.2rem" },
    dot: {
        width: "9px", height: "9px", borderRadius: "50%", padding: 0,
        border: "1.5px solid", cursor: "pointer", transition: "all 0.25s",
    },
    right: {
        flex: "0 0 auto",
        position: "relative",
        display: "flex", alignItems: "center", justifyContent: "center",
    },
    arrow: {
        position: "absolute", zIndex: 10,
        width: "44px", height: "44px", borderRadius: "50%",
        border: "1px solid #7a5a3a",
        background: "rgba(220,201,163,0.3)",
        backdropFilter: "blur(2px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#5a3e28", cursor: "pointer", transition: "all 0.25s",
        padding: 0,
    },
    ring: {
        position: "relative",
        width: "clamp(240px, 28vw, 340px)",
        height: "clamp(240px, 28vw, 340px)",
        display: "flex", alignItems: "center", justifyContent: "center",
    },
    glow: {
        position: "absolute", inset: "-15px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(234, 185, 33, 0.6) 0%, rgba(212,168,67,0.15) 55%, transparent 72%)",
        pointerEvents: "none",
        animation: "pulse-glow 3.5s ease-in-out infinite",
    },
    imgCircle: {
        width: "90%", height: "90%",
        borderRadius: "50%", overflow: "hidden",
        border: "3.5px solid #d4a843",
        boxShadow: "0 0 60px rgba(212,168,67,0.5), inset 0 0 25px rgba(184,134,11,0.2)",
        background: "#dcc9a3",
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative",
    },
    innerMandala: {
        position: "absolute",
        inset: "-20%",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "140px",
        color: "rgba(184,134,11,0.15)",
        fontFamily: "serif",
        pointerEvents: "none",
        zIndex: 1,
    }
};

/* Inject animation */
if (typeof document !== "undefined") {
    const el = document.createElement("style");
    el.textContent = `@keyframes pulse-glow{0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.05);opacity:1}}`;
    document.head.appendChild(el);
}
