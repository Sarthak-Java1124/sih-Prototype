"use client";

import { motion } from "framer-motion";

interface Standard {
  name: string;
  description: string;
  category: string;
  color: string;
}

interface StandardsSectionProps {
  standards: Standard[];
}

export default function StandardsSection({ standards }: StandardsSectionProps) {
  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: {
        bg: "bg-blue-50",
        border: "border-blue-200",
        text: "text-blue-900",
        accent: "text-blue-600",
        badge: "bg-blue-100 text-blue-800"
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-200",
        text: "text-green-900",
        accent: "text-green-600",
        badge: "bg-green-100 text-green-800"
      },
      red: {
        bg: "bg-red-50",
        border: "border-red-200",
        text: "text-red-900",
        accent: "text-red-600",
        badge: "bg-red-100 text-red-800"
      },
      purple: {
        bg: "bg-purple-50",
        border: "border-purple-200",
        text: "text-purple-900",
        accent: "text-purple-600",
        badge: "bg-purple-100 text-purple-800"
      },
      orange: {
        bg: "bg-orange-50",
        border: "border-orange-200",
        text: "text-orange-900",
        accent: "text-orange-600",
        badge: "bg-orange-100 text-orange-800"
      },
      yellow: {
        bg: "bg-yellow-50",
        border: "border-yellow-200",
        text: "text-yellow-900",
        accent: "text-yellow-600",
        badge: "bg-yellow-100 text-yellow-800"
      }
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-gray-900 mb-8 text-center"
      >
        International Standards & Guidelines
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {standards.map((standard, index) => {
          const colors = getColorClasses(standard.color);
          
          return (
            <motion.div
              key={standard.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`rounded-xl border-2 ${colors.border} ${colors.bg} p-6 shadow-md hover:shadow-lg transition-all duration-300`}
            >
              {/* Standard Name */}
              <motion.h3
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                className={`text-lg font-bold ${colors.text} mb-3`}
              >
                {standard.name}
              </motion.h3>

              {/* Category Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                className="mb-4"
              >
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${colors.badge}`}>
                  {standard.category}
                </span>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.4 }}
                className={`text-sm ${colors.text} leading-relaxed`}
              >
                {standard.description}
              </motion.p>

              {/* Compliance Indicator */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.5 }}
                className="mt-4 flex items-center justify-between"
              >
                <span className={`text-xs font-medium ${colors.accent}`}>
                  Compliance Status
                </span>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${colors.accent.replace('text-', 'bg-')}`} />
                  <span className={`text-xs font-medium ${colors.accent}`}>
                    {standard.category === "Framework" || standard.category === "Guidelines" ? "Required" : "Recommended"}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Standards Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 bg-gray-50 rounded-xl p-6 border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Standards Compliance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">ISO Standards Compliance</span>
            <span className="font-medium text-green-600">100%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">EU PEF Guidelines</span>
            <span className="font-medium text-green-600">Compliant</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">GHG Protocol Alignment</span>
            <span className="font-medium text-green-600">Aligned</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Data Quality Standards</span>
            <span className="font-medium text-green-600">High</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
