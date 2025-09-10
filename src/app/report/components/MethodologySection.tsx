"use client";

import { motion } from "framer-motion";

interface LCAStep {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
}

interface MethodologySectionProps {
  step: LCAStep;
  index: number;
  delay: number;
}

export default function MethodologySection({ step, index, delay }: MethodologySectionProps) {
  const getStepColor = (index: number) => {
    const colors = [
      { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-900", accent: "text-blue-600" },
      { bg: "bg-green-50", border: "border-green-200", text: "text-green-900", accent: "text-green-600" },
      { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-900", accent: "text-purple-600" },
      { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-900", accent: "text-orange-600" }
    ];
    return colors[index % colors.length];
  };

  const colors = getStepColor(index);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={`rounded-2xl border-2 ${colors.border} ${colors.bg} p-6 shadow-lg hover:shadow-xl transition-all duration-300`}
    >
      {/* Header */}
      <div className="flex items-center mb-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4, delay: delay + 0.2, ease: "easeOut" }}
          className="text-3xl mr-4"
        >
          {step.icon}
        </motion.div>
        <div>
          <h3 className={`text-xl font-bold ${colors.text}`}>
            {step.title}
          </h3>
          <div className="text-sm text-gray-600">
            Step {index + 1} of 4
          </div>
        </div>
      </div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: delay + 0.3 }}
        className={`text-sm ${colors.text} mb-4 leading-relaxed`}
      >
        {step.description}
      </motion.p>

      {/* Details List */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: delay + 0.4 }}
        className="space-y-2"
      >
        {step.details.map((detail, detailIndex) => (
          <motion.div
            key={detailIndex}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ 
              duration: 0.3, 
              delay: delay + 0.5 + (detailIndex * 0.1),
              ease: "easeOut"
            }}
            className="flex items-start space-x-3"
          >
            <div className={`w-2 h-2 rounded-full ${colors.accent.replace('text-', 'bg-')} mt-2 flex-shrink-0`} />
            <span className={`text-sm ${colors.text} leading-relaxed`}>
              {detail}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: delay + 0.6 }}
        className="mt-6"
      >
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-medium ${colors.accent}`}>
            Progress
          </span>
          <span className={`text-xs font-medium ${colors.accent}`}>
            {((index + 1) / 4) * 100}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className={`h-2 rounded-full ${colors.accent.replace('text-', 'bg-')}`}
            initial={{ width: 0 }}
            animate={{ width: `${((index + 1) / 4) * 100}%` }}
            transition={{ duration: 1, delay: delay + 0.7, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
