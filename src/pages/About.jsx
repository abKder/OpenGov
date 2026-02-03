import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Target, Award, Shield, CheckCircle, Globe, Zap, FileText } from 'lucide-react';
import styles from './About.module.css';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
    const { lang, t } = useLanguage();

    return (
        <>
            <Helmet>
                <title>{t('nav.about')} | OpenGov</title>
            </Helmet>

            <div className={styles.page}>
                <div className="container">
                    <header className={styles.hero} style={{ textAlign: 'center', marginBottom: '5rem', padding: '4rem 0' }}>
                        <h1 className="text-gradient reveal reveal-visible" style={{ fontSize: '4rem', fontWeight: 950, letterSpacing: '-0.05em', marginBottom: '1.5rem' }}>{t('aboutPage.mission')}</h1>
                        <p className={`${styles.lead} reveal reveal-visible`} style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.5, fontWeight: 500 }}>
                            {t('aboutPage.lead')}
                        </p>
                    </header>

                    <section className={`${styles.visionSection} reveal reveal-visible`} style={{ marginBottom: '6rem' }}>
                        <div className={styles.visionCard} style={{ background: 'var(--bg-surface)', padding: '3rem', borderRadius: '2rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-xl)', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, right: 0, width: '200px', height: '200px', background: 'radial-gradient(circle, var(--color-primary-light) 0%, transparent 70%)', opacity: 0.1, pointerEvents: 'none' }}></div>
                            <Target size={64} className={styles.icon} color="var(--color-primary)" style={{ marginBottom: '2rem' }} />
                            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>{t('aboutPage.visionTitle')}</h2>
                            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.7, fontWeight: 500 }}>
                                {lang === 'EN'
                                    ? <>Directly aligned with the <strong>Smart Bangladesh Vision 2041</strong>, we aim to create a paperless, transparent, and citizen-centric administrative framework.</>
                                    : <><strong>স্মার্ট বাংলাদেশ রূপকল্প ২০৪১</strong>-এর সাথে সরাসরি সামঞ্জস্য রেখে, আমরা একটি কাগজবিহীন, স্বচ্ছ এবং নাগরিক-কেন্দ্রিক প্রশাসনিক কাঠামো তৈরির লক্ষ্য রাখি।</>}
                            </p>
                        </div>
                    </section>

                    <div className={styles.alignmentGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '6rem' }}>
                        <div className={`${styles.alignItem} reveal reveal-visible`} style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '1.5rem', border: '1px solid var(--border-color)', display: 'flex', gap: '1.5rem' }}>
                            <div style={{ background: 'rgba(34, 197, 94, 0.1)', padding: '1rem', borderRadius: '1rem', height: 'fit-content' }}>
                                <Award size={32} color="var(--color-success)" />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>{t('aboutPage.a2i')}</h4>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 500 }}>{t('aboutPage.a2iDesc')}</p>
                            </div>
                        </div>
                        <div className={`${styles.alignItem} reveal reveal-visible`} style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '1.5rem', border: '1px solid var(--border-color)', display: 'flex', gap: '1.5rem' }}>
                            <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '1rem', borderRadius: '1rem', height: 'fit-content' }}>
                                <Shield size={32} color="var(--color-primary)" />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>{t('aboutPage.rti')}</h4>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 500 }}>{t('aboutPage.rtiDesc')}</p>
                            </div>
                        </div>
                        <div className={`${styles.alignItem} reveal reveal-visible`} style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '1.5rem', border: '1px solid var(--border-color)', display: 'flex', gap: '1.5rem' }}>
                            <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '1rem', borderRadius: '1rem', height: 'fit-content' }}>
                                <Globe size={32} color="var(--color-accent)" />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>{t('aboutPage.sdg')}</h4>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 500 }}>{t('aboutPage.sdgDesc')}</p>
                            </div>
                        </div>
                    </div>

                    <section className={styles.impact} style={{ marginBottom: '6rem' }}>
                        <h2 className="reveal reveal-visible" style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2.5rem', fontWeight: 900 }}>{t('aboutPage.impact')}</h2>
                        <div className={styles.statsRow} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                            <div className={`${styles.statBox} reveal reveal-visible`} style={{ textAlign: 'center', padding: '3rem', background: 'linear-gradient(135deg, var(--bg-surface), var(--bg-body))', borderRadius: '2rem', border: '1px solid var(--border-color)' }}>
                                <h3 style={{ fontSize: '3.5rem', fontWeight: 950, color: 'var(--color-primary)', marginBottom: '1rem' }}>40%</h3>
                                <p style={{ color: 'var(--text-secondary)', fontWeight: 700, fontSize: '1.1rem' }}>{t('aboutPage.delayRed')}</p>
                            </div>
                            <div className={`${styles.statBox} reveal reveal-visible`} style={{ textAlign: 'center', padding: '3rem', background: 'linear-gradient(135deg, var(--bg-surface), var(--bg-body))', borderRadius: '2rem', border: '1px solid var(--border-color)' }}>
                                <h3 style={{ fontSize: '3.5rem', fontWeight: 950, color: 'var(--color-success)', marginBottom: '1rem' }}>100%</h3>
                                <p style={{ color: 'var(--text-secondary)', fontWeight: 700, fontSize: '1.1rem' }}>{t('aboutPage.auditability')}</p>
                            </div>
                            <div className={`${styles.statBox} reveal reveal-visible`} style={{ textAlign: 'center', padding: '3rem', background: 'linear-gradient(135deg, var(--bg-surface), var(--bg-body))', borderRadius: '2rem', border: '1px solid var(--border-color)' }}>
                                <h3 style={{ fontSize: '3.5rem', fontWeight: 950, color: 'var(--color-accent)', marginBottom: '1rem' }}>5M+</h3>
                                <p style={{ color: 'var(--text-secondary)', fontWeight: 700, fontSize: '1.1rem' }}>{t('aboutPage.reach')}</p>
                            </div>
                        </div>
                    </section>

                    <section className={`${styles.pitch} reveal reveal-visible`} style={{ marginBottom: '6rem' }}>
                        <div className={styles.pitchInner} style={{ background: 'var(--bg-surface)', padding: '4rem', borderRadius: '2.5rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-2xl)', textAlign: 'center' }}>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '2rem' }}>{t('aboutPage.pitch')}</h2>
                            <p style={{ fontSize: '1.4rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontStyle: 'italic', maxWidth: '900px', margin: '0 auto 3rem auto', fontWeight: 500 }}>
                                "{t('aboutPage.pitchText')}"
                            </p>
                            <button className="btn btn-primary" style={{ padding: '1.25rem 2.5rem', fontSize: '1.2rem', fontWeight: 800, borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', margin: '0 auto' }}>
                                <FileText size={24} /> {t('aboutPage.download')}
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
};

export default About;
