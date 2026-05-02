"use client";
import Navbar from "@/components/Navbar";

const example = `{
  "name": "Bilal",
  "skills": ["Next.js", "Tailwind", "UI Design"],
  "active": true
}`;

export default function Examples() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <Navbar />
      <div className="max-w-4xl mx-auto p-10">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">JSON Example</h2>
        <pre className="bg-black p-6 rounded-lg text-green-400 font-mono">
          {example}
        </pre>
      </div>
    </div>
  );
}