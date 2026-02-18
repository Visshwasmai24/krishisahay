import { useEffect, useState } from "react";
import { getWeather } from "../services/api";
import KpiCard from "../components/KpiCard";
import { motion as Motion } from "framer-motion";
import {
  Thermometer,
  Leaf,
  AlertTriangle,
  Droplets,
  TrendingUp,
  Bug,
  Calendar
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  ResponsiveContainer
} from "recharts";

function Dashboard() {

  const [weather, setWeather] = useState(null);

  useEffect(() => {
    async function fetchWeather() {
      const data = await getWeather("Hyderabad");
      setWeather(data);
    }
    fetchWeather();
  }, []);

  const yieldData = [
    { month: "Jan", value: 2.1 },
    { month: "Feb", value: 2.4 },
    { month: "Mar", value: 3.0 },
    { month: "Apr", value: 3.8 },
    { month: "May", value: 4.2 }
  ];

  const healthData = [
    { crop: "Rice", score: 85 },
    { crop: "Wheat", score: 90 },
    { crop: "Cotton", score: 70 },
    { crop: "Maize", score: 88 }
  ];

  return (
    
    <Motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className="space-y-12"
>
      <div>
        <h1 className="text-5xl font-extrabold tracking-tight">
          Good Morning, Farmer 🌾
        </h1>
        <p className="text-gray-400 mt-3 text-xl">
          Rabi Season • Hyderabad, Telangana
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        <KpiCard
          title="Temperature"
          value={weather ? `${weather.main.temp}°C` : "Loading"}
          subtitle="Current Weather"
          icon={Thermometer}
          accent="green"
        />
        <KpiCard
          title="Active Crops"
          value="4"
          subtitle="Rice, Wheat, Cotton"
          icon={Leaf}
          accent="green"
        />
        <KpiCard
          title="Risk Alerts"
          value="2"
          subtitle="Pest + Weather"
          icon={AlertTriangle}
          accent="yellow"
        />
        <KpiCard
          title="Next Irrigation"
          value="Tomorrow"
          subtitle="6:00 AM"
          icon={Droplets}
          accent="blue"
        />
      </div>

      <div className="grid grid-cols-2 gap-10">

        <div className="bg-[#16241C] p-8 rounded-2xl border border-white/10 shadow-2xl">
          <h3 className="text-xl font-semibold mb-6">
            Yield Trend
          </h3>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={yieldData}>
              <XAxis dataKey="month" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#22c55e"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#16241C] p-8 rounded-2xl border border-white/10 shadow-2xl">
          <h3 className="text-xl font-semibold mb-6">
            Crop Health Scores
          </h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={healthData}>
              <XAxis dataKey="crop" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Bar dataKey="score" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

    </Motion.div>
    
  );
}

export default Dashboard;