import React from 'react';
import { toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';
import { User, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Dashboard.module.css';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const CitizenDashboard = () => {
    const { t, lang } = useLanguage();
    const { user } = useAuth();

    const activity = [
        {
            title: lang === 'EN' ? "Broken Road on Mirpur 10" : "মিরপুর ১০-এ ভাঙা রাস্তা",
            dept: lang === 'EN' ? "Roads & Highways" : "সড়ক ও জনপথ",
            time: lang === 'EN' ? "2 days ago" : "২ দিন আগে",
            status: "In Progress"
        },
        {
            title: lang === 'EN' ? "Street Lights Malfunction" : "রাস্তার বাতি অকেজো",
            dept: "DNCC",
            time: lang === 'EN' ? "1 week ago" : "১ সপ্তাহ আগে",
            status: "Resolved"
        }
    ];

    return (
        <>
            <Helmet>
                <title>{t('dashboard.citizen')} | OpenGov</title>
            </Helmet>

            <div className={styles.dashboard}>
                <div className="container">
                    <header className={styles.header}>
                        <div className={styles.welcome}>
                            <h1 className="reveal reveal-visible">{t('dashboard.hello')}, {user?.name || (lang === 'EN' ? 'Citizen' : 'নাগরিক')} 👋</h1>
                            <p className="reveal reveal-visible">{t('dashboard.trackContribution')}</p>
                        </div>
                        <div className="reveal reveal-visible" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <Link to="/profile" className="btn btn-outline" style={{ borderRadius: '1rem' }}>
                                <User size={18} /> {t('dashboard.myProfile')}
                            </Link>
                            <Link to="/report" className="btn btn-primary" style={{ borderRadius: '1rem' }}>
                                <Plus size={18} /> {t('dashboard.newReport')}
                            </Link>
                        </div>
                    </header>

                    <div className={styles.statGrid}>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '0ms' }}>
                            <div className={styles.statValue}>12</div>
                            <div className={styles.statLabel}>{t('dashboard.totalReports')}</div>
                        </div>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '100ms' }}>
                            <div className={styles.statValue} style={{ color: 'var(--color-success)' }}>8</div>
                            <div className={styles.statLabel}>{t('dashboard.resolvedIssues')}</div>
                        </div>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '200ms' }}>
                            <div className={styles.statValue} style={{ color: 'var(--color-warning)' }}>3</div>
                            <div className={styles.statLabel}>{t('dashboard.inProgress')}</div>
                        </div>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '300ms' }}>
                            <div className={styles.statValue} style={{ color: 'var(--color-secondary)' }}>4.8</div>
                            <div className={styles.statLabel}>{t('dashboard.impactScore')}</div>
                        </div>
                    </div>

                    <section className="reveal reveal-visible" style={{ transitionDelay: '400ms' }}>
                        <h2 className={styles.sectionTitle}>{t('dashboard.recentActivity')}</h2>
                        <div className={styles.list}>
                            {activity.map((act, i) => (
                                <div key={i} className={styles.listItem}>
                                    <div className={styles.itemInfo}>
                                        <h4 style={{ fontWeight: 700 }}>{act.title}</h4>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{act.dept} • {act.time}</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        {act.status === "Resolved" ? (
                                            <button
                                                onClick={() => toast.success(lang === 'EN' ? "Thank you for your rating!" : "আপনার রেটিংয়ের জন্য ধন্যবাদ!")}
                                                className="btn btn-outline"
                                                style={{ color: '#eab308', borderColor: '#eab308', fontSize: '0.8rem', padding: '0.4rem 1rem', borderRadius: '2rem', fontWeight: 700 }}
                                            >
                                                {t('dashboard.rateService')}
                                            </button>
                                        ) : (
                                            <span className={styles.itemStatus} style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', fontWeight: 700 }}>
                                                {lang === 'EN' ? act.status : 'চলমান'}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="reveal reveal-visible" style={{ marginTop: '3rem', transitionDelay: '500ms' }}>
                        <div className={styles.list} style={{ background: 'var(--bg-surface)', borderColor: 'var(--color-primary)', borderLeft: '4px solid var(--color-primary)' }}>
                            <h2 className={styles.sectionTitle} style={{ padding: '1.5rem 1.5rem 0.5rem', color: 'var(--color-primary)', fontSize: '1.25rem' }}>
                                {t('dashboard.volunteering')}
                            </h2>
                            <div className={styles.listItem} style={{ border: 'none' }}>
                                <div className={styles.itemInfo}>
                                    <h4 style={{ fontWeight: 700 }}>{lang === 'EN' ? "Tree Plantation Drive" : "বৃক্ষরোপণ কর্মসূচি"}</h4>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                                        {lang === 'EN' ? "DNCC • Tomorrow at 10 AM" : "ডিএনসিসি • আগামীকাল সকাল ১০টা"}
                                    </span>
                                </div>
                                <button
                                    onClick={() => toast.success(lang === 'EN' ? "You have signed up as a volunteer!" : "আপনি স্বেচ্ছাসেবক হিসেবে নিবন্ধিত হয়েছেন!")}
                                    className="btn btn-primary"
                                    style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem', borderRadius: '2rem' }}
                                >
                                    {t('dashboard.joinProject')}
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
};

export default CitizenDashboard;
