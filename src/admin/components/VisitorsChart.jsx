import { PieChart, Pie, Cell } from "recharts";

const data = [
  { name: "Organic", value: 600 },
  { name: "Social", value: 300 },
  { name: "Direct", value: 200 },
];
const COLORS = ["#8b5cf6", "#06b6d4", "#f59e0b"];

export default function VisitorsChart() {
  return (
    <div className="bg-slate-800 p-4 rounded-lg shadow flex flex-col items-center">
      <h3 className="text-sm mb-2">Website Visitors</h3>
      <PieChart width={220} height={220}>
        <Pie
          data={data}
          cx={110}
          cy={110}
          innerRadius={60}
          outerRadius={90}
          dataKey="value"
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
      <p className="mt-2 text-lg font-semibold">150k</p>
    </div>
  );
}
