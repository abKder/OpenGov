import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { User, Mail, MapPin, Camera, Save, X, Phone, Shield } from 'lucide-react';
import styles from './Profile.module.css';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'react-toastify';

const Profile = () => {
    const { user, login } = useAuth();
    const { lang, t } = useLanguage();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '01712-XXXXXX',
        address: user?.address || 'Dhaka, Bangladesh',
        profilePic: user?.profilePic || ''
    });

    if (!user) {
        return (
            <div className="container" style={{ padding: '10rem 0', textAlign: 'center' }}>
                <h2 style={{ color: 'var(--text-secondary)' }}>{t('profile.loginRequired')}</h2>
            </div>
        );
    }

    const handleSave = (e) => {
        e.preventDefault();
        login({ ...user, ...formData });
        setIsEditing(false);
        toast.success(t('profile.success'));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, profilePic: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <>
            <Helmet>
                <title>{t('nav.profile')} | OpenGov</title>
            </Helmet>

            <div className={styles.page}>
                <div className="container">
                    <div className={`${styles.profileCard} reveal reveal-visible`}>
                        {/* Header Section */}
                        <div className={styles.header}>
                            <div className={styles.avatarWrapper}>
                                {formData.profilePic ? (
                                    <img src={formData.profilePic} alt="Avatar" className={styles.avatar} />
                                ) : (
                                    <div className={styles.avatarPlaceholder}>
                                        <User size={64} />
                                    </div>
                                )}
                                {isEditing && (
                                    <label className={styles.cameraIcon}>
                                        <Camera size={20} />
                                        <input type="file" hidden onChange={handleImageChange} accept="image/*" />
                                    </label>
                                )}
                            </div>
                            <div className={styles.headerText}>
                                <h1 style={{ color: 'var(--text-primary)', fontSize: '2rem', fontWeight: 900 }}>
                                    {isEditing ? (
                                        <input
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            className={styles.titleInput}
                                            style={{ background: 'var(--bg-body)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', padding: '0.5rem' }}
                                        />
                                    ) : (
                                        user.name || (lang === 'EN' ? 'Citizen' : 'নাগরিক')
                                    )}
                                </h1>
                                <div className={styles.badge} style={{ background: 'rgba(37, 99, 235, 0.1)', color: 'var(--color-primary)', fontWeight: 800 }}>
                                    <Shield size={14} />
                                    <span>{user.role?.toUpperCase() || (lang === 'EN' ? 'CITIZEN' : 'নাগরিক')}</span>
                                </div>
                            </div>
                            <button
                                className={`btn ${isEditing ? 'btn-outline' : 'btn-primary'}`}
                                onClick={() => setIsEditing(!isEditing)}
                                style={{ marginLeft: 'auto', borderRadius: '1rem' }}
                            >
                                {isEditing ? <><X size={18} /> {t('common.cancel')}</> : <><User size={18} /> {t('common.edit')}</>}
                            </button>
                        </div>

                        {/* Details Section */}
                        <div className={styles.content}>
                            <form onSubmit={handleSave} className={styles.detailsGrid}>
                                <div className={styles.field}>
                                    <div className={styles.fieldLabel} style={{ color: 'var(--text-primary)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Mail size={18} color="var(--color-primary)" /> {t('login.email')}
                                    </div>
                                    {isEditing ? (
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', width: '100%', background: 'var(--bg-body)', color: 'var(--text-primary)' }}
                                        />
                                    ) : (
                                        <div className={styles.fieldValue} style={{ color: 'var(--text-secondary)', fontWeight: 500, padding: '0.75rem 0' }}>{user.email}</div>
                                    )}
                                </div>

                                <div className={styles.field}>
                                    <div className={styles.fieldLabel} style={{ color: 'var(--text-primary)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Phone size={18} color="var(--color-primary)" /> {t('profile.phone')}
                                    </div>
                                    {isEditing ? (
                                        <input
                                            value={formData.phone}
                                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                            style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', width: '100%', background: 'var(--bg-body)', color: 'var(--text-primary)' }}
                                        />
                                    ) : (
                                        <div className={styles.fieldValue} style={{ color: 'var(--text-secondary)', fontWeight: 500, padding: '0.75rem 0' }}>{formData.phone}</div>
                                    )}
                                </div>

                                <div className={styles.field} style={{ gridColumn: 'span 2' }}>
                                    <div className={styles.fieldLabel} style={{ color: 'var(--text-primary)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <MapPin size={18} color="var(--color-primary)" /> {t('profile.address')}
                                    </div>
                                    {isEditing ? (
                                        <input
                                            value={formData.address}
                                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                                            style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', width: '100%', background: 'var(--bg-body)', color: 'var(--text-primary)' }}
                                        />
                                    ) : (
                                        <div className={styles.fieldValue} style={{ color: 'var(--text-secondary)', fontWeight: 500, padding: '0.75rem 0' }}>{formData.address}</div>
                                    )}
                                </div>

                                {isEditing && (
                                    <div className={styles.formActions} style={{ gridColumn: 'span 2', marginTop: '2rem' }}>
                                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', borderRadius: '1rem' }}>
                                            <Save size={18} /> {t('common.save')}
                                        </button>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Profile;
