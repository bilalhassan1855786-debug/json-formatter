"use client";

export default function JsonEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-80 bg-[#0d1117] text-green-400 font-mono p-4 rounded-lg border border-white/10 outline-none"
      spellCheck={false}
    />
  );
}