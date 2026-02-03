import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Users, Building, ShieldAlert, BarChart3, Settings, User, PlusCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Dashboard.module.css';
import { useGlobal } from '../context/GlobalContext';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
    const { t, lang } = useLanguage();
    const { services, addService } = useGlobal();
    const [showAddService, setShowAddService] = useState(false);
    const [newService, setNewService] = useState({ name: '', desc: '', icon: 'PlusCircle' });

    const handleAddService = (e) => {
        e.preventDefault();
        addService(newService);
        setShowAddService(false);
        setNewService({ name: '', desc: '', icon: 'PlusCircle' });
        toast.success(lang === 'EN' ? "New service added successfully!" : "নতুন সেবা সফলভাবে যোগ করা হয়েছে!");
    };

    return (
        <>
            <Helmet>
                <title>{t('dashboard.admin')} | OpenGov</title>
            </Helmet>

            <div className={styles.dashboard}>
                <div className="container">
                    <header className={styles.header}>
                        <div className={styles.welcome}>
                            <h1 className="reveal reveal-visible">{t('dashboard.adminTools')}</h1>
                            <p className="reveal reveal-visible">{lang === 'EN' ? 'Platform Oversight & Governance' : 'প্ল্যাটফর্ম তদারকি ও শাসন'}</p>
                        </div>
                        <div className="reveal reveal-visible" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <Link to="/profile" className="btn btn-outline" style={{ borderRadius: '1rem' }}>
                                <User size={18} /> {t('dashboard.myProfile')}
                            </Link>
                            <Link to="/admin/settings" className="btn btn-primary" style={{ borderRadius: '1rem' }}>
                                <Settings size={18} /> {t('dashboard.globalSettings')}
                            </Link>
                        </div>
                    </header>

                    <div className={styles.statGrid}>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '0ms' }}>
                            <div className={styles.statValue}>542</div>
                            <div className={styles.statLabel}>{t('dashboard.totalOfficers')}</div>
                        </div>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '100ms' }}>
                            <div className={styles.statValue}>{services.length}</div>
                            <div className={styles.statLabel}>{t('dashboard.activeServices')}</div>
                        </div>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '200ms' }}>
                            <div className={styles.statValue} style={{ color: 'var(--color-danger)' }}>15</div>
                            <div className={styles.statLabel}>{t('dashboard.escalatedDisputes')}</div>
                        </div>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '300ms' }}>
                            <div className={styles.statValue}>92k</div>
                            <div className={styles.statLabel}>{t('dashboard.totalUsers')}</div>
                        </div>
                    </div>

                    <section className={styles.adminGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                        {/* Service Management */}
                        <div className={`${styles.list} reveal reveal-visible`} style={{ transitionDelay: '400ms' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 1.5rem 0.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                                <h2 className={styles.sectionTitle} style={{ padding: 0 }}>{t('dashboard.serviceManagement')}</h2>
                                <button onClick={() => setShowAddService(!showAddService)} className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', borderRadius: '2rem', fontWeight: 700 }}>
                                    <PlusCircle size={16} /> {t('dashboard.addService')}
                                </button>
                            </div>

                            {showAddService && (
                                <form onSubmit={handleAddService} style={{ padding: '1.5rem', background: 'var(--bg-body)', margin: '1rem', borderRadius: '1rem', border: '2px dashed var(--border-color)' }}>
                                    <input
                                        type="text"
                                        placeholder={lang === 'EN' ? "Service Name" : "সেবার নাম"}
                                        className={styles.miniInput}
                                        value={newService.name}
                                        onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                                        required
                                        style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', width: '100%', marginBottom: '0.5rem', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                                    />
                                    <textarea
                                        placeholder={lang === 'EN' ? "Description" : "বিবরণ"}
                                        className={styles.miniInput}
                                        value={newService.desc}
                                        onChange={(e) => setNewService({ ...newService, desc: e.target.value })}
                                        required
                                        style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', width: '100%', marginBottom: '0.5rem', background: 'var(--bg-surface)', color: 'var(--text-primary)', minHeight: '80px' }}
                                    />
                                    <button type="submit" className="btn btn-primary" style={{ width: '100%', borderRadius: '0.5rem' }}>{t('dashboard.confirmAddition')}</button>
                                </form>
                            )}

                            {services.slice(-3).reverse().map((s, i) => (
                                <div key={i} className={styles.listItem}>
                                    <div className={styles.itemInfo}>
                                        <h4 style={{ fontWeight: 700 }}>{lang === 'EN' ? s.name : (s.nameBn || s.name)}</h4>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{lang === 'EN' ? 'Status: Active' : 'অবস্থা: সক্রিয়'}</span>
                                    </div>
                                    <CheckCircle size={18} color="var(--color-success)" />
                                </div>
                            ))}
                        </div>

                        {/* Officer Verification */}
                        <div className={`${styles.list} reveal reveal-visible`} style={{ transitionDelay: '500ms' }}>
                            <h2 className={styles.sectionTitle} style={{ padding: '1.5rem 1.5rem 0.5rem' }}>{t('dashboard.officerVerification')}</h2>
                            {[
                                { name: lang === 'EN' ? "Maj. Karim Ahmed" : "মেজর করিম আহমেদ", dept: lang === 'EN' ? "Police" : "পুলিশ", status: "Pending" },
                                { name: lang === 'EN' ? "Dr. Selina Begum" : "ডাঃ সেলিনা বেগম", dept: lang === 'EN' ? "Health" : "স্বাস্থ্য", status: "Pending" }
                            ].map((off, i) => (
                                <div key={i} className={styles.listItem}>
                                    <div className={styles.itemInfo}>
                                        <h4 style={{ fontWeight: 700 }}>{off.name}</h4>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                                            {off.dept} {lang === 'EN' ? 'Department' : 'বিভাগ'}
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button
                                            onClick={() => toast.success(lang === 'EN' ? "Officer verified!" : "কর্মকর্তা যাচাই করা হয়েছে!")}
                                            className="btn btn-primary"
                                            style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', borderRadius: '2rem', fontWeight: 700 }}
                                        >
                                            {lang === 'EN' ? 'Verify' : 'যাচাই করুন'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Flagged Reports */}
                    <section className="reveal reveal-visible" style={{ marginTop: '3rem', transitionDelay: '600ms' }}>
                        <div className={styles.list} style={{ background: 'var(--bg-surface)', borderColor: 'var(--color-danger)', borderLeft: '4px solid var(--color-danger)' }}>
                            <h2 className={styles.sectionTitle} style={{ padding: '1.5rem 1.5rem 0.5rem', color: 'var(--color-danger)', fontSize: '1.25rem' }}>
                                {t('dashboard.flaggedReports')}
                            </h2>
                            <div className={styles.listItem} style={{ border: 'none' }}>
                                <div className={styles.itemInfo}>
                                    <h4 style={{ fontWeight: 700 }}>{lang === 'EN' ? "Irrelevant Complaint #482" : "অপ্রাসঙ্গিক অভিযোগ #৪৮২"}</h4>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                                        {lang === 'EN' ? "3 Flags • Reported by Anti-Spam" : "৩টি ফ্ল্যাগ • অ্যান্টি-স্প্যাম দ্বারা রিপোর্ট করা"}
                                    </span>
                                </div>
                                <button
                                    className="btn btn-outline"
                                    style={{ color: 'var(--color-danger)', borderColor: 'var(--color-danger)', padding: '0.4rem 1rem', fontSize: '0.8rem', borderRadius: '2rem', fontWeight: 700 }}
                                >
                                    {lang === 'EN' ? 'Remove' : 'সরিয়ে ফেলুন'}
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
};

export default AdminDashboard;
