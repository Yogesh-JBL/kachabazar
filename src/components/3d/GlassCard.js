import { useState, useRef, useCallback } from "react";

const GlassCard = ({
    children,
    className = "",
    glowColor = "rgba(0, 245, 255, 0.15)",
    tiltAmount = 10,
    onClick,
}) => {
    const cardRef = useRef(null);
    const [transform, setTransform] = useState("");
    const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 });

    const handleMouseMove = useCallback(
        (e) => {
            if (!cardRef.current) return;
            const rect = cardRef.current.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const rotateX = (0.5 - y) * tiltAmount;
            const rotateY = (x - 0.5) * tiltAmount;

            setTransform(
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
            );
            setGlowPosition({ x: x * 100, y: y * 100 });
        },
        [tiltAmount]
    );

    const handleMouseLeave = useCallback(() => {
        setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
        setGlowPosition({ x: 50, y: 50 });
    }, []);

    return (
        <div
            ref={cardRef}
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`glass-card-3d ${className}`}
            style={{
                transform: transform || "perspective(1000px) rotateX(0deg) rotateY(0deg)",
                transition: "transform 0.15s ease-out",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Dynamic glow that follows cursor */}
            <div
                className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(circle at ${glowPosition.x}% ${glowPosition.y}%, ${glowColor}, transparent 60%)`,
                }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
};

export default GlassCard;
