import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  Linkedin,
  Github,
  MapPin,
  Phone,
  Globe,
} from "lucide-react";

// TODO: apna phone number yahan daal do
const CONTACT_EMAIL = "shreykumaraditya19@gmail.com";
const CONTACT_PHONE = "+91 96930 55883";

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("name", form.name);
  formData.append("email", form.email);
  formData.append("subject", form.subject);
  formData.append("message", form.message);

  try {
    await fetch(
      "https://script.google.com/macros/s/AKfycbyHzDsEcfyZaztzbfWzgqB2_OEHgzX6IiQbkQXsmNOcczgoCp8k1nGJq9ikpnBvR4_IjQ/exec",
      {
        method: "POST",
        body: formData,
      }
    );

    alert("Message sent successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

  } catch (error) {
    console.error(error);
    alert("Something went wrong!");
  }
};

  return (
    <section id="contact" className="relative z-10">
  <div className="section-container">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center justify-center mb-6 px-4 overflow-hidden">

        <div className="hidden sm:block w-20 md:w-32 h-px bg-gradient-to-r from-transparent to-primary/30" />

        <div className="mx-3 text-purple-300 text-sm flex-shrink-0">
          ◇
        </div>

        <h2 className="text-3xl sm:text-4xl font-serif font-semibold uppercase tracking-wide text-white whitespace-nowrap">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <div className="mx-3 text-purple-300 text-sm flex-shrink-0">
          ◇
        </div>

        <div className="hidden sm:block w-20 md:w-32 h-px bg-gradient-to-l from-transparent to-primary/30" />

      </div>

      <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
        Have a project in mind? Let's build something amazing together.
      </p>
    </motion.div>

    {/* Contact Form Box + side callouts */}
    <div className="relative max-w-3xl mx-auto">

      {/* LEFT CALLOUT — Email, desktop only */}
      <div
        className="hidden xl:flex flex-col items-end gap-3"
        style={{ position: "absolute", right: "calc(100% + 1.5rem)", top: "4.5rem" }}
      >
        <div className="flex items-center gap-2 code-font text-sm text-primary whitespace-nowrap glass-card px-4 py-2 rounded-full">
          <Mail size={16} />
          {CONTACT_EMAIL}
        </div>

        <svg width="96" height="72" viewBox="0 0 96 72" fill="none">
          <defs>
            <linearGradient id="emailLineGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary) / 0.15)" />
              <stop offset="100%" stopColor="hsl(var(--primary) / 0.7)" />
            </linearGradient>
            <filter id="emailGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* static thin base line */}
          <path
            id="emailPath"
            d="M18,10 C48,20 40,52 82,58"
            stroke="url(#emailLineGrad)"
            strokeWidth="1.5"
            fill="none"
          />

          {/* arrowhead, subtle glow */}
          <polygon
            points="76,52 90,58 76,64"
            fill="hsl(var(--primary))"
            filter="url(#emailGlow)"
          />

          {/* traveling pulse dot */}
          <circle r="3.5" fill="hsl(var(--primary))" filter="url(#emailGlow)">
            <animateMotion
              dur="2.4s"
              repeatCount="indefinite"
              path="M18,10 C48,20 40,52 82,58"
            />
          </circle>
        </svg>
      </div>

      {/* RIGHT CALLOUT — Phone, desktop only */}
      <div
        className="hidden xl:flex flex-col items-start gap-3"
        style={{ position: "absolute", left: "calc(100% + 1.5rem)", top: "18rem" }}
      >
        <svg width="96" height="72" viewBox="0 0 96 72" fill="none">
          <defs>
            <linearGradient id="phoneLineGrad" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="hsl(var(--primary) / 0.15)" />
              <stop offset="100%" stopColor="hsl(var(--primary) / 0.7)" />
            </linearGradient>
            <filter id="phoneGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* static thin base line — tail (bottom-right) sits near the phone number, arrowhead (top-left) points at the box */}
          <path
            d="M78,62 C48,52 56,20 14,14"
            stroke="url(#phoneLineGrad)"
            strokeWidth="1.5"
            fill="none"
          />

          {/* arrowhead, subtle glow */}
          <polygon
            points="20,20 6,14 20,8"
            fill="hsl(var(--primary))"
            filter="url(#phoneGlow)"
          />

          {/* traveling pulse dot */}
          <circle r="3.5" fill="hsl(var(--primary))" filter="url(#phoneGlow)">
            <animateMotion
              dur="2.6s"
              repeatCount="indefinite"
              path="M78,62 C48,52 56,20 14,14"
            />
          </circle>
        </svg>

        <div className="flex items-center gap-2 code-font text-sm text-primary whitespace-nowrap glass-card px-4 py-2 rounded-full">
          <Phone size={16} />
          {CONTACT_PHONE}
        </div>
      </div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-6 sm:p-8 space-y-6"
      >

        {/* Form Heading */}
        {/* Name + Email */}
        <div className="grid md:grid-cols-2 gap-4">

          {/* Name */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Your Name
            </label>

            <input
              type="text"
              placeholder="Aditya Kumar"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              className="w-full px-4 py-4 rounded-lg bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Email Address
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              className="w-full px-4 py-4 rounded-lg bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>

        </div>

        {/* Subject */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Subject
          </label>

          <input
            type="text"
            placeholder="What's this about?"
            value={form.subject || ""}
            onChange={(e) =>
              setForm({
                ...form,
                subject: e.target.value,
              })
            }
            className="w-full px-4 py-4 rounded-lg bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Message */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Your Message
          </label>

          <textarea
            rows={5}
            placeholder="Tell me about your project or idea..."
            value={form.message}
            onChange={(e) =>
              setForm({
                ...form,
                message: e.target.value,
              })
            }
            className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="glow-btn-solid w-full flex items-center justify-center gap-2 py-4"
        >
          <Send size={18} />
          Send Message
        </button>
        
      </motion.form>

    </div>

  </div>
</section>
  );
};

export default ContactSection;