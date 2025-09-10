"use client";

import { motion } from "framer-motion";
import { Poppins } from "next/font/google";
import StandardCard from "./components/StandardCard";
import StandardsHeader from "./components/StandardsHeader";
import ComplianceMatrix from "./components/ComplianceMatrix";
import StandardsTimeline from "./components/StandardsTimeline";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export default function StandardsPage() {
  const standards = [
    {
      id: "iso-14040",
      name: "ISO 14040:2006",
      title: "Environmental management — Life cycle assessment — Principles and framework",
      description: "Establishes the general principles, framework, and requirements for conducting and reporting life cycle assessment studies. This standard provides the foundation for all LCA studies and defines the four main phases of LCA.",
      category: "Framework Standard",
      status: "Active",
      year: "2006",
      scope: "General principles and framework for LCA",
      keyRequirements: [
        "Define goal and scope of the LCA study",
        "Establish system boundaries and functional unit",
        "Ensure data quality and representativeness",
        "Document all assumptions and limitations",
        "Provide transparent reporting of results"
      ],
      applicability: "All LCA studies and environmental assessments",
      complianceLevel: "Mandatory"
    },
    {
      id: "iso-14044",
      name: "ISO 14044:2006",
      title: "Environmental management — Life cycle assessment — Requirements and guidelines",
      description: "Provides detailed requirements and guidelines for conducting life cycle assessment studies. This standard specifies the requirements for each phase of LCA and provides guidance on interpretation and reporting.",
      category: "Implementation Standard",
      status: "Active",
      year: "2006",
      scope: "Detailed requirements and guidelines for LCA implementation",
      keyRequirements: [
        "Conduct comprehensive life cycle inventory analysis",
        "Perform impact assessment using recognized methods",
        "Ensure data quality and completeness",
        "Conduct sensitivity and uncertainty analysis",
        "Provide critical review of results"
      ],
      applicability: "Detailed LCA studies and environmental product declarations",
      complianceLevel: "Mandatory"
    },
    {
      id: "iso-14067",
      name: "ISO 14067:2018",
      title: "Greenhouse gases — Carbon footprint of products — Requirements and guidelines for quantification",
      description: "Specifies principles, requirements, and guidelines for the quantification and communication of the carbon footprint of products. This standard focuses specifically on greenhouse gas emissions and their climate change impacts.",
      category: "Carbon Footprint Standard",
      status: "Active",
      year: "2018",
      scope: "Carbon footprint quantification and communication",
      keyRequirements: [
        "Quantify greenhouse gas emissions throughout product life cycle",
        "Include all relevant emission sources and sinks",
        "Use consistent calculation methods and emission factors",
        "Provide transparent documentation of calculations",
        "Communicate results in standardized format"
      ],
      applicability: "Product carbon footprint studies and climate change assessments",
      complianceLevel: "Recommended"
    },
    {
      id: "ilcd-handbook",
      name: "ILCD Handbook",
      title: "International Reference Life Cycle Data System Handbook",
      description: "Provides comprehensive guidance for the International Reference Life Cycle Data System (ILCD). This handbook establishes data quality requirements, nomenclature, and methodological guidance for LCA databases and studies.",
      category: "Data System Standard",
      status: "Active",
      year: "2010",
      scope: "Data quality and methodological guidance for LCA databases",
      keyRequirements: [
        "Ensure data quality and representativeness",
        "Use consistent nomenclature and classification",
        "Document data sources and quality indicators",
        "Apply appropriate allocation methods",
        "Maintain data transparency and traceability"
      ],
      applicability: "LCA databases, software tools, and data providers",
      complianceLevel: "Recommended"
    },
    {
      id: "pef",
      name: "Product Environmental Footprint (PEF)",
      title: "Product Environmental Footprint Category Rules",
      description: "European Commission's standardized methodology for measuring and communicating the environmental performance of products. PEF provides specific rules for different product categories and ensures comparability across similar products.",
      category: "Environmental Footprint Standard",
      status: "Active",
      year: "2013",
      scope: "Standardized environmental footprint assessment for products",
      keyRequirements: [
        "Apply product-specific category rules",
        "Use standardized impact assessment methods",
               "Include all relevant environmental impacts",
        "Ensure comparability within product categories",
        "Provide third-party verification of results"
      ],
      applicability: "Product environmental declarations and eco-labeling",
      complianceLevel: "Recommended"
    },
    {
      id: "ghg-protocol",
      name: "GHG Protocol",
      title: "Greenhouse Gas Protocol Corporate Accounting and Reporting Standard",
      description: "The most widely used international accounting tool for government and business leaders to understand, quantify, and manage greenhouse gas emissions. Provides standards for corporate and product-level GHG accounting.",
      category: "Carbon Accounting Standard",
      status: "Active",
      year: "2004",
      scope: "Corporate and product-level greenhouse gas accounting",
      keyRequirements: [
        "Account for Scope 1, 2, and 3 emissions",
        "Use consistent calculation methodologies",
        "Ensure data quality and completeness",
        "Provide transparent reporting and disclosure",
        "Implement third-party verification"
      ],
      applicability: "Corporate carbon accounting and product carbon footprints",
      complianceLevel: "Recommended"
    }
  ];

  const complianceMatrix = [
    {
      standard: "ISO 14040:2006",
      framework: "Required",
      implementation: "Required",
      carbonFootprint: "Not Applicable",
      dataQuality: "Required",
      reporting: "Required"
    },
    {
      standard: "ISO 14044:2006",
      framework: "Required",
      implementation: "Required",
      carbonFootprint: "Not Applicable",
      dataQuality: "Required",
      reporting: "Required"
    },
    {
      standard: "ISO 14067:2018",
      framework: "Required",
      implementation: "Required",
      carbonFootprint: "Required",
      dataQuality: "Required",
      reporting: "Required"
    },
    {
      standard: "ILCD Handbook",
      framework: "Recommended",
      implementation: "Recommended",
      carbonFootprint: "Not Applicable",
      dataQuality: "Required",
      reporting: "Recommended"
    },
    {
      standard: "PEF",
      framework: "Required",
      implementation: "Required",
      carbonFootprint: "Required",
      dataQuality: "Required",
      reporting: "Required"
    },
    {
      standard: "GHG Protocol",
      framework: "Recommended",
      implementation: "Recommended",
      carbonFootprint: "Required",
      dataQuality: "Required",
      reporting: "Required"
    }
  ];

  const timeline = [
    {
      year: "2004",
      event: "GHG Protocol Corporate Standard",
      description: "First comprehensive corporate GHG accounting standard",
      type: "milestone"
    },
    {
      year: "2006",
      event: "ISO 14040 & 14044",
      description: "International LCA standards established",
      type: "milestone"
    },
    {
      year: "2010",
      event: "ILCD Handbook",
      description: "Data quality and methodological guidance",
      type: "guidance"
    },
    {
      year: "2013",
      event: "Product Environmental Footprint",
      description: "EU standardized environmental footprint methodology",
      type: "regulation"
    },
    {
      year: "2018",
      event: "ISO 14067",
      description: "Product carbon footprint standard",
      type: "standard"
    }
  ];

  // Emission thresholds and regulatory limits
  const emissionThresholds = [
    {
      pollutant: "CO₂",
      currentValue: 2.8,
      unit: "tCO₂e/t",
      threshold: 2.0,
      regulation: "EPA Clean Air Act",
      standard: "ISO 14067:2018",
      status: "Exceeded",
      severity: "High"
    },
    {
      pollutant: "SO₂",
      currentValue: 0.15,
      unit: "kg/t",
      threshold: 0.10,
      regulation: "EPA NAAQS",
      standard: "ISO 14044:2006",
      status: "Exceeded",
      severity: "Medium"
    },
    {
      pollutant: "NOₓ",
      currentValue: 0.08,
      unit: "kg/t",
      threshold: 0.12,
      regulation: "EPA NAAQS",
      standard: "ISO 14044:2006",
      status: "Compliant",
      severity: "Low"
    },
    {
      pollutant: "PM2.5",
      currentValue: 0.05,
      unit: "kg/t",
      threshold: 0.08,
      regulation: "EPA NAAQS",
      standard: "ISO 14044:2006",
      status: "Compliant",
      severity: "Low"
    },
    {
      pollutant: "VOCs",
      currentValue: 0.12,
      unit: "kg/t",
      threshold: 0.15,
      regulation: "EPA Clean Air Act",
      standard: "ISO 14040:2006",
      status: "Compliant",
      severity: "Low"
    },
    {
      pollutant: "Heavy Metals",
      currentValue: 0.03,
      unit: "kg/t",
      threshold: 0.05,
      regulation: "EPA RCRA",
      standard: "ILCD Handbook",
      status: "Compliant",
      severity: "Low"
    }
  ];

  return (
    <div className={`${poppins.className} min-h-screen w-full bg-white text-black`}>
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <StandardsHeader />

        {/* Standards Overview */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="bg-white border-2 border-black p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-black mb-6 text-center">
              International Standards & Guidelines Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="border-2 border-black p-6">
                <div className="text-3xl font-bold text-black mb-2">6</div>
                <div className="text-sm text-black font-medium">Active Standards</div>
              </div>
              <div className="border-2 border-black p-6">
                <div className="text-3xl font-bold text-black mb-2">2</div>
                <div className="text-sm text-black font-medium">Mandatory Compliance</div>
              </div>
              <div className="border-2 border-black p-6">
                <div className="text-3xl font-bold text-black mb-2">4</div>
                <div className="text-sm text-black font-medium">Recommended Standards</div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Standards Cards */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-black mb-8 text-center">
            Detailed Standards Information
          </h2>
          <div className="space-y-8">
            {standards.map((standard, index) => (
              <StandardCard
                key={standard.id}
                standard={standard}
                index={index}
                delay={0.3 + index * 0.1}
              />
            ))}
          </div>
        </motion.section>

        {/* Compliance Matrix */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mb-12"
        >
          <ComplianceMatrix matrix={complianceMatrix} />
        </motion.section>

        {/* Standards Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mb-12"
        >
          <StandardsTimeline timeline={timeline} />
        </motion.section>

        {/* Emission Thresholds Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mb-12"
        >
          <div className="bg-white border-2 border-black p-8 shadow-lg">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold text-black mb-8 text-center"
            >
              Emission Thresholds & Regulatory Limits
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {emissionThresholds.map((threshold, index) => {
                const getStatusColor = (status: string) => {
                  switch (status) {
                    case "Exceeded":
                      return "bg-red-50 border-red-200 text-red-900";
                    case "Compliant":
                      return "bg-green-50 border-green-200 text-green-900";
                    default:
                      return "bg-gray-50 border-gray-200 text-gray-900";
                  }
                };

                const getSeverityColor = (severity: string) => {
                  switch (severity) {
                    case "High":
                      return "bg-red-100 text-red-800";
                    case "Medium":
                      return "bg-orange-100 text-orange-800";
                    case "Low":
                      return "bg-green-100 text-green-800";
                    default:
                      return "bg-gray-100 text-gray-800";
                  }
                };

                return (
                  <motion.div
                    key={threshold.pollutant}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`rounded-xl border-2 ${getStatusColor(threshold.status)} p-6 shadow-md hover:shadow-lg transition-all duration-300`}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-black mb-1">
                          {threshold.pollutant}
                        </h3>
                        <div className="text-sm text-gray-600">
                          {threshold.regulation}
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(threshold.severity)}`}>
                        {threshold.severity}
                      </span>
                    </div>

                    {/* Values */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Current</span>
                        <span className="text-sm text-gray-600">Threshold</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-black">
                          {threshold.currentValue} {threshold.unit}
                        </div>
                        <div className="text-lg font-medium text-black">
                          {threshold.threshold} {threshold.unit}
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-gray-600">
                          vs Threshold
                        </span>
                        <span className="text-xs font-medium text-gray-600">
                          {Math.round((threshold.currentValue / threshold.threshold) * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          className={`h-2 rounded-full ${
                            threshold.status === "Exceeded" ? "bg-red-500" : "bg-green-500"
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min((threshold.currentValue / threshold.threshold) * 100, 100)}%` }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                        />
                      </div>
                    </div>

                    {/* Standard Reference */}
                    <div className="mb-4">
                      <div className="text-xs font-medium text-gray-600 mb-1">
                        Applicable Standard
                      </div>
                      <div className="text-sm text-black font-medium">
                        {threshold.standard}
                      </div>
                    </div>

                    {/* Status */}
                    <div className="flex items-center justify-between pt-3 border-t-2 border-gray-200">
                      <span className="text-sm font-medium text-gray-600">
                        Status: {threshold.status}
                      </span>
                      {threshold.status === "Exceeded" && (
                        <span className="text-sm font-medium text-red-600">
                          {(threshold.currentValue - threshold.threshold).toFixed(2)} {threshold.unit} above
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 border-2 border-black p-6"
            >
              <h3 className="text-lg font-semibold text-black mb-4">Threshold Compliance Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Pollutants</span>
                  <span className="font-medium text-black">{emissionThresholds.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Exceeded Thresholds</span>
                  <span className="font-medium text-red-600">
                    {emissionThresholds.filter(t => t.status === "Exceeded").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Compliant</span>
                  <span className="font-medium text-green-600">
                    {emissionThresholds.filter(t => t.status === "Compliant").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Compliance Rate</span>
                  <span className="font-medium text-black">
                    {Math.round((emissionThresholds.filter(t => t.status === "Compliant").length / emissionThresholds.length) * 100)}%
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Implementation Guidelines */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mb-12"
        >
          <div className="bg-white border-2 border-black p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-black mb-6 text-center">
              Implementation Guidelines
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border-2 border-black p-6">
                <h3 className="text-xl font-bold text-black mb-4">Mandatory Standards</h3>
                <ul className="space-y-3 text-sm text-black">
                  <li className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0" />
                    <span>ISO 14040:2006 - Required for all LCA studies</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0" />
                    <span>ISO 14044:2006 - Required for detailed LCA implementation</span>
                  </li>
                </ul>
              </div>
              <div className="border-2 border-black p-6">
                <h3 className="text-xl font-bold text-black mb-4">Recommended Standards</h3>
                <ul className="space-y-3 text-sm text-black">
                  <li className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0" />
                    <span>ISO 14067:2018 - For carbon footprint studies</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0" />
                    <span>ILCD Handbook - For data quality assurance</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0" />
                    <span>PEF - For EU environmental declarations</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0" />
                    <span>GHG Protocol - For corporate carbon accounting</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
