import { useEffect, useRef } from "react";

/*
  Global golden dust particles — fixed canvas overlay across the entire site.
  Particles float upward, fade in/out, and gently drift sideways.
  Inspired by the ambient feel of sadhana.app.
*/
export default function Particles() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let animId;

        // Particle config
        const COUNT = 55;
        const COLORS = [
            "rgba(184,134,11,",   // gold
            "rgba(212,168,67,",   // light gold
            "rgba(122,74,30,",    // brown
            "rgba(253,246,227,",  // cream
        ];

        // Resize canvas to full viewport
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize, { passive: true });

        // Create particles
        class Particle {
            constructor() { this.init(true); }
            init(randomY = false) {
                this.x = Math.random() * canvas.width;
                this.y = randomY
                    ? Math.random() * canvas.height
                    : canvas.height + Math.random() * 60;
                this.r = 0.8 + Math.random() * 2.2;
                this.speedY = -(0.25 + Math.random() * 0.6);
                this.speedX = (Math.random() - 0.5) * 0.35;
                this.alpha = 0;
                this.targetAlpha = 0.1 + Math.random() * 0.35;
                this.life = 0;
                this.maxLife = 180 + Math.random() * 280;
                this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
                this.twinkleSpeed = 0.008 + Math.random() * 0.015;
                this.twinkleOffset = Math.random() * Math.PI * 2;
                // Some particles are soft diamonds instead of circles
                this.isDiamond = Math.random() > 0.75;
            }
            update() {
                this.life++;
                this.x += this.speedX;
                this.y += this.speedY;

                // Fade in / fade out
                if (this.life < 60) {
                    this.alpha = (this.life / 60) * this.targetAlpha;
                } else if (this.life > this.maxLife - 60) {
                    this.alpha = ((this.maxLife - this.life) / 60) * this.targetAlpha;
                } else {
                    // Twinkle
                    this.alpha =
                        this.targetAlpha *
                        (0.75 + 0.25 * Math.sin(this.life * this.twinkleSpeed + this.twinkleOffset));
                }

                if (this.life >= this.maxLife || this.y < -10) this.init();
            }
            draw() {
                ctx.save();
                ctx.globalAlpha = Math.max(0, this.alpha);
                ctx.fillStyle = this.color + this.alpha + ")";

                if (this.isDiamond) {
                    // Small rotated square (diamond)
                    ctx.translate(this.x, this.y);
                    ctx.rotate(Math.PI / 4);
                    ctx.fillRect(-this.r * 0.7, -this.r * 0.7, this.r * 1.4, this.r * 1.4);
                } else {
                    // Simple glowing circle using shadow instead of gradient calculation
                    ctx.shadowBlur = 4;
                    ctx.shadowColor = this.color.slice(0, -1) + "1)";
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.r * 1.5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.shadowBlur = 0; // reset
                }
                ctx.restore();
            }
        }

        const particles = Array.from({ length: COUNT }, () => new Particle());

        const loop = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => { p.update(); p.draw(); });
            animId = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 500,
                pointerEvents: "none",
                width: "100%",
                height: "100%",
            }}
            aria-hidden="true"
        />
    );
}
