import { useState } from "react";
import { Bell, X, AlertTriangle, ShoppingCart, Info } from "lucide-react";

interface Notification {
  id: string;
  type: "low_stock" | "new_order" | "system";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

/**
 * NotificationDropdown Component - Sylla POS
 * Warm Professional Design
 * - Dropdown menu showing recent notifications
 * - Color-coded by notification type
 * - Mark as read functionality
 */

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "low_stock",
      title: "Low Stock Alert",
      message: "Muffin stock is running low (5 units remaining)",
      timestamp: "5 min ago",
      read: false,
    },
    {
      id: "2",
      type: "new_order",
      title: "New Order",
      message: "Transaction #4 completed - $45.99",
      timestamp: "12 min ago",
      read: false,
    },
    {
      id: "3",
      type: "system",
      title: "System Update",
      message: "Daily inventory sync completed successfully",
      timestamp: "1 hour ago",
      read: true,
    },
    {
      id: "4",
      type: "low_stock",
      title: "Low Stock Alert",
      message: "Salad stock is running low (8 units remaining)",
      timestamp: "2 hours ago",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleClearAll = () => {
    setNotifications([]);
    setIsOpen(false);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "low_stock":
        return <AlertTriangle size={18} className="text-destructive" />;
      case "new_order":
        return <ShoppingCart size={18} className="text-secondary" />;
      case "system":
        return <Info size={18} className="text-foreground/60" />;
      default:
        return <Bell size={18} />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-muted rounded-lg transition-colors duration-200 relative"
      >
        <Bell size={20} className="text-muted-foreground" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center font-semibold">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg z-50">
          {/* Header */}
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <h3 className="text-display-sm text-foreground">Notifications</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-muted rounded transition-colors"
            >
              <X size={18} className="text-muted-foreground" />
            </button>
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`px-4 py-3 border-b border-border/50 hover:bg-muted/50 transition-colors cursor-pointer ${
                    !notification.read ? "bg-accent/5" : ""
                  }`}
                  onClick={() => handleMarkAsRead(notification.id)}
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-body-sm font-semibold text-foreground">
                          {notification.title}
                        </p>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0 mt-1.5"></div>
                        )}
                      </div>
                      <p className="text-body-sm text-muted-foreground mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground/70 mt-1.5">
                        {notification.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-4 py-8 text-center">
                <Bell size={32} className="mx-auto text-muted-foreground/30 mb-2" />
                <p className="text-body-sm text-muted-foreground">
                  No notifications yet
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="px-4 py-2 border-t border-border/50 bg-muted/30">
              <button
                onClick={handleClearAll}
                className="text-xs text-accent hover:text-accent/80 font-semibold transition-colors"
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
