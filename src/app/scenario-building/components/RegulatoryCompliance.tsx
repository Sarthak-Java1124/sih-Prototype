"use client";

import { motion } from "framer-motion";

interface RegulatoryGuideline {
  agency: string;
  regulations: string[];
  complianceStatus: "Compliant" | "Partial" | "Non-Compliant" | "Certified";
  lastInspection: string;
  nextInspection: string;
}

interface RegulatoryComplianceProps {
  guidelines: RegulatoryGuideline[];
}

export default function RegulatoryCompliance({ guidelines }: RegulatoryComplianceProps) {
  const getComplianceColor = (status: string) => {
    switch (status) {
      case "Certified":
        return {
          bg: "bg-green-50",
          border: "border-green-200",
          text: "text-green-900",
          accent: "text-green-600",
          badge: "bg-green-100 text-green-800",
          icon: "✅"
        };
      case "Compliant":
        return {
          bg: "bg-blue-50",
          border: "border-blue-200",
          text: "text-blue-900",
          accent: "text-blue-600",
          badge: "bg-blue-100 text-blue-800",
          icon: "✅"
        };
      case "Partial":
        return {
          bg: "bg-yellow-50",
          border: "border-yellow-200",
          text: "text-yellow-900",
          accent: "text-yellow-600",
          badge: "bg-yellow-100 text-yellow-800",
          icon: "⚠️"
        };
      case "Non-Compliant":
        return {
          bg: "bg-red-50",
          border: "border-red-200",
          text: "text-red-900",
          accent: "text-red-600",
          badge: "bg-red-100 text-red-800",
          icon: "❌"
        };
      default:
        return {
          bg: "bg-gray-50",
          border: "border-gray-200",
          text: "text-gray-900",
          accent: "text-gray-600",
          badge: "bg-gray-100 text-gray-800",
          icon: "📋"
        };
    }
  };

  const getAgencyIcon = (agency: string) => {
    if (agency.includes("EPA")) return "🏛️";
    if (agency.includes("OSHA")) return "🛡️";
    if (agency.includes("State")) return "🏛️";
    if (agency.includes("International")) return "🌍";
    return "📋";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDaysUntilInspection = (dateString: string) => {
    const today = new Date();
    const inspectionDate = new Date(dateString);
    const diffTime = inspectionDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-gray-900 mb-8 text-center"
      >
        Government Regulatory Guidelines & Compliance
      </motion.h2>

      <div className="space-y-6">
        {guidelines.map((guideline, index) => {
          const colors = getComplianceColor(guideline.complianceStatus);
          const daysUntilInspection = getDaysUntilInspection(guideline.nextInspection);
          
          return (
            <motion.div
              key={guideline.agency}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`rounded-xl border-2 ${colors.border} ${colors.bg} p-6 shadow-md hover:shadow-lg transition-all duration-300`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Agency Info */}
                <div className="lg:col-span-1">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="text-3xl">{getAgencyIcon(guideline.agency)}</div>
                      <div>
                        <h3 className={`text-xl font-bold ${colors.text}`}>
                          {guideline.agency}
                        </h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-lg">{colors.icon}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors.badge}`}>
                            {guideline.complianceStatus}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Inspection Dates */}
                    <div className="space-y-3">
                      <div className="border-2 border-gray-200 bg-white rounded-lg p-3">
                        <div className={`text-xs font-medium ${colors.accent} mb-1`}>
                          Last Inspection
                        </div>
                        <div className={`text-sm ${colors.text} font-medium`}>
                          {formatDate(guideline.lastInspection)}
                        </div>
                      </div>
                      
                      <div className="border-2 border-gray-200 bg-white rounded-lg p-3">
                        <div className={`text-xs font-medium ${colors.accent} mb-1`}>
                          Next Inspection
                        </div>
                        <div className={`text-sm ${colors.text} font-medium`}>
                          {formatDate(guideline.nextInspection)}
                        </div>
                        <div className={`text-xs ${colors.accent} mt-1`}>
                          {daysUntilInspection > 0 
                            ? `${daysUntilInspection} days remaining`
                            : daysUntilInspection === 0
                            ? "Due today"
                            : `${Math.abs(daysUntilInspection)} days overdue`
                          }
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Right Column - Regulations */}
                <div className="lg:col-span-2">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                  >
                    <h4 className={`text-lg font-semibold ${colors.text} mb-4`}>
                      Applicable Regulations
                    </h4>
                    
                    <div className="space-y-3">
                      {guideline.regulations.map((regulation, regIndex) => (
                        <motion.div
                          key={regIndex}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ 
                            duration: 0.3, 
                            delay: index * 0.1 + 0.4 + (regIndex * 0.1),
                            ease: "easeOut"
                          }}
                          className="flex items-start space-x-3 bg-white rounded-lg p-3 border border-gray-100"
                        >
                          <div className={`w-2 h-2 rounded-full ${colors.accent.replace('text-', 'bg-')} mt-2 flex-shrink-0`} />
                          <span className={`text-sm ${colors.text} leading-relaxed`}>
                            {regulation}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Compliance Actions */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 + 0.6 }}
                      className="mt-6"
                    >
                      <button
                        className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                          guideline.complianceStatus === "Non-Compliant"
                            ? "bg-red-600 hover:bg-red-700 text-white"
                            : guideline.complianceStatus === "Partial"
                            ? "bg-yellow-600 hover:bg-yellow-700 text-white"
                            : "bg-green-600 hover:bg-green-700 text-white"
                        } shadow-md hover:shadow-lg transform hover:-translate-y-0.5`}
                      >
                        {guideline.complianceStatus === "Non-Compliant" 
                          ? "View Compliance Issues"
                          : guideline.complianceStatus === "Partial"
                          ? "Review Partial Compliance"
                          : "View Compliance Details"
                        }
                      </button>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Compliance Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 bg-gray-50 rounded-xl p-6 border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Compliance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Total Agencies</span>
            <span className="font-medium text-gray-900">{guidelines.length}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Fully Compliant</span>
            <span className="font-medium text-green-600">
              {guidelines.filter(g => g.complianceStatus === "Compliant" || g.complianceStatus === "Certified").length}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Partial Compliance</span>
            <span className="font-medium text-yellow-600">
              {guidelines.filter(g => g.complianceStatus === "Partial").length}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Non-Compliant</span>
            <span className="font-medium text-red-600">
              {guidelines.filter(g => g.complianceStatus === "Non-Compliant").length}
            </span>
          </div>
        </div>
        
        {/* Upcoming Inspections */}
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">Upcoming Inspections</h4>
          <div className="space-y-2">
            {guidelines
              .filter(g => getDaysUntilInspection(g.nextInspection) <= 90)
              .sort((a, b) => getDaysUntilInspection(a.nextInspection) - getDaysUntilInspection(b.nextInspection))
              .map((guideline, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-blue-800">{guideline.agency}</span>
                  <span className="text-blue-600 font-medium">
                    {getDaysUntilInspection(guideline.nextInspection)} days
                  </span>
                </div>
              ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
