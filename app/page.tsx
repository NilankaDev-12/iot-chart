"use client";

import { useEffect, useState } from "react";
import GaugeCard from "./components/GaugeCard";
import NumericCard from "./components/NumericCard";
import type { SensorData } from "./api/sensor/route";

export default function Dashboard() {
  const [data, setData] = useState<SensorData>({
    temperature: 0,
    humidity: 0,
    timestamp: "",
  });

  const loadData = async () => {
    const res = await fetch("/api/sensor");
    const json = await res.json();
    setData(json);
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-10">ESP32 IoT Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <GaugeCard label="Temperature" value={data.temperature} max={50} />
        <GaugeCard label="Humidity" value={data.humidity} max={100} />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <NumericCard label="Temperature" value={data.temperature} unit="°C" />
        <NumericCard label="Humidity" value={data.humidity} unit="%" />
      </div>
    </main>
  );
}
