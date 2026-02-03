import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, Menu, X, Plus, Search, User, LogOut, Sun, Moon, Globe, MapPin } from 'lucide-react';
import styles from './Navbar.module.css';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path ? styles.navLinkActive : '';

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
      <div className={styles.container}>
        {/* Logo Area */}
        <Link to="/" className={styles.logoArea}>
          <div className={styles.logoIconWrapper}>
            <Shield className={styles.logoIcon} size={32} />
          </div>
          <div className={styles.logoText}>
            <span className={styles.brandName}>OpenGov</span>
            <span className={styles.tagline}>{t('nav.tagline')}</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className={styles.navLinks}>
          <Link to="/" className={`${styles.navLink} ${isActive('/')}`}>{t('nav.home')}</Link>
          <Link to="/transparency" className={`${styles.navLink} ${isActive('/transparency')}`}>{t('nav.transparency')}</Link>
          <Link to="/services" className={`${styles.navLink} ${isActive('/services')}`}>{t('nav.services')}</Link>
          <Link to="/how-it-works" className={`${styles.navLink} ${isActive('/how-it-works')}`}>{t('nav.howItWorks')}</Link>
          <Link to="/about" className={`${styles.navLink} ${isActive('/about')}`}>{t('nav.about')}</Link>
        </div>

        {/* Right Actions */}
        <div className={styles.actions}>
          {user && (
            <div className={styles.locationTag}>
              <MapPin size={16} className={styles.pulseIcon} />
              <span>{user.location}</span>
            </div>
          )}

          <button className={styles.iconBtn} onClick={toggleTheme} title="Toggle Theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <button className={styles.langBtn} onClick={toggleLanguage}>
            <Globe size={18} />
            <span>{lang}</span>
          </button>

          <Link to="/track" className={styles.iconBtn} title={t('nav.track')}>
            <Search size={20} />
          </Link>

          <Link to="/report" className="btn btn-primary">
            <Plus size={18} />
            <span className={styles.hideMobile}>{t('nav.report')}</span>
          </Link>

          {user ? (
            <div className={styles.userGroup}>
              <Link to={`/dashboard/${user.role}`} className={styles.dashboardLink}>
                {t('nav.dashboard')}
              </Link>
              <Link to="/profile" className={styles.profileBtn}>
                {user.profilePic ? (
                  <img src={user.profilePic} alt="Profile" className={styles.avatarMini} />
                ) : (
                  <User size={20} />
                )}
              </Link>
              <button onClick={handleLogout} className={styles.iconBtn} title={t('nav.logout')}>
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link to="/login" className={styles.iconBtn} title={t('nav.login')}>
              <User size={20} />
            </Link>
          )}

          <button className={styles.mobileToggle} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={styles.mobileMenu}>
        <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.home')}</Link>
        <Link to="/transparency" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.transparency')}</Link>
        <Link to="/services" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.services')}</Link>
        <Link to="/how-it-works" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.howItWorks')}</Link>
        <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.about')}</Link>
        <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)}>{t('nav.profile')}</Link>
      </div>
    </nav>
  );
};

export default Navbar;
