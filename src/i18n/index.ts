import es from './es.json';
import ca from './ca.json';

const translations = { es, ca } as const;

export type Lang = keyof typeof translations;
export const defaultLang: Lang = 'es';
export const languages = { es: 'Español', ca: 'Català' };

export function t(lang: Lang = defaultLang) {
  return translations[lang];
}

export function getAlternateLang(lang: Lang): Lang {
  return lang === 'es' ? 'ca' : 'es';
}

export function getAlternateUrl(lang: Lang, currentPath: string): string {
  if (lang === 'es') {
    return currentPath.replace(/^\/ca/, '') || '/';
  }
  return `/ca${currentPath === '/' ? '' : currentPath}`;
}
