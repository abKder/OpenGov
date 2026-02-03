import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Activity, TrendingUp, Users, Clock } from 'lucide-react';
import styles from './TransparencyWall.module.css'; // Reusing simple grid styles
import Skeleton from '../components/Skeleton';
import { useLanguage } from '../context/LanguageContext';

const Analytics = () => {
    const { t, lang } = useLanguage();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setLoading(false), 1200);
    }, []);

    const depts = [
        { name: lang === 'EN' ? "Health & Family Welfare" : "স্বাস্থ্য ও পরিবার কল্যাণ", rate: 94 },
        { name: lang === 'EN' ? "Roads & Highways" : "সড়ক ও জনপথ", rate: 78 },
        { name: lang === 'EN' ? "Power Division" : "বিদ্যুৎ বিভাগ", rate: 91 },
        { name: lang === 'EN' ? "Environment & Forest" : "পরিবেশ ও বন", rate: 85 }
    ];

    return (
        <>
            <Helmet>
                <title>{t('nav.analytics')} | OpenGov</title>
            </Helmet>

            <div className={styles.page}>
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h1 className="text-gradient reveal reveal-visible" style={{ fontSize: '3rem', fontWeight: '900', letterSpacing: '-0.02em' }}>
                            {t('analytics.title')}
                        </h1>
                        <p className="reveal reveal-visible" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
                            {t('analytics.subtitle')}
                        </p>
                    </header>

                    {loading ? (
                        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                            {[1, 2, 3, 4].map(i => <Skeleton key={i} type="card" height="300px" />)}
                        </div>
                    ) : (
                        <>
                            <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', marginBottom: '3rem' }}>
                                <div className="reveal reveal-visible" style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '2rem', border: '1px solid var(--border-color)', textAlign: 'center', transitionDelay: '0ms' }}>
                                    <Activity size={32} color="var(--color-primary)" style={{ marginBottom: '1rem' }} />
                                    <h2 style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-primary)' }}>88.4%</h2>
                                    <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{t('analytics.resolutionRate')}</p>
                                </div>
                                <div className="reveal reveal-visible" style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '2rem', border: '1px solid var(--border-color)', textAlign: 'center', transitionDelay: '100ms' }}>
                                    <Clock size={32} color="var(--color-secondary)" style={{ marginBottom: '1rem' }} />
                                    <h2 style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-primary)' }}>42h</h2>
                                    <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{t('analytics.responseTime')}</p>
                                </div>
                                <div className="reveal reveal-visible" style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '2rem', border: '1px solid var(--border-color)', textAlign: 'center', transitionDelay: '200ms' }}>
                                    <Users size={32} color="var(--color-success)" style={{ marginBottom: '1rem' }} />
                                    <h2 style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-primary)' }}>1.2M</h2>
                                    <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{t('analytics.citizenVoices')}</p>
                                </div>
                                <div className="reveal reveal-visible" style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '2rem', border: '1px solid var(--border-color)', textAlign: 'center', transitionDelay: '300ms' }}>
                                    <TrendingUp size={32} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
                                    <h2 style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-primary)' }}>+12%</h2>
                                    <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{t('analytics.trustIndex')}</p>
                                </div>
                            </div>

                            <div className="reveal reveal-visible" style={{ background: 'var(--bg-surface)', padding: '3rem', borderRadius: '2rem', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '2.5rem', transitionDelay: '400ms' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)' }}>{t('analytics.deptPerformance')}</h3>
                                    <button className="btn btn-outline" style={{ fontSize: '0.85rem' }}>{t('analytics.download')}</button>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                    {depts.map((dept, i) => (
                                        <div key={i}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '1rem', fontWeight: 600 }}>
                                                <span style={{ color: 'var(--text-primary)' }}>{dept.name}</span>
                                                <span style={{ color: 'var(--color-primary)', fontWeight: 800 }}>{dept.rate}%</span>
                                            </div>
                                            <div style={{ height: '12px', background: 'var(--bg-body)', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                                                <div style={{ height: '100%', width: `${dept.rate}%`, background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', borderRadius: '6px' }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default Analytics;
