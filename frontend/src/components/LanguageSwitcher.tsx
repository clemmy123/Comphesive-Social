import { Dropdown, Button } from 'antd';
import type { MenuProps } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { setAppLanguage } from '../i18n';
import styles from './LanguageSwitcher.module.css';

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark';
}

const flagUrl = (file: string) =>
  `${import.meta.env.BASE_URL}flags/${file}`.replace(/([^:]\/)\/+/g, '$1');

const LANGUAGES = [
  {
    value: 'en' as const,
    code: 'EN',
    flag: flagUrl('gb.svg'),
    countryKey: 'common.countryUk',
  },
  {
    value: 'sw' as const,
    code: 'SW',
    flag: flagUrl('tz.svg'),
    countryKey: 'common.countryTz',
  },
];

export default function LanguageSwitcher({ variant = 'light' }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const current = i18n.language?.startsWith('sw') ? 'sw' : 'en';
  const selected = LANGUAGES.find((lang) => lang.value === current) ?? LANGUAGES[0];

  const items: MenuProps['items'] = LANGUAGES.map((lang) => ({
    key: lang.value,
    label: (
      <span className={styles.option}>
        <img src={lang.flag} alt="" className={styles.flagImg} width={28} height={18} />
        <span className={styles.optionText}>
          <strong>{lang.code}</strong>
          <small>{t(lang.countryKey)}</small>
        </span>
      </span>
    ),
    onClick: () => void setAppLanguage(lang.value),
  }));

  return (
    <Dropdown
      menu={{ items, selectedKeys: [current] }}
      placement="bottomRight"
      trigger={['click']}
    >
      <Button
        type="text"
        className={`${styles.trigger} ${variant === 'dark' ? styles.darkTrigger : styles.lightTrigger}`}
        aria-label={t('common.language')}
      >
        <span className={styles.triggerInner}>
          <img
            src={selected.flag}
            alt=""
            className={styles.flagImg}
            width={28}
            height={18}
          />
          <span className={styles.triggerLabel}>{selected.code}</span>
          <DownOutlined className={styles.chevron} />
        </span>
      </Button>
    </Dropdown>
  );
}
