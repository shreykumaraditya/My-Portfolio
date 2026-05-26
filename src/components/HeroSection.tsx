import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

const roles = ["Full Stack Developer", "Open Source Contributor", "Problem Solver"];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && text === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            isDeleting
              ? currentRole.slice(0, text.length - 1)
              : currentRole.slice(0, text.length + 1)
          );
        },
        isDeleting ? 40 : 80
      );
    }
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section
  id="home"
  className="relative min-h-screen flex items-center justify-center overflow-hidden"
>
  {/* Grid Background - same color/design */}
  <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px]" />
  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[hsl(var(--background))]" />
  {/* Content */}
  <div className="section-container relative z-10 text-center">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <p className=" text-primary text-sm mb-4 tracking-wider">
        {"Hello World"}
      </p>

      <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black mb-6 leading-tight">
        I'm <span className="text-primary">Aditya </span> <span className="text-gradient">Kumar</span>
      </h1>

      <div className="h-10 sm:h-12 flex items-center justify-center mb-8">
        <span className="code-font text-lg sm:text-2xl text-muted-foreground">
          {text}
          <span className="animate-pulse text-primary">|</span>
        </span>
      </div>

      <p className="text-muted-foreground max-w-xl mx-auto text-base sm:text-lg mb-10 leading-relaxed">
        Crafting scalable, high-performance web applications with clean code and seamless user experiences.
        Passionate about building scalable web applications.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
        <a href="#projects" className="glow-btn-solid">
          View My Work
        </a>

        <a href="#contact" className="glow-btn">
          Get In Touch
        </a>
      </div>

      <div className="flex items-center justify-center gap-6">
        {[
          { icon: Github, href: "https://github.com/shreykumaraditya" },
          { icon: Linkedin, href: "https://www.linkedin.com/in/aditya-kumar-367b03348/" },
          { icon: Mail, href: "mailto:shreykumaraditya19@gmail.com" },
        ].map(({ icon: Icon, href }, i) => (
          <motion.a
            key={i}
            href={href}
            whileHover={{ scale: 1.2, y: -2 }}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
          >
            <Icon size={18} />
          </motion.a>
        ))}
      </div>
    </motion.div>

   <motion.div
  className="absolute bottom-2 left-1/2 -translate-x-1/2 "
  animate={{
    y: [0, 14, 0],
  }}
  transition={{
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  <div className="relative flex items-center justify-center">

    {/* Faded Top Diamond */}
    <div className="absolute -top-5 text-primary/25 text-4xl blur-[1px]">
      ◇
    </div>

    {/* Main Diamond */}
    <div className="text-primary text-5xl drop-shadow-[0_0_16px_rgba(45,212,191,0.45)]">
      ◇
    </div>

  </div>
</motion.div>
  </div>
</section>
  );
};

export default HeroSection;
