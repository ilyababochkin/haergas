import { useState } from 'react';
import { FiPhone, FiMenu, FiX } from 'react-icons/fi';
import { useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (e, id) => {
    e.preventDefault();
    closeMenu();

    if (location.pathname === '/') {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#' + id);
    }
  };

  const navItems = [
    { id: 'services', label: 'Услуги' },
    { id: 'calculator', label: 'Стоимость' },
    { id: 'works', label: 'Наши работы' },
    { id: 'faq', label: 'Вопросы' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-6 py-3.5">
        
        <button onClick={() => { closeMenu(); navigate('/'); }} className="focus:outline-none">
          <Logo />
        </button>

        {/* Десктопное меню */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-bold uppercase tracking-wider text-slate-700">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className="hover:text-[#0EA5E9] transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0EA5E9] transition-all group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Телефон */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+79153830140"
            className="flex items-center gap-2 bg-slate-900 hover:bg-[#0EA5E9] text-white px-5 py-2.5 rounded-full font-extrabold text-sm transition-all shadow-md hover:shadow-lg hover:shadow-sky-500/25"
          >
            <FiPhone className="text-sky-400" />
            <span>+7 (915) 383-01-40</span>
          </a>
        </div>

        {/* Бургер */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-slate-900 p-2 rounded-lg hover:bg-slate-100"
          aria-label="Меню"
        >
          {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Мобильное меню */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-[#0B1221] text-white ${
          isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col py-4">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className="px-6 py-4 font-bold uppercase tracking-wider hover:bg-[#0EA5E9] transition"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+79153830140"
            className="px-6 py-4 font-black flex items-center gap-2 border-t border-white/10 mt-2 text-sky-400"
          >
            <FiPhone />
            <span>+7 (915) 383-01-40</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;