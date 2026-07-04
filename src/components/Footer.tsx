import {
  Mail,
  Linkedin,
  Github,
  Youtube,
  Twitter,
  Mails,
} from "lucide-react";

const Footer = () => {
  return (
    <footer
      className="relative z-10 border-t border-border/30"
      style={{
        borderImage:
          "linear-gradient(90deg, transparent, hsl(174, 78%, 54%, 0.3), hsl(220, 60%, 20%, 0.3), transparent) 1",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center">
          {/* Name */}
          <h2 className="text-xl sm:text-2xl font-bold text-primary/70 mb-5 sm:mb-6">
            Aditya Kumar
          </h2>

          {/* Email */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 text-muted-foreground mb-6 sm:mb-8">
            <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base break-all">
              shreykumaraditya19@gmail.com
            </span>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-10 mb-6 sm:mb-8 text-muted-foreground">
            <a
              href="#about"
              className="text-sm sm:text-base hover:text-primary transition-colors duration-300"
            >
              About
            </a>

            <a
              href="#skills"
              className="text-sm sm:text-base hover:text-primary transition-colors duration-300"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="text-sm sm:text-base hover:text-primary transition-colors duration-300"
            >
              Projects
            </a>

            <a
              href="#resume"
              className="text-sm sm:text-base hover:text-primary transition-colors duration-300"
            >
              Resume
            </a>

            <a
              href="#contact"
              className="text-sm sm:text-base hover:text-primary transition-colors duration-300"
            >
              Contact
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            {[
              {
                icon: Twitter,
                href: "https://twitter.com/",
              },
              {
                icon: Linkedin,
                href: "https://www.linkedin.com/in/aditya-kumar-367b03348",
              },
              {
                icon: Github,
                href: "https://github.com/shreykumaraditya",
              },
              {
                icon: Youtube,
                href: "https://www.youtube.com/",
              },
              {
                icon: Mails,
                href: "mailto:shreykumaraditya19@gmail.com",
              },
            ].map(({ icon: Icon, href }, index) => (
              <a
                key={index}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            ))}
          </div>

          {/* Bottom Text */}
          <p className="text-sm sm:text-base text-muted-foreground">
            © 2026{" "}
            <span className="text-primary/60 font-medium">
              Aditya Kumar
            </span>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;