"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import JsonEditor from "@/components/JsonEditor";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
    } catch {
      setOutput("❌ Invalid JSON");
    }
  };

  const minifyJSON = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
    } catch {
      setOutput("❌ Invalid JSON");
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <Navbar />
      <div className="max-w-6xl mx-auto p-8 space-y-6">
        <h2 className="text-3xl font-bold text-green-400">
          JSON Formatter / Beautifier
        </h2>

        <JsonEditor value={input} onChange={setInput} />

        <div className="flex gap-4">
          <button onClick={formatJSON} className="px-4 py-2 bg-green-600 rounded">
            Beautify
          </button>
          <button onClick={minifyJSON} className="px-4 py-2 bg-blue-600 rounded">
            Minify
          </button>
        </div>

        <JsonEditor value={output} onChange={() => {}} />
      </div>
    </div>
  );
}