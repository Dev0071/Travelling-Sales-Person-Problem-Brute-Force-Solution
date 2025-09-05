import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

function RuntimeGraph({ runtimeData }) {
  if (!runtimeData.length) return null;
  return (
    <div className="mt-8 w-full max-w-2xl bg-white p-4 rounded-xl shadow-md">
      <h2 className="text-lg font-bold text-indigo-700 mb-2">Runtime vs Number of Cities</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={runtimeData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="cities" label={{ value: "Cities", position: "insideBottom", dy: 10 }} />
          <YAxis label={{ value: "Time (ms)", angle: -90, position: "insideLeft" }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="time" stroke="#8884d8" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RuntimeGraph;
