"use client";

import { motion } from "framer-motion";
import { Poppins } from "next/font/google";
import MethodologySection from "./components/MethodologySection";
import StandardsSection from "./components/StandardsSection";
import ImpactAssessment from "./components/ImpactAssessment";
import ReportHeader from "./components/ReportHeader";
import DataSources from "./components/DataSources";
import HotspotAnalysis from "./components/HotspotAnalysis";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export default function LCAReport() {
  const lcaSteps = [
    {
      id: "goal-scope",
      title: "Goal & Scope Definition",
      description: "Define purpose and set system boundaries for the LCA study",
      details: [
        "Define purpose (compare processes, improve efficiency, support ESG reporting)",
        "Set system boundaries (cradle-to-gate, gate-to-gate, or cradle-to-grave)",
        "Establish functional unit and reference flows",
        "Define data quality requirements and assumptions"
      ],
      icon: "🎯"
    },
    {
      id: "lci",
      title: "Life Cycle Inventory (LCI)",
      description: "Collect comprehensive data on inputs and outputs",
      details: [
        "Collect data: inputs (raw materials, energy, water) and outputs (emissions, waste, products)",
        "Sources: IoT sensors, ERP systems, Ecoinvent database, GaBi, OpenLCA",
        "Data validation and quality assessment",
        "Inventory compilation and documentation"
      ],
      icon: "📊"
    },
    {
      id: "lcia",
      title: "Life Cycle Impact Assessment (LCIA)",
      description: "Translate inventory data into environmental impacts",
      details: [
        "Global Warming Potential (CO₂e)",
        "Acidification and eutrophication",
        "Water depletion and land use",
        "Human toxicity and ecosystem impacts"
      ],
      icon: "🌍"
    },
    {
      id: "interpretation",
      title: "Interpretation",
      description: "Analyze results and provide actionable insights",
      details: [
        "Identify hotspots (biggest impact stages)",
        "Suggest alternatives (renewables, recycling, process optimization)",
        "Uncertainty analysis and sensitivity assessment",
        "Conclusions and recommendations"
      ],
      icon: "💡"
    }
  ];

  const standards = [
    {
      name: "ISO 14040:2006",
      description: "Principles and framework of LCA",
      category: "Framework",
      color: "blue"
    },
    {
      name: "ISO 14044:2006",
      description: "Requirements and guidelines (goal definition, scope, inventory, impact assessment, interpretation)",
      category: "Guidelines",
      color: "green"
    },
    {
      name: "ISO 14067",
      description: "Carbon footprint of products",
      category: "Carbon Footprint",
      color: "red"
    },
    {
      name: "ILCD Handbook",
      description: "International Reference Life Cycle Data System guidance",
      category: "Data System",
      color: "purple"
    },
    {
      name: "Product Environmental Footprint (PEF)",
      description: "Standardized rules for companies to report environmental performance",
      category: "Reporting",
      color: "orange"
    },
    {
      name: "GHG Protocol",
      description: "Widely used for carbon accounting and Scope 1, 2, 3 emissions",
      category: "Carbon Accounting",
      color: "yellow"
    }
  ];

  const impactCategories = [
    {
      name: "Global Warming Potential",
      unit: "kg CO₂e",
      value: 2.8,
      baseline: 0,
      target: 1.2,
      threshold: 2.0,
      regulation: "EPA Clean Air Act",
      description: "Greenhouse gas emissions contributing to climate change"
    },
    {
      name: "Acidification",
      unit: "kg SO₂e",
      value: 0.15,
      baseline: 0,
      target: 0.08,
      threshold: 0.10,
      regulation: "EPA NAAQS",
      description: "Emissions causing acid rain and soil acidification"
    },
    {
      name: "Eutrophication",
      unit: "kg PO₄e",
      value: 0.08,
      baseline: 0,
      target: 0.04,
      threshold: 0.06,
      regulation: "EPA NAAQS",
      description: "Nutrient enrichment causing water quality issues"
    },
    {
      name: "Water Depletion",
      unit: "m³",
      value: 45,
      baseline: 0,
      target: 25,
      threshold: 35,
      regulation: "EPA Clean Water Act",
      description: "Freshwater consumption and depletion"
    },
    {
      name: "Land Use",
      unit: "m²·year",
      value: 12,
      baseline: 0,
      target: 8,
      threshold: 10,
      regulation: "EPA RCRA",
      description: "Land occupation and transformation impacts"
    },
    {
      name: "Human Toxicity",
      unit: "kg 1,4-DBe",
      value: 0.25,
      baseline: 0,
      target: 0.15,
      threshold: 0.20,
      regulation: "EPA CERCLA",
      description: "Potential human health impacts from toxic substances"
    }
  ];

  const hotspots = [
    {
      stage: "Raw Material Extraction",
      impact: 35,
      description: "Mining and processing of primary materials",
      recommendations: ["Use recycled materials", "Source from sustainable suppliers", "Optimize material efficiency"]
    },
    {
      stage: "Manufacturing Process",
      impact: 28,
      description: "Energy-intensive smelting and refining operations",
      recommendations: ["Improve energy efficiency", "Use renewable energy", "Optimize process parameters"]
    },
    {
      stage: "Transportation",
      impact: 18,
      description: "Logistics and distribution activities",
      recommendations: ["Optimize transport routes", "Use low-emission vehicles", "Consolidate shipments"]
    },
    {
      stage: "Use Phase",
      impact: 12,
      description: "Product usage and maintenance",
      recommendations: ["Improve product durability", "Optimize energy consumption", "Provide maintenance guidance"]
    },
    {
      stage: "End-of-Life",
      impact: 7,
      description: "Disposal, recycling, and waste management",
      recommendations: ["Design for recyclability", "Implement take-back programs", "Use biodegradable materials"]
    }
  ];

  return (
    <div className={`${poppins.className} min-h-screen w-full bg-gray-50 text-gray-900`}>
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Report Header */}
        <ReportHeader />

        {/* Executive Summary */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Executive Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-red-50 rounded-xl border border-red-200">
                <div className="text-3xl font-bold text-red-600 mb-2">2.8 tCO₂e/t</div>
                <div className="text-sm text-red-700 font-medium">Current Carbon Footprint</div>
              </div>
              <div className="text-center p-6 bg-yellow-50 rounded-xl border border-yellow-200">
                <div className="text-3xl font-bold text-yellow-600 mb-2">1.2 tCO₂e/t</div>
                <div className="text-sm text-yellow-700 font-medium">Target Carbon Footprint</div>
              </div>
              <div className="text-center p-6 bg-green-50 rounded-xl border border-green-200">
                <div className="text-3xl font-bold text-green-600 mb-2">57%</div>
                <div className="text-sm text-green-700 font-medium">Reduction Potential</div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* LCA Methodology Steps */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            LCA Methodology Framework
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lcaSteps.map((step, index) => (
              <MethodologySection
                key={step.id}
                step={step}
                index={index}
                delay={0.3 + index * 0.1}
              />
            ))}
          </div>
        </motion.section>

        {/* International Standards */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mb-12"
        >
          <StandardsSection standards={standards} />
        </motion.section>

        {/* Impact Assessment */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mb-12"
        >
          <ImpactAssessment impactCategories={impactCategories} />
        </motion.section>

        {/* Hotspot Analysis */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mb-12"
        >
          <HotspotAnalysis hotspots={hotspots} />
        </motion.section>

        {/* Data Sources */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mb-12"
        >
          <DataSources />
        </motion.section>

        {/* Recommendations */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mb-12"
        >
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Recommendations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Short-term (0-6 months)</h3>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li>• Implement energy efficiency measures</li>
                  <li>• Optimize production scheduling</li>
                  <li>• Switch to renewable energy sources</li>
                </ul>
              </div>
              <div className="p-6 bg-green-50 rounded-xl border border-green-200">
                <h3 className="text-lg font-semibold text-green-900 mb-3">Medium-term (6-18 months)</h3>
                <ul className="space-y-2 text-sm text-green-800">
                  <li>• Process optimization and automation</li>
                  <li>• Supply chain optimization</li>
                  <li>• Waste reduction initiatives</li>
                </ul>
              </div>
              <div className="p-6 bg-purple-50 rounded-xl border border-purple-200">
                <h3 className="text-lg font-semibold text-purple-900 mb-3">Long-term (18+ months)</h3>
                <ul className="space-y-2 text-sm text-purple-800">
                  <li>• Circular economy implementation</li>
                  <li>• Advanced material technologies</li>
                  <li>• Carbon capture and storage</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
