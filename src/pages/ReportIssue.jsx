import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { departments } from '../data/mockData';
import { Upload, MapPin, ShieldCheck, Send } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import styles from './ReportIssue.module.css';
import { useLanguage } from '../context/LanguageContext';

const ReportIssue = () => {
    const navigate = useNavigate();
    const { lang, t } = useLanguage();
    const [formData, setFormData] = useState({
        title: '',
        department: '',
        description: '',
        location: '',
        isAnonymous: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.department || !formData.title || !formData.description) {
            toast.error(t('report.error'));
            return;
        }

        const trackId = `TRK-2026-${Math.floor(Math.random() * 9000) + 1000}`;
        toast.success(`${t('report.success')} ${lang === 'EN' ? 'Your Track ID: ' : 'আপনার ট্র্যাক আইডি: '}${trackId}`);

        setTimeout(() => {
            navigate('/track');
        }, 2000);
    };

    return (
        <>
            <Helmet>
                <title>{t('nav.report')} | OpenGov</title>
            </Helmet>

            <div className={styles.page}>
                <div className="container">
                    <h1 className={`${styles.title} reveal reveal-visible`} style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '1rem' }}>{t('report.title')}</h1>
                    <p className={`${styles.subtitle} reveal reveal-visible`} style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
                        {t('report.subtitle')}
                    </p>

                    <form className={`${styles.formContainer} reveal reveal-visible`} onSubmit={handleSubmit} style={{ background: 'var(--bg-surface)', padding: '3rem', borderRadius: '1.5rem', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-color)' }}>
                        <div className={styles.row}>
                            <div className={styles.formGroup}>
                                <label style={{ fontWeight: 700, marginBottom: '0.75rem', display: 'block' }}>{t('report.issueTitle')}</label>
                                <input
                                    type="text"
                                    name="title"
                                    placeholder={t('report.titlePlaceholder')}
                                    value={formData.title}
                                    onChange={handleChange}
                                    style={{ padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', background: 'var(--bg-body)', color: 'var(--text-primary)', width: '100%' }}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label style={{ fontWeight: 700, marginBottom: '0.75rem', display: 'block' }}>{t('report.dept')}</label>
                                <select
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    style={{ padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', background: 'var(--bg-body)', color: 'var(--text-primary)', width: '100%', appearance: 'none' }}
                                >
                                    <option value="">{t('report.selectDept')}</option>
                                    {departments.slice(1).map(dept => (
                                        <option key={dept} value={dept}>{dept}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className={styles.formGroup} style={{ marginTop: '2rem' }}>
                            <label style={{ fontWeight: 700, marginBottom: '0.75rem', display: 'block' }}>{t('report.desc')}</label>
                            <textarea
                                rows="5"
                                name="description"
                                placeholder={t('report.descPlaceholder')}
                                value={formData.description}
                                onChange={handleChange}
                                style={{ padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', background: 'var(--bg-body)', color: 'var(--text-primary)', width: '100%', resize: 'vertical' }}
                            ></textarea>
                        </div>

                        <div className={styles.row} style={{ marginTop: '2rem' }}>
                            <div className={styles.formGroup}>
                                <label style={{ fontWeight: 700, marginBottom: '0.75rem', display: 'block' }}>{t('report.location')}</label>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        type="text"
                                        name="location"
                                        placeholder={t('report.locPlaceholder')}
                                        value={formData.location}
                                        onChange={handleChange}
                                        style={{ padding: '1rem 1rem 1rem 3rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', background: 'var(--bg-body)', color: 'var(--text-primary)', width: '100%' }}
                                    />
                                    <MapPin size={20} style={{ position: 'absolute', left: '1rem', top: '1.1rem', color: 'var(--color-primary)' }} />
                                </div>
                            </div>
                        </div>

                        <div className={styles.formGroup} style={{ marginTop: '2rem' }}>
                            <label style={{ fontWeight: 700, marginBottom: '0.75rem', display: 'block' }}>{t('report.evidence')}</label>
                            <div className={styles.fileUpload} style={{ border: '2px dashed var(--color-primary)', borderRadius: '1rem', padding: '3rem', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s' }}>
                                <Upload size={48} color="var(--color-primary)" style={{ marginBottom: '1rem' }} />
                                <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>{t('report.uploadText')}</p>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{t('report.maxSize')}</span>
                            </div>
                        </div>

                        <div className={styles.toggleGroup} style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', background: 'var(--bg-body)', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
                            <label className={styles.switch}>
                                <input
                                    type="checkbox"
                                    name="isAnonymous"
                                    checked={formData.isAnonymous}
                                    onChange={handleChange}
                                />
                                <span className={styles.slider}></span>
                            </label>
                            <div>
                                <strong style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>{t('report.anon')}</strong>
                                <p style={{ fontSize: '0.9rem', margin: 0, color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{t('report.anonDesc')}</p>
                            </div>
                            <ShieldCheck size={32} color={formData.isAnonymous ? "var(--color-success)" : "var(--text-secondary)"} style={{ marginLeft: 'auto' }} />
                        </div>

                        <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} style={{ marginTop: '3rem', width: '100%', padding: '1.25rem', fontSize: '1.25rem', fontWeight: 800, borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                            {t('report.submitButton')} <Send size={24} />
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default ReportIssue;
