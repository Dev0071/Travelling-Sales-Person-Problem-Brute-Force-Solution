import React from "react";

function ResultDisplay({ result }) {
  if (!result) return null;
  return (
    <div className="bg-white shadow-md rounded-xl p-4 mb-4 text-center w-full max-w-lg">
      <p><strong>Best Path:</strong> {result.bestPath.map(c => c.id).join(" → ")}</p>
      <p><strong>Best Cost:</strong> {result.bestCost}</p>
      <p><strong>Runtime:</strong> {result.runtime} ms</p>
    </div>
  );
}

export default ResultDisplay;
