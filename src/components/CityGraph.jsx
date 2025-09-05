import React from "react";
import { motion } from "framer-motion";

function CityGraph({ cities, result }) {
  return (
    <svg width="600" height="600" className="mt-6 border border-gray-300 bg-white rounded-xl shadow-md">
      {/* Cities */}
      {cities.map((c, i) => (
        <motion.circle
          key={i}
          cx={c.x * 5}
          cy={c.y * 5}
          r="6"
          fill="red"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
        />
      ))}
      {/* Best Path */}
      {result &&
        result.bestPath.map((c, i) => {
          if (i === result.bestPath.length - 1) return null;
          const a = result.bestPath[i];
          const b = result.bestPath[i + 1];
          return (
            <motion.line
              key={i}
              x1={a.x * 5}
              y1={a.y * 5}
              x2={b.x * 5}
              y2={b.y * 5}
              stroke="blue"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            />
          );
        })}
    </svg>
  );
}

export default CityGraph;
