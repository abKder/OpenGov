import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Activity, CheckCircle, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './HeroSection.module.css';
import { useLanguage } from '../context/LanguageContext';

const HeroSection = () => {
    const { lang, t } = useLanguage();

    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className={styles.badge}>
                        <span className={styles.pulse}></span>
                        {lang === 'EN' ? 'Official Government Portal' : 'অফিসিয়াল সরকারি পোর্টাল'}
                    </div>

                    <h1 className={styles.title}>
                        {lang === 'EN' ? (
                            <>Making Government <span className="text-gradient">Transparent</span> & Accountable</>
                        ) : (
                            <>সরকারকে <span className="text-gradient">স্বচ্ছ</span> ও জবাবদিহি করা</>
                        )}
                    </h1>

                    <p className={styles.subtitle}>
                        {t('home.heroSubtitle')}
                    </p>

                    <div className={styles.ctaGroup}>
                        <Link to="/report" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}>
                            {t('nav.report')} <ArrowRight size={20} />
                        </Link>

                        <Link to="/track" className="btn btn-outline" style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}>
                            <Search size={20} /> {t('home.trackIssue')}
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    className={styles.visual}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className={styles.dashboardCard}>
                        <div className={styles.cardHeader}>
                            <div className={styles.dotRed}></div>
                            <div className={styles.dotYellow}></div>
                            <div className={styles.dotGreen}></div>
                        </div>
                        <div className={styles.cardBody}>
                            <div className={styles.statRow}>
                                <div className={styles.statIcon} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                                    <CheckCircle size={24} />
                                </div>
                                <div>
                                    <h3>98.5%</h3>
                                    <p>{lang === 'EN' ? 'Resolution Rate' : 'সমাধানের হার'}</p>
                                </div>
                            </div>

                            <div className={styles.chartPlaceholder}>
                                <div className={styles.bar} style={{ height: '40%' }}></div>
                                <div className={styles.bar} style={{ height: '70%' }}></div>
                                <div className={styles.bar} style={{ height: '50%' }}></div>
                                <div className={styles.bar} style={{ height: '90%' }}></div>
                                <div className={styles.bar} style={{ height: '60%' }}></div>
                                <div className={styles.barActive} style={{ height: '85%' }}></div>
                            </div>

                            <div className={styles.liveTag}>
                                <Activity size={14} /> {lang === 'EN' ? 'LIVE UPDATES' : 'লাইভ আপডেট'}
                            </div>
                        </div>
                    </div>

                    <motion.div
                        className={styles.floatCard}
                        style={{ top: '20%', right: '-20px' }}
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                    >
                        <Users size={20} color="#2563eb" />
                        <div>
                            <strong>50K+</strong>
                            <span>{lang === 'EN' ? 'Active Citizens' : 'সক্রিয় নাগরিক'}</span>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
