import { Save, Bell, Lock, User, Store, Clock, DollarSign, FileText } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface StoreSettings {
  storeName: string;
  storeAddress: string;
  storePhone: string;
  storeEmail: string;
  businessHoursOpen: string;
  businessHoursClose: string;
  taxRate: number;
  receiptFooter: string;
  receiptShowLogo: boolean;
  notificationsLowStock: boolean;
  notificationsNewOrder: boolean;
  notificationsDaily: boolean;
  userName: string;
  userEmail: string;
  userRole: string;
}

const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'Sylla Coffee Shop',
  storeAddress: '123 Main Street, Downtown',
  storePhone: '+1 (555) 123-4567',
  storeEmail: 'hello@sylla.com',
  businessHoursOpen: '06:00',
  businessHoursClose: '22:00',
  taxRate: 8.5,
  receiptFooter: 'Thank you for your purchase!',
  receiptShowLogo: true,
  notificationsLowStock: true,
  notificationsNewOrder: true,
  notificationsDaily: false,
  userName: 'John Manager',
  userEmail: 'john@sylla.com',
  userRole: 'Manager',
};

export default function Settings() {
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [activeTab, setActiveTab] = useState<'store' | 'business' | 'receipt' | 'notifications' | 'user'>('store');
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (field: keyof StoreSettings, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast.success('Settings saved successfully!');
  };

  const tabs = [
    { id: 'store' as const, label: 'Store Info', icon: Store },
    { id: 'business' as const, label: 'Business Hours', icon: Clock },
    { id: 'receipt' as const, label: 'Receipt', icon: FileText },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
    { id: 'user' as const, label: 'User Profile', icon: User },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
          Settings
        </h1>
        <p className="text-body-md text-muted-foreground mt-2">
          Manage your store configuration and preferences
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-card text-card-foreground rounded-2xl p-4 shadow-sm overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-accent text-accent-foreground shadow-md'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-card text-card-foreground rounded-2xl p-8 shadow-sm space-y-6">
        {/* Store Info Tab */}
        {activeTab === 'store' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Store Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-body-sm font-semibold text-foreground mb-2">Store Name</label>
                <input
                  type="text"
                  value={settings.storeName}
                  onChange={(e) => handleChange('storeName', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-body-sm font-semibold text-foreground mb-2">Store Email</label>
                <input
                  type="email"
                  value={settings.storeEmail}
                  onChange={(e) => handleChange('storeEmail', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-body-sm font-semibold text-foreground mb-2">Store Phone</label>
                <input
                  type="tel"
                  value={settings.storePhone}
                  onChange={(e) => handleChange('storePhone', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-body-sm font-semibold text-foreground mb-2">Store Address</label>
                <input
                  type="text"
                  value={settings.storeAddress}
                  onChange={(e) => handleChange('storeAddress', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Business Hours Tab */}
        {activeTab === 'business' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Business Hours</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-body-sm font-semibold text-foreground mb-2">Opening Time</label>
                <input
                  type="time"
                  value={settings.businessHoursOpen}
                  onChange={(e) => handleChange('businessHoursOpen', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-body-sm font-semibold text-foreground mb-2">Closing Time</label>
                <input
                  type="time"
                  value={settings.businessHoursClose}
                  onChange={(e) => handleChange('businessHoursClose', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="bg-muted/30 border-2 border-border rounded-lg p-4">
              <p className="text-body-sm text-foreground">
                <span className="font-semibold">Operating Hours:</span> {settings.businessHoursOpen} - {settings.businessHoursClose}
              </p>
            </div>
          </div>
        )}

        {/* Receipt Tab */}
        {activeTab === 'receipt' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Receipt Settings</h2>
            
            <div>
              <label className="block text-body-sm font-semibold text-foreground mb-2">Tax Rate (%)</label>
              <input
                type="number"
                value={settings.taxRate}
                onChange={(e) => handleChange('taxRate', parseFloat(e.target.value))}
                step="0.1"
                min="0"
                max="100"
                className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-body-sm font-semibold text-foreground mb-2">Receipt Footer Message</label>
              <textarea
                value={settings.receiptFooter}
                onChange={(e) => handleChange('receiptFooter', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none resize-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="showLogo"
                checked={settings.receiptShowLogo}
                onChange={(e) => handleChange('receiptShowLogo', e.target.checked)}
                className="w-5 h-5 rounded border-2 border-border cursor-pointer"
              />
              <label htmlFor="showLogo" className="text-body-md text-foreground cursor-pointer font-semibold">
                Show store logo on receipts
              </label>
            </div>

            <div className="bg-muted/30 border-2 border-border rounded-lg p-4 space-y-2">
              <p className="text-body-sm font-semibold text-foreground">Receipt Preview:</p>
              <div className="bg-white text-foreground p-4 rounded text-center space-y-2 text-body-sm">
                {settings.receiptShowLogo && <p className="text-2xl">$</p>}
                <p className="font-semibold">{settings.storeName}</p>
                <p className="text-xs">{settings.storeAddress}</p>
                <p className="text-xs">{settings.storePhone}</p>
                <p className="border-t border-gray-300 my-2 pt-2 text-xs">Tax Rate: {settings.taxRate}%</p>
                <p className="text-xs italic">{settings.receiptFooter}</p>
              </div>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Notification Preferences</h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg">
                <input
                  type="checkbox"
                  id="lowStock"
                  checked={settings.notificationsLowStock}
                  onChange={(e) => handleChange('notificationsLowStock', e.target.checked)}
                  className="w-5 h-5 rounded border-2 border-border cursor-pointer"
                />
                <div className="flex-1">
                  <label htmlFor="lowStock" className="text-body-md text-foreground cursor-pointer font-semibold">
                    Low Stock Alerts
                  </label>
                  <p className="text-body-sm text-muted-foreground">Get notified when products are running low</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg">
                <input
                  type="checkbox"
                  id="newOrder"
                  checked={settings.notificationsNewOrder}
                  onChange={(e) => handleChange('notificationsNewOrder', e.target.checked)}
                  className="w-5 h-5 rounded border-2 border-border cursor-pointer"
                />
                <div className="flex-1">
                  <label htmlFor="newOrder" className="text-body-md text-foreground cursor-pointer font-semibold">
                    New Order Notifications
                  </label>
                  <p className="text-body-sm text-muted-foreground">Get notified for every new transaction</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg">
                <input
                  type="checkbox"
                  id="daily"
                  checked={settings.notificationsDaily}
                  onChange={(e) => handleChange('notificationsDaily', e.target.checked)}
                  className="w-5 h-5 rounded border-2 border-border cursor-pointer"
                />
                <div className="flex-1">
                  <label htmlFor="daily" className="text-body-md text-foreground cursor-pointer font-semibold">
                    Daily Summary
                  </label>
                  <p className="text-body-sm text-muted-foreground">Receive daily sales summary at 6 PM</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* User Profile Tab */}
        {activeTab === 'user' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">User Profile</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-body-sm font-semibold text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  value={settings.userName}
                  onChange={(e) => handleChange('userName', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-body-sm font-semibold text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={settings.userEmail}
                  onChange={(e) => handleChange('userEmail', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-body-sm font-semibold text-foreground mb-2">Role</label>
                <select
                  value={settings.userRole}
                  onChange={(e) => handleChange('userRole', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="Manager">Manager</option>
                  <option value="Cashier">Cashier</option>
                  <option value="Admin">Admin</option>
                  <option value="Supervisor">Supervisor</option>
                </select>
              </div>
            </div>

            <div className="bg-secondary/10 border-2 border-secondary/30 rounded-lg p-4 flex items-start gap-3">
              <Lock className="text-secondary flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="font-semibold text-secondary">Password Management</p>
                <p className="text-body-sm text-secondary/70">To change your password, contact your administrator</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="btn-sylla-primary flex items-center gap-2 disabled:opacity-50"
        >
          <Save size={20} />
          {isSaving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}
