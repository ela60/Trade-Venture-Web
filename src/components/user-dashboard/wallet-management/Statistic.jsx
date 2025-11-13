"use client";
import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Earning and Spending data for different time periods
const earningData = {
  Weekly: [
    { name: "July 3", pv: 2400 },
    { name: "July 4", pv: 1398 },
    { name: "July 5", pv: 9800 },
    { name: "July 6", pv: 3908 },
    { name: "July 7", pv: 4800 },
    { name: "July 8", pv: 3800 },
    { name: "July 9", pv: 4300 },
  ],
  Monthly: [
    { name: "Week 1", pv: 8500 },
    { name: "Week 2", pv: 9200 },
    { name: "Week 3", pv: 7600 },
    { name: "Week 4", pv: 10200 },
  ],
  "Last Year": [
    { name: "Jan", pv: 12000 },
    { name: "Feb", pv: 15000 },
    { name: "Mar", pv: 14000 },
    { name: "Apr", pv: 13000 },
    { name: "May", pv: 17000 },
    { name: "Jun", pv: 16000 },
    { name: "Jul", pv: 15000 },
    { name: "Aug", pv: 14500 },
    { name: "Sep", pv: 15500 },
    { name: "Oct", pv: 16000 },
    { name: "Nov", pv: 17000 },
    { name: "Dec", pv: 18000 },
  ],
};

const spendingData = {
  Weekly: [
    { name: "July 3", pv: 1800 },
    { name: "July 4", pv: 1200 },
    { name: "July 5", pv: 9500 },
    { name: "July 6", pv: 3300 },
    { name: "July 7", pv: 4500 },
    { name: "July 8", pv: 3700 },
    { name: "July 9", pv: 4100 },
  ],
  Monthly: [
    { name: "Week 1", pv: 7800 },
    { name: "Week 2", pv: 8500 },
    { name: "Week 3", pv: 7000 },
    { name: "Week 4", pv: 9800 },
  ],
  "Last Year": [
    { name: "Jan", pv: 10000 },
    { name: "Feb", pv: 13000 },
    { name: "Mar", pv: 12500 },
    { name: "Apr", pv: 12000 },
    { name: "May", pv: 14000 },
    { name: "Jun", pv: 13500 },
    { name: "Jul", pv: 12800 },
    { name: "Aug", pv: 13200 },
    { name: "Sep", pv: 13800 },
    { name: "Oct", pv: 14500 },
    { name: "Nov", pv: 15000 },
    { name: "Dec", pv: 16000 },
  ],
};

const Statistic = () => {
  const [activeCategory, setActiveCategory] = useState("Earning"); // Earning or Spending
  const [activePeriod, setActivePeriod] = useState("Weekly"); // Weekly, Monthly, Last Year

  // Get the active data based on category and period
  const data =
    activeCategory === "Earning"
      ? earningData[activePeriod]
      : spendingData[activePeriod];

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm w-full h-full">
      <div className="flex justify-between items-center">
        {/* Left Side: Text */}
        <p className="text-2xl font-semibold">Statistic</p>
        {/* Category Buttons */}
        <div className="flex gap-2 bg-gray-50 rounded-2xl p-1.5">
          {["Earning", "Spending"].map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`text-lg font-medium ${
                activeCategory === category
                  ? " px-5 py-2.5 bg-[#9664FF] text-white rounded-2xl"
                  : "text-gray-500 px-5 py-2.5"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Time Period Tabs */}
      <div className="flex gap-10 my-3">
        {["Weekly", "Monthly", "Last Year"].map((period) => (
          <button
            key={period}
            onClick={() => setActivePeriod(period)}
            className={`pb-2 text-lg font-medium ${
              activePeriod === period
                ? "border-b-2 border-[#9664FF] text-black"
                : "text-gray-500"
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Line Chart */}
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            width={500}
            height={300}
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tickMargin={10} />
            <YAxis
              tickFormatter={(value) => `$${value}`} // Format Y-axis as currency
            />
            <Tooltip
              formatter={(value) => [`$${value}`]} // Format tooltip values as currency
            />

            <Line
              type="monotone"
              dataKey="pv"
              stroke="#9664FF"
              activeDot={{ r: 8 }}
              strokeWidth={5}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Statistic;
