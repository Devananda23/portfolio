"use client";

import { motion } from "framer-motion";
import { Mail, ExternalLink } from "lucide-react";

const contactLinks = [
  {
    id: "contact-email",
    label: "Email",
    value: "your.email@example.com",
    href: "mailto:your.email@example.com",
    icon: Mail,
    description: "Send me a message anytime",
  },
  {
    id: "contact-github",
    label: "GitHub",
    value: "github.com/your-username",
    href: "https://github.com/your-username",
    icon: ExternalLink,
    description: "Check out my repositories",
  },
  {
    id: "contact-linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/your-profile",
    href: "https://linkedin.com/in/your-profile",
    icon: ExternalLink,
    description: "Connect with me professionally",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full uppercase tracking-wider mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">
            I&apos;m open to internships, collaborations, and new opportunities.
            Feel free to reach out through any of the channels below.
          </p>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {contactLinks.map((link) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.id}
                id={link.id}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                variants={cardVariants}
                className="group flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="p-4 bg-blue-50 rounded-2xl group-hover:bg-blue-100 transition-colors mb-4">
                  <Icon size={24} className="text-blue-600" />
                </div>
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
                  {link.label}
                </span>
                <p className="text-sm font-medium text-gray-800 break-all">
                  {link.value}
                </p>
                <p className="text-xs text-gray-400 mt-1">{link.description}</p>
              </motion.a>
            );
          })}
        </motion.div>

        {/* CTA note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center text-sm text-gray-400 mt-10"
        >
          ✦ Update the placeholder links above with your real contact details.
        </motion.p>
      </div>
    </section>
  );
}
