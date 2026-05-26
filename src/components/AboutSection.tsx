import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Heart, Target } from "lucide-react";
import ownerAvatar from "@/assets/owner-avatar.jpg";

const timeline = [ 
  { year: "2026", title: "Full Stack Developer", place: "Freelancer", icon: Briefcase, type: "work" },
  { year: "2026", title: "Computer Science Degree", place: "RCET", icon: GraduationCap, type: "edu" },
  { year: "2022", title: "Started Coding Journey", place: "Self-taught", icon: Heart, type: "edu" },
];

const AboutSection = () => (
  <section id="about" className="relative z-10">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-center mb-6">
  {/* Left Line */}
  <div className="hidden sm:block w-20 md:w-32 h-px bg-gradient-to-r from-transparent to-primary/30" />

  {/* Left Diamond */}
  <div className="mx-3 text-purple-300 text-sm">◇</div>

  {/* Heading */}
  <h2 className="text-3xl sm:text-4xl font-serif font-semibold uppercase tracking-wide text-white flex items-center gap-2">
    About <span className="text-primary">Me</span>
  </h2>

  {/* Right Diamond */}
  <div className="mx-3 text-purple-300 text-sm">◇</div>

  {/* Right Line */}
  <div className="hidden sm:block w-20 md:w-32 h-px bg-gradient-to-l from-transparent to-primary/30" />
</div>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          I’m a developer who loves creating modern, user-friendly web applications and bringing ideas to life through clean and meaningful code.
        </p>
      </motion.div>

      {/* Owner Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="flex justify-center mb-14"
      >
        <div className="relative">
  <div className="w-64 h-64 sm:w-64 sm:h-64 rounded-full overflow-hidden glow-border p-1">
    <img
      src="/owner-avatar.png"
      alt="Aditya Kumar"
      width={256}
      height={256}
      loading="lazy"
      className="w-full h-full object-cover rounded-full scale-80"
    />
  </div>

  {/* Glow behind avatar */}
  <div
    className="absolute inset-0 -z-10 rounded-full blur-3xl opacity-40 scale-125"
    style={{
      background:
        "radial-gradient(circle, hsl(174 78% 54% / 0.4), transparent 70%)",
    }}
  />
</div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8"
        >
          <h3 className="text-xl font-semibold mb-4 text-gradient-subtle">Who I Am</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            I’m a full-stack developer passionate about building modern, scalable web applications that look great and perform seamlessly. I enjoy working with React, TypeScript, Node.js, and cloud technologies to create smooth user experiences backed by clean and reliable architecture. I love turning ideas into real products and constantly learning new technologies to build better, faster, and smarter solutions.
          </p>
          <div className="grid grid-cols-2 gap-5">
            {[
              { icon: Target, label: "Problem Solver" },
              { icon: Heart, label: "Open Source" },
              { icon: Briefcase, label: "Few Years Exp" },
              { icon: GraduationCap, label: "CS Degree" },
            ].map(({ icon: Icon, label }, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                <Icon size={16} className="text-primary" />
                {label}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-6">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card-hover p-6 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon size={18} className="text-primary" />
              </div>
              <div>
                <span className="code-font text-xs text-primary">{item.year}</span>
                <h4 className="font-semibold text-foreground">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.place}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
