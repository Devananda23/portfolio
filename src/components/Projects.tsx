"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  id: string;
}

const projects: Project[] = [
  {
    id: "ckd-project",
    title: "CKD Detection & Prediction",
    description:
      "A machine learning web application to detect and predict Chronic Kidney Disease (CKD) using a Random Forest classifier. Built with Python and Flask, providing a user-friendly interface for medical data input and prediction output.",
    tags: ["Python", "Flask", "Machine Learning", "Random Forest"],
  },
  {
    id: "amazon-dashboard",
    title: "Amazon Sales Dashboard",
    description:
      "An interactive Power BI dashboard that visualizes Amazon sales data with key metrics, trends, and insights. Features dynamic filtering, drill-down capability, and comprehensive sales analytics across regions and categories.",
    tags: ["Power BI", "Data Analytics", "Data Visualization"],
  },
  {
    id: "crud-app",
    title: "Simple CRUD Web Application",
    description:
      "A lightweight CRUD (Create, Read, Update, Delete) web application built with vanilla HTML, CSS, and JavaScript. Demonstrates fundamental front-end development skills including DOM manipulation and local state management.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28 bg-gray-50">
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
            My Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Featured Projects
          </h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">
            Practical projects that showcase my skills in development, machine
            learning, and data analytics.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              id={project.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 overflow-hidden"
            >
              {/* Card top accent bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 to-blue-400" />

              <div className="flex flex-col flex-1 p-6">
                {/* Project number */}
                <span className="text-xs font-bold text-blue-400 mb-3 uppercase tracking-widest">
                  Project {String(i + 1).padStart(2, "0")}
                </span>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-100 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer link */}
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 group-hover:text-blue-600 transition-colors cursor-default">
                    <ExternalLink size={14} />
                    View Project
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
