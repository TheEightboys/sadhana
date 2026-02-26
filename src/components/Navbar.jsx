import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const NAV_LINKS = [
    { label: "About", href: "#about" },
    { label: "Blog", href: "#blog" },
    { label: "Get involved", href: "#involved" },
    { label: "Contact", href: "#contact" },
    { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
    const navRef = useRef(null);
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        gsap.fromTo(
            navRef.current,
            { y: -60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", delay: 0.3 }
        );

        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            setMenuOpen(false);
        }
    };

    return (
        <nav
            ref={navRef}
            style={{
                ...s.nav,
                background: scrolled
                    ? "rgba(220,201,163,0.92)"
                    : "transparent",
                backdropFilter: scrolled ? "blur(14px)" : "none",
                boxShadow: scrolled ? "0 1px 12px rgba(59,38,19,0.08)" : "none",
            }}
        >
            {/* Logo */}
            <a
                href="#hero"
                style={s.logo}
                onClick={(e) => handleNavClick(e, "#hero")}
            >
                Sadhana
            </a>

            {/* Desktop links */}
            <ul className="nav-links" style={s.links}>
                {NAV_LINKS.map((link) => (
                    <li key={link.label}>
                        <a
                            href={link.href}
                            style={s.link}
                            onClick={(e) => handleNavClick(e, link.href)}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "#b8860b")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "#3b2613")}
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
                <li><span style={s.langSwitch}>A / क</span></li>
                <li>
                    <span style={s.bagIcon}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 01-8 0" />
                        </svg>
                    </span>
                </li>
            </ul>

            {/* Hamburger for mobile */}
            <button
                className="nav-hamburger"
                style={s.hamburger}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
            >
                <span style={{ ...s.hamLine, transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none" }} />
                <span style={{ ...s.hamLine, opacity: menuOpen ? 0 : 1 }} />
                <span style={{ ...s.hamLine, transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none" }} />
            </button>

            {/* Download button */}
            <a
                className="nav-btn"
                href="#download"
                style={s.btn}
                onClick={(e) => handleNavClick(e, "#footer")}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#5a3e28")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#4b3621")}
            >
                <span>Download the app</span>
                <span style={s.btnIcon}>ॐ</span>
            </a>

            {/* Mobile menu */}
            {menuOpen && (
                <div style={s.mobileMenu}>
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            style={s.mobileLink}
                            onClick={(e) => handleNavClick(e, link.href)}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}

const s = {
    nav: {
        position: "fixed",
        top: 0, left: 0, right: 0, zIndex: 900,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.9rem 3.5vw",
        transition: "all 0.4s ease",
    },
    logo: {
        fontFamily: "'Satisfy', cursive",
        fontSize: "1.8rem",
        fontWeight: 400,
        color: "#3b2613",
        textDecoration: "none",
        letterSpacing: "0.02em",
        cursor: "pointer",
        transition: "color 0.25s",
    },
    links: {
        display: "flex",
        alignItems: "center",
        gap: "1.8rem",
        margin: 0, padding: 0,
        listStyle: "none",
    },
    link: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.85rem",
        fontWeight: 400,
        color: "#3b2613",
        textDecoration: "none",
        letterSpacing: "0.03em",
        transition: "color 0.25s",
        cursor: "pointer",
    },
    langSwitch: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.82rem",
        color: "#5a3e28",
        letterSpacing: "0.08em",
        cursor: "pointer",
    },
    bagIcon: {
        color: "#3b2613",
        display: "flex",
        alignItems: "center",
        cursor: "pointer",
    },
    btn: {
        display: "flex",
        alignItems: "center",
        gap: "0.55rem",
        padding: "0.6rem 1.3rem",
        background: "#4b3621",
        color: "#e8d8b4",
        border: "none",
        borderRadius: "50px",
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.82rem",
        fontWeight: 500,
        letterSpacing: "0.03em",
        textDecoration: "none",
        transition: "background 0.3s",
        cursor: "pointer",
    },
    btnIcon: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "28px", height: "28px",
        borderRadius: "50%",
        border: "1px solid rgba(232,216,180,0.4)",
        fontSize: "0.85rem",
        color: "#d4a843",
    },
    hamburger: {
        display: "none", /* shown via media query below */
        flexDirection: "column",
        gap: "4px",
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "4px",
    },
    hamLine: {
        display: "block",
        width: "20px",
        height: "2px",
        background: "#3b2613",
        transition: "all 0.3s",
    },
    mobileMenu: {
        position: "absolute",
        top: "100%",
        left: 0, right: 0,
        background: "rgba(220,201,163,0.96)",
        backdropFilter: "blur(14px)",
        padding: "1.5rem 3.5vw",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        borderTop: "1px solid rgba(75,54,33,0.1)",
    },
    mobileLink: {
        fontFamily: "'Raleway', sans-serif",
        fontSize: "0.95rem",
        color: "#3b2613",
        textDecoration: "none",
        padding: "0.3rem 0",
        cursor: "pointer",
    },
};
