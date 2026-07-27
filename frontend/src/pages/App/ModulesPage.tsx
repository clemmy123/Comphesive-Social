import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '../../components/PageHeader';
import styles from './ModulesPage.module.css';

export default function ModulesPage() {
  const { t } = useTranslation();

  const activeModules = [
    {
      slug: 'ecd',
      name: t('modules.ecdName'),
      description: t('modules.ecdDesc'),
      path: '/app/ecd/children',
    },
    {
      slug: 'daycare',
      name: t('modules.daycareName'),
      description: t('modules.daycareDesc'),
      path: '/app/daycare/admissions',
    },
  ];

  const comingSoon = [
    t('modules.adoption'),
    t('modules.safeHouse'),
    t('modules.elderly'),
    t('modules.mentalHealth'),
    t('modules.familyWelfare'),
    t('modules.usuluhishi'),
    t('modules.gbv'),
  ];

  return (
    <div>
      <PageHeader title={t('modules.title')} subtitle={t('modules.subtitle')} />
      <div className={styles.grid}>
        {activeModules.map((mod) => (
          <Link key={mod.slug} to={mod.path} className={styles.card}>
            <h3>{mod.name}</h3>
            <p>{mod.description}</p>
            <span className={styles.link}>{t('common.openModule')}</span>
          </Link>
        ))}
        {comingSoon.map((name) => (
          <div key={name} className={`${styles.card} ${styles.disabled}`}>
            <h3>{name}</h3>
            <p>{t('common.comingRelease')}</p>
            <span className={styles.soon}>{t('common.comingSoon')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
