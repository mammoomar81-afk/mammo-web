"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [impulses, setImpulses] = useState<{ x: number; y: number; id: number }[]>([]);
  const birthYear = 1981;
  const age = new Date().getFullYear() - birthYear;

  // Canvas Animation für das Gehirn
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }> = [];

    // Initialisiere Partikel für das Gehirn-Netzwerk
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.6 + 0.2,
      });
    }

    const drawBrain = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Zeichne Gehirn-Umriss (stilisiert)
      ctx.beginPath();
      ctx.strokeStyle = "rgba(0, 255, 255, 0.15)";
      ctx.lineWidth = 2;
      
      // Linke Hemisphäre
      ctx.beginPath();
      ctx.ellipse(canvas.width * 0.3, canvas.height * 0.5, 120, 150, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 255, 255, 0.2)";
      ctx.stroke();

      // Rechte Hemisphäre
      ctx.beginPath();
      ctx.ellipse(canvas.width * 0.7, canvas.height * 0.5, 120, 150, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Kleinhirn
      ctx.beginPath();
      ctx.ellipse(canvas.width * 0.5, canvas.height * 0.75, 80, 60, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 255, 255, 0.15)";
      ctx.stroke();

      // Verbindungen (Corpus Callosum)
      ctx.beginPath();
      ctx.moveTo(canvas.width * 0.4, canvas.height * 0.5);
      ctx.lineTo(canvas.width * 0.6, canvas.height * 0.5);
      ctx.strokeStyle = "rgba(0, 255, 255, 0.4)";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Vertikale Verbindungen
      for (let i = 0; i < 5; i++) {
        const x = canvas.width * (0.4 + i * 0.05);
        ctx.beginPath();
        ctx.moveTo(x, canvas.height * 0.4);
        ctx.lineTo(x, canvas.height * 0.6);
        ctx.strokeStyle = "rgba(0, 255, 255, 0.2)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Partikel bewegen und zeichnen (Neuronen)
      particles.forEach((p, index) => {
        // Bewegung
        p.x += p.vx;
        p.y += p.vy;

        // Begrenzungen
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Zeichne Neuron
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 255, ${p.opacity})`;
        ctx.fill();

        // Verbindungen zu nahen Partikeln
        particles.forEach((p2, j) => {
          if (index !== j) {
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(0, 255, 255, ${0.08 * (1 - distance / 100)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        });
      });

      // Impulse zeichnen
      impulses.forEach((impulse) => {
        // Erste Welle
        ctx.beginPath();
        ctx.arc(impulse.x, impulse.y, 40, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(impulse.x, impulse.y, 0, impulse.x, impulse.y, 80);
        gradient.addColorStop(0, "rgba(0, 255, 255, 0.9)");
        gradient.addColorStop(0.5, "rgba(0, 255, 255, 0.3)");
        gradient.addColorStop(1, "rgba(0, 255, 255, 0)");
        ctx.fillStyle = gradient;
        ctx.fill();

        // Zweite Welle
        ctx.beginPath();
        ctx.arc(impulse.x, impulse.y, 70, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(0, 255, 255, 0.3)";
        ctx.lineWidth = 3;
        ctx.stroke();

        // Dritte Welle
        ctx.beginPath();
        ctx.arc(impulse.x, impulse.y, 100, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(0, 255, 255, 0.1)";
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(drawBrain);
    };

    drawBrain();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [impulses]);

  // Maus-Tracking für Cursor-Effekt
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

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
    <div className="relative min-h-screen bg-black overflow-hidden cursor-none" onClick={handleClick}>
      {/* Custom Cursor - Verbessertes Gehirn */}
      <div
        className="fixed pointer-events-none z-50 transition-all duration-100 ease-out"
        style={{
          left: mousePos.x - 40,
          top: mousePos.y - 40,
          transform: `scale(${1 + Math.sin(Date.now() / 300) * 0.1}) rotate(${Math.sin(Date.now() / 500) * 5}deg)`,
          filter: "drop-shadow(0 0 20px rgba(0, 255, 255, 0.8))",
        }}
      >
        {/* Gehirn Cursor SVG */}
        <svg width="80" height="80" viewBox="0 0 100 100" className="animate-pulse-slow">
          <defs>
            <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ffff" stopOpacity="1">
                <animate attributeName="stop-color" values="#00ffff;#40ffff;#00ffff" dur="3s" repeatCount="indefinite" />
              </stop>
              <stop offset="50%" stopColor="#0088ff" stopOpacity="0.9">
                <animate attributeName="stop-color" values="#0088ff;#00cccc;#0088ff" dur="3s" repeatCount="indefinite" />
              </stop>
              <stop offset="100%" stopColor="#00ffff" stopOpacity="1">
                <animate attributeName="stop-color" values="#00ffff;#40ffff;#00ffff" dur="3s" repeatCount="indefinite" />
              </stop>
            </linearGradient>
            <filter id="brainGlow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <filter id="pulseGlow">
              <feGaussianBlur stdDeviation="6" result="glow"/>
              <feMerge>
                <feMergeNode in="glow"/>
                <feMergeNode in="glow"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Äußerer Glow */}
          <circle cx="50" cy="50" r="38" fill="url(#brainGradient)" opacity="0.2" filter="url(#pulseGlow)">
            <animate attributeName="r" values="38;42;38" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.2;0.4;0.2" dur="2s" repeatCount="indefinite" />
          </circle>

          {/* Linke Gehirnhälfte */}
          <ellipse cx="35" cy="45" rx="18" ry="22" fill="url(#brainGradient)" filter="url(#brainGlow)" opacity="0.9">
            <animate attributeName="rx" values="18;19;18" dur="3s" repeatCount="indefinite" />
            <animate attributeName="ry" values="22;23;22" dur="3s" repeatCount="indefinite" />
          </ellipse>

          {/* Rechte Gehirnhälfte */}
          <ellipse cx="65" cy="45" rx="18" ry="22" fill="url(#brainGradient)" filter="url(#brainGlow)" opacity="0.9">
            <animate attributeName="rx" values="18;19;18" dur="3s" repeatCount="indefinite" />
            <animate attributeName="ry" values="22;23;22" dur="3s" repeatCount="indefinite" />
          </ellipse>

          {/* Kleinhirn (unten) */}
          <ellipse cx="50" cy="70" rx="22" ry="14" fill="url(#brainGradient)" filter="url(#brainGlow)" opacity="0.8">
            <animate attributeName="rx" values="22;23;22" dur="2.5s" repeatCount="indefinite" />
          </ellipse>

          {/* Corpus Callosum (Verbindung) */}
          <rect x="38" y="40" width="24" height="10" rx="5" fill="url(#brainGradient)" filter="url(#brainGlow)" opacity="0.7">
            <animate attributeName="y" values="40;41;40" dur="2s" repeatCount="indefinite" />
          </rect>

          {/* Neuronale Verbindungen (Windungen) */}
          <path d="M25 35 Q35 30, 40 35" stroke="white" strokeWidth="2" fill="none" opacity="0.6">
            <animate attributeName="d" values="M25 35 Q35 30, 40 35;M25 35 Q35 25, 40 35;M25 35 Q35 30, 40 35" dur="4s" repeatCount="indefinite" />
          </path>
          <path d="M60 35 Q70 30, 75 35" stroke="white" strokeWidth="2" fill="none" opacity="0.6">
            <animate attributeName="d" values="M60 35 Q70 30, 75 35;M60 35 Q70 25, 75 35;M60 35 Q70 30, 75 35" dur="4s" repeatCount="indefinite" />
          </path>
          <path d="M40 65 Q50 60, 60 65" stroke="white" strokeWidth="2" fill="none" opacity="0.5">
            <animate attributeName="d" values="M40 65 Q50 60, 60 65;M40 65 Q50 55, 60 65;M40 65 Q50 60, 60 65" dur="3.5s" repeatCount="indefinite" />
          </path>

          {/* Synapsen-Punkte */}
          <circle cx="30" cy="30" r="3" fill="white" filter="url(#brainGlow)">
            <animate attributeName="r" values="3;5;3" dur="1s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
          </circle>
          <circle cx="70" cy="30" r="3" fill="white" filter="url(#brainGlow)">
            <animate attributeName="r" values="3;5;3" dur="1.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;1;0.8" dur="1.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="45" cy="55" r="2.5" fill="white" filter="url(#brainGlow)">
            <animate attributeName="r" values="2.5;4;2.5" dur="0.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="55" cy="55" r="2.5" fill="white" filter="url(#brainGlow)">
            <animate attributeName="r" values="2.5;4;2.5" dur="0.9s" repeatCount="indefinite" />
          </circle>

          {/* Elektrische Impulse um das Gehirn */}
          <circle cx="50" cy="50" r="45" stroke="cyan" strokeWidth="1" fill="none" opacity="0.3">
            <animate attributeName="r" values="45;48;45" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      {/* Canvas für Gehirn-Animation */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full"
        width={typeof window !== "undefined" ? window.innerWidth : 1920}
        height={typeof window !== "undefined" ? window.innerHeight : 1080}
      />

      {/* Main Content */}
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-8 py-32">
        <div className="max-w-4xl w-full bg-black/40 backdrop-blur-lg rounded-2xl border border-cyan-500/30 shadow-2xl p-12">
          
          {/* Persönlicher Header */}
          <div className="mb-8 text-center">
            <h1 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                IT-Systemintegrator
              </span>
            </h1>
            <div className="inline-block px-4 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/30">
              <p className="text-cyan-300">Jahrgang 1981 • {age} Jahre Erfahrung im Leben</p>
            </div>
          </div>

          {/* KI-Brain Text Animation */}
          <div className="mb-8 text-center">
            <h2 className="text-4xl font-bold mb-4 relative">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                KI Brain
              </span>
              <span className="absolute -inset-1 bg-cyan-500/20 blur-xl rounded-lg -z-10"></span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Klicke auf den Bildschirm und erzeuge neuronale Impulse in meinem digitalen Gehirn
            </p>
          </div>

          {/* Tech Stack Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { title: "Next.js 14", desc: "Modernste React Features", icon: "⚡" },
              { title: "TypeScript", desc: "Typsicherer Code", icon: "🛡️" },
              { title: "Tailwind CSS", desc: "Styling mit System", icon: "🎨" },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative p-6 bg-black/60 rounded-xl border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <span className="text-4xl mb-2 block">{item.icon}</span>
                  <h3 className="text-xl font-semibold text-cyan-300 mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl text-white font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]">
              <span className="relative z-10">KI Erkunden</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <button className="px-8 py-4 border border-cyan-500/50 rounded-xl text-cyan-300 font-semibold hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300 backdrop-blur-sm">
              Mehr erfahren
            </button>
          </div>
        </div>
      </main>

      {/* Footer mit Jahrgang */}
      <footer className="absolute bottom-0 left-0 right-0 z-10 text-center py-4 text-cyan-500/60 text-sm">
        <p>© {new Date().getFullYear()} - IT-Systemintegrator seit {birthYear}</p>
      </footer>

      {/* Custom CSS für zusätzliche Animationen */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
