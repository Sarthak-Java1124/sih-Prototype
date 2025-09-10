"use client";

import { motion } from "framer-motion";

interface DataItem {
  label: string;
  value: string;
}

interface DataCardProps {
  title: string;
  data: DataItem[];
  type: "current" | "recommendations";
  delay?: number;
}

export default function DataCard({ title, data, type, delay = 0 }: DataCardProps) {
  const getCardStyles = () => {
    switch (type) {
      case "current":
        return {
          borderColor: "border-red-200",
          bgColor: "bg-red-50",
          headerColor: "bg-red-100",
          textColor: "text-red-900",
          accentColor: "text-red-600"
        };
      case "recommendations":
        return {
          borderColor: "border-green-200",
          bgColor: "bg-green-50",
          headerColor: "bg-green-100",
          textColor: "text-green-900",
          accentColor: "text-green-600"
        };
      default:
        return {
          borderColor: "border-gray-200",
          bgColor: "bg-gray-50",
          headerColor: "bg-gray-100",
          textColor: "text-gray-900",
          accentColor: "text-gray-600"
        };
    }
  };

  const styles = getCardStyles();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={`rounded-2xl border-2 ${styles.borderColor} ${styles.bgColor} shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden`}
    >
      {/* Header */}
      <div className={`${styles.headerColor} px-6 py-4 border-b ${styles.borderColor}`}>
        <h3 className={`text-xl font-semibold ${styles.textColor}`}>
          {title}
        </h3>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="space-y-4">
          {data.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.4, 
                delay: delay + (index * 0.1),
                ease: "easeOut"
              }}
              className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex flex-col space-y-2">
                <div className={`text-xs font-medium uppercase tracking-wide ${styles.accentColor}`}>
                  {item.label}
                </div>
                <div className={`text-sm font-medium ${styles.textColor} leading-relaxed`}>
                  {item.value}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.5 }}
          className="mt-6"
        >
          <button
            className={`w-full py-3 px-4 rounded-lg font-medium text-sm transition-all duration-200 ${
              type === "current"
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-green-600 hover:bg-green-700 text-white"
            } shadow-md hover:shadow-lg transform hover:-translate-y-0.5`}
          >
            {type === "current" ? "Analyze Impact" : "View Recommendations"}
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}

