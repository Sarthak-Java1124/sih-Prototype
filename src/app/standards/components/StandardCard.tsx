"use client";

import { motion } from "framer-motion";

interface Standard {
  id: string;
  name: string;
  title: string;
  description: string;
  category: string;
  status: string;
  year: string;
  scope: string;
  keyRequirements: string[];
  applicability: string;
  complianceLevel: string;
}

interface StandardCardProps {
  standard: Standard;
  index: number;
  delay: number;
}

export default function StandardCard({ standard, index, delay }: StandardCardProps) {
  const getComplianceColor = (level: string) => {
    switch (level) {
      case "Mandatory":
        return "bg-black text-white";
      case "Recommended":
        return "bg-white text-black border-2 border-black";
      default:
        return "bg-gray-100 text-black";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="bg-white border-2 border-black p-8 shadow-lg hover:shadow-xl transition-all duration-300"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div className="mb-4 md:mb-0">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: delay + 0.2 }}
            className="text-2xl font-bold text-black mb-2"
          >
            {standard.name}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: delay + 0.3 }}
            className="text-lg text-black font-medium"
          >
            {standard.title}
          </motion.p>
        </div>
        
        <div className="flex flex-col md:items-end space-y-2">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: delay + 0.4 }}
            className={`px-4 py-2 rounded-full text-sm font-medium ${getComplianceColor(standard.complianceLevel)}`}
          >
            {standard.complianceLevel}
          </motion.span>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: delay + 0.5 }}
            className="text-sm text-black"
          >
            {standard.category} • {standard.year}
          </motion.div>
        </div>
      </div>

      {/* Description */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: delay + 0.3 }}
        className="mb-6"
      >
        <p className="text-black leading-relaxed">
          {standard.description}
        </p>
      </motion.div>

      {/* Key Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.4 }}
          className="border-2 border-black p-4"
        >
          <h4 className="text-lg font-semibold text-black mb-3">Scope</h4>
          <p className="text-sm text-black">{standard.scope}</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.5 }}
          className="border-2 border-black p-4"
        >
          <h4 className="text-lg font-semibold text-black mb-3">Applicability</h4>
          <p className="text-sm text-black">{standard.applicability}</p>
        </motion.div>
      </div>

      {/* Key Requirements */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: delay + 0.6 }}
        className="mb-6"
      >
        <h4 className="text-lg font-semibold text-black mb-4">Key Requirements</h4>
        <div className="space-y-3">
          {standard.keyRequirements.map((requirement, reqIndex) => (
            <motion.div
              key={reqIndex}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.3, 
                delay: delay + 0.7 + (reqIndex * 0.1),
                ease: "easeOut"
              }}
              className="flex items-start space-x-3"
            >
              <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0" />
              <span className="text-sm text-black leading-relaxed">
                {requirement}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Status and Compliance */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: delay + 0.8 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between pt-4 border-t-2 border-black"
      >
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-black rounded-full" />
            <span className="text-sm text-black font-medium">Status: {standard.status}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-black rounded-full" />
            <span className="text-sm text-black font-medium">Year: {standard.year}</span>
          </div>
        </div>
        
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: delay + 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 border-2 border-black text-black font-medium hover:bg-black hover:text-white transition-all duration-200"
        >
          View Full Standard
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
