import { useEffect, useState } from "react";
import { getShopAnalytics } from "../../api/analytics.api";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const COLORS = ["#22c55e", "#f97316"];

export default function AnalyticsDashboard({ shopId }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!shopId) return;
    getShopAnalytics(shopId).then(res => setData(res.data));
  }, [shopId]);

  if (!data) {
    return <p className="text-gray-500">Select a shop to view analytics</p>;
  }

  const pieData = [
    { name: "Completed", value: data.completedOrders },
    { name: "Pending", value: data.pendingOrders },
  ];

  const barData = Object.entries(data.ordersPerDay).map(
    ([date, count]) => ({ date, orders: count })
  );

  return (
    <div className="mt-8 bg-white p-6 rounded shadow">
      <h3 className="text-lg font-bold mb-4">Analytics</h3>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Stat label="Total Orders" value={data.totalOrders} />
        <Stat label="Completed" value={data.completedOrders} />
        <Stat label="Pending" value={data.pendingOrders} />
        <Stat label="Earnings (₹)" value={data.totalEarnings} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        {/* Pie */}
        <div>
          <h4 className="font-semibold mb-2">Order Status</h4>
          <PieChart width={300} height={300}>
            <Pie
              data={pieData}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        {/* Bar */}
        <div>
          <h4 className="font-semibold mb-2">Orders Per Day</h4>
          <BarChart width={400} height={300} data={barData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="orders" fill="#3b82f6" />
          </BarChart>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="border p-4 rounded text-center">
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}
