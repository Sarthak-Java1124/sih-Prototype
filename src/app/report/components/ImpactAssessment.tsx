"use client";

import { motion } from "framer-motion";

interface ImpactCategory {
  name: string;
  unit: string;
  value: number;
  baseline: number;
  target: number;
  threshold: number;
  regulation: string;
  description: string;
}

interface ImpactAssessmentProps {
  impactCategories: ImpactCategory[];
}

export default function ImpactAssessment({ impactCategories }: ImpactAssessmentProps) {
  const getImpactColor = (value: number, threshold: number) => {
    const ratio = value / threshold;
    if (ratio >= 1.2) return "red";
    if (ratio >= 1.0) return "orange";
    if (ratio >= 0.8) return "yellow";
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
        status: "Critical"
      },
      orange: {
        bg: "bg-orange-50",
        border: "border-orange-200",
        text: "text-orange-900",
        accent: "text-orange-600",
        progress: "bg-orange-500",
        status: "High"
      },
      yellow: {
        bg: "bg-yellow-50",
        border: "border-yellow-200",
        text: "text-yellow-900",
        accent: "text-yellow-600",
        progress: "bg-yellow-500",
        status: "Medium"
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-200",
        text: "text-green-900",
        accent: "text-green-600",
        progress: "bg-green-500",
        status: "Low"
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
        Life Cycle Impact Assessment (LCIA)
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {impactCategories.map((category, index) => {
          const impactColor = getImpactColor(category.value, category.threshold);
          const colors = getColorClasses(impactColor);
          const progressPercentage = Math.min((category.value / category.threshold) * 100, 200);
          
          return (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`rounded-xl border-2 ${colors.border} ${colors.bg} p-6 shadow-md hover:shadow-lg transition-all duration-300`}
            >
              {/* Impact Name */}
              <motion.h3
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                className={`text-lg font-bold ${colors.text} mb-2`}
              >
                {category.name}
              </motion.h3>

              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                className="mb-4"
              >
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${colors.accent.replace('text-', 'bg-')} ${colors.text}`}>
                  {colors.status} Impact
                </span>
              </motion.div>

              {/* Value Display */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.4 }}
                className="mb-4"
              >
                <div className={`text-2xl font-bold ${colors.text} mb-1`}>
                  {category.value} {category.unit}
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>Target: {category.target} {category.unit}</div>
                  <div className="font-medium">Threshold: {category.threshold} {category.unit}</div>
                  <div className="text-xs text-gray-500">{category.regulation}</div>
                </div>
              </motion.div>

              {/* Progress Bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.5 }}
                className="mb-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-medium ${colors.accent}`}>
                    vs Threshold
                  </span>
                  <span className={`text-xs font-medium ${colors.accent}`}>
                    {Math.round(progressPercentage)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full ${colors.progress}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(progressPercentage, 100)}%` }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.6, ease: "easeOut" }}
                  />
                </div>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.6 }}
                className={`text-sm ${colors.text} leading-relaxed`}
              >
                {category.description}
              </motion.p>

              {/* Threshold Status Indicator */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.7 }}
                className="mt-4 flex items-center justify-between"
              >
                <span className={`text-xs font-medium ${colors.accent}`}>
                  Threshold Status
                </span>
                <div className="flex items-center space-x-1">
                  {category.value > category.threshold ? (
                    <>
                      <span className="text-red-500">⚠</span>
                      <span className={`text-xs font-medium ${colors.accent}`}>
                        {(category.value - category.threshold).toFixed(2)} {category.unit} above
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-green-500">✓</span>
                      <span className="text-xs font-medium text-green-600">
                        Within Limit
                      </span>
                    </>
                  )}
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Impact Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 bg-gray-50 rounded-xl p-6 border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Impact Assessment Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Critical Impacts</span>
            <span className="font-medium text-red-600">2</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">High Impacts</span>
            <span className="font-medium text-orange-600">1</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Medium Impacts</span>
            <span className="font-medium text-yellow-600">2</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Low Impacts</span>
            <span className="font-medium text-green-600">1</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Total Impact Score</span>
            <span className="font-medium text-gray-900">High</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Priority Level</span>
            <span className="font-medium text-red-600">Critical</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
