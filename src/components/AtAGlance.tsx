import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

export function AtAGlance() {
  return (
    <section className="border-b border-[#1a1a1a] px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <motion.h2 
            className="mb-2 font-mono text-2xl text-[#e8e8e8]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            At a Glance
          </motion.h2>
          <motion.div 
            className="h-[1px] bg-[#00e6ff]"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        <div className="flex justify-center">
          <LocationCard />
        </div>
      </div>
    </section>
  );
}

function LocationCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotationRef = useRef(0);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.4;

    // 3D projection helper
    const project3D = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180) + rotationRef.current;
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);
      
      // Perspective projection
      const scale = 200 / (200 + z);
      return {
        x: centerX + x * scale,
        y: centerY + y * scale,
        visible: z > -r * 0.3, // Only show front half
      };
    };

    const drawGlobe = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, width, height);

      // Draw longitude lines (meridians)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;
      
      for (let i = 0; i < 24; i++) {
        const lon = (i * 360) / 24 - 180;
        const points: { x: number; y: number }[] = [];
        
        for (let lat = -90; lat <= 90; lat += 5) {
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
      for (let lat = -75; lat <= 75; lat += 15) {
        const points: { x: number; y: number }[] = [];
        
        for (let lon = -180; lon <= 180; lon += 5) {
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
          locationProj.x, locationProj.y, 0,
          locationProj.x, locationProj.y, 20
        );
        gradient.addColorStop(0, 'rgba(0, 230, 255, 0.8)');
        gradient.addColorStop(0.5, 'rgba(0, 230, 255, 0.3)');
        gradient.addColorStop(1, 'rgba(0, 230, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(locationProj.x, locationProj.y, 20, 0, Math.PI * 2);
        ctx.fill();
        
        // Main marker
        ctx.fillStyle = '#00e6ff';
        ctx.beginPath();
        ctx.arc(locationProj.x, locationProj.y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = () => {
      rotationRef.current += 0.003;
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
    <motion.div
      className="relative overflow-hidden rounded-lg border border-[#1a1a1a] bg-[#0f0f0f] p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ borderColor: '#00e6ff', boxShadow: '0 0 20px rgba(0, 230, 255, 0.1)' }}
    >
      <div className="mb-4 flex items-center gap-2">
        <MapPin className="h-5 w-5 text-[#00e6ff]" />
        <h3 className="font-mono text-sm font-semibold text-[#e8e8e8]">Kediri, Indonesia</h3>
      </div>
      <div className="relative h-48 w-full">
        <canvas
          ref={canvasRef}
          width={400}
          height={200}
          className="h-full w-full"
        />
      </div>
    </motion.div>
  );
}

