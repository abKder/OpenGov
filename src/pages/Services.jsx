import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, FileText, Truck, Lightbulb, UserCheck, Shield, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Services.module.css';
import { useGlobal } from '../context/GlobalContext';
import { useLanguage } from '../context/LanguageContext';

const IconMap = {
    FileText, Truck, Lightbulb, UserCheck, Shield, PlusCircle
};

const Services = () => {
    const { services } = useGlobal();
    const { lang, t } = useLanguage();

    return (
        <>
            <Helmet>
                <title>{t('nav.services')} | OpenGov</title>
            </Helmet>

            <div className={styles.page}>
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '5rem' }}>
                        <h1 className="reveal reveal-visible" style={{ fontSize: '3.5rem', fontWeight: '950', marginBottom: '1.5rem', letterSpacing: '-0.04em' }}>
                            {t('services.title')}
                        </h1>
                        <p className="reveal reveal-visible" style={{ color: 'var(--text-secondary)', maxWidth: '750px', margin: '0 auto', fontSize: '1.25rem', lineHeight: 1.6, fontWeight: 500 }}>
                            {t('services.subtitle')}
                        </p>
                    </header>

                    <div className={styles.grid}>
                        {services.map((s, i) => {
                            const Icon = IconMap[s.icon] || PlusCircle;
                            return (
                                <div key={i} className={`${styles.card} reveal reveal-visible`} style={{ transitionDelay: `${i * 100}ms` }}>
                                    <div className={styles.iconWrapper} style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: 'white' }}>
                                        <Icon size={28} />
                                    </div>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' }}>{lang === 'EN' ? s.name : (s.nameBn || s.name)}</h3>
                                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{lang === 'EN' ? s.desc : (s.descBn || s.desc)}</p>
                                    <Link to="/report" className={styles.link} style={{ fontWeight: 700, marginTop: '2rem' }}>
                                        {t('services.reportIssue')} <ArrowRight size={16} />
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Services;
