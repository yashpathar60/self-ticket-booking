import Chart from "react-apexcharts";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:3001/event/dashboard")
      .then(res => setData(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-center mt-20">Loading dashboard...</div>;
  }

  if (!data) {
    return <div className="text-center mt-20 text-red-500">No dashboard data</div>;
  }

  // ✅ Top Cards
  const totalBookings = data.totalBookings || 0;
  const totalRevenue = data.totalRevenue || 0;

  // Bar Chart
const barSeries = [
  { name: "Bookings", data: (data?.eventBookings || []).map(e => e.bookings) },
  { name: "Capacity", data: (data?.eventBookings || []).map(e => e.capacity) },
  { name: "Revenue", data: (data?.eventBookings || []).map(e => e.revenue) },
  { name: "Cancelled", data: (data?.eventBookings || []).map(e => e.cancelled) },
];
const barCategories = (data?.eventBookings || []).map(e => e.title);

const pieSeries = (data?.eventStatus || []).map(e => Number(e.count));
const pieLabels = (data?.eventStatus || []).map(e => e.status);


  return (
    <div className="space-y-10">
      {/* TOP CARDS */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <div>Total Bookings (24 hours)</div>
          <div className="text-2xl font-bold">{totalBookings}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <div>Total Revenue (24 hours)</div>
          <div className="text-2xl font-bold">₹{totalRevenue}</div>
        </div>
      </div>

      {/* BAR CHART */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-center mb-4 font-semibold">Event Bookings</h3>
        <Chart
          type="bar"
          series={barSeries}
          options={{
            chart: { stacked: false },
            xaxis: { categories: barCategories },
            colors: ["#3b82f6", "#22c55e", "#f97316", "#a855f7"],
            legend: { position: "bottom" },
          }}
          height={350}
        />
      </div>

      {/* DONUT CHART */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-center mb-4 font-semibold">Event Status</h3>
        <Chart
          type="donut"
          series={pieSeries}
          options={{
            labels: pieLabels,
            colors: ["#3b82f6", "#a855f7", "#22c55e"],
            legend: { position: "bottom" },
          }}
          height={350}
        />
      </div>
    </div>
  );
}
