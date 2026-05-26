import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const FloatingShape = ({ 
  className, 
  delay = 0, 
  duration = 20,
  style 
}: { 
  className?: string; 
  delay?: number; 
  duration?: number;
  style?: React.CSSProperties;
}) => (
  <motion.div
    className={className}
    style={style}
    animate={{
      y: [0, -30, 0],
      x: [0, 15, 0],
      rotate: [0, 180, 360],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const Particles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(46, 230, 214, ${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 animate-grid-fade"
        style={{
          backgroundImage: `
            linear-gradient(rgba(46, 230, 214, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(46, 230, 214, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial center glow */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(15, 30, 80, 0.06) 0%, transparent 70%)",
        }}
      />

      {/* Teal glow top-left */}
      <div
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full animate-pulse-glow"
        style={{
          background: "radial-gradient(circle, rgba(46, 230, 214, 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Purple glow bottom-right */}
      <div
        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full animate-pulse-glow"
        style={{
          background: "radial-gradient(circle, rgba(15, 30, 80, 0.12) 0%, transparent 70%)",
          animationDelay: "2s",
        }}
      />

      {/* Violet glow center */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full animate-pulse-glow"
        style={{
          background: "radial-gradient(circle, rgba(20, 40, 100, 0.08) 0%, transparent 70%)",
          animationDelay: "4s",
        }}
      />

      {/* Floating geometric shapes */}
      <FloatingShape
        className="absolute top-[15%] left-[10%] w-4 h-4 border border-primary/20 rotate-45"
        delay={0}
        duration={15}
      />
      <FloatingShape
        className="absolute top-[60%] right-[15%] w-6 h-6 border border-secondary/20"
        delay={2}
        duration={18}
        style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
      />
      <FloatingShape
        className="absolute top-[40%] left-[80%] w-3 h-3 border border-accent/20 rotate-12"
        delay={4}
        duration={22}
      />
      <FloatingShape
        className="absolute top-[75%] left-[20%] w-5 h-5 border border-primary/15"
        delay={1}
        duration={20}
        style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
      />
      <FloatingShape
        className="absolute top-[25%] right-[25%] w-3 h-3 bg-primary/5 rotate-45"
        delay={3}
        duration={25}
      />

      {/* Curved abstract lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0,400 Q400,300 800,500 T1600,400"
          stroke="url(#lineGrad)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M0,600 Q500,400 1000,700 T1800,500"
          stroke="url(#lineGrad)"
          strokeWidth="1"
          fill="none"
        />
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2ee6d6" />
            <stop offset="100%" stopColor="#0f1e50" />
          </linearGradient>
        </defs>
      </svg>

      <Particles />
    </div>
  );
};

export default AnimatedBackground;
