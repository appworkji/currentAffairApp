import { useAppContext } from '@/context';

export function useLanguage() {
  const { language, setLanguage, toggleLanguage, t } = useAppContext();
  return { language, setLanguage, toggleLanguage, t };
}
