import { useEffect, useState } from "react";
import { User, Mail, Bell, Lock, Save, CheckCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

function Settings() {
  const { profile, refreshProfile } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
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

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user?.email) setEmail(session.user.email);
    });

    supabase.auth
      .getUser()
      .then(({ data }) => {
        if (data?.user?.email) setEmail(data.user.email);
      })
      .catch(() => {});

    return () => subscription.unsubscribe();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage("");
    setSaveError("");
    setBusy(true);

    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        full_name: name.trim(),
        notifications_enabled: notifications,
      })
      .eq("id", (await supabase.auth.getUser()).data.user?.id);

    setBusy(false);

    if (updateError) {
      setSaveError(updateError.message);
      return;
    }

    await refreshProfile();
    setMessage("Profile settings saved successfully!");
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
              value={email}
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
          <Lock size={17} /> Your password is managed securely by Supabase Auth.
        </p>
        <p className="security-line">Role: Student</p>
        <p className="security-line">Platform: EduLearn LMS</p>
      </div>
    </section>
  );
}

export default Settings;
