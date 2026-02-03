import React from 'react';
import { Helmet } from 'react-helmet-async';
import { MousePointer2, ClipboardEdit, Search, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './About.module.css'; // Reusing about styles
import { useLanguage } from '../context/LanguageContext';

const HowItWorks = () => {
    const { t } = useLanguage();

    return (
        <>
            <Helmet>
                <title>{t('nav.howItWorks')} | OpenGov</title>
            </Helmet>

            <div className={styles.page}>
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '5rem' }}>
                        <h1 className="text-gradient reveal reveal-visible" style={{ fontSize: '3.5rem', fontWeight: '900', letterSpacing: '-0.02em' }}>
                            {t('howItWorks.title')}
                        </h1>
                        <p className="reveal reveal-visible" style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0.5rem auto 0' }}>
                            {t('howItWorks.subtitle')}
                        </p>
                    </header>

                    <div style={{ display: 'grid', gap: '3rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', marginBottom: '6rem' }}>
                        {[
                            { icon: ClipboardEdit, color: 'var(--color-primary)', title: 'howItWorks.step1Title', desc: 'howItWorks.step1Desc', num: 1 },
                            { icon: MousePointer2, color: 'var(--color-secondary)', title: 'howItWorks.step2Title', desc: 'howItWorks.step2Desc', num: 2 },
                            { icon: Search, color: 'var(--color-warning)', title: 'howItWorks.step3Title', desc: 'howItWorks.step3Desc', num: 3 },
                            { icon: CheckCircle2, color: 'var(--color-success)', title: 'howItWorks.step4Title', desc: 'howItWorks.step4Desc', num: 4 }
                        ].map((step, i) => (
                            <div key={i} className="reveal reveal-visible" style={{ textAlign: 'center', padding: '3rem 2rem', background: 'var(--bg-surface)', borderRadius: '2.5rem', border: '1px solid var(--border-color)', position: 'relative', transitionDelay: `${i * 100}ms` }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: step.color,
                                    color: 'white',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '2rem',
                                    margin: '0 auto 2rem',
                                    fontWeight: 800,
                                    fontSize: '1.2rem',
                                    boxShadow: `0 8px 20px ${step.color}40`
                                }}>
                                    {step.num}
                                </div>
                                <step.icon size={48} color={step.color} style={{ marginBottom: '1.5rem', opacity: 0.9 }} />
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-primary)' }}>{t(step.title)}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>{t(step.desc)}</p>
                            </div>
                        ))}
                    </div>

                    <div className="reveal reveal-visible" style={{
                        background: 'linear-gradient(135deg, var(--bg-surface), var(--bg-body))',
                        padding: '5rem 3rem',
                        borderRadius: '3rem',
                        border: '1px solid var(--border-color)',
                        textAlign: 'center',
                        boxShadow: 'var(--shadow-xl)',
                        transitionDelay: '400ms'
                    }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '1rem', color: 'var(--text-primary)' }}>{t('howItWorks.readyTitle')}</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>{t('howItWorks.readyDesc')}</p>
                        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/report" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>{t('nav.report')}</Link>
                            <button className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>{t('howItWorks.learnBenefits')}</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default HowItWorks;
