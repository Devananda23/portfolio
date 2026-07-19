"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";

const stats = [
  { label: "Current Year", value: "Final Year" },
  { label: "Program", value: "B.Tech CSE" },
  { label: "Graduation", value: "2027" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full uppercase tracking-wider mb-3">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Avatar / Icon area */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-3xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center shadow-lg">
                <User size={96} className="text-blue-400" strokeWidth={1.5} />
              </div>
              {/* Decorative accent */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 w-56 h-56 sm:w-72 sm:h-72 rounded-3xl border-4 border-blue-200 -z-10"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-600 leading-relaxed">
              I am a final-year Computer Science Engineering student passionate
              about{" "}
              <span className="text-blue-600 font-medium">
                software development
              </span>
              ,{" "}
              <span className="text-blue-600 font-medium">web technologies</span>
              ,{" "}
              <span className="text-blue-600 font-medium">Python</span>, and{" "}
              <span className="text-blue-600 font-medium">data analytics</span>.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              I enjoy learning new technologies and building practical projects
              that solve real-world problems. My curiosity drives me to constantly
              explore and apply emerging tools and frameworks.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm"
                >
                  <p className="text-base sm:text-lg font-bold text-blue-600">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              id="about-contact-btn"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors duration-200 shadow-md shadow-blue-100"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
