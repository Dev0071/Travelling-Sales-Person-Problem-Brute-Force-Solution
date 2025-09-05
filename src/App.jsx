// src/App.jsx
import { useState } from "react";
import FileUploadSolve from "./components/FileUploadSolve";
import ResultDisplay from "./components/ResultDisplay";
import CityGraph from "./components/CityGraph";
import RuntimeGraph from "./components/RuntimeGraph";

function App() {
  const [cities, setCities] = useState([]);
  const [result, setResult] = useState(null);
  const [runtimeData, setRuntimeData] = useState([]);

  // Parse .tsp file
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const lines = reader.result.split("\n");
      const parsed = [];
      let inCoords = false;
      for (let line of lines) {
        line = line.trim();
        if (line === "NODE_COORD_SECTION") { inCoords = true; continue; }
        if (!inCoords) continue;
        if (line === "EOF" || line === "") break;
        const parts = line.split(/\s+/);
        if (parts.length === 3 && !isNaN(parts[0]) && !isNaN(parts[1]) && !isNaN(parts[2])) {
          parsed.push({ id: +parts[0], x: +parts[1], y: +parts[2] });
        }
      }
  console.log('Parsed cities:', parsed);
  setCities(parsed);
  setResult(null);
  setRuntimeData([]);
    };
    reader.readAsText(file);
  };

  // Distance function
  const distance = (a, b) =>
    Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);

  // Heap’s algorithm for permutations
  const permute = (arr) => {
    const result = [];
    function generate(n, heapArr) {
      if (n === 1) result.push([...heapArr]);
      for (let i = 0; i < n; i++) {
        generate(n - 1, heapArr);
        const j = n % 2 === 0 ? i : 0;
        [heapArr[n - 1], heapArr[j]] = [heapArr[j], heapArr[n - 1]];
      }
    }
    generate(arr.length, arr.slice());
    return result;
  };

  // Brute force TSP (instant solve)
  const tsp = (cities) => {
    if (!cities.length) return { bestPath: [], bestCost: 0 };
    const start = cities[0];
    const others = cities.slice(1);
    const perms = permute(others);
    let bestCost = Infinity, bestPath = [];
    for (const perm of perms) {
      let path = [start, ...perm, start];
      let cost = 0;
      for (let i = 0; i < path.length - 1; i++) {
        cost += distance(path[i], path[i + 1]);
      }
      if (cost < bestCost) {
        bestCost = cost;
        bestPath = path;
      }
    }
    return { bestPath, bestCost };
  };

  // Solve instantly + log runtime
  const solveTSP = () => {
    const t0 = performance.now();
    const { bestPath, bestCost } = tsp(cities);
    const t1 = performance.now();
    const runtime = (t1 - t0).toFixed(2);
    console.log(`1Solved TSP for ${cities.length} cities in ${runtime} ms`);
    setResult({
      bestPath,
      bestCost: bestCost.toFixed(2),
      runtime,
    });

    setRuntimeData((prev) => [
      ...prev,
      { cities: cities.length, time: parseFloat(runtime) },
    ]);
    console.log(`Solved TSP for ${cities.length} cities in ${runtime} ms`);
  };
  return (
    <div className="min-h-screen flex flex-col items-center p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">Travelling Salesperson - Brute Force</h1>
      <FileUploadSolve
        onFileUpload={handleFileUpload}
        onSolve={solveTSP}
        disabled={!cities.length}
      />
      <ResultDisplay result={result} />
      <CityGraph cities={cities} result={result} />
      <RuntimeGraph runtimeData={runtimeData} />
    </div>
  );
}

export default App;
