import {
  FacebookOutlined,
  InstagramOutlined,
  YoutubeOutlined,
  XOutlined,
} from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import styles from './LandingFooter.module.css';

const PHONES = [
  ['0766400168', '0262160250'],
  ['0734986503', '0769608130'],
  ['0774112233', ''],
];

const SOCIAL_LINKS = [
  { key: 'facebook', icon: FacebookOutlined, href: 'https://www.facebook.com' },
  { key: 'x', icon: XOutlined, href: 'https://x.com' },
  { key: 'instagram', icon: InstagramOutlined, href: 'https://www.instagram.com' },
  { key: 'youtube', icon: YoutubeOutlined, href: 'https://www.youtube.com' },
];

export default function LandingFooter() {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <div className={styles.contactBand}>
        <div className={styles.accentLine} aria-hidden="true" />
        <div className={styles.contactInner}>
          <div className={styles.contactLeft}>
            <h3 className={styles.contactTitle}>{t('landing.footer.serviceCenter')}</h3>
            <div className={styles.phoneGrid}>
              {PHONES.map((pair, row) => (
                <div key={row} className={styles.phoneRow}>
                  {pair.map((phone) =>
                    phone ? (
                      <a key={phone} href={`tel:${phone}`} className={styles.phoneLink}>
                        {phone}
                      </a>
                    ) : (
                      <span key={`empty-${row}`} className={styles.phoneSpacer} />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.contactDivider} aria-hidden="true" />

          <div className={styles.contactRight}>
            <p>{t('landing.footer.hoursDays')}</p>
            <p>{t('landing.footer.hoursStart')}</p>
            <p>{t('landing.footer.hoursEnd')}</p>
          </div>
        </div>
      </div>

      <div className={styles.promoBand}>
        <p className={styles.promoText}>{t('landing.footer.promo')}</p>
        <div className={styles.pillBar}>
          <div className={styles.socialLinks}>
            {SOCIAL_LINKS.map(({ key, icon: Icon, href }) => (
              <a
                key={key}
                href={href}
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(`landing.footer.social.${key}`)}
              >
                <Icon />
              </a>
            ))}
          </div>
          <span className={styles.pillMinistry}>{t('landing.footer.ministry')}</span>
          <a
            href="https://www.jamii.go.tz"
            className={styles.pillWebsite}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('landing.footer.website')}
          </a>
          <span className={styles.pillAddress}>{t('landing.footer.address')}</span>
        </div>
      </div>

      <div className={styles.copyrightBar}>
        <p>{t('landing.footer.copyright')}</p>
      </div>
    </footer>
  );
}
