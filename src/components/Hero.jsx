import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Split a string into individually animatable <span>s */
function SplitText({ text, className }) {
    return (
        <>
            {text.split("").map((char, i) => (
                <span
                    key={i}
                    className={`${className} hc`}
                    style={{
                        display: "inline-block",
                        willChange: "transform, opacity",
                        whiteSpace: char === " " ? "pre" : undefined,
                    }}
                >
                    {char === " " ? "\u00A0" : char}
                </span>
            ))}
        </>
    );
}

export default function Hero({ preloaderComplete }) {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const subRef = useRef(null);
    const btnRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        if (!preloaderComplete) return;

        let ctx = gsap.context(() => {
            const chars = headingRef.current.querySelectorAll(".hc");
            gsap.set(chars, { opacity: 0, y: 22 });
            gsap.set([subRef.current, btnRef.current], { opacity: 0, y: 14 });

            const master = gsap.timeline({
                delay: 0.5,
                onStart: () => {
                    // Play video when animation starts
                    if (videoRef.current) {
                        videoRef.current.currentTime = 0;
                        videoRef.current.play().catch(e => console.log('Autoplay prevented:', e));
                    }
                }
            });

            // Per-character text formation
            master.to(
                chars,
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.45,
                    stagger: 0.032,
                    ease: "power3.out",
                },
                0.8
            );

            // Subtext fades in
            master.to(
                subRef.current,
                { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
                "-=0.4"
            );

            // Button fades in
            master.to(
                btnRef.current,
                { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
                "-=0.4"
            );

            // Handle video play/pause on scroll
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                onEnter: () => videoRef.current?.play().catch(() => { }),
                onLeave: () => videoRef.current?.pause(),
                onLeaveBack: () => videoRef.current?.pause(),
                onEnterBack: () => {
                    if (videoRef.current) {
                        videoRef.current.play().catch(() => { });
                    }
                },
            });

            // Parallax on scroll for the video wrapper
            gsap.to(videoRef.current, {
                yPercent: 30,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            });

        }, sectionRef);

        return () => ctx.revert();
    }, [preloaderComplete]);

    const scrollToNext = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth"
        });
    };

    return (
        <section ref={sectionRef} id="hero" style={st.section}>
            <div className="noise-overlay" />

            {/* Video Background */}
            <div className="hero-video-wrap" style={st.imgWrap}>
                <video
                    ref={videoRef}
                    src="/video1.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                        width: "100%", // Fill its 75vw container
                        height: "100%",
                        objectFit: "contain",
                        objectPosition: "left center",
                        mixBlendMode: "multiply",
                    }}
                />
            </div>

            {/* Right-side parchment gradient so text is readable */}
            <div className="hero-right-grad" style={st.rightGrad} />

            {/* Text content — right half */}
            <div className="hero-content" style={st.content}>
                {/* Heading with per-character spans */}
                <div ref={headingRef} style={st.headingWrap}>
                    <div style={st.lineWrap}>
                        <SplitText text="Welcome to the" className="hc" />
                    </div>
                    <div style={st.lineWrap}>
                        <SplitText text="ancient world of" className="hc" />
                    </div>
                    <div style={st.lineWrap}>
                        <SplitText text="Vedic glory" className="hc" />
                    </div>
                </div>

                <p ref={subRef} style={st.sub}>
                    Experience the rewards and power of<br />Mantra Sadhana.
                </p>

                <a ref={btnRef} href="#" style={st.btn}>
                    <span>Download the app</span>
                    <span style={st.btnIcon}>ॐ</span>
                </a>
            </div>

            {/* Scroll indicator */}
            <div className="scroll-indicator" onClick={scrollToNext} style={{ cursor: "pointer" }}>
                <span>SCROLL TO EXPLORE</span>
                <span className="diamond">◆</span>
            </div>

        </section>
    );
}

const st = {
    section: {
        position: "relative",
        height: "100vh",
        width: "100%",
        overflow: "hidden",
        background: "#dcc9a3",
    },
    imgWrap: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "75vw",
        height: "100vh",
        willChange: "transform",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
    },
    rightGrad: {
        position: "absolute",
        inset: 0,
        zIndex: 5,
        background:
            "linear-gradient(95deg," +
            "rgba(220,201,163,0.0) 0%," +
            "rgba(220,201,163,0.05) 20%," +
            "rgba(220,201,163,0.4) 40%," +
            "rgba(220,201,163,0.88) 55%," +
            "rgba(220,201,163,0.98) 70%," +
            "rgba(220,201,163,1) 100%)",
        pointerEvents: "none",
    },
    content: {
        position: "absolute",
        right: "5vw",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 10,
        maxWidth: "520px",
        display: "flex",
        flexDirection: "column",
        gap: "1.2rem",
    },
    headingWrap: {
        display: "flex",
        flexDirection: "column",
        gap: "0.05em",
        overflow: "visible",
    },
    lineWrap: {
        display: "block",
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(2rem, 4vw, 3.6rem)",
        fontWeight: 400,
        fontStyle: "italic",
        color: "#3b2613",
        lineHeight: 1.2,
        overflow: "visible",
    },
    sub: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.95rem",
        fontWeight: 400,
        color: "#4b3621",
        lineHeight: 1.7,
    },
    btn: {
        display: "inline-flex",
        alignItems: "center",
        gap: "0.6rem",
        padding: "0.7rem 1.5rem",
        background: "#4b3621",
        color: "#e8d8b4",
        border: "none",
        borderRadius: "50px",
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.88rem",
        fontWeight: 500,
        letterSpacing: "0.03em",
        textDecoration: "none",
        alignSelf: "flex-start",
        transition: "background 0.3s",
        cursor: "pointer",
    },
    btnIcon: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "30px",
        height: "30px",
        borderRadius: "50%",
        border: "1px solid rgba(232,216,180,0.4)",
        fontSize: "0.9rem",
        color: "#d4a843",
    },
};
