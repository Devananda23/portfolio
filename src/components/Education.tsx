"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 lg:py-28 bg-white">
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
            Education
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Academic Background
          </h2>
        </motion.div>

        {/* Education card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mx-auto"
        >
          <div
            id="education-card"
            className="relative bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 p-8 overflow-hidden"
          >
            {/* Background accent */}
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/2"
            />

            <div className="relative flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              {/* Icon */}
              <div className="shrink-0 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <GraduationCap size={36} className="text-blue-600" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
                  <h3 className="text-xl font-bold text-gray-900">
                    B.Tech — Computer Science Engineering
                  </h3>
                  <span className="px-3 py-1 text-xs font-semibold text-green-700 bg-green-50 border border-green-200 rounded-full">
                    Final Year
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 mt-3">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">
                      Program
                    </span>
                    <span className="text-sm font-medium text-gray-700">
                      Bachelor of Technology
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">
                      Specialization
                    </span>
                    <span className="text-sm font-medium text-gray-700">
                      Computer Science Engineering
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">
                      Expected Graduation
                    </span>
                    <span className="text-sm font-semibold text-blue-600">
                      2027
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                  Focusing on core computer science fundamentals — algorithms,
                  data structures, software engineering — alongside practical
                  skills in Python, web development, and data analytics.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
