import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/** Keeps the browser tab title in sync with English / Kiswahili. */
export default function DocumentTitle() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = t('landing.docTitle');
  }, [t, i18n.language]);

  return null;
}
