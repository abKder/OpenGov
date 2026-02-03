import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Users, CheckCircle, Smartphone, Shield } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import { useLanguage } from '../context/LanguageContext';

const Home = () => {
    const { lang, t } = useLanguage();

    useEffect(() => {
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, [lang]);

    return (
        <>
            <Helmet>
                <title>OpenGov - {lang === 'EN' ? 'Transparency • Accountability • Trust' : 'স্বচ্ছতা • জবাবদিহিতা • বিশ্বাস'}</title>
                <meta name="description" content="Track public services, report issues, and view real-time government performance stats in Bangladesh." />
            </Helmet>

            <main>
                <HeroSection />

                <section style={{ padding: '10rem 0', background: 'var(--bg-body)' }}>
                    <div className="container">
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '8rem', alignItems: 'center' }}>
                            <div className="reveal">
                                <span className="tag">{lang === 'EN' ? 'SMART GOVERNANCE' : 'স্মার্ট গভর্নেন্স'}</span>
                                <h2 style={{ fontSize: '4.5rem', fontWeight: 950, margin: '2rem 0', lineHeight: 1, letterSpacing: '-0.05em' }}>{t('home.visionTitle')}</h2>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '4rem', fontSize: '1.4rem', lineHeight: 1.7, fontWeight: 500 }}>
                                    {t('home.visionDesc')}
                                </p>
                                <Link to="/about" className="btn btn-primary" style={{ padding: '1.25rem 2.5rem', fontSize: '1.2rem', borderRadius: '1rem' }}>
                                    {t('home.learnVision')} <ArrowRight size={20} />
                                </Link>
                            </div>
                            <div className="reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
                                <div className="card" style={{ padding: '4rem 2rem', textAlign: 'center', background: 'var(--bg-surface)', borderRadius: '2rem' }}>
                                    <Activity size={64} className="text-gradient" style={{ marginBottom: '2rem' }} />
                                    <h3 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{t('home.realTime')}</h3>
                                </div>
                                <div className="card" style={{ padding: '4rem 2rem', textAlign: 'center', background: 'var(--bg-surface)', borderRadius: '2rem' }}>
                                    <Users size={64} color="var(--color-secondary)" style={{ marginBottom: '2rem' }} />
                                    <h3 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{t('home.citizenLed')}</h3>
                                </div>
                                <div className="card" style={{ padding: '4rem 2rem', textAlign: 'center', gridColumn: 'span 2', background: 'var(--bg-surface)', borderRadius: '2rem' }}>
                                    <CheckCircle size={64} color="#10b981" style={{ marginBottom: '2rem' }} />
                                    <h3 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{t('home.verifiedRes')}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <StatsSection />

                <section style={{ padding: '10rem 0', background: 'var(--bg-surface)' }}>
                    <div className="container" style={{ textAlign: 'center' }}>
                        <h2 className="reveal" style={{ fontSize: '4rem', fontWeight: 950, marginBottom: '6rem', letterSpacing: '-0.04em' }}>
                            {t('home.ourProcess')}
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                            {[
                                { step: "1", title: 'home.step1', desc: 'home.step1Desc' },
                                { step: "2", title: 'home.step2', desc: 'home.step2Desc' },
                                { step: "3", title: 'home.step3', desc: 'home.step3Desc' }
                            ].map((s, i) => (
                                <div key={i} className="reveal card" style={{ padding: '4rem 2.5rem', background: 'var(--bg-body)', borderRadius: '3rem', border: '1px solid var(--border-color)', transitionDelay: `${i * 100}ms` }}>
                                    <div style={{ width: '60px', height: '60px', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: 'white', borderRadius: '1.5rem', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', margin: '0 auto 2.5rem', fontWeight: 900, fontSize: '1.5rem', boxShadow: '0 10px 30px rgba(37, 99, 235, 0.3)' }}>{s.step}</div>
                                    <h4 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '1.5rem' }}>{t(s.title)}</h4>
                                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{t(s.desc)}</p>
                                </div>
                            ))}
                        </div>
                        <div className="reveal">
                            <Link to="/how-it-works" className="btn btn-outline" style={{ marginTop: '6rem', padding: '1.25rem 3rem', fontSize: '1.2rem', borderRadius: '1rem' }}>{t('home.viewProcess')}</Link>
                        </div>
                    </div>
                </section>

                {/* Mobile App CTA */}
                <section style={{ padding: '10rem 0', background: 'linear-gradient(145deg, #020617, #0f172a)', color: 'white', overflow: 'hidden', position: 'relative' }}>
                    <div className="container">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8rem' }}>
                            <div className="reveal" style={{ flex: 1, minWidth: '450px' }}>
                                <Smartphone size={80} color="var(--color-primary)" style={{ marginBottom: '3rem' }} />
                                <h2 style={{ fontSize: '5rem', fontWeight: 950, lineHeight: 1, letterSpacing: '-0.05em' }}>{t('home.govInPocket')}</h2>
                                <p style={{ fontSize: '1.6rem', opacity: 0.8, marginTop: '3rem', marginBottom: '4rem', lineHeight: 1.6, fontWeight: 400 }}>
                                    {t('home.mobileDesc')}
                                </p>
                                <div style={{ display: 'flex', gap: '2rem' }}>
                                    <button className="btn btn-primary" style={{ background: 'white', color: 'var(--color-primary)', padding: '1.25rem 3rem', fontSize: '1.2rem', fontWeight: 800, borderRadius: '1rem' }}>App Store</button>
                                    <button className="btn btn-primary" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', padding: '1.25rem 3rem', fontSize: '1.2rem', fontWeight: 800, borderRadius: '1rem' }}>Play Store</button>
                                </div>
                            </div>
                            <div className="reveal" style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative' }}>
                                <div className="glass-panel" style={{ width: '320px', height: '640px', borderRadius: '4rem', border: '16px solid rgba(255,255,255,0.1)', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(40px)', background: 'rgba(255,255,255,0.03)' }}>
                                    <div style={{ padding: '4rem 3rem' }}>
                                        <Shield size={56} color="#2563eb" />
                                        <div style={{ height: '35px', width: '140px', background: 'rgba(37, 99, 235, 0.2)', margin: '3rem 0', borderRadius: '0.75rem' }}></div>
                                        <div style={{ height: '20px', width: '200px', background: 'rgba(255,255,255,0.05)', borderRadius: '0.4rem' }}></div>
                                        <div style={{ height: '20px', width: '160px', background: 'rgba(255,255,255,0.05)', marginTop: '1.5rem', borderRadius: '0.4rem' }}></div>

                                        <div style={{ marginTop: '4rem', padding: '2rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '1.5rem', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                                            <div style={{ height: '10px', width: '50px', background: '#10b981', borderRadius: '4px' }}></div>
                                            <div style={{ height: '30px', width: '100%', marginTop: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}></div>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ position: 'absolute', top: '10%', right: '-5%', width: '100px', height: '100px', background: 'var(--color-primary)', filter: 'blur(80px)', opacity: 0.4 }}></div>
                                <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '150px', height: '150px', background: 'var(--color-secondary)', filter: 'blur(100px)', opacity: 0.3 }}></div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default Home;
