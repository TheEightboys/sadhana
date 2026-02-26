import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
    const footerRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 75%",
                }
            });

            tl.from(".footer-crest", { y: 30, opacity: 0, duration: 1, ease: "power3.out" })
                .from(".footer-tagline-wrap", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
                .from(".footer-app", { y: 40, opacity: 0, duration: 0.8, stagger: 0.2, ease: "back.out(1.7)" }, "-=0.4")
                .from(".footer-bottom", { opacity: 0, y: 10, duration: 1 }, "-=0.5");
        }, footerRef);

        return () => ctx.revert();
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
            <div ref={contentRef} className="footer-content" style={st.content}>
                {/* Crest */}
                <img src="/crest.png" alt="Sadhana" className="footer-crest" style={st.crest} />

                {/* Tagline with Dividers */}
                <div className="footer-tagline-wrap footer-tagwrap" style={st.tagWrap}>
                    <div style={st.divider}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(232,216,180,0.4)" strokeWidth="1.5">
                            <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" />
                        </svg>
                    </div>
                    <h3 style={st.tagline}>Get the app</h3>
                    <div style={st.divider}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(232,216,180,0.4)" strokeWidth="1.5">
                            <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" />
                        </svg>
                    </div>
                </div>

                {/* Download circles */}
                <div className="footer-apps" style={st.apps}>
                    {/* Android */}
                    <div className="footer-app" style={st.appLink}>
                        <a href="#" className="footer-app-circle" style={st.appCircle}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="#e8d8b4">
                                <path d="M17.523 0H6.477L0 6.477v11.046L6.477 24h11.046L24 17.523V6.477zM13.5 19.5h-3v-3h3zm0-5.25h-3V4.5h3z" />
                            </svg>
                        </a>
                        <span style={st.appLabel}>ANDROID</span>
                    </div>
                    {/* iOS */}
                    <div className="footer-app" style={st.appLink}>
                        <a href="#" className="footer-app-circle" style={st.appCircle}>
                            <svg width="24" height="24" viewBox="0 0 384 512" fill="#e8d8b4">
                                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                            </svg>
                        </a>
                        <span style={st.appLabel}>iOS</span>
                    </div>
                </div>

                {/* Bottom section */}
                <div className="footer-bottom" style={st.footerBottom}>
                    <div className="footer-bottom-links" style={st.bottomLinks}>
                        {["TERMS OF USE", "PRIVACY POLICY", "RETURN AND REFUND", "CREDITS"].map((link, i) => (
                            <a key={i} href="#" style={st.bottomLink}>{link}</a>
                        ))}
                    </div>

                    <div style={st.socials}>
                        <span style={{ ...st.bottomLink, marginRight: '1rem' }}>FOLLOW US</span>
                        {[
                            <svg key="x" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
                            <svg key="ig" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>,
                            <svg key="fb" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>,
                        ].map((icon, i) => (
                            <a key={i} href="#" style={st.social}>{icon}</a>
                        ))}
                    </div>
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
        opacity: 0.35,
    },
    bgOverlay: {
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, rgba(26,14,5,0.3) 0%, rgba(26,14,5,0.75) 50%, rgba(26,14,5,0.95) 100%)",
    },
    content: {
        position: "relative",
        zIndex: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "2rem",
        padding: "6rem 2rem 4rem",
        textAlign: "center",
        width: "100%",
        maxWidth: "1200px",
    },
    crest: {
        width: "clamp(160px, 22vw, 240px)",
        height: "auto",
        objectFit: "contain",
        filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.6))",
        marginBottom: "1rem",
    },
    tagWrap: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "2rem",
        width: "100%",
        margin: "1rem 0",
    },
    divider: {
        display: "flex",
        alignItems: "center",
    },
    tagline: {
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
        fontWeight: 400,
        color: "#e8d8b4",
        margin: 0,
        whiteSpace: "nowrap",
    },
    apps: {
        display: "flex",
        gap: "4rem",
        marginTop: "1.5rem",
    },
    appLink: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1.2rem",
        textDecoration: "none",
    },
    appCircle: {
        width: "80px",
        height: "80px",
        borderRadius: "50%",
        border: "1px solid rgba(232,216,180,0.25)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(232,216,180,0.05)",
        backdropFilter: "blur(8px)",
        transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        textDecoration: "none",
        cursor: "pointer",
        ":hover": {
            background: "rgba(232,216,180,0.15)",
            transform: "scale(1.08)",
            borderColor: "rgba(232,216,180,0.5)",
        }
    },
    appLabel: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.75rem",
        fontWeight: 600,
        letterSpacing: "0.25em",
        color: "rgba(232,216,180,0.8)",
    },
    footerBottom: {
        marginTop: "6rem",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "2rem",
    },
    bottomLinks: {
        display: "flex",
        gap: "2.5rem",
        flexWrap: "wrap",
        justifyContent: "center",
        paddingTop: "2rem",
    },
    bottomLink: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.68rem",
        fontWeight: 500,
        color: "rgba(232,216,180,0.45)",
        textDecoration: "none",
        letterSpacing: "0.1em",
        transition: "color 0.3s",
    },
    socials: {
        display: "flex",
        alignItems: "center",
        gap: "1.5rem",
    },
    social: {
        color: "rgba(232,216,180,0.5)",
        display: "flex",
        alignItems: "center",
        textDecoration: "none",
        transition: "all 0.3s",
    },
};
