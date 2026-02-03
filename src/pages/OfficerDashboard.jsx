import React from 'react';
import { toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';
import { Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Dashboard.module.css';
import { useLanguage } from '../context/LanguageContext';

const OfficerDashboard = () => {
    const { t, lang } = useLanguage();

    const tasks = [
        {
            title: lang === 'EN' ? "Pothole Repair at Mirpur 12" : "মিরপুর ১২-এ গর্ত মেরামত",
            priority: "High Priority",
            time: lang === 'EN' ? "Today" : "আজ",
            due: lang === 'EN' ? "2 days" : "২ দিন"
        },
        {
            title: lang === 'EN' ? "Traffic Signal Repair" : "ট্রাফিক সিগন্যাল মেরামত",
            priority: "Normal",
            time: lang === 'EN' ? "Yesterday" : "গতকাল",
            due: lang === 'EN' ? "3 days" : "৩ দিন"
        }
    ];

    return (
        <>
            <Helmet>
                <title>{t('dashboard.officer')} | OpenGov</title>
            </Helmet>

            <div className={styles.dashboard}>
                <div className="container">
                    <header className={styles.header}>
                        <div className={styles.welcome}>
                            <h1 className="reveal reveal-visible">{t('dashboard.officer')}</h1>
                            <p className="reveal reveal-visible">{t('dashboard.dept')}: {lang === 'EN' ? 'Roads & Highways' : 'সড়ক ও জনপথ'}</p>
                        </div>
                        <div className="reveal reveal-visible" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <Link to="/profile" className="btn btn-outline" style={{ borderRadius: '1rem' }}>
                                <User size={18} /> {t('dashboard.myProfile')}
                            </Link>
                            <div className={styles.statTag} style={{ borderRadius: '1rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                                <span style={{ fontWeight: '800', color: 'var(--color-success)', fontSize: '0.85rem' }}>98% {t('dashboard.slaMet')}</span>
                            </div>
                        </div>
                    </header>

                    <div className={styles.statGrid}>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '0ms' }}>
                            <div className={styles.statValue}>5</div>
                            <div className={styles.statLabel}>{t('dashboard.pendingTasks')}</div>
                        </div>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '100ms' }}>
                            <div className={styles.statValue} style={{ color: 'var(--color-warning)' }}>2</div>
                            <div className={styles.statLabel}>{t('dashboard.dueToday')}</div>
                        </div>
                        <div className={`${styles.statCard} reveal reveal-visible`} style={{ transitionDelay: '200ms' }}>
                            <div className={styles.statValue} style={{ color: 'var(--color-success)' }}>145</div>
                            <div className={styles.statLabel}>{t('dashboard.totalResolved')}</div>
                        </div>
                    </div>

                    <section className="reveal reveal-visible" style={{ transitionDelay: '300ms' }}>
                        <h2 className={styles.sectionTitle}>{t('dashboard.assignedTasks')}</h2>
                        <div className={styles.list}>
                            {tasks.map((task, i) => (
                                <div key={i} className={styles.listItem}>
                                    <div className={styles.itemInfo}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            <h4 style={{ fontWeight: 700 }}>{task.title}</h4>
                                            {task.priority === "High Priority" && (
                                                <span className={styles.itemStatus} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', fontWeight: 800, fontSize: '0.7rem' }}>
                                                    {t('dashboard.highPriority')}
                                                </span>
                                            )}
                                        </div>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                                            {lang === 'EN' ? 'Assigned' : 'বরাদ্দকৃত'}: {task.time} • <Clock size={14} style={{ marginBottom: '-2px' }} /> {lang === 'EN' ? 'Due in' : 'বাকি'} {task.due}
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button
                                            onClick={() => toast.info(lang === 'EN' ? "Investigation started..." : "তদন্ত শুরু হয়েছে...")}
                                            className="btn btn-outline"
                                            style={{ fontSize: '0.8rem', padding: '0.4rem 1rem', borderRadius: '2rem', fontWeight: 700 }}
                                        >
                                            {t('dashboard.inspect')}
                                        </button>
                                        <button
                                            onClick={() => toast.success(lang === 'EN' ? "Status updated to: In Progress" : "অবস্থা আপডেট করা হয়েছে: চলমান")}
                                            className="btn btn-primary"
                                            style={{ fontSize: '0.8rem', padding: '0.4rem 1rem', borderRadius: '2rem', fontWeight: 700 }}
                                        >
                                            {t('dashboard.update')}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="reveal reveal-visible" style={{ marginTop: '3rem', transitionDelay: '400ms' }}>
                        <h2 className={styles.sectionTitle}>{t('dashboard.performance')}</h2>
                        <div className={styles.statGrid}>
                            <div className={styles.statCard} style={{ padding: '2rem', textAlign: 'center' }}>
                                <div style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--color-primary)' }}>94%</div>
                                <div className={styles.statLabel} style={{ fontWeight: 700 }}>{t('dashboard.resSpeed')}</div>
                            </div>
                            <div className={styles.statCard} style={{ padding: '2rem', textAlign: 'center' }}>
                                <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#eab308' }}>4.9/5</div>
                                <div className={styles.statLabel} style={{ fontWeight: 700 }}>{t('dashboard.citizenRating')}</div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
};

export default OfficerDashboard;
