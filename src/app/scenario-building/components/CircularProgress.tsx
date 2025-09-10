"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface CircularProgressProps {
  title: string;
  current: number;
  baseline: number;
  target: number;
  threshold?: number;
  unit: string;
  color: "red" | "blue" | "green" | "purple" | "orange" | "yellow";
  delay?: number;
}

const colorMap = {
  red: {
    primary: "#ef4444",
    secondary: "#fef2f2",
    gradient: "from-red-400 to-red-600"
  },
  blue: {
    primary: "#3b82f6",
    secondary: "#eff6ff",
    gradient: "from-blue-400 to-blue-600"
  },
  green: {
    primary: "#10b981",
    secondary: "#f0fdf4",
    gradient: "from-green-400 to-green-600"
  },
  purple: {
    primary: "#8b5cf6",
    secondary: "#faf5ff",
    gradient: "from-purple-400 to-purple-600"
  },
  orange: {
    primary: "#f97316",
    secondary: "#fff7ed",
    gradient: "from-orange-400 to-orange-600"
  },
  yellow: {
    primary: "#eab308",
    secondary: "#fefce8",
    gradient: "from-yellow-400 to-yellow-600"
  }
};

export default function CircularProgress({
  title,
  current,
  baseline,
  target,
  threshold,
  unit,
  color,
  delay = 0
}: CircularProgressProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const colors = colorMap[color];
  const radius = 60;
  const strokeWidth = 8;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  // Calculate progress percentage (0-100)
  const progress = Math.min(Math.max(((current - baseline) / Math.abs(target - baseline)) * 100, 0), 100);
  const strokeDasharray = `${circumference} ${circumference}`;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (isVisible) {
      const duration = 1.5;
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / (duration * 1000), 1);
        
        // Easing function for smooth animation
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        setAnimatedValue(easeOutCubic * progress);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [isVisible, progress]);

  const getStatusColor = () => {
    if (progress >= 80) return "text-red-600";
    if (progress >= 60) return "text-orange-600";
    if (progress >= 40) return "text-yellow-600";
    return "text-green-600";
  };

  const getStatusText = () => {
    if (progress >= 80) return "Critical";
    if (progress >= 60) return "High";
    if (progress >= 40) return "Medium";
    return "Low";
  };

  const getThresholdStatus = () => {
    if (!threshold) return null;
    if (current > threshold) return { status: "Exceeded", color: "text-red-600" };
    if (current > threshold * 0.8) return { status: "Warning", color: "text-yellow-600" };
    return { status: "Compliant", color: "text-green-600" };
  };

  const thresholdStatus = getThresholdStatus();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        
        <div className="relative inline-block mb-4">
          <svg
            height={radius * 2}
            width={radius * 2}
            className="transform -rotate-90"
          >
            {/* Background circle */}
            <circle
              stroke="#e5e7eb"
              fill="transparent"
              strokeWidth={strokeWidth}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
            
            {/* Progress circle */}
            <motion.circle
              stroke={colors.primary}
              fill="transparent"
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: isVisible ? strokeDashoffset : circumference }}
              transition={{ duration: 1.5, delay, ease: "easeOut" }}
              style={{
                filter: "drop-shadow(0 0 6px rgba(0,0,0,0.1))"
              }}
            />
          </svg>
          
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: delay + 0.5 }}
              className="text-center"
            >
              <div className="text-2xl font-bold text-gray-900">
                {current.toFixed(1)}
                <span className="text-sm text-gray-500 ml-1">{unit}</span>
              </div>
              <div className={`text-xs font-medium ${getStatusColor()}`}>
                {getStatusText()}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Additional metrics */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Baseline:</span>
            <span className="font-medium text-gray-700">{baseline}{unit}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Target:</span>
            <span className="font-medium text-gray-700">{target}{unit}</span>
          </div>
          {threshold && (
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Threshold:</span>
              <span className="font-medium text-gray-700">{threshold}{unit}</span>
            </div>
          )}
          <div className="flex justify-between items-center">
            <span className="text-gray-500">Progress:</span>
            <span className="font-medium text-gray-700">{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Threshold Status */}
        {thresholdStatus && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: delay + 0.6 }}
            className="mt-3 p-2 rounded-lg border border-gray-200 bg-gray-50"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-600">Threshold Status:</span>
              <span className={`text-xs font-medium ${thresholdStatus.color}`}>
                {thresholdStatus.status}
              </span>
            </div>
            {thresholdStatus.status === "Exceeded" && threshold && (
              <div className="text-xs text-red-600 mt-1">
                {(current - threshold).toFixed(2)} {unit} above limit
              </div>
            )}
          </motion.div>
        )}

        {/* Progress bar */}
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className={`h-2 rounded-full bg-gradient-to-r ${colors.gradient}`}
              initial={{ width: 0 }}
              animate={{ width: isVisible ? `${progress}%` : "0%" }}
              transition={{ duration: 1.5, delay, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

