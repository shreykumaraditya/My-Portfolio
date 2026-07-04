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
      <div className="elative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT: existing content — visible on both mobile and desktop */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left mt-12 lg:mt-20"
          >
            <p className="text-primary text-sm mb-4 tracking-wider text-center mt-12">
              {"Hello World"}
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-6xl xl:text-6xl font-black mb-6 leading-tight whitespace-nowrap">
              I'm <span className="text-primary/80">Aditya </span>{" "}
              <span className="text-gradient">Kumar</span>
            </h1>

            <div className="h-10 sm:h-12 flex items-center lg:justify-start justify-center mb-8">
              <span className="code-font text-lg sm:text-2xl text-muted-foreground">
                {text}
                <span className="animate-pulse text-primary">|</span>
              </span>
            </div>

            <p className="text-muted-foreground max-w-xl mx-auto lg:mx-0 text-base sm:text-lg mb-10 leading-relaxed">
              Crafting scalable, high-performance web applications with clean code and seamless user experiences. 
              Passionate about building scalable web applications for businesses and users alike.
            </p>

           
          </motion.div>

          {/* RIGHT: code card — visible on all screen sizes */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex justify-center mt-28"
          >
            <div className="glass-card rounded-xl w-full max-w-lg overflow-hidden">
              {/* Window header */}
              <div className="flex items-center gap-2 px-5 py-3 border-b border-border/40">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <span className="code-font text-xs text-muted-foreground ml-3">
                  developer.js
                </span>
              </div>

              {/* Code body */}
              <div className="px-5 py-6 code-font text-sm sm:text-sm leading-relaxed overflow-x-auto">
                <p>
                  <span className="text-muted-foreground/60 mr-4 select-none">1</span>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-primary/70">developer</span> = 
                  <span className="text-white">{" { "}</span>
                </p>
                <p>
                  <span className="text-muted-foreground/60 mr-4 select-none">2</span>
                  <span className="text-primary/70">name</span>:{" "}
                  <span className="text-green-400">"Aditya Kumar"</span>,
                </p>
                <p>
                  <span className="text-muted-foreground/60 mr-4 select-none">3</span>
                  <span className="text-primary/70">role</span>:{" "}
                  <span className="text-green-400">"Full Stack Developer"</span>,
                </p>
                <p>
                  <span className="text-muted-foreground/60 mr-4 select-none">4</span>
                  <span className="text-primary/70">skills</span>: 
                  <span className="text-green-400">'MERN Stack'</span>,{" "}
                  <span className="text-green-400">'GitHub'</span>,{" "}
                  <span className="text-green-400">'Python'</span>,
                </p>
                <p>
                  <span className="text-muted-foreground/60 mr-4 select-none">6</span>
                  <span className="text-primary/70">location</span>:{" "}
                  <span className="text-green-400">'India'</span>,
                </p>
                <p>
                  <span className="text-muted-foreground/60 mr-4 select-none">5</span>
                  <span className="text-primary/70">experience</span>:{" "}
                  <span className="text-green-400">"2+ Years"</span>,
                </p>
                <p>
                  <span className="text-muted-foreground/60 mr-4 select-none">6</span>
                  <span className="text-primary/70">focus</span>:{" "}
                  <span className="text-green-400">'Frontend & Backend'</span>,
                </p>
                <p>
                  <span className="text-muted-foreground/60 mr-4 select-none">6</span>
                  <span className="text-primary/70">passion</span>:{" "}
                  <span className="text-green-400">'Turning ideas into reality'</span>
                </p>
                <p>
                  <span className="text-muted-foreground/60 mr-4 select-none">7</span>
                  <span className="text-white">{"};"}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="flex flex-col items-center mt-10">
  {/* Buttons */}
  <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 mt-3">
    <a href="#projects" className="glow-btn-solid">
      View Projects
    </a>

    <a href="#contact" className="glow-btn">
      Get In Touch
    </a>
  </div>

  {/* Social Icons */}
  <div className="flex items-center gap-6">
    {[
      { icon: Github, href: "https://github.com/shreykumaraditya" },
      {
        icon: Linkedin,
        href: "https://www.linkedin.com/in/aditya-kumar-367b03348/",
      },
      {
        icon: Mail,
        href: "mailto:shreykumaraditya19@gmail.com",
      },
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
</div>

        {/* Scroll indicator */}
        <motion.div
          className="flex justify-center mt-16 opacity-60"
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