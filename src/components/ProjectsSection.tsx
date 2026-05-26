import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const categories = ["All", "Frontend", "Fullstack", "Mobile"];

const projects = [
  {
    title: "Learning Management System",
    description:
      "A full-featured LMS platform with user authentication, course creation, enrollment system, and admin dashboard for managing courses and users.",
    tags: ["React", "Node.js", "TypeScript", "MongoDB"],
    category: "Fullstack",
    website: "https://lms-demo.vercel.app",
    github: "https://github.com/yourusername/lms-project",
    image: "/projects/lms.png",
  },

  {
    title: "Sutra Sanchar",
    description:
      "A modern online news platform for publishing, managing, and reading articles with category-wise news updates and responsive design.",
    tags: ["JavaScript", "Node.js", "MongoDB"],
    category: "Fullstack",
    website: "https://www.sutrasanchar.com/",
    github: "https://github.com/yourusername/sutra-sanchar",
    image: "/projects/sutra.png",
  },

  {
    title: "Portfolio Dashboard",
    description:
      "Interactive analytics dashboard with data visualization and real-time updates.",
    tags: ["React", "JavaScript", "Tailwind"],
    category: "Frontend",
    website: "https://portfolio-dashboard.vercel.app",
    github: "https://github.com/yourusername/portfolio-dashboard",
    image: "/projects/portfolio.png",
  },

  {
    title: "Fitness Tracker",
    description:
      "Cross-platform mobile app for tracking workouts, nutrition, and health metrics.",
    tags: ["React Native", "Firebase"],
    category: "Mobile",
    website: "https://fitness-tracker-app.vercel.app",
    github: "https://github.com/yourusername/fitness-tracker",
    image: "/projects/fitness.png",
  },

  {
    title: "Job Portal",
    description:
      "A full-featured recruitment platform where users can search jobs, apply online, and recruiters can manage job postings and applications.",
    tags: ["JavaScript", "React", "Node.js"],
    category: "Fullstack",
    website: "https://job-portal-demo.vercel.app",
    github: "https://github.com/yourusername/job-portal",
    image: "/projects/job.png",
  },

  {
    title: "Design System",
    description:
      "Comprehensive component library with documentation, theming, and accessibility built-in.",
    tags: ["React", "Storybook", "CSS"],
    category: "Frontend",
    website: "https://design-system.vercel.app",
    github: "https://github.com/yourusername/design-system",
    image: "/projects/design.png",
  },
];

const ProjectsSection = () => {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative z-10">
      <div className="section-container">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center mb-6">
            <div className="hidden sm:block w-20 md:w-32 h-px bg-gradient-to-r from-transparent to-primary/30" />
            <div className="mx-3 text-purple-300 text-sm">◇</div>

            <h2 className="text-3xl sm:text-4xl font-serif font-semibold uppercase tracking-wide text-white">
              <span className="text-primary">Projects</span>
            </h2>

            <div className="mx-3 text-purple-300 text-sm">◇</div>
            <div className="hidden sm:block w-20 md:w-32 h-px bg-gradient-to-l from-transparent to-primary/30" />
          </div>

          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            A selection of projects I've built and contributed to.
          </p>
        </motion.div>

        {/* Filter */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                filter === cat
                  ? "glow-btn-solid"
                  : "glass-card text-muted-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card-hover group overflow-hidden rounded-xl"
              >

                {/* IMAGE */}
                <div className="h-50 w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* TAGS */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded bg-primary/10 text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* LINKS */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      className="text-muted-foreground hover:text-primary"
                    >
                      <Github size={18} />
                    </a>

                    <a
                      href={project.website}
                      target="_blank"
                      className="text-muted-foreground hover:text-primary"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;