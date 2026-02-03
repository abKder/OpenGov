import React from 'react';
import { Shield, Facebook, Twitter, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import styles from './Footer.module.css';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { lang, t } = useLanguage();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.brandCol}>
                        <div className={styles.logo}>
                            <div className={styles.logoIcon}>
                                <Shield size={28} />
                            </div>
                            <span>OpenGov</span>
                        </div>
                        <p className={styles.tagline}>
                            {t('footer.tagline')}
                        </p>
                        <div className={styles.socials}>
                            <a href="#" className={styles.socialBtn}><Facebook size={18} /></a>
                            <a href="#" className={styles.socialBtn}><Twitter size={18} /></a>
                            <a href="#" className={styles.socialBtn}><Linkedin size={18} /></a>
                            <a href="#" className={styles.socialBtn}><Github size={18} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.linkCol}>
                        <h4>{t('footer.platform')}</h4>
                        <ul className={styles.list}>
                            <li><a href="/">{t('nav.home')}</a></li>
                            <li><a href="/transparency">{t('nav.transparency')}</a></li>
                            <li><a href="/services">{t('nav.services')}</a></li>
                            <li><a href="/how-it-works">{t('nav.howItWorks')}</a></li>
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div className={styles.linkCol}>
                        <h4>{t('footer.support')}</h4>
                        <ul className={styles.list}>
                            <li><a href="#">{t('footer.help')}</a></li>
                            <li><a href="#">{t('footer.contact')}</a></li>
                            <li><a href="/about">{t('nav.about')}</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className={styles.contactCol}>
                        <h4>{t('footer.location')}</h4>
                        <ul className={styles.contactList}>
                            <li>
                                <MapPin size={18} className={styles.icon} />
                                <span>{lang === 'EN' ? 'Secretariat Road, Dhaka 1000' : 'সচিবালয় রোড, ঢাকা ১০০০'}</span>
                            </li>
                            <li>
                                <Phone size={18} className={styles.icon} />
                                <span>+880 2-XXXXXXX</span>
                            </li>
                            <li>
                                <Mail size={18} className={styles.icon} />
                                <span>support@opengov.gov.bd</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.divider}></div>

                <div className={styles.bottom}>
                    <div className={styles.legal}>
                        <span>&copy; 2026 OpenGov. {t('footer.rights')}</span>
                        <div className={styles.legalLinks}>
                            <a href="#">{t('footer.privacy')}</a>
                            <a href="#">{t('footer.terms')}</a>
                        </div>
                    </div>
                    <div className={styles.badge}>
                        <div className={styles.pulse}></div>
                        <span>Smart Bangladesh 2041</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
