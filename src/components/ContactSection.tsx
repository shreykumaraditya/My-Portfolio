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

    {/* Contact Form Box */}
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card max-w-3xl mx-auto p-6 sm:p-8 space-y-6"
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

      {/* Bottom Info */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-border/50 text-sm text-muted-foreground">

        <div className="flex items-center gap-2">
          <Mail size={16} className="text-primary" />
          Email
        </div>

        <div className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground" />

        <div className="flex items-center gap-2">
          <Globe size={16} className="text-primary" />
          Website
        </div>

      </div>

    </motion.form>

  </div>
</section>
  );
};

export default ContactSection;