"use client";

import { motion } from "framer-motion";

interface EmissionThreshold {
  pollutant: string;
  currentValue: number;
  unit: string;
  threshold: number;
  regulation: string;
  status: "Exceeded" | "Compliant";
  severity: "High" | "Medium" | "Low";
}

interface EmissionThresholdsProps {
  thresholds: EmissionThreshold[];
}

export default function EmissionThresholds({ thresholds }: EmissionThresholdsProps) {
  const getStatusColor = (status: string, severity: string) => {
    if (status === "Exceeded") {
      return severity === "High" ? "red" : "orange";
    }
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
        status: "Warning"
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-200",
        text: "text-green-900",
        accent: "text-green-600",
        progress: "bg-green-500",
        status: "Compliant"
      }
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.green;
  };

  const getPollutantIcon = (pollutant: string) => {
    const iconMap = {
      "CO₂": "🌍",
      "SO₂": "☁️",
      "NOₓ": "💨",
      "PM2.5": "🌫️",
      "VOCs": "💧",
      "Heavy Metals": "⚗️"
    };
    return iconMap[pollutant as keyof typeof iconMap] || "📊";
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-gray-900 mb-8 text-center"
      >
        Emission Thresholds & Regulatory Compliance
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {thresholds.map((threshold, index) => {
          const color = getStatusColor(threshold.status, threshold.severity);
          const colors = getColorClasses(color);
          const exceedancePercentage = ((threshold.currentValue - threshold.threshold) / threshold.threshold) * 100;
          const progressPercentage = Math.min((threshold.currentValue / threshold.threshold) * 100, 150);
          
          return (
            <motion.div
              key={threshold.pollutant}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`rounded-xl border-2 ${colors.border} ${colors.bg} p-6 shadow-md hover:shadow-lg transition-all duration-300`}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                    className="text-2xl"
                  >
                    {getPollutantIcon(threshold.pollutant)}
                  </motion.div>
                  <div>
                    <h3 className={`text-lg font-bold ${colors.text}`}>
                      {threshold.pollutant}
                    </h3>
                    <div className={`text-sm ${colors.accent} font-medium`}>
                      {colors.status}
                    </div>
                  </div>
                </div>
                
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${colors.accent.replace('text-', 'bg-')} ${colors.text}`}
                >
                  {threshold.status}
                </motion.span>
              </div>

              {/* Values */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.4 }}
                className="mb-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm ${colors.accent} font-medium`}>Current</span>
                  <span className={`text-sm ${colors.accent} font-medium`}>Threshold</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className={`text-2xl font-bold ${colors.text}`}>
                    {threshold.currentValue} {threshold.unit}
                  </div>
                  <div className={`text-lg font-medium ${colors.text}`}>
                    {threshold.threshold} {threshold.unit}
                  </div>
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
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div
                    className={`h-3 rounded-full ${colors.progress}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(progressPercentage, 100)}%` }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.6, ease: "easeOut" }}
                  />
                </div>
              </motion.div>

              {/* Regulation Info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.6 }}
                className="mb-4"
              >
                <div className={`text-xs font-medium ${colors.accent} mb-1`}>
                  Regulation
                </div>
                <div className={`text-sm ${colors.text}`}>
                  {threshold.regulation}
                </div>
              </motion.div>

              {/* Exceedance Info */}
              {threshold.status === "Exceeded" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.7 }}
                  className="border-t-2 border-gray-200 pt-3"
                >
                  <div className={`text-xs font-medium ${colors.accent} mb-1`}>
                    Exceedance
                  </div>
                  <div className={`text-sm ${colors.text} font-medium`}>
                    {exceedancePercentage.toFixed(1)}% above threshold
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Summary Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 bg-gray-50 rounded-xl p-6 border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Total Pollutants</span>
            <span className="font-medium text-gray-900">{thresholds.length}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Exceeded Thresholds</span>
            <span className="font-medium text-red-600">
              {thresholds.filter(t => t.status === "Exceeded").length}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Compliant</span>
            <span className="font-medium text-green-600">
              {thresholds.filter(t => t.status === "Compliant").length}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Compliance Rate</span>
            <span className="font-medium text-gray-900">
              {Math.round((thresholds.filter(t => t.status === "Compliant").length / thresholds.length) * 100)}%
            </span>
          </div>
        </div>
        
        {/* Critical Actions */}
        <div className="mt-4 p-4 bg-red-50 rounded-lg border border-red-200">
          <h4 className="text-sm font-semibold text-red-900 mb-2">Critical Actions Required</h4>
          <ul className="text-sm text-red-800 space-y-1">
            {thresholds.filter(t => t.status === "Exceeded").map((threshold, index) => (
              <li key={index} className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-red-500 rounded-full" />
                <span>{threshold.pollutant}: {threshold.currentValue} {threshold.unit} (Threshold: {threshold.threshold} {threshold.unit})</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
