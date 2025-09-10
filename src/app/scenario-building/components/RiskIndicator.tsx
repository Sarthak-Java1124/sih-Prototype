"use client";

import { motion } from "framer-motion";

interface RiskIndicatorProps {
  name: string;
  level: number;
  color: "red" | "orange" | "yellow" | "green";
  status: string;
  delay?: number;
}

const colorMap = {
  red: {
    bg: "bg-red-100",
    border: "border-red-200",
    text: "text-red-900",
    accent: "text-red-600",
    progress: "bg-red-500",
    icon: "🔴"
  },
  orange: {
    bg: "bg-orange-100",
    border: "border-orange-200",
    text: "text-orange-900",
    accent: "text-orange-600",
    progress: "bg-orange-500",
    icon: "🟠"
  },
  yellow: {
    bg: "bg-yellow-100",
    border: "border-yellow-200",
    text: "text-yellow-900",
    accent: "text-yellow-600",
    progress: "bg-yellow-500",
    icon: "🟡"
  },
  green: {
    bg: "bg-green-100",
    border: "border-green-200",
    text: "text-green-900",
    accent: "text-green-600",
    progress: "bg-green-500",
    icon: "🟢"
  }
};

export default function RiskIndicator({ 
  name, 
  level, 
  color, 
  status, 
  delay = 0 
}: RiskIndicatorProps) {
  const colors = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`rounded-xl border-2 ${colors.border} ${colors.bg} p-4 shadow-md hover:shadow-lg transition-all duration-300`}
    >
      <div className="text-center">
        {/* Icon and Status */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.2 }}
          className="mb-3"
        >
          <div className="text-2xl mb-2">{colors.icon}</div>
          <div className={`text-sm font-semibold ${colors.accent}`}>
            {status}
          </div>
        </motion.div>

        {/* Risk Level Circle */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: delay + 0.3, ease: "easeOut" }}
          className="relative w-16 h-16 mx-auto mb-3"
        >
          <svg
            className="w-16 h-16 transform -rotate-90"
            viewBox="0 0 36 36"
          >
            {/* Background circle */}
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="2"
            />
            
            {/* Progress circle */}
            <motion.path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke={colors.progress.replace('bg-', '#')}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={`${level}, 100`}
              initial={{ strokeDasharray: "0, 100" }}
              animate={{ strokeDasharray: `${level}, 100` }}
              transition={{ duration: 1, delay: delay + 0.5, ease: "easeOut" }}
            />
          </svg>
          
          {/* Center percentage */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: delay + 0.7 }}
              className={`text-sm font-bold ${colors.text}`}
            >
              {level}%
            </motion.span>
          </div>
        </motion.div>

        {/* Risk Name */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.4 }}
          className={`text-sm font-medium ${colors.text} leading-tight`}
        >
          {name}
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.6 }}
          className="mt-3"
        >
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <motion.div
              className={`h-1.5 rounded-full ${colors.progress}`}
              initial={{ width: 0 }}
              animate={{ width: `${level}%` }}
              transition={{ duration: 1, delay: delay + 0.8, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* Risk Level Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: delay + 0.9 }}
          className={`text-xs ${colors.accent} mt-2 font-medium`}
        >
          {level >= 80 ? "Critical Risk" : 
           level >= 60 ? "High Risk" : 
           level >= 40 ? "Medium Risk" : "Low Risk"}
        </motion.div>
      </div>
    </motion.div>
  );
}

