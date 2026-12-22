import { useEffect, useState, type CSSProperties } from "react";

/* Partículas leves em CSS puro: posições/tampos fixos (determinísticos),
   só transform/opacity animados — custo de pintura mínimo. */
const PARTICLES = [
    { left: "6%", top: "18%", size: 5, duration: "17s", delay: "0s" },
    { left: "12%", top: "72%", size: 4, duration: "21s", delay: "-6s" },
    { left: "19%", top: "38%", size: 3, duration: "15s", delay: "-3s" },
    { left: "27%", top: "84%", size: 5, duration: "23s", delay: "-11s" },
    { left: "34%", top: "12%", size: 4, duration: "18s", delay: "-8s" },
    { left: "43%", top: "58%", size: 3, duration: "16s", delay: "-2s" },
    { left: "52%", top: "26%", size: 5, duration: "22s", delay: "-14s" },
    { left: "59%", top: "78%", size: 4, duration: "19s", delay: "-5s" },
    { left: "66%", top: "44%", size: 3, duration: "15s", delay: "-9s" },
    { left: "73%", top: "15%", size: 5, duration: "20s", delay: "-4s" },
    { left: "81%", top: "64%", size: 4, duration: "24s", delay: "-16s" },
    { left: "88%", top: "32%", size: 3, duration: "17s", delay: "-7s" },
    { left: "93%", top: "82%", size: 5, duration: "21s", delay: "-12s" },
    { left: "47%", top: "90%", size: 3, duration: "18s", delay: "-10s" },
];

/**
 * Overlay animado de fundo: aurora teal→azul se movendo devagar,
 * grade sutil e partículas flutuando. Fica atrás de tudo
 * (z-index 0, pointer-events none) e não atrapalha a leitura.
 */
export const BackgroundOverlay = () => {
    const [paused, setPaused] = useState(false);
    useEffect(() => {
        const onVisibility = () => setPaused(document.hidden);
        document.addEventListener("visibilitychange", onVisibility);
        return () => document.removeEventListener("visibilitychange", onVisibility);
    }, []);
    return (
    <div className={`bg-overlay${paused ? " is-paused" : ""}`} aria-hidden="true">
        <div className="bg-blob bg-blob--teal" />
        <div className="bg-blob bg-blob--blue" />
        <div className="bg-blob bg-blob--deep" />
        <div className="bg-grid" />
        {PARTICLES.map((particle, index) => (
            <span
                key={index}
                className="bg-particle"
                style={
                    {
                        left: particle.left,
                        top: particle.top,
                        width: particle.size,
                        height: particle.size,
                        "--particle-duration": particle.duration,
                        "--particle-delay": particle.delay,
                    } as CSSProperties
                }
            />
        ))}
    </div>
    );
};
