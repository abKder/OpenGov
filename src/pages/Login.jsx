import React, { useState } from 'react';
import { Shield, Mail, Lock, LogIn } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';
import styles from './Login.module.css';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const Login = () => {
    const [role, setRole] = useState('citizen');
    const { login } = useAuth();
    const { t, lang } = useLanguage();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const userData = { name: role.charAt(0).toUpperCase() + role.slice(1), role, email: `${role}@opengov.bd` };
        login(userData);

        toast.success(lang === 'EN'
            ? `Welcome back, ${role}!`
            : `স্বাগতম, ${role === 'citizen' ? 'নাগরিক' : role === 'officer' ? 'কর্মকর্তা' : 'এডমিন'}!`
        );

        if (role === 'officer') navigate('/dashboard/officer');
        else if (role === 'admin') navigate('/dashboard/admin');
        else navigate('/dashboard/citizen');
    };

    return (
        <>
            <Helmet>
                <title>{t('nav.login')} | OpenGov</title>
            </Helmet>

            <div className={styles.page}>
                <div className={styles.authCard}>
                    <div className={styles.logoArea}>
                        <Shield size={32} />
                        <span className={styles.brandTitle}>OpenGov</span>
                    </div>

                    <h1 className={styles.title}>{t('login.title')}</h1>
                    <p className={styles.subtitle}>{t('login.subtitle')}</p>

                    <div className={styles.roleSelector}>
                        <button
                            className={`${styles.roleBtn} ${role === 'citizen' ? styles.activeRole : ''}`}
                            onClick={() => setRole('citizen')}
                        >
                            {t('login.citizen')}
                        </button>
                        <button
                            className={`${styles.roleBtn} ${role === 'officer' ? styles.activeRole : ''}`}
                            onClick={() => setRole('officer')}
                        >
                            {t('login.officer')}
                        </button>
                        <button
                            className={`${styles.roleBtn} ${role === 'admin' ? styles.activeRole : ''}`}
                            onClick={() => setRole('admin')}
                        >
                            {t('login.admin')}
                        </button>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className={styles.formGroup}>
                            <label>{t('login.email')}</label>
                            <div className={styles.inputWrapper}>
                                <Mail size={18} className={styles.inputIcon} />
                                <input type="email" placeholder="name@example.com" className={styles.input} required />
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <label>{t('login.password')}</label>
                            <div className={styles.inputWrapper}>
                                <Lock size={18} className={styles.inputIcon} />
                                <input type="password" placeholder="••••••••" className={styles.input} required />
                            </div>
                        </div>

                        <button type="submit" className={`btn btn-primary ${styles.loginBtn}`}>
                            {t('login.submit')} {t(`login.${role}`)} <LogIn size={18} />
                        </button>
                    </form>

                    <div className={styles.divider}>
                        <span>{lang === 'EN' ? 'OR' : 'অথবা'}</span>
                    </div>

                    <p className={styles.footerLinks}>
                        {t('login.noAccount')}
                        <Link to="/register" className={styles.link}>{t('login.register')}</Link>
                    </p>
                </div>
            </div>
        </>
    );
};

export default Login;
