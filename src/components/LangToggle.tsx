import { useLang } from '../context/LangContext';
import s from '../styles/App.module.css';

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className={s.langToggle}>
      <button
        className={`${s.langBtn} ${lang === 'zh' ? s.langBtnActive : ''}`}
        onClick={() => setLang('zh')}
      >
        中文
      </button>
      <button
        className={`${s.langBtn} ${lang === 'en' ? s.langBtnActive : ''}`}
        onClick={() => setLang('en')}
      >
        EN
      </button>
    </div>
  );
}
