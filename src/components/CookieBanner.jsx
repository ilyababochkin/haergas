import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('cookie_accepted')) setIsVisible(true);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie_accepted', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#0B1221]/95 backdrop-blur-md text-white p-4 md:p-5 z-[999] border-t border-white/10 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-300 text-center md:text-left">
          Мы используем файлы cookie и обрабатываем персональные данные для улучшения работы сайта. Продолжая пользоваться сайтом, вы соглашаетесь с нашей{' '}
          <Link to="/privacy" className="text-sky-400 hover:underline font-bold">Политикой конфиденциальности</Link>.
        </p>
        <button
          onClick={acceptCookies}
          className="w-full md:w-auto whitespace-nowrap bg-[#0EA5E9] hover:bg-sky-400 text-white px-6 py-2.5 rounded-xl font-bold uppercase text-sm transition"
        >
          Принять
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;