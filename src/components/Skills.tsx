"use client";

import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

const skills = [
  { name: "Python", category: "Language" },
  { name: "JavaScript", category: "Language" },
  { name: "HTML", category: "Web" },
  { name: "CSS", category: "Web" },
  { name: "C", category: "Language" },
  { name: "Power BI", category: "Analytics" },
  { name: "Git", category: "Tool" },
  { name: "GitHub", category: "Tool" },
  { name: "VS Code", category: "Tool" },
  { name: "Next.js", category: "Learning" },
];

const categoryColors: Record<string, string> = {
  Language: "bg-blue-50 text-blue-700 border-blue-200",
  Web: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Analytics: "bg-purple-50 text-purple-700 border-purple-200",
  Tool: "bg-gray-50 text-gray-700 border-gray-200",
  Learning: "bg-amber-50 text-amber-700 border-amber-200",
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 15 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28 bg-white">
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
            Technical Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            What I Work With
          </h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">
            A mix of languages, frameworks, and tools I use to build and ship
            projects.
          </p>
        </motion.div>

        {/* Skills grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              className="group flex flex-col items-center gap-3 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-200 hover:-translate-y-1 transition-all duration-200 cursor-default"
            >
              <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors">
                <Code2 size={22} className="text-blue-600" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-gray-800">
                  {skill.name}
                </p>
                <span
                  className={`mt-1 inline-block text-xs px-2 py-0.5 rounded-full border font-medium ${
                    categoryColors[skill.category]
                  }`}
                >
                  {skill.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
