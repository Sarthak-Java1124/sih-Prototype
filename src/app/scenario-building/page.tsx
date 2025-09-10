"use client";

import { motion } from "framer-motion";
import { Poppins } from "next/font/google";
import CircularProgress from "./components/CircularProgress";
import DataCard from "./components/DataCard";
import RiskIndicator from "./components/RiskIndicator";
import EmissionThresholds from "./components/EmissionThresholds";
import RegulatoryCompliance from "./components/RegulatoryCompliance";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export default function ScenarioBuilding() {
  // Sample LCA data for visualization
  const lcaData = {
    co2Intensity: {
      current: 28,
      baseline: 0,
      target: -15,
      threshold: 25,
      unit: "%"
    },
    energyEfficiency: {
      current: 75,
      baseline: 100,
      target: 90,
      threshold: 80,
      unit: "%"
    },
    renewableEnergy: {
      current: 25,
      baseline: 0,
      target: 60,
      threshold: 30,
      unit: "%"
    },
    carbonFootprint: {
      current: 2.8,
      baseline: 0,
      target: 1.2,
      threshold: 2.0,
      unit: "tCO₂e/t"
    }
  };

  const riskLevels = [
    { name: "Smelting & Refining", level: 85, color: "red" as const, status: "High Risk" },
    { name: "Energy Consumption", level: 65, color: "orange" as const, status: "Medium Risk" },
    { name: "Grid Intensity", level: 45, color: "yellow" as const, status: "Low Risk" },
    { name: "Furnace Efficiency", level: 75, color: "orange" as const, status: "Medium Risk" }
  ];

  // Emission thresholds and government guidelines
  const emissionThresholds = [
    {
      pollutant: "CO₂",
      currentValue: 2.8,
      unit: "tCO₂e/t",
      threshold: 2.0,
      regulation: "EPA Clean Air Act",
      status: "Exceeded",
      severity: "High"
    },
    {
      pollutant: "SO₂",
      currentValue: 0.15,
      unit: "kg/t",
      threshold: 0.10,
      regulation: "EPA NAAQS",
      status: "Exceeded",
      severity: "Medium"
    },
    {
      pollutant: "NOₓ",
      currentValue: 0.08,
      unit: "kg/t",
      threshold: 0.12,
      regulation: "EPA NAAQS",
      status: "Compliant",
      severity: "Low"
    },
    {
      pollutant: "PM2.5",
      currentValue: 0.05,
      unit: "kg/t",
      threshold: 0.08,
      regulation: "EPA NAAQS",
      status: "Compliant",
      severity: "Low"
    },
    {
      pollutant: "VOCs",
      currentValue: 0.12,
      unit: "kg/t",
      threshold: 0.15,
      regulation: "EPA Clean Air Act",
      status: "Compliant",
      severity: "Low"
    },
    {
      pollutant: "Heavy Metals",
      currentValue: 0.03,
      unit: "kg/t",
      threshold: 0.05,
      regulation: "EPA RCRA",
      status: "Compliant",
      severity: "Low"
    }
  ];

  const regulatoryGuidelines = [
    {
      agency: "EPA (Environmental Protection Agency)",
      regulations: [
        "Clean Air Act - Air quality standards",
        "Clean Water Act - Water discharge limits",
        "RCRA - Hazardous waste management",
        "CERCLA - Superfund cleanup requirements"
      ],
      complianceStatus: "Partial",
      lastInspection: "2024-01-15",
      nextInspection: "2024-07-15"
    },
    {
      agency: "OSHA (Occupational Safety and Health Administration)",
      regulations: [
        "Worker exposure limits for hazardous substances",
        "Respiratory protection standards",
        "Hazard communication requirements",
        "Process safety management"
      ],
      complianceStatus: "Compliant",
      lastInspection: "2024-02-20",
      nextInspection: "2024-08-20"
    },
    {
      agency: "State Environmental Agency",
      regulations: [
        "State air quality permits",
        "Water discharge permits",
        "Waste management permits",
        "Environmental impact assessments"
      ],
      complianceStatus: "Compliant",
      lastInspection: "2024-01-30",
      nextInspection: "2024-07-30"
    },
    {
      agency: "International Standards",
      regulations: [
        "ISO 14001 - Environmental management systems",
        "ISO 45001 - Occupational health and safety",
        "ISO 50001 - Energy management systems",
        "OHSAS 18001 - Occupational health and safety"
      ],
      complianceStatus: "Certified",
      lastInspection: "2024-03-10",
      nextInspection: "2025-03-10"
    }
  ];

  return (
    <div className={`${poppins.className} min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900`}>
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8 text-center"
        >
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Scenario Building Dashboard
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Interactive LCA data visualization with circular progress indicators for sustainable manufacturing scenarios
          </p>
        </motion.header>

        {/* Main Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <CircularProgress
            title="CO₂ Intensity"
            current={lcaData.co2Intensity.current}
            baseline={lcaData.co2Intensity.baseline}
            target={lcaData.co2Intensity.target}
            threshold={lcaData.co2Intensity.threshold}
            unit={lcaData.co2Intensity.unit}
            color="red"
            delay={0.1}
          />
          <CircularProgress
            title="Energy Efficiency"
            current={lcaData.energyEfficiency.current}
            baseline={lcaData.energyEfficiency.baseline}
            target={lcaData.energyEfficiency.target}
            threshold={lcaData.energyEfficiency.threshold}
            unit={lcaData.energyEfficiency.unit}
            color="blue"
            delay={0.2}
          />
          <CircularProgress
            title="Renewable Energy"
            current={lcaData.renewableEnergy.current}
            baseline={lcaData.renewableEnergy.baseline}
            target={lcaData.renewableEnergy.target}
            threshold={lcaData.renewableEnergy.threshold}
            unit={lcaData.renewableEnergy.unit}
            color="green"
            delay={0.3}
          />
          <CircularProgress
            title="Carbon Footprint"
            current={lcaData.carbonFootprint.current}
            baseline={lcaData.carbonFootprint.baseline}
            target={lcaData.carbonFootprint.target}
            threshold={lcaData.carbonFootprint.threshold}
            unit={lcaData.carbonFootprint.unit}
            color="purple"
            delay={0.4}
          />
        </motion.div>

        {/* Risk Indicators Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-semibold text-gray-900 mb-6 text-center">
            Risk Assessment Indicators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {riskLevels.map((risk, index) => (
              <RiskIndicator
                key={risk.name}
                name={risk.name}
                level={risk.level}
                color={risk.color}
                status={risk.status}
                delay={0.6 + index * 0.1}
              />
            ))}
          </div>
        </motion.section>

        {/* Detailed Data Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <DataCard
            title="Current Scenario Analysis"
            data={[
              { label: "Stage / Source", value: "Smelting & Refining" },
              { label: "Indicator", value: "CO₂e intensity (+28% vs baseline)" },
              { label: "Driver", value: "Peak-hour grid mix, suboptimal furnace efficiency" },
              { label: "Impact", value: "High Scope 2 emissions during energy-intensive smelting" }
            ]}
            type="current"
            delay={0.9}
          />
          
          <DataCard
            title="Optimization Recommendations"
            data={[
              { label: "Immediate Actions", value: "Shift batches to off-peak windows" },
              { label: "Medium-term", value: "Restore furnace efficiency via maintenance" },
              { label: "Long-term", value: "Procure 30–40% renewable PPAs" },
              { label: "Expected Impact", value: "18–25% CO₂e reduction within 2 quarters" }
            ]}
            type="recommendations"
            delay={1.0}
          />
        </motion.div>

        {/* Emission Thresholds Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mb-8"
        >
          <EmissionThresholds thresholds={emissionThresholds} />
        </motion.section>

        {/* Regulatory Compliance Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mb-8"
        >
          <RegulatoryCompliance guidelines={regulatoryGuidelines} />
        </motion.section>

        {/* Interactive Scenario Builder */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="mt-8"
        >
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
            <h2 className="text-3xl font-semibold text-gray-900 mb-6 text-center">
              Interactive Scenario Builder
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-red-600">28%</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Current State</h3>
                <p className="text-sm text-gray-600">High carbon intensity during peak hours</p>
              </div>
              
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-yellow-600">15%</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Target State</h3>
                <p className="text-sm text-gray-600">Optimized scheduling and efficiency</p>
              </div>
              
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-green-600">-13%</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Net Improvement</h3>
                <p className="text-sm text-gray-600">Significant carbon footprint reduction</p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

