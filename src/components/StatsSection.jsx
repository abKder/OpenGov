import React from 'react';
import { FileText, CheckCircle, Clock, Building } from 'lucide-react';
import styles from './StatsSection.module.css';
import { useLanguage } from '../context/LanguageContext';

const StatCard = ({ icon: Icon, value, label, color, delay }) => (
    <div className={`${styles.card} reveal reveal-visible`} style={{ transitionDelay: `${delay}ms` }}>
        <div className={styles.iconWrapper} style={{ background: `${color}15`, color: color, boxShadow: `0 8px 20px ${color}15` }}>
            <Icon size={28} />
        </div>
        <div>
            <h3 className={styles.value}>{value}</h3>
            <p className={styles.label}>{label}</p>
        </div>
    </div>
);

const StatsSection = () => {
    const { t } = useLanguage();

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    <StatCard
                        icon={CheckCircle}
                        value="12,543"
                        label={t('stats.resolved')}
                        color="#10b981"
                        delay={0}
                    />
                    <StatCard
                        icon={Clock}
                        value="845"
                        label={t('stats.pending')}
                        color="#f59e0b"
                        delay={100}
                    />
                    <StatCard
                        icon={Building}
                        value="42"
                        label={t('stats.depts')}
                        color="#8b5cf6"
                        delay={200}
                    />
                    <StatCard
                        icon={FileText}
                        value="94%"
                        label={t('stats.satisfaction')}
                        color="#2563eb"
                        delay={300}
                    />
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
