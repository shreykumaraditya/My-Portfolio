import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  House,
  User,
  Code2,
  FolderKanban,
  FileText,
  Linkedin,
  Github,
  Mail,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#home", icon: House },
  { label: "About", href: "#about", icon: User },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "Projects", href: "#projects", icon: FolderKanban },
  { label: "Resume", href: "#resume", icon: FileText },
  { label: "Contact", href: "#contact", icon: Mail },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);

    const element = document.querySelector(href);

    if (element) {
      setTimeout(() => {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 overflow-visible ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

          {/* Logo */}
          <button
            onClick={() => handleNavClick("#home")}
            className="text-lg sm:text-xl font-bold text-primary code-font"
          >
            {"< ADITYA >"}
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="group relative flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  <Icon size={15} />

                  <span>{item.label}</span>

                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                </button>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="md:hidden relative z-[1000] p-2 rounded-xl border border-border/40 bg-background hover:border-primary/40 transition-all duration-300"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed top-0 left-0 w-full h-screen z-[999] bg-background flex flex-col"
          >

            {/* Top Bar */}
            <div className="flex items-center justify-between h-20 px-5 border-b border-border/30">

              <button
                onClick={() => handleNavClick("#home")}
                className="text-lg font-bold text-gradient code-font"
              >
                {"< ADITYA />"}
              </button>

              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-xl border border-border/40 bg-card"
              >
                <X size={20} />
              </button>

            </div>

            {/* Menu Items */}
            <div className="flex-1 flex items-center justify-center px-5 py-8 overflow-y-auto">

              <div className="w-full max-w-sm flex flex-col gap-3">

                {navItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.button
                      key={item.href}
                      onClick={() => handleNavClick(item.href)}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.06 }}
                      className="
                        group
                        flex items-center gap-3
                        rounded-xl
                        px-4 py-3
                        border border-border/40
                        bg-card
                        hover:bg-primary/5
                        hover:border-primary/30
                        transition-all duration-300
                      "
                    >

                      {/* Icon */}
                      <div
                        className="
                          flex h-10 w-10 items-center justify-center
                          rounded-lg
                          bg-primary/10
                          text-primary
                          group-hover:bg-primary
                          group-hover:text-primary-foreground
                          transition-all duration-300
                          shrink-0
                        "
                      >
                        <Icon size={18} />
                      </div>

                      {/* Text */}
                      <div className="text-left">
                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                          {item.label}
                        </p>

                        <p className="text-[11px] text-muted-foreground">
                          Open {item.label}
                        </p>
                      </div>

                    </motion.button>
                  );
                })}

              </div>

            </div>

            {/* Bottom Social Icons */}
            <div className="px-5 pb-8">

              <div className="border-t border-border/30 pt-6 flex items-center justify-center gap-5">

                {[
                  {
                    icon: Github,
                    href: "https://github.com/shreykumaraditya",
                  },
                  {
                    icon: Linkedin,
                    href:
                      "https://www.linkedin.com/in/aditya-kumar-367b03348/",
                  },
                  {
                    icon: Mail,
                    href: "mailto:shreykumaraditya19@gmail.com",
                  },
                ].map(({ icon: Icon, href }, index) => (
                  <motion.a
                    key={index}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35 + index * 0.08 }}
                    className="
                      flex h-11 w-11 items-center justify-center
                      rounded-xl
                      border border-border/40
                      bg-card
                      text-muted-foreground
                      hover:text-primary
                      hover:border-primary/40
                      hover:bg-primary/10
                      transition-all duration-300
                    "
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}

              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;