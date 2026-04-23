import { ShoppingCart, BarChart3, Package, Settings, LogOut } from "lucide-react";

interface SidebarProps {
  open: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

/**
 * Sidebar Component - Sylla POS
 * Warm Professional Design
 * - Vertical navigation with icon + label
 * - Warm navy background with coral accent
 * - Smooth transitions and hover effects
 */

export default function Sidebar({ open, activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "terminal", label: "New Sale", icon: ShoppingCart },
    { id: "products", label: "Products", icon: Package },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/20 md:hidden z-40"
          onClick={() => {}}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static left-0 top-16 md:top-0 h-[calc(100vh-4rem)] md:h-screen w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-transform duration-300 z-40 ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <nav className="p-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-md"
                    : "text-sidebar-foreground hover:bg-sidebar-primary/20"
                }`}
              >
                <Icon size={20} />
                <span className="font-body font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-6 left-6 right-6">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sidebar-foreground hover:bg-sidebar-primary/20 transition-all duration-300">
            <LogOut size={20} />
            <span className="font-body font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
