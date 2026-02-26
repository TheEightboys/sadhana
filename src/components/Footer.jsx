import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
    const footerRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(
            footerRef.current,
            { opacity: 0 },
            {
                opacity: 1,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: { trigger: footerRef.current, start: "top 85%" },
            }
        );
    }, []);

    return (
        <footer ref={footerRef} id="contact" style={st.footer}>
            {/* Himalaya background */}
            <div style={st.bgWrap}>
                <img src="/himalaya.png" alt="" style={st.bgImg} />
                <div style={st.bgOverlay} />
            </div>

            <div className="noise-overlay" />

            {/* Content */}
            <div style={st.content}>
                {/* Crest */}
                <img src="/crest.png" alt="Sadhana" style={st.crest} />

                <h3 style={st.tagline}>Get the app</h3>

                {/* Download circles */}
                <div style={st.apps}>
                    {/* Android */}
                    <a href="#" style={st.appLink}>
                        <div style={st.appCircle}>
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="#e8d8b4">
                                <path d="M17.523 0H6.477L0 6.477v11.046L6.477 24h11.046L24 17.523V6.477zM13.5 19.5h-3v-3h3zm0-5.25h-3V4.5h3z" />
                            </svg>
                        </div>
                        <span style={st.appLabel}>ANDROID</span>
                    </a>
                    {/* iOS */}
                    <a href="#" style={st.appLink}>
                        <div style={st.appCircle}>
                            <svg width="24" height="24" viewBox="0 0 384 512" fill="#e8d8b4">
                                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                            </svg>
                        </div>
                        <span style={st.appLabel}>iOS</span>
                    </a>
                </div>

                {/* Bottom links */}
                <div style={st.bottomLinks}>
                    {["Terms of use", "Privacy policy", "Return And Refund", "Credits"].map((link, i) => (
                        <a key={i} href="#" style={st.bottomLink}>{link}</a>
                    ))}
                </div>

                {/* Socials */}
                <div style={st.socials}>
                    {[
                        /* Twitter/X */
                        <svg key="x" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
                        /* Instagram */
                        <svg key="ig" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>,
                        /* Facebook */
                        <svg key="fb" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>,
                    ].map((icon, i) => (
                        <a key={i} href="#" style={st.social}>{icon}</a>
                    ))}
                </div>
            </div>
        </footer>
    );
}

const st = {
    footer: {
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        background: "#1a0e05",
    },
    bgWrap: {
        position: "absolute",
        inset: 0,
    },
    bgImg: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center top",
        opacity: 0.55,
    },
    bgOverlay: {
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, rgba(26,14,5,0.2) 0%, rgba(26,14,5,0.6) 60%, rgba(26,14,5,0.85) 100%)",
    },
    content: {
        position: "relative",
        zIndex: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1.6rem",
        padding: "4rem 2rem",
        textAlign: "center",
    },
    crest: {
        width: "clamp(120px, 18vw, 200px)",
        height: "auto",
        objectFit: "contain",
        filter: "drop-shadow(0 4px 20px rgba(0,0,0,0.4))",
        marginBottom: "0.5rem",
    },
    tagline: {
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
        fontWeight: 400,
        fontStyle: "italic",
        color: "#e8d8b4",
        margin: 0,
    },
    apps: {
        display: "flex",
        gap: "3rem",
        marginTop: "1rem",
    },
    appLink: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.7rem",
        textDecoration: "none",
        transition: "transform 0.25s",
    },
    appCircle: {
        width: "70px",
        height: "70px",
        borderRadius: "50%",
        border: "1.5px solid rgba(232,216,180,0.3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(232,216,180,0.08)",
        backdropFilter: "blur(4px)",
        transition: "all 0.25s",
    },
    appLabel: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.65rem",
        fontWeight: 600,
        letterSpacing: "0.25em",
        color: "rgba(232,216,180,0.7)",
    },
    bottomLinks: {
        display: "flex",
        gap: "2rem",
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: "2rem",
        paddingTop: "1.5rem",
        borderTop: "1px solid rgba(232,216,180,0.12)",
    },
    bottomLink: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.72rem",
        fontWeight: 400,
        color: "rgba(232,216,180,0.45)",
        textDecoration: "none",
        letterSpacing: "0.05em",
        transition: "color 0.25s",
    },
    socials: {
        display: "flex",
        gap: "1.2rem",
        marginTop: "0.5rem",
    },
    social: {
        color: "rgba(232,216,180,0.4)",
        display: "flex",
        alignItems: "center",
        textDecoration: "none",
        transition: "color 0.25s",
    },
};
