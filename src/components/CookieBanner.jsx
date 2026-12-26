import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('cookie_accepted')) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie_accepted', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[999]">
      <div className="max-w-6xl mx-auto bg-[#0C1210]/95 backdrop-blur-xl text-white p-4 md:px-6 md:py-4 rounded-2xl border border-white/15 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs md:text-sm text-white/75 text-center md:text-left leading-relaxed">
          Мы используем файлы cookie и обрабатываем персональные данные для улучшения работы сайта. Продолжая пользоваться сайтом, вы соглашаетесь с нашей{' '}
          <Link to="/privacy" className="text-[#4ADE80] hover:underline font-bold">
            Политикой конфиденциальности
          </Link>.
        </p>
        <button
          onClick={acceptCookies}
          className="w-full md:w-auto whitespace-nowrap bg-[#22C55E] hover:bg-[#16A34A] text-[#0C1210] px-6 py-2.5 rounded-xl font-black text-sm uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
        >
          Принять
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;