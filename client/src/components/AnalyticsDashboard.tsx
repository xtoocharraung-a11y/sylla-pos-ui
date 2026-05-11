import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

/**
 * AnalyticsDashboard Component - Sylla POS
 * Warm Professional Design
 * - Sales trend visualization
 * - Product performance breakdown
 * - Real-time analytics ready (can be connected to backend via tRPC)
 */

const salesData = [
  { date: "Mon", sales: 240 },
  { date: "Tue", sales: 380 },
  { date: "Wed", sales: 520 },
  { date: "Thu", sales: 890 },
  { date: "Fri", sales: 650 },
  { date: "Sat", sales: 720 },
  { date: "Sun", sales: 480 },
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
        <h4 className="text-lg text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
          Sales Trend
        </h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5ddd1" />
            <XAxis dataKey="date" stroke="#6b7280" />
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

      {/* Product Performance */}
      <div className="bg-muted/20 rounded-xl p-6">
        <h4 className="text-lg text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
          Top Products
        </h4>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={productData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {productData.map((entry: any, index: number) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #e5ddd1",
                borderRadius: "8px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Sales by Category Bar Chart */}
      <div className="bg-muted/20 rounded-xl p-6 lg:col-span-2">
        <h4 className="text-lg text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
          Sales by Category
        </h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={productData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5ddd1" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #e5ddd1",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="value" fill="#ff7a59" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
