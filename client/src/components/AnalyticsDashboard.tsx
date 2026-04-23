import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

/**
 * AnalyticsDashboard Component - Sylla POS
 * Warm Professional Design
 * - Sales trend visualization
 * - Product performance breakdown
 * - Real-time analytics
 */

const salesData = [
  { time: "9 AM", sales: 240 },
  { time: "10 AM", sales: 380 },
  { time: "11 AM", sales: 520 },
  { time: "12 PM", sales: 890 },
  { time: "1 PM", sales: 650 },
  { time: "2 PM", sales: 720 },
  { time: "3 PM", sales: 480 },
];

const productData = [
  { name: "Coffee", value: 35 },
  { name: "Pastries", value: 25 },
  { name: "Sandwiches", value: 20 },
  { name: "Drinks", value: 20 },
];

const COLORS = ["#ff7a59", "#a8d5ba", "#2c3e50", "#ff9a7f"];

export default function AnalyticsDashboard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Sales Trend */}
      <div className="bg-muted/20 rounded-xl p-6">
        <h4 className="text-lg text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Sales Trend</h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5ddd1" />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #e5ddd1",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#ff7a59"
              strokeWidth={3}
              dot={{ fill: "#ff7a59", r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Product Breakdown */}
      <div className="bg-muted/20 rounded-xl p-6">
        <h4 className="text-lg text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Product Mix</h4>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={productData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name} ${value}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {productData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Hourly Revenue */}
      <div className="lg:col-span-2 bg-muted/20 rounded-xl p-6">
        <h4 className="text-lg text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Hourly Revenue</h4>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5ddd1" />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #e5ddd1",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="sales" fill="#a8d5ba" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
