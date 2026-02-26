import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
  Scroll-triggered canvas that draws an image from scattered B&W particles
  into a fully-formed color image as the user scrolls through the trigger.
  Used in scroll sections for the "particle formation" effect.
*/
export default function ScrollParticleImage({ src, triggerRef, style, objectPosition = "center" }) {
    const canvasRef = useRef(null);
    const progressRef = useRef({ value: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");

        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = src;

        let animId;

        img.onload = () => {
            const cw = canvas.width;
            const ch = canvas.height;

            // Draw image to canvas maintaining aspect ratio (cover)
            const offColor = document.createElement("canvas");
            offColor.width = cw;
            offColor.height = ch;
            const ctxColor = offColor.getContext("2d");

            const imgRatio = img.width / img.height;
            const canvasRatio = cw / ch;
            let sx, sy, sw, sh;
            if (imgRatio > canvasRatio) {
                sh = img.height;
                sw = sh * canvasRatio;
                const xPos = objectPosition === "right center" ? 0.75 : objectPosition === "left center" ? 0.25 : 0.5;
                sx = (img.width - sw) * xPos;
                sy = 0;
            } else {
                sw = img.width;
                sh = sw / canvasRatio;
                sx = 0;
                sy = (img.height - sh) / 2;
            }
            ctxColor.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);

            // B&W version
            const offBW = document.createElement("canvas");
            offBW.width = cw;
            offBW.height = ch;
            const ctxBW = offBW.getContext("2d");
            ctxBW.drawImage(offColor, 0, 0);
            ctxBW.globalCompositeOperation = "saturation";
            ctxBW.fillStyle = "hsl(0, 0%, 50%)";
            ctxBW.fillRect(0, 0, cw, ch);
            ctxBW.globalCompositeOperation = "source-over";
            ctxBW.globalAlpha = 0.3;
            ctxBW.fillStyle = "#fff";
            ctxBW.fillRect(0, 0, cw, ch);
            ctxBW.globalAlpha = 1;

            // Sample particles
            const colorData = ctxColor.getImageData(0, 0, cw, ch).data;
            const GRID = 14;
            const particles = [];

            for (let y = 0; y < ch; y += GRID) {
                for (let x = 0; x < cw; x += GRID) {
                    const idx = (y * cw + x) * 4;
                    const r = colorData[idx];
                    const g = colorData[idx + 1];
                    const b = colorData[idx + 2];
                    const a = colorData[idx + 3];
                    if (a < 30) continue;

                    const brightness = (r + g + b) / 3;
                    if (brightness > 240 && a < 200) continue;

                    particles.push({
                        x, y,
                        originX: x, originY: y,
                        scatterX: x + (Math.random() - 0.5) * 250,
                        scatterY: y + (Math.random() - 0.5) * 250,
                        size: GRID * 0.85 + Math.random() * 0.5,
                        r, g, b, a,
                        gray: Math.round(0.299 * r + 0.587 * g + 0.114 * b),
                        delay: Math.random() * 0.25,
                    });
                }
            }

            const draw = () => {
                const p = progressRef.current.value;
                ctx.clearRect(0, 0, cw, ch);

                if (p > 0.9) {
                    // Mostly formed — draw full image
                    const colorP = Math.min(1, (p - 0.5) * 2);
                    ctx.globalAlpha = p;
                    ctx.drawImage(offBW, 0, 0);
                    if (colorP > 0) {
                        ctx.globalAlpha = colorP * p;
                        ctx.drawImage(offColor, 0, 0);
                    }
                    ctx.globalAlpha = 1;
                } else {
                    // Draw particles
                    for (const pt of particles) {
                        const dp = Math.max(0, Math.min(1, (p - pt.delay) / (1 - pt.delay)));
                        const ease = dp * dp * (3 - 2 * dp);

                        const px = pt.scatterX + (pt.originX - pt.scatterX) * ease;
                        const py = pt.scatterY + (pt.originY - pt.scatterY) * ease;

                        const colorP = Math.max(0, Math.min(1, (p - 0.4) / 0.6));
                        const cr = pt.gray + (pt.r - pt.gray) * colorP;
                        const cg = pt.gray + (pt.g - pt.gray) * colorP;
                        const cb = pt.gray + (pt.b - pt.gray) * colorP;

                        const alpha = Math.min(1, dp * 1.5) * (pt.a / 255);
                        ctx.fillStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${alpha})`;

                        const size = pt.size * (0.3 + ease * 0.7);
                        ctx.fillRect(px - size / 2, py - size / 2, size, size);
                    }
                }
            };
            draw();

            // Scroll-triggered animation
            const trigger = triggerRef?.current || canvas.parentElement;
            ScrollTrigger.create({
                trigger,
                start: "top 80%",
                end: "center center",
                scrub: 1.2,
                onUpdate: (self) => {
                    progressRef.current.value = self.progress;
                    draw(); // ONLY draw on scroll update
                },
            });

            // Parallax
            gsap.to(canvas, {
                yPercent: -12,
                ease: "none",
                scrollTrigger: {
                    trigger,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                },
            });
        };

        return () => {
            if (animId) cancelAnimationFrame(animId);
        };
    }, [src, triggerRef, objectPosition]);

    return (
        <canvas
            ref={canvasRef}
            width={1200}
            height={800}
            style={{
                width: "100%",
                height: "100%",
                ...style,
            }}
            aria-hidden="true"
        />
    );
}
