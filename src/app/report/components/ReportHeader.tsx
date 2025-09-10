"use client";

import { motion } from "framer-motion";

export default function ReportHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-8"
    >
      <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Life Cycle Assessment Report
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 mb-6 max-w-4xl mx-auto"
          >
            Comprehensive environmental impact analysis following ISO 14040/14044 standards
          </motion.p>

          {/* Report Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm"
          >
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="font-semibold text-gray-900 mb-1">Report Date</div>
              <div className="text-gray-600">{new Date().toLocaleDateString()}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="font-semibold text-gray-900 mb-1">Methodology</div>
              <div className="text-gray-600">ISO 14040/14044</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="font-semibold text-gray-900 mb-1">System Boundary</div>
              <div className="text-gray-600">Cradle-to-Grave</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="font-semibold text-gray-900 mb-1">Functional Unit</div>
              <div className="text-gray-600">1 tonne of product</div>
            </div>
          </motion.div>

          {/* Key Metrics Summary */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <div className="text-2xl font-bold text-red-600 mb-2">2.8 tCO₂e/t</div>
              <div className="text-sm text-red-700 font-medium">Current Carbon Footprint</div>
              <div className="text-xs text-red-600 mt-1">+28% vs baseline</div>
            </div>
            <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
              <div className="text-2xl font-bold text-yellow-600 mb-2">1.2 tCO₂e/t</div>
              <div className="text-sm text-yellow-700 font-medium">Target Carbon Footprint</div>
              <div className="text-xs text-yellow-600 mt-1">57% reduction potential</div>
            </div>
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <div className="text-2xl font-bold text-green-600 mb-2">High</div>
              <div className="text-sm text-green-700 font-medium">Improvement Priority</div>
              <div className="text-xs text-green-600 mt-1">Manufacturing process</div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
