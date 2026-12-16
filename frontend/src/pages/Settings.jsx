import { useState } from "react";
import { UserRound, Mail, Bell, LockKeyhole, Save } from "lucide-react";

function Settings() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notifications, setNotifications] = useState(true);
  const [message, setMessage] = useState("");
  const handleSave = (event) => {
    event.preventDefault();
    setMessage("Changes are applied in this preview only; they aren’t saved to an account.");
  };

  return (
    <div className="content">
      <header className="page-header">
        <div><p className="eyebrow">WORKSPACE SETTINGS</p><h2>Settings</h2><p>Adjust the preview profile form and local preferences.</p></div>
      </header>
      <section className="settings-card" aria-labelledby="profile-heading">
        <h2 id="profile-heading">Profile information</h2>
        <p className="settings-detail">No account is connected; fields are preview-only.</p>
        <form onSubmit={handleSave}>
          <label htmlFor="profile-name">Full name</label>
          <div className="settings-input"><UserRound aria-hidden="true" /><input id="profile-name" type="text" autoComplete="name" placeholder="Enter your name" value={name} onChange={(event) => setName(event.target.value)} required /></div>
          <label htmlFor="profile-email">Email address</label>
          <div className="settings-input"><Mail aria-hidden="true" /><input id="profile-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
          <button type="submit" className="settings-save"><Save aria-hidden="true" /> Save changes</button>
        </form>
        {message && <p className="settings-message" role="status">{message}</p>}
        <hr />
        <h2 id="preferences-heading">Preferences</h2>
        <label className="notification-option" htmlFor="email-notifications"><Bell aria-hidden="true" /><span>Email notifications (preview preference)</span><input id="email-notifications" type="checkbox" checked={notifications} onChange={(event) => setNotifications(event.target.checked)} /></label>
        <p className="settings-detail">This preference only changes the current preview and is not saved.</p>
        <hr />
        <h2 id="security-heading">Account information</h2>
        <p className="settings-detail"><LockKeyhole aria-hidden="true" /> Authentication and password settings aren&apos;t connected in this preview.</p>
      </section>
    </div>
  );
}

export default Settings;
