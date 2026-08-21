import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { MapPin } from "lucide-react";
import { ENV } from "../utils/env";

export function SystemHeader() {
  const [status, setStatus] = useState<"initializing" | "running">(
    "initializing"
  );
  const [displayedText, setDisplayedText] = useState("");
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const fullText =
    "Architecting autonomous multi-agent systems, advanced RAG architectures, LLM reasoning loops, and production AI platforms.";

  useEffect(() => {
    const timer = setTimeout(() => setStatus("running"), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative border-b border-[#1a1a1a] px-6 py-20 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs */}
        <motion.div
          className="absolute h-[600px] w-[600px] rounded-full blur-[120px] opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(0, 230, 255, 0.4) 0%, rgba(0, 230, 255, 0) 70%)",
          }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -80, 50, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full blur-[100px] opacity-25"
          style={{
            background:
              "radial-gradient(circle, rgba(0, 150, 255, 0.3) 0%, rgba(0, 150, 255, 0) 70%)",
          }}
          animate={{
            x: [0, -60, 40, 0],
            y: [0, 70, -30, 0],
            scale: [1, 0.8, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute bottom-0 left-1/2 h-[400px] w-[400px] rounded-full blur-[90px] opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(0, 230, 255, 0.35) 0%, rgba(0, 230, 255, 0) 70%)",
          }}
          animate={{
            x: [0, 80, -60, 0],
            y: [0, -50, 40, 0],
            scale: [1, 1.3, 0.7, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
        />

        {/* Animated gradient overlay */}
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(0, 230, 255, 0.05) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(0, 150, 255, 0.03) 0%, transparent 50%)",
          }}
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Cursor glow effect */}
      <motion.div
        className="pointer-events-none absolute h-[500px] w-[500px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 230, 255, 0.15) 0%, transparent 70%)",
          left: cursorPos.x - 250,
          top: cursorPos.y - 250,
        }}
        animate={{
          left: cursorPos.x - 250,
          top: cursorPos.y - 250,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-start gap-8 md:gap-12"
        >
          {/* Left side - All text content */}
          <div className="flex-1">
            {/* System Metadata */}
            <div className="mb-8 space-y-2 font-mono text-sm text-[#888]">
              <motion.div
                className="flex items-center gap-3"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <span>STATUS:</span>
                <div className="flex items-center gap-2">
                  <motion.div
                    className={`h-2 w-2 rounded-full ${
                      status === "running" ? "bg-[#00e6ff]" : "bg-[#888]"
                    }`}
                    animate={{
                      boxShadow:
                        status === "running"
                          ? [
                              "0 0 0 0 rgba(0, 230, 255, 0.7)",
                              "0 0 0 8px rgba(0, 230, 255, 0)",
                            ]
                          : "none",
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                  />
                  <span className="uppercase text-[#00e6ff]">
                    {status === "running"
                      ? "Running in Production"
                      : "Initializing..."}
                  </span>
                </div>
              </motion.div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                UPTIME: {new Date().toLocaleDateString()}
              </motion.div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                ROLE: Agentic AI Engineer
              </motion.div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-3"
              >
                <span>LOCATION:</span>
                <CompactLocationGlobe />
              </motion.div>
            </div>

            {/* Role Badge */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mb-4 inline-flex items-center gap-2 border border-[#00e6ff]/30 bg-[#00e6ff]/10 px-3 py-1 font-mono text-xs text-[#00e6ff]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#00e6ff] animate-pulse" />
              <span>AGENTIC AI ENGINEER // MULTI-AGENT SYSTEMS & RAG</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              className="mb-4 font-mono text-4xl font-bold tracking-tight text-[#e8e8e8] md:text-6xl"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              SHLOK RAMTEKE
            </motion.h1>

            {/* Description with typing effect */}
            <div className="mb-10 max-w-2xl">
              <p className="text-base leading-relaxed text-[#b8b8b8] md:text-lg">
                {displayedText}
                <motion.span
                  className="ml-1 inline-block h-4 w-[2px] bg-[#00e6ff]"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              </p>
            </div>

            {/* System Actions */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <SystemButton href="#services">Explore AI Systems</SystemButton>
              <SystemButton
                href={ENV.GITHUB_PROFILE_URL || "https://github.com/shlok-ramteke"}
                variant="secondary"
              >
                GitHub →
              </SystemButton>
              <SystemButton href="#contact" variant="secondary">
                Get in Touch
              </SystemButton>
            </motion.div>
          </div>

          {/* Right side - Image with HUD frame */}
          <motion.div
            className="relative flex-shrink-0"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.4 }}
          >
            <div className="flex flex-col items-center gap-2 border border-[#1f1f1f] bg-[#0d0d0d] p-3 transition-colors hover:border-[#00e6ff]/50">
              <div className="relative h-20 w-20 overflow-hidden border border-[#1a1a1a] md:h-24 md:w-24">
                <ImageWithFallback
                  src="/photo.jpeg"
                  alt="Shlok Ramteke"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 border border-[#00e6ff]/30" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-[#8f8f8f]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00e6ff]" />
                <span>OPERATOR</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SystemButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children?: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden border px-6 py-3 font-mono text-sm transition-colors ${
        variant === "primary"
          ? "border-[#00e6ff] bg-[#00e6ff]/10 text-[#00e6ff] hover:bg-[#00e6ff]/20"
          : "border-[#333] text-[#b8b8b8] hover:border-[#555] hover:text-[#e8e8e8]"
      }`}
      whileHover={{
        scale: 1.02,
        boxShadow:
          variant === "primary" ? "0 0 20px rgba(0, 230, 255, 0.3)" : "none",
      }}
      whileTap={{ scale: 0.98 }}
    >
      {isHovered && variant === "primary" && (
        <motion.div
          className="absolute inset-0 bg-[#00e6ff]/5"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 0.5 }}
        />
      )}
      <span className="relative">{children}</span>
    </motion.a>
  );
}

function CompactLocationGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotationRef = useRef(0);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.35;

    // 3D projection helper
    const project3D = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180) + rotationRef.current;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);

      // Perspective projection
      const scale = 150 / (150 + z);
      return {
        x: centerX + x * scale,
        y: centerY + y * scale,
        visible: z > -r * 0.3,
      };
    };

    const drawGlobe = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "transparent";
      ctx.fillRect(0, 0, width, height);

      // Draw longitude lines (meridians)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
      ctx.lineWidth = 0.5;

      for (let i = 0; i < 12; i++) {
        const lon = (i * 360) / 12 - 180;
        const points: { x: number; y: number }[] = [];

        for (let lat = -90; lat <= 90; lat += 10) {
          const proj = project3D(lat, lon, radius);
          if (proj.visible) {
            points.push({ x: proj.x, y: proj.y });
          }
        }

        if (points.length > 1) {
          ctx.beginPath();
          ctx.moveTo(points[0].x, points[0].y);
          for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
          }
          ctx.stroke();
        }
      }

      // Draw latitude lines (parallels)
      for (let lat = -60; lat <= 60; lat += 20) {
        const points: { x: number; y: number }[] = [];

        for (let lon = -180; lon <= 180; lon += 10) {
          const proj = project3D(lat, lon, radius);
          if (proj.visible) {
            points.push({ x: proj.x, y: proj.y });
          }
        }

        if (points.length > 1) {
          ctx.beginPath();
          ctx.moveTo(points[0].x, points[0].y);
          for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
          }
          ctx.stroke();
        }
      }

      // Draw location marker (Kediri, Indonesia: -7.8°N, 112.0°E)
      const locationProj = project3D(-7.8, 112.0, radius);
      if (locationProj.visible) {
        // Glow effect
        const gradient = ctx.createRadialGradient(
          locationProj.x,
          locationProj.y,
          0,
          locationProj.x,
          locationProj.y,
          12
        );
        gradient.addColorStop(0, "rgba(0, 230, 255, 0.6)");
        gradient.addColorStop(0.5, "rgba(0, 230, 255, 0.2)");
        gradient.addColorStop(1, "rgba(0, 230, 255, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(locationProj.x, locationProj.y, 12, 0, Math.PI * 2);
        ctx.fill();

        // Main marker
        ctx.fillStyle = "#00e6ff";
        ctx.beginPath();
        ctx.arc(locationProj.x, locationProj.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = () => {
      rotationRef.current += 0.002;
      drawGlobe();
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="flex items-center gap-2">
      <div className="relative h-8 w-20 flex-shrink-0">
        <canvas
          ref={canvasRef}
          width={80}
          height={32}
          className="h-full w-full"
        />
      </div>
      <span className="text-[#00e6ff] flex items-center gap-1">
        <MapPin className="h-3 w-3" />
        Bengaluru, India{" "}
      </span>
    </div>
  );
}
