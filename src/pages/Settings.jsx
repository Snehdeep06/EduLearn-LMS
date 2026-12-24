import { useEffect, useState } from "react";
import { User, Mail, Bell, Lock, Save, CheckCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Settings() {
  const { profile, user, updateProfile } = useAuth();
  const [name, setName] = useState("");
  const [notifications, setNotifications] = useState(true);
  const [message, setMessage] = useState("");
  const [saveError, setSaveError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.full_name || "");
      setNotifications(profile.notifications_enabled ?? true);
    }
  }, [profile]);

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage("");
    setSaveError("");

    if (name.trim().length < 2) {
      setSaveError("Full name must be at least 2 characters.");
      return;
    }

    setBusy(true);
    try {
      await updateProfile({
        name: name.trim(),
        notifications_enabled: notifications,
      });
      setMessage("Profile settings saved successfully!");
    } catch (saveError) {
      setSaveError(saveError.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="content">
      <div className="welcome">
        <div>
          <h1>Account Settings</h1>
          <p>Manage your profile and preferences.</p>
        </div>
        <Lock size={44} className="welcome-icon" />
      </div>

      <div className="settings-card">
        <h2>Profile Information</h2>

        <form onSubmit={handleSave}>
          <label>Full Name</label>
          <div className="settings-input">
            <User size={20} />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="settings-input">
            <Mail size={20} />
            <input
              type="email"
              value={user?.email || ""}
              disabled
              title="Email cannot be changed"
            />
          </div>

          <button type="submit" className="settings-save" disabled={busy}>
            <Save size={18} /> {busy ? "Saving…" : "Save Changes"}
          </button>
        </form>

        {message && (
          <p className="settings-message success">
            <CheckCircle size={16} /> {message}
          </p>
        )}
        {saveError && (
          <p className="settings-message error">
            <Lock size={16} /> {saveError}
          </p>
        )}

        <hr />

        <h2>Preferences</h2>

        <label className="notification-option">
          <Bell size={20} />
          <span>Email Notifications</span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
        </label>

        <hr />

        <h2>Security</h2>
        <p className="security-line">
          <Lock size={17} /> Your password is stored securely with hashing on the EduLearn API.
        </p>
        <p className="security-line">
          Role: {profile?.role ? profile.role[0].toUpperCase() + profile.role.slice(1) : "Student"}
        </p>
        <p className="security-line">Platform: EduLearn LMS</p>
      </div>
    </section>
  );
}

export default Settings;
