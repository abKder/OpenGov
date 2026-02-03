import React, { useState } from 'react';
import { Shield, User, Mail, Lock, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';
import styles from './Login.module.css'; // Reusing Login styles for consistency
import { useLanguage } from '../context/LanguageContext';

const Register = () => {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        nid: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password.length < 6) {
            toast.error(t('register.errorPassword'));
            return;
        }
        toast.success(t('register.success'));
        navigate('/login');
    };

    return (
        <>
            <Helmet>
                <title>{t('nav.register') || 'Register'} | OpenGov</title>
            </Helmet>

            <div className={styles.page}>
                <div className={`${styles.authCard} reveal reveal-visible`} style={{ maxWidth: '500px' }}>
                    <div className={styles.logoArea}>
                        <Shield size={32} color="var(--color-primary)" />
                        <span style={{ fontSize: '1.75rem', fontWeight: '900', letterSpacing: '-0.04em' }}>OpenGov</span>
                    </div>

                    <h1 className={styles.title} style={{ fontSize: '2.5rem', fontWeight: 900 }}>{t('register.title')}</h1>
                    <p className={styles.subtitle} style={{ marginBottom: '2.5rem' }}>{t('register.subtitle')}</p>

                    <form onSubmit={handleSubmit}>
                        <div className={styles.formGroup}>
                            <label style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{t('register.fullName')}</label>
                            <div className={styles.inputWrapper}>
                                <User size={18} className={styles.inputIcon} />
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className={styles.input}
                                    required
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <label style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{t('register.nid')}</label>
                            <div className={styles.inputWrapper}>
                                <CheckCircle size={18} className={styles.inputIcon} />
                                <input
                                    type="text"
                                    placeholder="123 456 7890"
                                    className={styles.input}
                                    required
                                    onChange={(e) => setFormData({ ...formData, nid: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <label style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{t('login.email')}</label>
                            <div className={styles.inputWrapper}>
                                <Mail size={18} className={styles.inputIcon} />
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    className={styles.input}
                                    required
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <label style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{t('login.password')}</label>
                            <div className={styles.inputWrapper}>
                                <Lock size={18} className={styles.inputIcon} />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className={styles.input}
                                    required
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button type="submit" className={`btn btn-primary ${styles.loginBtn}`} style={{ padding: '1rem', fontSize: '1.1rem', borderRadius: '0.75rem', marginTop: '1rem' }}>
                            {t('register.submit')}
                        </button>
                    </form>

                    <div className={styles.divider} style={{ margin: '2rem 0' }}>
                        <span style={{ background: 'var(--bg-surface)', padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>OR</span>
                    </div>

                    <p className={styles.footerLinks} style={{ textAlign: 'center', fontWeight: 500 }}>
                        {t('register.alreadyAccount')}
                        <Link to="/login" className={styles.link} style={{ marginLeft: '0.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>{t('register.login')}</Link>
                    </p>
                </div>
            </div>
        </>
    );
};

export default Register;
