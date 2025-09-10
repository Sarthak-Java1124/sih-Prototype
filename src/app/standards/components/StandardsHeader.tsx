"use client";

import { motion } from "framer-motion";

export default function StandardsHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-8"
    >
      <div className="bg-white border-2 border-black p-8 shadow-lg">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-black mb-4"
          >
            International Standards & Guidelines
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-black mb-6 max-w-4xl mx-auto"
          >
            Comprehensive reference for LCA standards, compliance requirements, and implementation guidelines
          </motion.p>

          {/* Standards Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm"
          >
            <div className="border-2 border-black p-4">
              <div className="font-semibold text-black mb-1">Total Standards</div>
              <div className="text-black">6 Active Standards</div>
            </div>
            <div className="border-2 border-black p-4">
              <div className="font-semibold text-black mb-1">Compliance Level</div>
              <div className="text-black">ISO 14040/14044</div>
            </div>
            <div className="border-2 border-black p-4">
              <div className="font-semibold text-black mb-1">Last Updated</div>
              <div className="text-black">2018 (ISO 14067)</div>
            </div>
            <div className="border-2 border-black p-4">
              <div className="font-semibold text-black mb-1">Scope</div>
              <div className="text-black">Global Standards</div>
            </div>
          </motion.div>

          {/* Key Standards Summary */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="border-2 border-black p-6">
              <div className="text-2xl font-bold text-black mb-2">ISO 14040/14044</div>
              <div className="text-sm text-black font-medium">Framework & Implementation</div>
              <div className="text-xs text-black mt-1">Mandatory Compliance</div>
            </div>
            <div className="border-2 border-black p-6">
              <div className="text-2xl font-bold text-black mb-2">ISO 14067</div>
              <div className="text-sm text-black font-medium">Carbon Footprint</div>
              <div className="text-xs text-black mt-1">Recommended Standard</div>
            </div>
            <div className="border-2 border-black p-6">
              <div className="text-2xl font-bold text-black mb-2">GHG Protocol</div>
              <div className="text-sm text-black font-medium">Carbon Accounting</div>
              <div className="text-xs text-black mt-1">Industry Standard</div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
