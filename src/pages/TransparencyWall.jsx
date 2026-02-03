import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Filter, Search, ShieldCheck, MapPin, Calendar, ArrowRight } from 'lucide-react';
import styles from './TransparencyWall.module.css';
import Skeleton from '../components/Skeleton';
import { useLanguage } from '../context/LanguageContext';

const TransparencyWall = () => {
    const { t, lang } = useLanguage();
    const [loading, setLoading] = useState(true);
    const [reports, setReports] = useState([]);

    useEffect(() => {
        // Simulate real-time data loading with localized dummy data
        const timer = setTimeout(() => {
            setReports([
                {
                    id: 1,
                    title: lang === 'EN' ? "Bridge Repair Completed in Gulshan" : "গুলশানে সেতু মেরামতের কাজ শেষ",
                    dept: "DNCC",
                    location: lang === 'EN' ? "Gulshan, Dhaka" : "গুলশান, ঢাকা",
                    date: lang === 'EN' ? "Jan 28, 2026" : "২৮ জানুয়ারি, ২০২৬",
                    status: "Verified",
                    impact: lang === 'EN' ? "20,000+ daily commuters" : "২০,০০০+ দৈনিক যাত্রী"
                },
                {
                    id: 2,
                    title: lang === 'EN' ? "Police Patrol Efficiency Increased" : "পুলিশ টহল দক্ষতা বৃদ্ধি",
                    dept: "Police",
                    location: lang === 'EN' ? "Chattogram City" : "চট্টগ্রাম শহর",
                    date: lang === 'EN' ? "Jan 30, 2026" : "৩০ জানুয়ারি, ২০২৬",
                    status: "Verified",
                    impact: lang === 'EN' ? "Reduced local crime by 15%" : "স্থানীয় অপরাধ ১৫% হ্রাস"
                },
                {
                    id: 3,
                    title: lang === 'EN' ? "Illegal Encroachment Removed" : "অবৈধ দখল উচ্ছেদ",
                    dept: "Land Ministry",
                    location: lang === 'EN' ? "Sylhet Bypass" : "সিলেট বাইপাস",
                    date: lang === 'EN' ? "Feb 01, 2026" : "১ ফেব্রুয়ারি, ২০২৬",
                    status: "Verified",
                    impact: lang === 'EN' ? "Restored 2 acres of public land" : "২ একর খাস জমি উদ্ধার"
                }
            ]);
            setLoading(false);
        }, 1200);
        return () => clearTimeout(timer);
    }, [lang]);

    return (
        <>
            <Helmet>
                <title>{t('transparency.title')} | OpenGov</title>
            </Helmet>

            <div className={styles.page}>
                <div className="container">
                    <header className={styles.header}>
                        <div className={styles.heroText}>
                            <h1 className="text-gradient reveal reveal-visible">{t('transparency.title')}</h1>
                            <p className="reveal reveal-visible">{t('transparency.subtitle')}</p>
                        </div>
                    </header>

                    <div className={`${styles.filterBar} reveal reveal-visible`}>
                        <div className={styles.searchGroup}>
                            <Search size={18} />
                            <input type="text" placeholder={t('transparency.searchPlaceholder')} />
                        </div>
                        <button className="btn btn-outline" style={{ padding: '0.6rem 1rem' }}>
                            <Filter size={18} /> {t('common.filter')}
                        </button>
                    </div>

                    <div className={styles.reportList}>
                        {loading ? (
                            [1, 2, 3].map(i => (
                                <div key={i} className={styles.reportCard} style={{ padding: '2rem' }}>
                                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                                        <Skeleton type="avatar" width="60px" height="60px" />
                                        <div style={{ flex: 1 }}>
                                            <Skeleton type="title" width="60%" />
                                            <Skeleton type="text" width="40%" />
                                            <Skeleton type="text" width="80%" />
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            reports.map(report => (
                                <div key={report.id} className={`${styles.reportCard} reveal reveal-visible`}>
                                    <div className={styles.cardHeader}>
                                        <div className={styles.deptIcon}>
                                            <ShieldCheck size={24} color="var(--color-success)" />
                                        </div>
                                        <div>
                                            <span className={styles.deptName}>{report.dept}</span>
                                            <h3 className={styles.reportTitle}>{report.title}</h3>
                                        </div>
                                    </div>

                                    <div className={styles.cardInfo}>
                                        <div className={styles.infoItem}><MapPin size={16} /> {report.location}</div>
                                        <div className={styles.infoItem}><Calendar size={16} /> {report.date}</div>
                                    </div>

                                    <div className={styles.impactBox}>
                                        <strong>{t('transparency.impact')}:</strong> {report.impact}
                                    </div>

                                    <div className={styles.cardFooter}>
                                        <span className={styles.statusTag}>{t('transparency.verified')}</span>
                                        <button className={styles.viewBtn}>{t('transparency.viewProof')} <ArrowRight size={16} /></button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default TransparencyWall;
