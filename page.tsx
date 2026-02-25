"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [impulses, setImpulses] = useState<{ x: number; y: number; id: number }[]>([]);
  const birthYear = 1981;
  const age = new Date().getFullYear() - birthYear;

  // Canvas Animation für Weltraum und Gehirn
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Array<{
      x: number;
      y: number;
      size: number;
      speed: number;
      brightness: number;
    }> = [];
    
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }> = [];

    // Initialisiere Sterne
    for (let i = 0; i < 300; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.5 + 0.1,
        brightness: Math.random() * 0.8 + 0.2,
      });
    }

    // Initialisiere Partikel für das Gehirn-Netzwerk
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    const drawScene = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Weltraum-Hintergrund mit Farbverlauf
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "#0a0a2a");
      gradient.addColorStop(0.5, "#1a1a3a");
      gradient.addColorStop(1, "#0a0a2a");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Sterne zeichnen und bewegen
      stars.forEach((star) => {
        // Leichtes Funkeln
        const twinkle = Math.sin(Date.now() * 0.002 + star.x) * 0.2 + 0.8;
        
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness * twinkle})`;
        ctx.fill();

        // Langsame Bewegung nach oben (für Nebel-Effekt)
        star.y -= star.speed * 0.1;
        if (star.y < 0) {
          star.y = canvas.height;
          star.x = Math.random() * canvas.width;
        }
      });

      // Milchstraße-Effekt (Nebel)
      ctx.fillStyle = "rgba(100, 150, 255, 0.03)";
      ctx.filter = "blur(40px)";
      ctx.beginPath();
      ctx.arc(canvas.width * 0.3, canvas.height * 0.4, 200, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.fillStyle = "rgba(200, 100, 255, 0.03)";
      ctx.beginPath();
      ctx.arc(canvas.width * 0.7, canvas.height * 0.6, 250, 0, Math.PI * 2);
      ctx.fill();
      ctx.filter = "none";

      // Gehirn-Umriss mit Weltraum-Leuchten
      ctx.shadowColor = "rgba(0, 255, 255, 0.5)";
      ctx.shadowBlur = 20;
      
      // Linke Hemisphäre
      ctx.beginPath();
      ctx.ellipse(canvas.width * 0.3, canvas.height * 0.5, 120, 150, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 255, 255, 0.3)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Rechte Hemisphäre
      ctx.beginPath();
      ctx.ellipse(canvas.width * 0.7, canvas.height * 0.5, 120, 150, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Kleinhirn
      ctx.beginPath();
      ctx.ellipse(canvas.width * 0.5, canvas.height * 0.75, 80, 60, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 255, 255, 0.2)";
      ctx.stroke();

      // Verbindungen
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(canvas.width * 0.4, canvas.height * 0.5);
      ctx.lineTo(canvas.width * 0.6, canvas.height * 0.5);
      ctx.strokeStyle = "rgba(0, 255, 255, 0.5)";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Partikel (Neuronen) mit Sternen-Effekt
      ctx.shadowBlur = 15;
      particles.forEach((p, index) => {
        // Bewegung
        p.x += p.vx;
        p.y += p.vy;

        // Begrenzungen
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Zeichne Neuron mit Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 255, ${p.opacity})`;
        ctx.fill();

        // Zusätzlicher Glow
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 255, ${p.opacity * 0.3})`;
        ctx.fill();

        // Verbindungen
        particles.forEach((p2, j) => {
          if (index !== j) {
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
              ctx.shadowBlur = 5;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(0, 255, 255, ${0.05 * (1 - distance / 100)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        });
      });

      // Impulse zeichnen
      ctx.shadowBlur = 30;
      impulses.forEach((impulse) => {
        // Erste Welle
        ctx.beginPath();
        ctx.arc(impulse.x, impulse.y, 40, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(impulse.x, impulse.y, 0, impulse.x, impulse.y, 80);
        gradient.addColorStop(0, "rgba(0, 255, 255, 0.8)");
        gradient.addColorStop(0.5, "rgba(0, 255, 255, 0.2)");
        gradient.addColorStop(1, "rgba(0, 255, 255, 0)");
        ctx.fillStyle = gradient;
        ctx.fill();

        // Zweite Welle
        ctx.beginPath();
        ctx.arc(impulse.x, impulse.y, 70, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(0, 255, 255, 0.3)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Dritte Welle
        ctx.beginPath();
        ctx.arc(impulse.x, impulse.y, 100, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      ctx.shadowBlur = 0;
      ctx.shadowColor = "transparent";

      animationFrameId = requestAnimationFrame(drawScene);
    };

    drawScene();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [impulses]);

  // Klick-Handler für Impulse
  const handleClick = (e: React.MouseEvent) => {
    const newImpulse = {
      x: e.clientX,
      y: e.clientY,
      id: Date.now(),
    };
    setImpulses((prev) => [...prev, newImpulse]);

    // Entferne Impuls nach Animation
    setTimeout(() => {
      setImpulses((prev) => prev.filter((imp) => imp.id !== newImpulse.id));
    }, 1000);
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden" onClick={handleClick}>
      {/* Canvas für Weltraum und Gehirn-Animation */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full"
        width={typeof window !== "undefined" ? window.innerWidth : 1920}
        height={typeof window !== "undefined" ? window.innerHeight : 1080}
      />

      {/* Main Content - mit Weltraum-Design */}
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-8 py-32">
        <div className="max-w-4xl w-full bg-black/60 backdrop-blur-md rounded-2xl border border-cyan-500/30 shadow-2xl p-12 relative overflow-hidden">
          
          {/* Dekorative Weltraum-Elemente im Hintergrund */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
          </div>

          {/* Persönlicher Header */}
          <div className="relative z-20 mb-8 text-center">
            <h1 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                IT-Systemintegrator
              </span>
            </h1>
            <div className="inline-block px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/30 backdrop-blur-sm">
              <p className="text-cyan-300">Jahrgang 1981 • {age} Jahre Erfahrung im Leben</p>
            </div>
          </div>

          {/* KI-Brain Text mit Weltraum-Effekt */}
          <div className="relative z-20 mb-8 text-center">
            <h2 className="text-4xl font-bold mb-4 relative">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                KI Brain im Weltraum
              </span>
              <span className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-xl rounded-lg -z-10"></span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Klicke auf das Universum und erzeuge neuronale Impulse im digitalen Kosmos
            </p>
          </div>

          {/* Tech Stack Cards mit Weltraum-Design */}
          <div className="relative z-20 grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { title: "Next.js 14", desc: "Modernste React Features", icon: "🚀", color: "from-cyan-500/20 to-blue-500/20" },
              { title: "TypeScript", desc: "Typsicherer Code", icon: "⭐", color: "from-blue-500/20 to-purple-500/20" },
              { title: "Tailwind CSS", desc: "Styling mit System", icon: "🌌", color: "from-purple-500/20 to-cyan-500/20" },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative p-6 bg-black/60 rounded-xl border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 hover:transform hover:-translate-y-2 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute top-0 left-0 w-20 h-20 bg-white/5 rounded-full filter blur-2xl"></div>
                </div>
                <div className="relative z-10">
                  <span className="text-4xl mb-2 block">{item.icon}</span>
                  <h3 className="text-xl font-semibold text-cyan-300 mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons mit Sternen-Effekt */}
          <div className="relative z-20 flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]">
              <span className="relative z-10">KI Erkunden</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-30 blur-xl transition-opacity"></div>
            </button>
            <button className="px-8 py-4 border border-cyan-500/50 rounded-xl text-cyan-300 font-semibold hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300 backdrop-blur-sm">
              Mehr erfahren
            </button>
          </div>
        </div>
      </main>

      {/* Footer mit Weltraum-Jahrgang */}
      <footer className="absolute bottom-0 left-0 right-0 z-10 text-center py-4 text-cyan-500/40 text-sm backdrop-blur-sm">
        <p>© {new Date().getFullYear()} - IT-Systemintegrator • Geboren 1981 im Weltraumzeitalter</p>
      </footer>
    </div>
  );
}
