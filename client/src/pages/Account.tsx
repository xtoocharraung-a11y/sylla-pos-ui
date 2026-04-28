import { useState } from "react";
import { User, Mail, Phone, MapPin, Lock, LogOut, ArrowLeft, Edit2, Save } from "lucide-react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

/**
 * Account/Profile Page - Sylla POS
 * Warm Professional Design
 * - User profile information and management
 * - Password change functionality
 * - Account settings and preferences
 */

export default function Account() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: "John Manager",
    email: "john@sylla.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main Street, Downtown",
    role: "Manager",
    joinDate: "January 15, 2024",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const handleProfileChange = (field: string, value: string) => {
    setProfileData({ ...profileData, [field]: value });
  };

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordData({ ...passwordData, [field]: value });
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    // TODO: Save to backend
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    // TODO: Send to backend
    alert("Password changed successfully");
    setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setShowPasswordForm(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex">
        <Sidebar open={sidebarOpen} activeTab="account" setActiveTab={() => {}} />

        <main className="flex-1 transition-all duration-300">
          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={() => setLocation("/")}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <ArrowLeft size={24} className="text-foreground" />
              </button>
              <div>
                <h1 className="text-display-lg text-foreground">My Account</h1>
                <p className="text-body-md text-muted-foreground">
                  Manage your profile and account settings
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Card */}
              <div className="lg:col-span-2 card-sylla-lg">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-display-sm text-foreground">Profile Information</h2>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="btn-sylla-secondary flex items-center gap-2"
                  >
                    {isEditing ? (
                      <>
                        <Save size={18} />
                        Save
                      </>
                    ) : (
                      <>
                        <Edit2 size={18} />
                        Edit
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label className="text-body-sm font-semibold text-foreground mb-2 block">
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profileData.fullName}
                        onChange={(e) => handleProfileChange("fullName", e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    ) : (
                      <p className="text-body-md text-foreground">{profileData.fullName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-body-sm font-semibold text-foreground mb-2 block flex items-center gap-2">
                      <Mail size={16} />
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => handleProfileChange("email", e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    ) : (
                      <p className="text-body-md text-foreground">{profileData.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-body-sm font-semibold text-foreground mb-2 block flex items-center gap-2">
                      <Phone size={16} />
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => handleProfileChange("phone", e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    ) : (
                      <p className="text-body-md text-foreground">{profileData.phone}</p>
                    )}
                  </div>

                  {/* Address */}
                  <div>
                    <label className="text-body-sm font-semibold text-foreground mb-2 block flex items-center gap-2">
                      <MapPin size={16} />
                      Address
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profileData.address}
                        onChange={(e) => handleProfileChange("address", e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    ) : (
                      <p className="text-body-md text-foreground">{profileData.address}</p>
                    )}
                  </div>

                  {/* Role */}
                  <div>
                    <label className="text-body-sm font-semibold text-foreground mb-2 block flex items-center gap-2">
                      <User size={16} />
                      Role
                    </label>
                    <p className="text-body-md text-foreground">{profileData.role}</p>
                  </div>

                  {/* Join Date */}
                  <div>
                    <label className="text-body-sm font-semibold text-foreground mb-2 block">
                      Member Since
                    </label>
                    <p className="text-body-md text-muted-foreground">{profileData.joinDate}</p>
                  </div>

                  {isEditing && (
                    <div className="pt-4 flex gap-3">
                      <button
                        onClick={handleSaveProfile}
                        className="btn-sylla-primary flex-1"
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="btn-sylla-secondary flex-1"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Sidebar Actions */}
              <div className="space-y-4">
                {/* Password Change Card */}
                <div className="card-sylla">
                  <h3 className="text-display-sm text-foreground mb-4 flex items-center gap-2">
                    <Lock size={20} />
                    Security
                  </h3>
                  <button
                    onClick={() => setShowPasswordForm(!showPasswordForm)}
                    className="w-full btn-sylla-secondary text-center"
                  >
                    Change Password
                  </button>
                </div>

                {/* Password Form */}
                {showPasswordForm && (
                  <div className="card-sylla bg-accent/5 border-2 border-accent/20">
                    <h4 className="text-body-sm font-semibold text-foreground mb-4">
                      Change Password
                    </h4>
                    <div className="space-y-3">
                      <input
                        type="password"
                        placeholder="Current Password"
                        value={passwordData.currentPassword}
                        onChange={(e) => handlePasswordChange("currentPassword", e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-body-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="password"
                        placeholder="New Password"
                        value={passwordData.newPassword}
                        onChange={(e) => handlePasswordChange("newPassword", e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-body-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="password"
                        placeholder="Confirm Password"
                        value={passwordData.confirmPassword}
                        onChange={(e) => handlePasswordChange("confirmPassword", e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-body-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <div className="flex gap-2 pt-2">
                        <button
                          onClick={handleChangePassword}
                          className="flex-1 btn-sylla-primary text-sm"
                        >
                          Update
                        </button>
                        <button
                          onClick={() => setShowPasswordForm(false)}
                          className="flex-1 btn-sylla-secondary text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Account Status */}
                <div className="card-sylla">
                  <h3 className="text-body-sm font-semibold text-foreground mb-3">
                    Account Status
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-body-sm text-muted-foreground">Status</span>
                      <span className="badge-sylla bg-secondary/20 text-secondary">Active</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-body-sm text-muted-foreground">Permissions</span>
                      <span className="text-body-sm text-foreground font-semibold">Full Access</span>
                    </div>
                  </div>
                </div>

                {/* Logout Button */}
                <button className="w-full btn-sylla-secondary flex items-center justify-center gap-2 text-destructive hover:bg-destructive/10">
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
