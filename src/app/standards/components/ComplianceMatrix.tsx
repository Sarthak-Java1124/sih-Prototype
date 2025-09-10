"use client";

import { motion } from "framer-motion";

interface ComplianceMatrixProps {
  matrix: Array<{
    standard: string;
    framework: string;
    implementation: string;
    carbonFootprint: string;
    dataQuality: string;
    reporting: string;
  }>;
}

export default function ComplianceMatrix({ matrix }: ComplianceMatrixProps) {
  const getComplianceColor = (status: string) => {
    switch (status) {
      case "Required":
        return "bg-black text-white";
      case "Recommended":
        return "bg-white text-black border-2 border-black";
      case "Not Applicable":
        return "bg-gray-100 text-gray-600";
      default:
        return "bg-gray-100 text-black";
    }
  };

  const categories = [
    { key: "framework", label: "Framework" },
    { key: "implementation", label: "Implementation" },
    { key: "carbonFootprint", label: "Carbon Footprint" },
    { key: "dataQuality", label: "Data Quality" },
    { key: "reporting", label: "Reporting" }
  ];

  return (
    <div className="bg-white border-2 border-black p-8 shadow-lg">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-black mb-8 text-center"
      >
        Standards Compliance Matrix
      </motion.h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border-2 border-black">
          {/* Header */}
          <thead>
            <motion.tr
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-black text-white"
            >
              <th className="border-2 border-white p-4 text-left font-semibold">
                Standard
              </th>
              {categories.map((category, index) => (
                <motion.th
                  key={category.key}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="border-2 border-white p-4 text-center font-semibold"
                >
                  {category.label}
                </motion.th>
              ))}
            </motion.tr>
          </thead>

          {/* Body */}
          <tbody>
            {matrix.map((row, rowIndex) => (
              <motion.tr
                key={row.standard}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + rowIndex * 0.1 }}
                className="hover:bg-gray-50 transition-colors duration-200"
              >
                <td className="border-2 border-black p-4 font-medium text-black">
                  {row.standard}
                </td>
                {categories.map((category, colIndex) => (
                  <motion.td
                    key={category.key}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 + rowIndex * 0.1 + colIndex * 0.05 }}
                    className="border-2 border-black p-4 text-center"
                  >
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getComplianceColor(row[category.key as keyof typeof row])}`}>
                      {row[category.key as keyof typeof row]}
                    </span>
                  </motion.td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 border-2 border-black p-6"
      >
        <h3 className="text-lg font-semibold text-black mb-4">Compliance Legend</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-black text-white">
              Required
            </span>
            <span className="text-black">Mandatory compliance for LCA studies</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white text-black border-2 border-black">
              Recommended
            </span>
            <span className="text-black">Best practice for enhanced credibility</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
              Not Applicable
            </span>
            <span className="text-black">Not relevant to this standard</span>
          </div>
        </div>
      </motion.div>

      {/* Summary Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm"
      >
        <div className="border-2 border-black p-4 text-center">
          <div className="text-2xl font-bold text-black mb-1">12</div>
          <div className="text-black">Required Compliance</div>
        </div>
        <div className="border-2 border-black p-4 text-center">
          <div className="text-2xl font-bold text-black mb-1">8</div>
          <div className="text-black">Recommended Standards</div>
        </div>
        <div className="border-2 border-black p-4 text-center">
          <div className="text-2xl font-bold text-black mb-1">6</div>
          <div className="text-black">Total Standards</div>
        </div>
      </motion.div>
    </div>
  );
}
