"use client";

import { useState } from "react";
import ResultCard from "./ResultCard";

export default function CalculatorForm() {
  const [weight, setWeight] = useState("");
  const [volume, setVolume] = useState("");
  const [documentation, setDocumentation] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");

    const w = parseFloat(weight);
    const v = parseFloat(volume);

    if (!w || w <= 0) {
      return setError("Please enter valid weight");
    }

    if (!v || v <= 0) {
      return setError("Please enter valid volume (CBM)");
    }

    const weightCBM = w / 500;
    const chargeableCBM = Math.max(weightCBM, v);

    const freightCost = chargeableCBM * 265;
    const documentationCharge = documentation ? 150 : 0;
    const total = freightCost + documentationCharge;

    setResult({
      weightCBM,
      actualCBM: v,
      chargeableCBM,
      freightCost,
      documentationCharge,
      total,
    });
  };

  return (
    <div className="space-y-4">

      {/* Weight Input */}
      <input
        type="number"
        placeholder="Gross Weight (kg)"
        className="w-full border border-gray-300 p-3 rounded-lg text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={weight}
        onChange={(e) => {
          setWeight(e.target.value);
          setResult(null);
        }}
      />

      {/* Volume Input */}
      <input
        type="number"
        placeholder="Volume (CBM)"
        className="w-full border border-gray-300 p-3 rounded-lg text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={volume}
        onChange={(e) => {
          setVolume(e.target.value);
          setResult(null);
        }}
      />

      {/* Toggle */}
      <div className="flex items-center justify-between">
        <span className="text-gray-700 font-medium">
          Documentation Needed?
        </span>

        <button
          onClick={() => setDocumentation(!documentation)}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            documentation
              ? "bg-green-500 text-white"
              : "bg-gray-300 text-gray-700"
          }`}
        >
          {documentation ? "Yes" : "No"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-600 bg-red-100 p-2 rounded-md text-sm">
          {error}
        </p>
      )}

      {/* Button */}
      <button
        onClick={handleCalculate}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-200 font-semibold"
      >
        Calculate
      </button>

      {/* Result */}
      {result && <ResultCard data={result} />}
    </div>
  );
}