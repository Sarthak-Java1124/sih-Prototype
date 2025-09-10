"use client";

import { motion } from "framer-motion";

interface TimelineEvent {
  year: string;
  event: string;
  description: string;
  type: "milestone" | "guidance" | "regulation" | "standard";
}

interface StandardsTimelineProps {
  timeline: TimelineEvent[];
}

export default function StandardsTimeline({ timeline }: StandardsTimelineProps) {
  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "milestone":
        return "bg-black text-white";
      case "guidance":
        return "bg-white text-black border-2 border-black";
      case "regulation":
        return "bg-gray-100 text-black border-2 border-black";
      case "standard":
        return "bg-black text-white";
      default:
        return "bg-gray-100 text-black";
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case "milestone":
        return "🏆";
      case "guidance":
        return "📋";
      case "regulation":
        return "⚖️";
      case "standard":
        return "📜";
      default:
        return "📄";
    }
  };

  return (
    <div className="bg-white border-2 border-black p-8 shadow-lg">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-black mb-8 text-center"
      >
        Standards Development Timeline
      </motion.h2>

      <div className="relative">
        {/* Timeline Line */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute left-8 top-0 bottom-0 w-1 bg-black"
        />

        <div className="space-y-8">
          {timeline.map((event, index) => (
            <motion.div
              key={event.year}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="relative flex items-start space-x-6"
            >
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="relative z-10 w-16 h-16 bg-white border-4 border-black rounded-full flex items-center justify-center"
              >
                <span className="text-2xl">{getEventTypeIcon(event.type)}</span>
              </motion.div>

              {/* Event Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className="flex-1 bg-white border-2 border-black p-6 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">
                      {event.event}
                    </h3>
                    <div className="text-2xl font-bold text-black mb-2">
                      {event.year}
                    </div>
                  </div>
                  
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                    className={`px-4 py-2 rounded-full text-sm font-medium ${getEventTypeColor(event.type)}`}
                  >
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                  </motion.span>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className="text-black leading-relaxed"
                >
                  {event.description}
                </motion.p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Timeline Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="mt-8 border-2 border-black p-6"
      >
        <h3 className="text-lg font-semibold text-black mb-4">Timeline Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-black mb-1">2004-2018</div>
            <div className="text-black">Development Period</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black mb-1">5</div>
            <div className="text-black">Major Milestones</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black mb-1">14</div>
            <div className="text-black">Years of Evolution</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black mb-1">Global</div>
            <div className="text-black">International Scope</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
