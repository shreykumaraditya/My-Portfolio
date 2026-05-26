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
      <div className="max-w-6xl mx-auto px-6 py-14">

        <div className="text-center">

          {/* Name */}
          <h2 className="text-2xl sm:text-2xl font-bold text-primary mb-6">
            Aditya Kumar
          </h2>

          {/* Email */}
          <div className="flex items-center justify-center gap-3 text-muted-foreground mb-8">
            <Mail size={20} />
            <span className="text-lg">
              shreykumaraditya19@gmail.com
            </span>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mb-8 text-muted-foreground">

            <a
              href="#about"
              className="hover:text-primary transition-colors duration-300 text-md"
            >
              About
            </a>

            <a
              href="#skills"
              className="hover:text-primary transition-colors duration-300 text-md"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="hover:text-primary transition-colors duration-300 text-md"
            >
              Projects
            </a>

            <a
              href="#resume"
              className="hover:text-primary transition-colors duration-300 text-md"
            >
              Resume
            </a>

            <a
              href="#contact"
              className="hover:text-primary transition-colors duration-300 text-md"
            >
              Contact
            </a>

          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-6 mb-8">

            {[
              {
                icon: Twitter,
                href: "https://twitter.com/",
              },
              {
                icon: Linkedin,
                href: " https://www.linkedin.com/in/aditya-kumar-367b03348",
              },
              {
                icon: Github,
                href: "https://www.github.com/shreykumaraditya",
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
                <Icon size={25} />
              </a>
            ))}

          </div>

          {/* Bottom Text */}
          <p className="text-muted-foreground text-md">
            © 2026{" "}
            <span className="text-primary font-medium">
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