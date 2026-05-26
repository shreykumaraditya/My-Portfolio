import { motion } from "framer-motion";
import { Download, Briefcase, Code, GraduationCap } from "lucide-react";

const ResumeSection = () => (
  <section id="resume" className="relative z-10">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center justify-center mb-6">
  {/* Left Line */}
  <div className="hidden sm:block w-20 md:w-32 h-px bg-gradient-to-r from-transparent to-primary/30" />

  {/* Left Diamond */}
  <div className="mx-3 text-purple-300 text-sm">◇</div>

  {/* Heading */}
  <h2 className="text-3xl sm:text-4xl  font-serif font-semibold uppercase tracking-wide text-white flex items-center gap-2">
  <span className="text-primary">Resume</span>
  </h2>

  {/* Right Diamond */}
  <div className="mx-3 text-purple-300 text-sm">◇</div>

  {/* Right Line */}
  <div className="hidden sm:block w-20 md:w-32 h-px bg-gradient-to-l from-transparent to-primary/30" />
</div>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          A summary of my professional experience and qualifications.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 mb-12 ">
        {[
          { icon: Briefcase, title: "Experience", items: ["Full Stack Developer(Self Projects)", "Intern at AQI pvt", "Built 10+ Web Applications"] },
          { icon: Code, title: "Core Skills", items: ["JavaScript | TypeScript | Next.js", "React | Node.js | Express.js", "MongoDB | Firebase | Redis"] },
          { icon: GraduationCap, title: "Education", items: ["Bachelor of Technology - RCET", "Computer Science and Engineering", "Full Stack Developer Certification"] },
        ].map(({ icon: Icon, title, items }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8 border border-transparent hover:border-primary/30 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Icon size={22} className="text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-4 text-gradient-subtle">{title}</h3>
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <a href="Aditya-Resume.pdf" className="glow-btn-solid inline-flex items-center gap-2" download>
          <Download size={18} />
          Download Resume
        </a>
      </div>
    </div>
  </section>
);

export default ResumeSection;
