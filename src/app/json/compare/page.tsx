"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import JsonEditor from "@/components/JsonEditor";

export default function CompareJSON() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const [result, setResult] = useState("");

  const compare = () => {
    try {
      const l = JSON.stringify(JSON.parse(left));
      const r = JSON.stringify(JSON.parse(right));
      setResult(l === r ? "✅ JSON is identical" : "❌ JSON differs");
    } catch {
      setResult("Invalid JSON in one side");
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <Navbar />
      <div className="max-w-6xl mx-auto p-8 space-y-6">
        <h2 className="text-3xl font-bold text-yellow-400">Compare JSON</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <JsonEditor value={left} onChange={setLeft} />
          <JsonEditor value={right} onChange={setRight} />
        </div>

        <button onClick={compare} className="px-6 py-2 bg-purple-600 rounded">
          Compare
        </button>

        <div className="text-xl font-mono">{result}</div>
      </div>
    </div>
  );
}