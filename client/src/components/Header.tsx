import { Menu, X, Bell, User } from "lucide-react";

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

/**
 * Header Component - Sylla POS
 * Warm Professional Design
 * - Top navigation bar with logo, menu toggle, and user actions
 * - Sticky positioning for always-visible navigation
 * - Responsive design for mobile and desktop
 */

export default function Header({ sidebarOpen, setSidebarOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-card text-card-foreground border-b border-border shadow-sm">
      <div className="px-6 md:px-8 py-4 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-muted rounded-lg transition-colors duration-200 md:hidden"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>$</span>
            </div>
            <div>
              <h1 className="text-xl text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Sylla</h1>
              <p className="text-body-sm text-muted-foreground -mt-1">POS</p>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200 relative">
            <Bell size={20} className="text-muted-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
          </button>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
            <User size={20} className="text-muted-foreground" />
          </button>
        </div>
      </div>
    </header>
  );
}
