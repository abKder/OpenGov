import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Search, Loader2, Clock, MessageSquare, CheckCircle, MapPin, Calendar } from 'lucide-react';
import styles from './TrackComplaint.module.css';
import { useLanguage } from '../context/LanguageContext';

const TrackComplaint = () => {
    const { lang, t } = useLanguage();
    const [trackId, setTrackId] = useState('');
    const [loading, setLoading] = useState(false);
    const [complaint, setComplaint] = useState(null);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!trackId) return;
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setComplaint({
                id: trackId,
                title: lang === 'EN' ? "Bad Road condition on Mirpur 12" : "মিরপুর ১২ এ রাস্তার খারাপ অবস্থা",
                status: lang === 'EN' ? "In Progress" : "চলমান",
                deadline: "2026-02-05T12:00:00",
                updates: [
                    {
                        status: lang === 'EN' ? "Submitted" : "জমা দেওয়া হয়েছে",
                        date: lang === 'EN' ? "Feb 01, 2026 10:00 AM" : "১ ফেব্রুয়ারি, ২০২৬ ১০:০০ AM",
                        note: lang === 'EN' ? "Report successfully submitted by citizen." : "নাগরিক কর্তৃক রিপোর্ট সফলভাবে জমা দেওয়া হয়েছে।"
                    },
                    {
                        status: lang === 'EN' ? "Seen by Officer" : "কর্মকর্তা দেখেছেন",
                        date: lang === 'EN' ? "Feb 01, 2026 02:30 PM" : "১ ফেব্রুয়ারি, ২০২৬ ০২:৩০ PM",
                        note: lang === 'EN' ? "Officer#402 (RM) viewed the report." : "কর্মকর্তা#৪০২ (আরএম) রিপোর্টটি দেখেছেন।"
                    },
                    {
                        status: lang === 'EN' ? "In Progress" : "চলমান",
                        date: lang === 'EN' ? "Feb 02, 2026 09:00 AM" : "২ ফেব্রুয়ারি, ২০২৬ ০৯:০০ AM",
                        note: lang === 'EN' ? "Assigned to Maintenance Division. Inspection scheduled." : "রক্ষণাবেক্ষণ বিভাগে অর্পণ করা হয়েছে। পরিদর্শনের সময় নির্ধারণ করা হয়েছে।"
                    }
                ],
                officerNotes: lang === 'EN' ? "Waiting for heavy machinery deployment. Estimated resolution by Feb 5." : "ভারী যন্ত্রপাতি স্থাপনের জন্য অপেক্ষা করা হচ্ছে। ৫ ফেব্রুয়ারির মধ্যে সমাধানের সম্ভাবনা।"
            });
            setLoading(false);
        }, 800);
    };

    return (
        <>
            <Helmet>
                <title>{t('nav.track')} | OpenGov</title>
            </Helmet>

            <div className={styles.page}>
                <div className="container">
                    <div className={`${styles.searchBox} reveal reveal-visible`} style={{ background: 'var(--bg-surface)', padding: '4rem', borderRadius: '2rem', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-color)', textAlign: 'center', marginBottom: '4rem' }}>
                        <h1 style={{ fontSize: '3rem', fontWeight: 950, marginBottom: '1rem' }}>{t('track.title')}</h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>{t('track.subtitle')}</p>
                        <form onSubmit={handleSearch} className={styles.form} style={{ display: 'flex', gap: '1rem', maxWidth: '600px', margin: '0 auto' }}>
                            <input
                                type="text"
                                placeholder={t('track.placeholder')}
                                value={trackId}
                                onChange={(e) => setTrackId(e.target.value)}
                                style={{ flex: 1, padding: '1.25rem 1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', background: 'var(--bg-body)', color: 'var(--text-primary)', fontSize: '1.1rem', fontWeight: 600 }}
                            />
                            <button type="submit" className="btn btn-primary" style={{ padding: '0 2.5rem', borderRadius: '1rem', fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                {loading ? <Loader2 className={styles.spin} /> : <Search size={22} />}
                                <span>{t('track.button')}</span>
                            </button>
                        </form>
                    </div>

                    {complaint && (
                        <div className={`${styles.results} reveal reveal-visible`}>
                            <div className={styles.header} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', background: 'var(--bg-surface)', padding: '2.5rem', borderRadius: '1.5rem', border: '1px solid var(--border-color)', marginBottom: '2rem' }}>
                                <div>
                                    <span className={styles.tag} style={{ background: 'var(--color-primary)', color: 'white', padding: '0.4rem 1rem', borderRadius: '2rem', fontSize: '0.8rem', fontWeight: 800, display: 'inline-block', marginBottom: '1rem' }}>{t('track.trackId')}: {complaint.id}</span>
                                    <h2 style={{ color: 'var(--text-primary)', fontSize: '2.25rem', fontWeight: 900 }}>{complaint.title}</h2>
                                </div>
                                <div className={styles.deadlineBox} style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: 'var(--bg-body)', padding: '1.25rem 2rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
                                    <Clock size={28} color="var(--color-primary)" />
                                    <div>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, margin: 0 }}>{t('track.deadline')}</p>
                                        <strong style={{ color: 'var(--color-danger)', fontSize: '1.1rem' }}>{t('track.remaining')}</strong>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.contentGrid} style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '2rem' }}>
                                <div className={styles.timeline} style={{ background: 'var(--bg-surface)', padding: '2.5rem', borderRadius: '1.5rem', border: '1px solid var(--border-color)' }}>
                                    <h3 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 800, marginBottom: '2.5rem' }}>{t('track.timeline')}</h3>
                                    <div style={{ position: 'relative' }}>
                                        {complaint.updates.map((update, i) => (
                                            <div key={i} className={styles.timelineItem} style={{ borderLeft: '2px solid var(--color-success)', paddingLeft: '2.5rem', paddingBottom: '3rem', position: 'relative' }}>
                                                <div className={styles.marker} style={{ position: 'absolute', left: '-10px', top: '0', background: 'var(--bg-surface)', borderRadius: '50%', padding: '2px' }}>
                                                    <CheckCircle size={20} color="var(--color-success)" />
                                                </div>
                                                <div className={styles.updateInfo}>
                                                    <div className={styles.updateHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                                        <strong style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>{update.status}</strong>
                                                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>{update.date}</span>
                                                    </div>
                                                    <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>{update.note}</p>
                                                </div>
                                            </div>
                                        ))}
                                        <div className={`${styles.timelineItem} ${styles.pending}`} style={{ borderLeft: '2px dashed var(--border-color)', paddingLeft: '2.5rem', position: 'relative' }}>
                                            <div className={styles.marker} style={{ position: 'absolute', left: '-10px', top: '0', background: 'var(--bg-surface)', borderRadius: '50%', padding: '2px' }}>
                                                <Clock size={20} color="var(--color-accent)" />
                                            </div>
                                            <div className={styles.updateInfo}>
                                                <strong style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>{t('track.resolvedRejected')}</strong>
                                                <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>{t('track.awaiting')}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.sidebar} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                    <div className={styles.card} style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '1.5rem', border: '1px solid var(--border-color)' }}>
                                        <h4 style={{ color: 'var(--text-primary)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', fontSize: '1.25rem' }}>
                                            <MessageSquare size={22} color="var(--color-primary)" /> {t('track.officerNotes')}
                                        </h4>
                                        <p className={styles.officerNote} style={{ color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '2rem', padding: '1rem', background: 'var(--bg-body)', borderRadius: '0.75rem' }}>"{complaint.officerNotes}"</p>
                                        <div className={styles.officerBadge} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div className={styles.miniAvatar} style={{ background: 'var(--color-primary)', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.2rem' }}>O</div>
                                            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{lang === 'EN' ? 'Officer #402, DNCC' : 'কর্মকর্তা #৪০২, ডিএনসিসি'}</span>
                                        </div>
                                    </div>

                                    <div className={styles.card} style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '1.5rem', border: '1px solid var(--border-color)' }}>
                                        <h4 style={{ color: 'var(--text-primary)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', fontSize: '1.25rem' }}>
                                            <Calendar size={22} color="var(--color-primary)" /> {t('track.incidentSummary')}
                                        </h4>
                                        <ul className={styles.summaryList} style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            <li style={{ color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}><strong style={{ color: 'var(--text-primary)' }}>{lang === 'EN' ? 'Department' : 'বিভাগ'}:</strong> {lang === 'EN' ? 'Roads & Highways' : 'সড়ক ও জনপথ'}</li>
                                            <li style={{ color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}><strong style={{ color: 'var(--text-primary)' }}>{lang === 'EN' ? 'Location' : 'অবস্থান'}:</strong> {lang === 'EN' ? 'Mirpur Road, Sector 12' : 'মিরপুর রোড, সেক্টর ১২'}</li>
                                            <li style={{ color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}><strong style={{ color: 'var(--text-primary)' }}>{t('track.priority')}:</strong> <span style={{ color: 'var(--color-danger)', fontWeight: 800 }}>{t('track.urgent')}</span></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default TrackComplaint;
