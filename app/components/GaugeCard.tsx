"use client";

import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

type GaugeCardProps = {
  label: string;
  value: number;
  max: number;
};

export default function GaugeCard({ label, value, max }: GaugeCardProps) {
  const percent = (value / max) * 100;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center">
      <h3 className="text-xl font-semibold mb-4">{label}</h3>

      <div className="w-40 h-40">
        <CircularProgressbar
          value={percent}
          text={`${value}${label.includes("Temp") ? "°C" : "%"}`}
          styles={buildStyles({
            pathColor: "#3b82f6",
            textColor: "#111",
            trailColor: "#e5e7eb",
            strokeLinecap: "round",
          })}
        />
      </div>
    </div>
  );
}
