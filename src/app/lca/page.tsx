"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
export default function LCA() {
  return (
    <div className={`${poppins.className} min-h-screen w-full bg-white text-gray-900 text-lg`}>
      <div className="mx-auto max-w-6xl px-6 py-8">
        <header className="mb-6 border-b border-gray-200 pb-4">
          <motion.h1
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="text-6xl font-semibold tracking-tight text-gray-900 text-center"
          >
            Detected Risks
          </motion.h1>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_6px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_12px_rgba(0,0,0,0.08),0_16px_32px_rgba(0,0,0,0.08)] transition-shadow ring-1 ring-black/5">
            <div className="mb-4 flex flex-col  gap-4 text-left justify-center items-center">
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
                className="flex items-center justify-center"
              >
                <Image src="/final-warning.png" alt="Warning" width={320} height={320} className="h-44 w-44 md:h-72 md:w-72 object-contain drop-shadow-sm" />
              </motion.div>
              <div>
                <h2 className="text-base font-medium text-gray-900">Unsustainable Condition</h2>
                <p className="text-base text-gray-600">High Scope 2 emissions during energy‑intensive smelting at peak grid carbon intensity.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-gray-200 bg-white p-4 text-base shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-shadow ring-1 ring-black/5">
                <div className="text-[11px] uppercase tracking-wide text-gray-500">Stage / Source</div>
                <div className="mt-1 font-medium text-gray-900">Smelting & Refining</div>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-4 text-base shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-shadow ring-1 ring-black/5">
                <div className="text-[11px] uppercase tracking-wide text-gray-500">Indicator</div>
                <div className="mt-1 font-medium text-gray-900">CO₂e intensity (+28% vs baseline)</div>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-4 text-base shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-shadow ring-1 ring-black/5">
                <div className="text-[11px] uppercase tracking-wide text-gray-500">Driver</div>
                <div className="mt-1 font-medium text-gray-900">Peak-hour grid mix, suboptimal furnace efficiency</div>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-4 text-base sm:col-span-2 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-shadow ring-1 ring-black/5">
                <div className="text-[11px] uppercase tracking-wide text-gray-500">Potential Effects</div>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-gray-700">
                  <li>Increased product carbon footprint and non-compliance risk</li>
                  <li>Higher energy costs and margin erosion</li>
                  <li>Stakeholder and regulatory scrutiny</li>
                </ul>
              </div>
            </div>
          </section>

          <aside className="rounded-xl border border-gray-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_6px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_12px_rgba(0,0,0,0.08),0_16px_32px_rgba(0,0,0,0.08)] transition-shadow ring-1 ring-black/5">
            <h2 className="mb-3 text-xl font-semibold text-gray-900">Recommendations</h2>
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
              <div className="mb-5 rounded-lg border border-gray-200 bg-white p-4 text-base shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-shadow ring-1 ring-black/5">
                <div className="text-[11px] uppercase tracking-wide text-gray-500">How to Resolve</div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-gray-700">
                  <li>Shift batches to off-peak windows with lower grid intensity</li>
                  <li>Restore furnace efficiency via maintenance and tuning</li>
                  <li>Procure 30–40% renewable PPAs; add on-site solar where feasible</li>
                </ul>
              </div>
              <div className="mb-5 rounded-lg border border-gray-200 bg-white p-4 text-base shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-shadow ring-1 ring-black/5">
                <div className="text-[11px] uppercase tracking-wide text-gray-500">How to Prevent</div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-gray-700">
                  <li>Automate scheduling based on real-time grid carbon signals</li>
                  <li>Implement continuous monitoring of thermal efficiency KPIs</li>
                  <li>Integrate heat recovery to preheat feedstock consistently</li>
                </ul>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-4 text-base shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-shadow ring-1 ring-black/5">
                <div className="text-[11px] uppercase tracking-wide text-gray-500">Benefits</div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-gray-700">
                  <li>18–25% stage-level CO₂e reduction within 2 quarters</li>
                  <li>Lower energy spend and improved OEE</li>
                  <li>Stronger compliance posture and stakeholder confidence</li>
                </ul>
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </div>
  );
}


