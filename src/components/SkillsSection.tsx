import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaBootstrap,
  FaGithub,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiJsonwebtokens,
  SiFirebase,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiJavascript,
  SiPython,
  SiVercel,
  SiNetlify,
  SiCloudinary,
  SiPostman,
  SiRazorpay,
  SiRender,
} from "react-icons/si";

import { TbBrandCpp } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

import { FiServer } from "react-icons/fi";
import { RiShieldCheckLine } from "react-icons/ri";

const iconColors = {
  HTML: "text-orange-500",
  CSS: "text-blue-500",
  "React JS": "text-cyan-400",
  Tailwind: "text-sky-400",
  Bootstrap: "text-violet-500",
  "Node JS": "text-green-500",
  "Express JS": "text-gray-200",
  JWT: "text-pink-500",
  Firebase: "text-yellow-400",
  MongoDB: "text-green-500",
  MySQL: "text-sky-500",
  PostgreSQL: "text-blue-300",
  JavaScript: "text-yellow-400",
  Python: "text-green-400",
  Vercel: "text-white",
  Netlify: "text-cyan-400",
  Render: "text-orange-400",
  aaPanel: "text-blue-300",
  SSL: "text-green-400",
  GitHub: "text-white",
  "VS Code": "text-blue-500",
  Postman: "text-orange-500",
  Cloudinary: "text-blue-400",
  Razorpay: "text-blue-500",
  "C++": "text-blue-400",
};

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> },
      { name: "React JS", icon: <FaReact /> },
      { name: "Tailwind", icon: <SiTailwindcss /> },
      { name: "Bootstrap", icon: <FaBootstrap /> },
      { name: "Shadcn UI", icon: "✦" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", icon: <FaNodeJs /> },
      { name: "Express JS", icon: <SiExpress /> },
      { name: "JWT", icon: <SiJsonwebtokens /> },
      { name: "Role Based", icon: "⚙️" },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
    ],
  },
  {
    title: "Languages",
    skills: [
      
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "Python", icon: <SiPython /> },
    ],
  },
  {
    title: "Deployment",
    skills: [
      { name: "Vercel", icon: <SiVercel /> },
      { name: "Netlify", icon: <SiNetlify /> },
      { name: "Render", icon: <SiRender /> },
      { name: "aaPanel", icon: <FiServer /> },
      { name: "SSL", icon: <RiShieldCheckLine /> },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "GitHub", icon: <FaGithub /> },
      { name: "VS Code", icon: <VscVscode /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Cloudinary", icon: <SiCloudinary /> },
      { name: "Razorpay", icon: <SiRazorpay /> },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-gradient-subtle">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="hidden sm:block w-20 md:w-28 h-px bg-gradient-to-r from-transparent to-primary/30" />
            <div className="mx-3 text-purple-300 text-sm">◇</div>

            <h2 className="text-3xl sm:text-4xl font-serif font-semibold uppercase tracking-wide text-white whitespace-nowrap">
              My <span className="text-primary">Skills</span>
            </h2>

            <div className="mx-3 text-purple-300 text-sm">◇</div>
            <div className="hidden sm:block w-20 md:w-28 h-px bg-gradient-to-l from-transparent to-primary/30" />
          </div>
        </motion.div>

        {/* Categories */}
        <div className="grid lg:grid-cols-2 gap-6 ">

          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.08 }}
              viewport={{ once: true }}

              /* ✅ WIDTH REDUCED (SAFE + CLEAN) */
              className="glass-card rounded-3xl p-5 w-[95%] mx-auto"
            >

              <h3 className="text-2xl font-bold text-center text-white mb-7">
                {category.title}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ y: -4 }}
                    transition={{ delay: skillIndex * 0.03 }}

                    className="glass rounded-xl border border-border/40 
                               p-3 flex flex-col items-center justify-center 
                               text-center min-h-[110px]
                               hover:border-primary/30 transition-all"
                  >

                    {/* ICON (UNCHANGED LOOK) */}
                    <div
                      className={`text-4xl mb-2 ${
                        iconColors[skill.name] || "text-primary"
                      }`}
                    >
                      {skill.icon}
                    </div>

                    <p className="text-sm font-semibold text-foreground">
                      {skill.name}
                    </p>

                  </motion.div>
                ))}

              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;