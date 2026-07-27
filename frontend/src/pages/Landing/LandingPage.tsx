import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LoginOutlined,
  CompassOutlined,
  AppstoreOutlined,
} from '@ant-design/icons';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import BrandMark from '../../components/BrandMark';
import LandingFooter from '../../components/LandingFooter';
import styles from './LandingPage.module.css';

const SERVICE_KEYS = [
  'ecd',
  'daycare',
  'adoption',
  'safeHouse',
  'elderly',
  'mentalHealth',
  'familyWelfare',
  'usuluhishi',
  'gbv',
] as const;

const GRADIENT_CLASS = [
  styles.grad1,
  styles.grad2,
  styles.grad3,
  styles.grad4,
  styles.grad5,
  styles.grad6,
  styles.grad7,
  styles.grad8,
  styles.grad9,
];

export default function LandingPage() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [lightsOn, setLightsOn] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setLightsOn(true), 2800);
    return () => window.clearTimeout(timer);
  }, []);

  const services = SERVICE_KEYS.map((key, index) => ({
    key,
    label: t(`landing.servicesList.${key}`),
    grad: GRADIENT_CLASS[index % GRADIENT_CLASS.length],
    delay: `${index * 0.35}s`,
  }));

  // Duplicate for seamless marquee
  const orbitItems = [...services, ...services];

  return (
    <div className={`${styles.page} ${lightsOn ? styles.lightsOn : ''}`}>
      <div className={styles.heroBg} aria-hidden="true" />
      <div className={styles.glowLayer} aria-hidden="true">
        <span className={`${styles.glowOrb} ${styles.glowOrbA}`} />
        <span className={`${styles.glowOrb} ${styles.glowOrbB}`} />
        <span className={`${styles.glowOrb} ${styles.glowOrbC}`} />
        <span className={styles.lightBeam} />
        <span className={styles.lightBeamAlt} />
        <span className={styles.sparkGrid} />
      </div>

      <header
        className={`${styles.header} ${scrolled ? styles.headerScrolled : ''} animate-fade-in`}
      >
        <div className={styles.headerInner}>
          <Link to="/" className={styles.brandLink}>
            <BrandMark variant="dark" />
          </Link>
          <nav className={styles.navLinks}>
            <LanguageSwitcher variant="dark" />
            <a href="#services">{t('landing.services')}</a>
            <Link to="/login" className={styles.loginLink}>
              <LoginOutlined className={styles.btnIcon} aria-hidden />
              {t('common.signIn')}
            </Link>
          </nav>
        </div>
      </header>
      <div className={styles.headerSpacer} aria-hidden="true" />

      <main className={styles.hero}>
        <div className={`${styles.heroContent} animate-fade-up`}>
          <p className={styles.eyebrow}>{t('landing.eyebrow')}</p>
          <h1 className={styles.title}>{t('common.brand')}</h1>
          <p className={styles.subtitle}>{t('landing.subtitle')}</p>
          <div className={styles.ctaGroup}>
            <Link to="/login" className={styles.ctaPrimary}>
              <AppstoreOutlined className={styles.btnIcon} aria-hidden />
              {t('landing.enterPortal')}
            </Link>
            <a href="#services" className={styles.ctaSecondary}>
              <CompassOutlined className={styles.btnIcon} aria-hidden />
              {t('landing.exploreServices')}
            </a>
          </div>
        </div>

        <div className={`${styles.heroVisual} animate-fade-in`} aria-hidden="true">
          <div className={styles.visualStage}>
            <span className={`${styles.blob} ${styles.blobA}`} />
            <span className={`${styles.blob} ${styles.blobB}`} />
            <span className={`${styles.blob} ${styles.blobC}`} />
            <span className={`${styles.blob} ${styles.blobD}`} />
            <div className={styles.orbitRing} />
            <div className={styles.orbitRingSlow} />

            <div className={styles.marqueeMask}>
              <div className={styles.marqueeTrack}>
                {orbitItems.map((item, i) => (
                  <div
                    key={`${item.key}-${i}`}
                    className={`${styles.serviceChip} ${item.grad}`}
                    style={{ animationDelay: item.delay }}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <section id="services" className={styles.services}>
        <h2 className={styles.servicesTitle}>{t('landing.servicesTitle')}</h2>
        <p className={styles.servicesLead}>{t('landing.servicesLead')}</p>
        <div className={styles.serviceGrid}>
          <Link to="/app/ecd/children" className={`${styles.serviceItem} ${styles.serviceLink}`}>
            <h3>{t('landing.ecdTitle')}</h3>
            <p>{t('landing.ecdDesc')}</p>
          </Link>
          <Link to="/app/daycare/admissions" className={`${styles.serviceItem} ${styles.serviceLink}`}>
            <h3>{t('landing.daycareTitle')}</h3>
            <p>{t('landing.daycareDesc')}</p>
          </Link>
          <article className={`${styles.serviceItem} ${styles.comingSoon}`}>
            <h3>{t('landing.moreTitle')}</h3>
            <p>{t('landing.moreDesc')}</p>
          </article>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
