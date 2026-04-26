import { useState } from "react";
import { ShoppingCart, TrendingUp, Users, Settings, LogOut, Menu, X, Plus, Search } from "lucide-react";
import POSTerminal from "@/components/POSTerminal";
import TransactionHistory from "@/components/TransactionHistory";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import ProductCatalog from "@/components/ProductCatalog";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Inventory from "./Inventory";
import SettingsPage from "./Settings";
import TransactionReceiptModal from "@/components/TransactionReceiptModal";

/**
 * Sylla POS - Main Dashboard
 * 
 * Design System: Warm Professional with Bento-Grid Layout
 * - Color Palette: Warm navy (#2c3e50), Coral-orange (#ff7a59), Soft sage (#a8d5ba), Warm cream (#faf8f3)
 * - Typography: Playfair Display (headers), Lato (body), Caveat (accents)
 * - Spacing: 16px base unit, generous padding (24px-32px)
 * - Radius: 16px-24px for all components
 * - Animations: Spring easing, 300-400ms transitions
 */

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedTransactionId, setSelectedTransactionId] = useState<number | null>(null);
  interface Transaction {
    id: number;
    items: number;
    total: number;
    time: string;
    status: "completed" | "pending" | "cancelled";
  }

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, items: 3, total: 45.99, time: "2:34 PM", status: "completed" },
    { id: 2, items: 1, total: 12.50, time: "2:28 PM", status: "completed" },
    { id: 3, items: 5, total: 89.99, time: "2:15 PM", status: "completed" },
  ]);

  const handleNewTransaction = () => {
    setActiveTab("terminal");
  };

  const handleCompleteTransaction = (total: number, items: number) => {
    const newTransaction: Transaction = {
      id: transactions.length + 1,
      items,
      total,
      time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      status: "completed",
    };
    setTransactions([newTransaction, ...transactions]);
    setActiveTab("dashboard");
  };

  const handleTransactionClick = (transactionId: number) => {
    setSelectedTransactionId(transactionId);
  };

  const getTransactionDetails = (id: number) => {
    const mockItems = [
      { id: "1", name: "Coffee", quantity: 2, price: 4.99, subtotal: 9.98 },
      { id: "2", name: "Croissant", quantity: 1, price: 3.50, subtotal: 3.50 },
      { id: "3", name: "Cappuccino", quantity: 1, price: 5.99, subtotal: 5.99 },
    ];
    const subtotal = mockItems.reduce((sum, item) => sum + item.subtotal, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    return {
      items: mockItems,
      subtotal,
      tax,
      total,
    };
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar open={sidebarOpen} activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content */}
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-0" : "ml-0"}`}>
          <div className="p-6 md:p-8">
            {/* Dashboard Tab */}
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                {/* Welcome Section */}
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-display-lg text-foreground mb-2">Welcome back!</h1>
                    <p className="text-body-md text-muted-foreground">
                      Here's what's happening with your sales today
                    </p>
                  </div>
                  <button
                    onClick={handleNewTransaction}
                    className="btn-sylla-primary flex items-center gap-2"
                  >
                    <Plus size={20} />
                    New Sale
                  </button>
                </div>

                {/* Bento Grid Dashboard */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-max">
                  {/* Total Sales Card - Large */}
                  <div className="md:col-span-2 lg:col-span-2 card-sylla-lg bg-gradient-to-br from-accent/10 to-accent/5 border-2 border-accent/20">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-display-sm text-foreground">Today's Sales</h3>
                      <TrendingUp className="text-accent" size={24} />
                    </div>
                    <div className="space-y-2">
                      <p className="text-5xl font-display text-accent" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>$1,248.47</p>
                      <p className="text-body-sm text-muted-foreground">
                        <span className="text-secondary font-semibold">+12.5%</span> from yesterday
                      </p>
                    </div>
                  </div>

                  {/* Transaction Count Card */}
                  <div className="card-sylla bg-gradient-to-br from-secondary/10 to-secondary/5 border-2 border-secondary/20">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-display-sm text-foreground">Transactions</h3>
                      <ShoppingCart className="text-secondary" size={20} />
                    </div>
                    <p className="text-4xl text-secondary" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>{transactions.length}</p>
                    <p className="text-body-sm text-muted-foreground mt-2">Today</p>
                  </div>

                  {/* Active Users Card */}
                  <div className="card-sylla bg-gradient-to-br from-foreground/5 to-foreground/10">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-display-sm text-foreground">Customers</h3>
                      <Users className="text-foreground" size={20} />
                    </div>
                    <p className="text-4xl text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>24</p>
                    <p className="text-body-sm text-muted-foreground mt-2">Today</p>
                  </div>

                  {/* Recent Transactions - Wide Card */}
                  <div className="md:col-span-2 lg:col-span-2 card-sylla-lg">
                    <h3 className="text-display-sm text-foreground mb-6">Recent Transactions</h3>
                    <TransactionHistory transactions={transactions} onTransactionClick={handleTransactionClick} />
                  </div>

                  {/* Quick Actions - Vertical Card */}
                  <div className="lg:col-span-2 card-sylla-lg">
                    <h3 className="text-display-sm text-foreground mb-6">Quick Actions</h3>
                    <div className="space-y-3">
                      <button
                        onClick={handleNewTransaction}
                        className="w-full btn-sylla-primary flex items-center justify-center gap-2"
                      >
                        <Plus size={18} />
                        New Transaction
                      </button>
                      <button
                        onClick={() => setActiveTab("inventory")}
                        className="w-full btn-sylla-secondary flex items-center justify-center gap-2"
                      >
                        <Search size={18} />
                        View Inventory
                      </button>
                      <button
                        onClick={() => setActiveTab("settings")}
                        className="w-full btn-sylla-secondary flex items-center justify-center gap-2"
                      >
                        <Settings size={18} />
                        Settings
                      </button>
                    </div>
                  </div>

                  {/* Analytics - Full Width */}
                  <div className="md:col-span-3 lg:col-span-4 card-sylla-lg">
                    <h3 className="text-display-sm text-foreground mb-6">Sales Analytics</h3>
                    <AnalyticsDashboard />
                  </div>
                </div>
              </div>
            )}

            {/* Terminal Tab */}
            {activeTab === "terminal" && (
              <POSTerminal onTransactionComplete={handleCompleteTransaction} />
            )}

            {/* Products Tab */}
            {activeTab === "products" && (
              <ProductCatalog />
            )}

            {/* Inventory Tab */}
            {activeTab === "inventory" && (
              <Inventory />
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <SettingsPage />
            )}
          </div>
        </main>
      </div>

      {/* Transaction Receipt Modal */}
      {selectedTransactionId && (
        <TransactionReceiptModal
          isOpen={selectedTransactionId !== null}
          onClose={() => setSelectedTransactionId(null)}
          transactionId={selectedTransactionId.toString()}
          {...getTransactionDetails(selectedTransactionId)}
          timestamp={new Date().toLocaleString()}
          paymentMethod="Credit Card"
          customerName="John Doe"
          cashierName="John Manager"
        />
      )}
    </div>
  );
}
