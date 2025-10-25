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

const BodyRecordChart = () => {
  return (
    <div className="w-full px-4 py-6">
      <div className="mb-6">
        <div className="flex items-center text-white text-sm sm:text-base mb-4">
          <span className="font-light mr-4">BODY RECORD</span>
          <span className="text-[#FFCC21]">2021.05.21</span>
        </div>
      </div>

      <div className="h-[250px] sm:h-[300px] md:h-[350px]">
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
                fontSize: "clamp(10px, 2vw, 12px)",
              }}
              tickMargin={8}
            />
            <YAxis stroke="#fff" tick={false} axisLine={false} />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: "#fff",
                strokeWidth: 1,
                strokeDasharray: "5 5",
              }}
            />
            <Line
              type="monotone"
              dataKey="value1"
              stroke="#FFCC21"
              strokeWidth={2}
              dot={{
                fill: "#FFCC21",
                r: 3,
                strokeWidth: 2,
                stroke: "#FFCC21",
              }}
              activeDot={{ r: 5 }}
              name="value1"
            />
            <Line
              type="monotone"
              dataKey="value2"
              stroke="#8FE9D0"
              strokeWidth={2}
              dot={{
                fill: "#8FE9D0",
                r: 3,
                strokeWidth: 2,
                stroke: "#8FE9D0",
              }}
              activeDot={{ r: 5 }}
              name="value2"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-3 mt-4 sm:mt-6">
        <button className="bg-[#FFCC21] text-[#414141] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity">
          日
        </button>
        <button className="bg-[#777] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium hover:bg-[#888] transition-colors">
          週
        </button>
        <button className="bg-[#777] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium hover:bg-[#888] transition-colors">
          月
        </button>
        <button className="bg-[#777] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium hover:bg-[#888] transition-colors">
          年
        </button>
      </div>
    </div>
  );
};

export default BodyRecordChart;
