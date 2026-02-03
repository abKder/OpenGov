import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Save, Shield, Clock, Bell, Globe } from 'lucide-react';
import { toast } from 'react-toastify';
import styles from './Services.module.css'; // Reusing simple layout styles

const GlobalSettings = () => {
    const [settings, setSettings] = useState({
        siteName: 'OpenGov Accountability Platform',
        slaThreshold: 72,
        enablePublicRegistration: true,
        maintenanceMode: false,
        notificationEmail: 'admin@opengov.bd'
    });

    const handleSave = (e) => {
        e.preventDefault();
        toast.success("Global settings saved successfully!");
    };

    return (
        <>
            <Helmet>
                <title>Global Settings | Admin</title>
            </Helmet>

            <div className={styles.page}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Platform Settings</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>Configure platform-wide rules and parameters.</p>
                    </header>

                    <form onSubmit={handleSave} style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'grid', gap: '1.5rem' }}>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontWeight: '600', fontSize: '0.9rem' }}><Globe size={16} style={{ marginBottom: '-3px' }} /> Site Identity</label>
                                <input
                                    type="text"
                                    value={settings.siteName}
                                    onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                                    style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}
                                />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontWeight: '600', fontSize: '0.9rem' }}><Clock size={16} style={{ marginBottom: '-3px' }} /> Default SLA Threshold (Hours)</label>
                                <input
                                    type="number"
                                    value={settings.slaThreshold}
                                    onChange={(e) => setSettings({ ...settings, slaThreshold: parseInt(e.target.value) })}
                                    style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}
                                />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontWeight: '600', fontSize: '0.9rem' }}><Bell size={16} style={{ marginBottom: '-3px' }} /> Admin Notification Email</label>
                                <input
                                    type="email"
                                    value={settings.notificationEmail}
                                    onChange={(e) => setSettings({ ...settings, notificationEmail: e.target.value })}
                                    style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}
                                />
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--bg-body)', borderRadius: '0.5rem' }}>
                                <input
                                    type="checkbox"
                                    checked={settings.enablePublicRegistration}
                                    onChange={(e) => setSettings({ ...settings, enablePublicRegistration: e.target.checked })}
                                />
                                <label style={{ fontWeight: '500' }}>Enable Public Citizen Registration</label>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--bg-body)', borderRadius: '0.5rem' }}>
                                <input
                                    type="checkbox"
                                    checked={settings.maintenanceMode}
                                    onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                                />
                                <label style={{ fontWeight: '500' }}>Enable Maintenance Mode</label>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', padding: '1rem' }}>
                                <Save size={20} /> Save Configuration
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default GlobalSettings;
