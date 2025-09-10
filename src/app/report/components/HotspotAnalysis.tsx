"use client";

import { motion } from "framer-motion";

interface Hotspot {
  stage: string;
  impact: number;
  description: string;
  recommendations: string[];
}

interface HotspotAnalysisProps {
  hotspots: Hotspot[];
}

export default function HotspotAnalysis({ hotspots }: HotspotAnalysisProps) {
  const getHotspotColor = (impact: number) => {
    if (impact >= 30) return "red";
    if (impact >= 20) return "orange";
    if (impact >= 10) return "yellow";
    return "green";
  };

  const getColorClasses = (color: string) => {
    const colorMap = {
      red: {
        bg: "bg-red-50",
        border: "border-red-200",
        text: "text-red-900",
        accent: "text-red-600",
        progress: "bg-red-500",
        priority: "Critical Priority"
      },
      orange: {
        bg: "bg-orange-50",
        border: "border-orange-200",
        text: "text-orange-900",
        accent: "text-orange-600",
        progress: "bg-orange-500",
        priority: "High Priority"
      },
      yellow: {
        bg: "bg-yellow-50",
        border: "border-yellow-200",
        text: "text-yellow-900",
        accent: "text-yellow-600",
        progress: "bg-yellow-500",
        priority: "Medium Priority"
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-200",
        text: "text-green-900",
        accent: "text-green-600",
        progress: "bg-green-500",
        priority: "Low Priority"
      }
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.green;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-gray-900 mb-8 text-center"
      >
        Hotspot Analysis & Recommendations
      </motion.h2>

      <div className="space-y-6">
        {hotspots.map((hotspot, index) => {
          const hotspotColor = getHotspotColor(hotspot.impact);
          const colors = getColorClasses(hotspotColor);
          
          return (
            <motion.div
              key={hotspot.stage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`rounded-xl border-2 ${colors.border} ${colors.bg} p-6 shadow-md hover:shadow-lg transition-all duration-300`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Stage Info */}
                <div className="lg:col-span-1">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                  >
                    <h3 className={`text-xl font-bold ${colors.text} mb-2`}>
                      {hotspot.stage}
                    </h3>
                    
                    <div className="mb-4">
                      <div className={`text-3xl font-bold ${colors.text} mb-1`}>
                        {hotspot.impact}%
                      </div>
                      <div className={`text-sm ${colors.accent} font-medium`}>
                        {colors.priority}
                      </div>
                    </div>

                    {/* Impact Bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-medium ${colors.accent}`}>
                          Impact Level
                        </span>
                        <span className={`text-xs font-medium ${colors.accent}`}>
                          {hotspot.impact}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <motion.div
                          className={`h-3 rounded-full ${colors.progress}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${hotspot.impact}%` }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.4, ease: "easeOut" }}
                        />
                      </div>
                    </div>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                      className={`text-sm ${colors.text} leading-relaxed`}
                    >
                      {hotspot.description}
                    </motion.p>
                  </motion.div>
                </div>

                {/* Right Column - Recommendations */}
                <div className="lg:col-span-2">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.4 }}
                  >
                    <h4 className={`text-lg font-semibold ${colors.text} mb-4`}>
                      Recommended Actions
                    </h4>
                    
                    <div className="space-y-3">
                      {hotspot.recommendations.map((recommendation, recIndex) => (
                        <motion.div
                          key={recIndex}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ 
                            duration: 0.3, 
                            delay: index * 0.1 + 0.5 + (recIndex * 0.1),
                            ease: "easeOut"
                          }}
                          className="flex items-start space-x-3 bg-white rounded-lg p-3 border border-gray-100"
                        >
                          <div className={`w-2 h-2 rounded-full ${colors.accent.replace('text-', 'bg-')} mt-2 flex-shrink-0`} />
                          <span className={`text-sm ${colors.text} leading-relaxed`}>
                            {recommendation}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Action Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 + 0.8 }}
                      className="mt-4"
                    >
                      <button
                        className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                          hotspotColor === "red"
                            ? "bg-red-600 hover:bg-red-700 text-white"
                            : hotspotColor === "orange"
                            ? "bg-orange-600 hover:bg-orange-700 text-white"
                            : hotspotColor === "yellow"
                            ? "bg-yellow-600 hover:bg-yellow-700 text-white"
                            : "bg-green-600 hover:bg-green-700 text-white"
                        } shadow-md hover:shadow-lg transform hover:-translate-y-0.5`}
                      >
                        View Detailed Analysis
                      </button>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Hotspot Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 bg-gray-50 rounded-xl p-6 border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Hotspot Analysis Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Critical Hotspots</span>
            <span className="font-medium text-red-600">1</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">High Priority</span>
            <span className="font-medium text-orange-600">1</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Medium Priority</span>
            <span className="font-medium text-yellow-600">2</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Low Priority</span>
            <span className="font-medium text-green-600">1</span>
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="text-sm text-blue-800">
            <strong>Key Insight:</strong> Raw material extraction and manufacturing processes account for 63% of total environmental impact. 
            Focusing improvement efforts on these two stages could yield the greatest environmental benefits.
          </div>
        </div>
      </motion.div>
    </div>
  );
}
