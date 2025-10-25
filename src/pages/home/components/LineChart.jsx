import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { month: "6月", value1: 100, value2: 100 },
  { month: "7月", value1: 110, value2: 95 },
  { month: "8月", value1: 85, value2: 90 },
  { month: "9月", value1: 95, value2: 80 },
  { month: "10月", value1: 75, value2: 70 },
  { month: "11月", value1: 90, value2: 65 },
  { month: "12月", value1: 100, value2: 60 },
  { month: "1月", value1: 80, value2: 55 },
  { month: "2月", value1: 70, value2: 50 },
  { month: "3月", value1: 65, value2: 45 },
  { month: "4月", value1: 60, value2: 42 },
  { month: "5月", value1: 75, value2: 40 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 bg-opacity-90 p-2 sm:p-3 rounded shadow-lg border border-gray-600">
        <p className="text-white text-xs sm:text-sm mb-1">
          {payload[0].payload.month}
        </p>
        {payload.map((entry, index) => (
          <p
            key={index}
            className="text-xs sm:text-sm"
            style={{ color: entry.color }}
          >
            {`${entry.name === "value1" ? "体重" : "体脂肪"}: ${entry.value}`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Chart = () => {
  return (
    <div className="w-full h-full p-2 sm:p-4 md:p-6">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: -20,
            bottom: 5,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 0"
            stroke="#777"
            horizontal={false}
          />
          <XAxis
            dataKey="month"
            stroke="#fff"
            axisLine={false}
            tick={{
              fill: "#fff",
              fontSize: "clamp(10px, 2vw, 14px)",
            }}
            tickMargin={8}
            interval="preserveStartEnd"
          />
          <YAxis stroke="#fff" tick={false} axisLine={false} />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: "#fff", strokeWidth: 1, strokeDasharray: "5 5" }}
          />
          <Line
            type="monotone"
            dataKey="value1"
            stroke="#fbbf24"
            strokeWidth={2}
            dot={{
              fill: "#fbbf24",
              r: window.innerWidth < 640 ? 3 : 4,
              strokeWidth: 2,
              stroke: "#fbbf24",
            }}
            activeDot={{ r: window.innerWidth < 640 ? 5 : 6 }}
            name="value1"
          />
          <Line
            type="monotone"
            dataKey="value2"
            stroke="#10b981"
            strokeWidth={2}
            dot={{
              fill: "#10b981",
              r: window.innerWidth < 640 ? 3 : 4,
              strokeWidth: 2,
              stroke: "#10b981",
            }}
            activeDot={{ r: window.innerWidth < 640 ? 5 : 6 }}
            name="value2"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
