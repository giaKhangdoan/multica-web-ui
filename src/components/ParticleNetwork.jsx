import React, { useEffect, useRef, useState } from "react";

export default function ParticleNetwork() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    const particleCount = 40;
    const particles = [];
    const labels = ["AI Agent", "Context", "Harness", "Deploy"];

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      const isCyan = Math.random() > 0.5;
      particles.push({
        x: Math.random() * 400,
        y: Math.random() * 400,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2.5 + 2.5, // 2.5px to 5px
        baseRadius: Math.random() * 2 + 3,
        color: isCyan ? "#00D4FF" : "#7B2FBE",
        glowColor: isCyan ? "rgba(0, 212, 255, 0.4)" : "rgba(123, 47, 190, 0.4)",
        label: i < labels.length ? labels[i] : null,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      // Scale mouse coordinates to match canvas coordinate system (400x400)
      mouseRef.current = {
        x: ((e.clientX - rect.left) / rect.width) * 400,
        y: ((e.clientY - rect.top) / rect.height) * 400,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    let tick = 0;

    const animate = () => {
      tick += 1;
      ctx.clearRect(0, 0, 400, 400);

      // Update positions
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce on boundaries
        if (p.x < 0 || p.x > 400) p.vx *= -1;
        if (p.y < 0 || p.y > 400) p.vy *= -1;

        // Clamp
        p.x = Math.max(0, Math.min(400, p.x));
        p.y = Math.max(0, Math.min(400, p.y));
      });

      // Find closest node to mouse
      let closestNode = null;
      let minDistance = 60; // Max hover interaction distance

      particles.forEach((p) => {
        const dx = p.x - mouseRef.current.x;
        const dy = p.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < minDistance) {
          minDistance = dist;
          closestNode = p;
        }
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 80) {
            const alpha = (1 - dist / 80) * 0.25;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            
            // If one of the connected nodes is hovered, highlight connection
            if (p1 === closestNode || p2 === closestNode) {
              ctx.strokeStyle = `rgba(0, 212, 255, ${(1 - dist / 80) * 0.55})`;
              ctx.lineWidth = 1.2;
            } else {
              // Blend colors or use gradient
              ctx.strokeStyle = `rgba(240, 244, 255, ${alpha})`;
              ctx.lineWidth = 0.8;
            }
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      particles.forEach((p) => {
        const pulse = 1 + Math.sin(tick * p.pulseSpeed + p.pulsePhase) * 0.15;
        const radius = p.baseRadius * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);

        const isHovered = p === closestNode;

        if (isHovered) {
          // Glow effect
          ctx.shadowBlur = 15;
          ctx.shadowColor = p.color;
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();
          
          // Outer ring
          ctx.shadowBlur = 0; // reset
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius + 5, 0, Math.PI * 2);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          ctx.shadowBlur = 4;
          ctx.shadowColor = p.glowColor;
          ctx.fillStyle = p.color;
          ctx.fill();
        }

        // Reset shadow
        ctx.shadowBlur = 0;

        // Draw labels if present
        if (p.label) {
          ctx.save();
          // Text styling
          ctx.font = "bold 11px JetBrains Mono, Fira Code, monospace";
          
          const textWidth = ctx.measureText(p.label).width;
          const padX = 8;
          const padY = 4;
          const boxW = textWidth + padX * 2;
          const boxH = 18;
          
          const boxX = p.x - boxW / 2;
          const boxY = p.y - radius - boxH - 6;

          // Draw floating label backdrop pill
          ctx.fillStyle = "rgba(5, 11, 20, 0.75)";
          ctx.strokeStyle = isHovered ? p.color : "rgba(0, 212, 255, 0.15)";
          ctx.lineWidth = 1;
          
          // Rounded rect path
          ctx.beginPath();
          ctx.roundRect(boxX, boxY, boxW, boxH, 4);
          ctx.fill();
          ctx.stroke();

          // Draw text
          ctx.fillStyle = isHovered ? "#FFFFFF" : "rgba(240, 244, 255, 0.85)";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(p.label, p.x, boxY + boxH / 2 + 1);
          ctx.restore();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="particle-canvas-container"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "400px",
        aspectRatio: "1 / 1",
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid rgba(0, 212, 255, 0.1)",
        background: "radial-gradient(circle at center, rgba(123, 47, 190, 0.1) 0%, rgba(5, 11, 20, 0) 70%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Background Grid Accent inside Container */}
      <div
        className="canvas-grid-overlay"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          pointerEvents: "none",
        }}
      />
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          cursor: "crosshair",
          position: "relative",
          zIndex: 2,
        }}
      />
    </div>
  );
}
