import React, { useEffect, useState } from "react";
import "../styles/admin.css";
import { getSettings, updateSettings } from "../api/settingsApi";

export default function Settings() {
  const [settings, setSettings] = useState({});
  const [logo, setLogo] = useState(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const res = await getSettings();
    setSettings(res.data);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSave = async () => {
    const data = new FormData();
    Object.keys(settings).forEach((key) => {
      data.append(key, settings[key]);
    });
    if (logo) data.append("logo", logo);

    await updateSettings(data);
    alert("Settings updated successfully");
    loadSettings();
  };

  return (
    <div className="content">

      <div className="page-header">
        <div>
          <h3>Settings</h3>
          <p>Store configuration</p>
        </div>
      </div>

      <div className="form-card">
        <h4>Store Settings</h4>

        <div className="form-grid">
          <div className="form-group">
            <label>Store Name</label>
            <input
              name="storeName"
              value={settings.storeName || ""}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Contact Email</label>
            <input
              name="email"
              type="email"
              value={settings.email || ""}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              name="phone"
              value={settings.phone || ""}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Delivery Charge (₹)</label>
            <input
              type="number"
              name="deliveryCharge"
              value={settings.deliveryCharge || ""}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Tax (%)</label>
            <input
              type="number"
              name="taxPercent"
              value={settings.taxPercent || ""}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Logo</label>
            <input type="file" onChange={(e) => setLogo(e.target.files[0])} />
            {settings.logo && (
              <img
                src={`http://localhost:5000${settings.logo}`}
                alt="logo"
                style={{ width: 60, marginTop: 8 }}
              />
            )}
          </div>

          <div className="form-group full">
            <label>
              <input
                type="checkbox"
                name="maintenance"
                checked={settings.maintenance || false}
                onChange={handleChange}
              />{" "}
              Maintenance Mode
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button className="btn-green" onClick={handleSave}>
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
