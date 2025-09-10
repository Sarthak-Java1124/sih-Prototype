"use client";

import { motion } from "framer-motion";

export default function DataSources() {
  const dataSources = [
    {
      name: "IoT Sensors",
      description: "Real-time monitoring of energy consumption, emissions, and process parameters",
      category: "Primary Data",
      reliability: "High",
      coverage: "Manufacturing processes",
      icon: "📡"
    },
    {
      name: "ERP Systems",
      description: "Enterprise resource planning data for material flows and resource consumption",
      category: "Primary Data",
      reliability: "High",
      coverage: "Material and energy flows",
      icon: "💼"
    },
    {
      name: "Ecoinvent Database",
      description: "Comprehensive life cycle inventory database for background processes",
      category: "Secondary Data",
      reliability: "High",
      coverage: "Background processes",
      icon: "🌍"
    },
    {
      name: "GaBi Database",
      description: "Professional LCA database with detailed process data and impact factors",
      category: "Secondary Data",
      reliability: "High",
      coverage: "Process modeling",
      icon: "📊"
    },
    {
      name: "OpenLCA",
      description: "Open-source LCA software with integrated databases and calculation methods",
      category: "Software Tool",
      reliability: "Medium",
      coverage: "LCA calculations",
      icon: "🔧"
    },
    {
      name: "Supplier Data",
      description: "Environmental data provided by suppliers and partners",
      category: "Primary Data",
      reliability: "Medium",
      coverage: "Supply chain",
      icon: "🤝"
    }
  ];

  const getReliabilityColor = (reliability: string) => {
    switch (reliability) {
      case "High":
        return "text-green-600 bg-green-100";
      case "Medium":
        return "text-yellow-600 bg-yellow-100";
      case "Low":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Primary Data":
        return "text-blue-600 bg-blue-100";
      case "Secondary Data":
        return "text-purple-600 bg-purple-100";
      case "Software Tool":
        return "text-orange-600 bg-orange-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-gray-900 mb-8 text-center"
      >
        Data Sources & Quality Assessment
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dataSources.map((source, index) => (
          <motion.div
            key={source.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-gray-50 rounded-xl border border-gray-200 p-6 shadow-md hover:shadow-lg transition-all duration-300"
          >
            {/* Header */}
            <div className="flex items-center mb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                className="text-2xl mr-3"
              >
                {source.icon}
              </motion.div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {source.name}
                </h3>
                <div className="flex space-x-2 mt-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(source.category)}`}>
                    {source.category}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getReliabilityColor(source.reliability)}`}>
                    {source.reliability} Reliability
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
              className="text-sm text-gray-700 leading-relaxed mb-4"
            >
              {source.description}
            </motion.p>

            {/* Coverage */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 + 0.4 }}
              className="mb-4"
            >
              <div className="text-xs font-medium text-gray-500 mb-1">Coverage</div>
              <div className="text-sm text-gray-700">{source.coverage}</div>
            </motion.div>

            {/* Quality Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 + 0.5 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Data Quality</span>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <div
                      key={star}
                      className={`w-2 h-2 rounded-full ${
                        star <= (source.reliability === "High" ? 5 : source.reliability === "Medium" ? 3 : 2)
                          ? "bg-yellow-400"
                          : "bg-gray-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Completeness</span>
                <span className="font-medium text-gray-700">
                  {source.reliability === "High" ? "90-100%" : source.reliability === "Medium" ? "70-89%" : "50-69%"}
                </span>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Data Quality Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 bg-gray-50 rounded-xl p-6 border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Quality Summary</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-6">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Primary Data Sources</span>
            <span className="font-medium text-blue-600">3</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Secondary Data Sources</span>
            <span className="font-medium text-purple-600">2</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">High Reliability</span>
            <span className="font-medium text-green-600">4</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Overall Quality</span>
            <span className="font-medium text-green-600">High</span>
          </div>
        </div>

        {/* Quality Assurance */}
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">Quality Assurance Measures</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Data validation and cross-referencing with multiple sources</li>
            <li>• Uncertainty analysis and sensitivity testing</li>
            <li>• Peer review and expert validation</li>
            <li>• Compliance with ISO 14040/14044 data quality requirements</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
