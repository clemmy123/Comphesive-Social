import { useTranslation } from 'react-i18next';
import styles from './BrandMark.module.css';

const nemboSrc = `${import.meta.env.BASE_URL}nembo.png`.replace(/([^:]\/)\/+/g, '$1');

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export default function BrandMark({ variant = 'light', compact = false }: BrandMarkProps) {
  const { t } = useTranslation();

  return (
    <div className={`${styles.brand} ${variant === 'dark' ? styles.dark : ''} ${compact ? styles.compact : ''}`}>
      <img
        src={nemboSrc}
        alt={t('common.coatOfArms')}
        className={styles.nembo}
        width={56}
        height={56}
      />
      <span className={styles.brandName}>{t('common.brand')}</span>
    </div>
  );
}
