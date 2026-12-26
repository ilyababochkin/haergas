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
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#' + id);
    }
  };

  const links = [
    { id: 'services', label: 'Монтаж' },
    { id: 'calculator', label: 'Обслуживание' },
    { id: 'works', label: 'Наши работы' },
    { id: 'faq', label: 'Вопросы' },
    { id: 'contacts', label: 'Контакты' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-8 py-3.5">
        <Logo />

        <nav className="hidden lg:flex items-center gap-8 text-base font-semibold text-[#0b2239]">
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className="hover:text-[#f7b12a] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:+79153830140"
          className="hidden lg:flex items-center gap-2 bg-[#0b2239] hover:bg-[#163656] text-white px-5 py-2.5 rounded-xl font-bold text-sm transition"
        >
          <FiPhone className="text-[#f7b12a]" />
          +7 (915) 383-01-40
        </a>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-[#0b2239] p-2"
          aria-label="Меню"
        >
          {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-[#0b2239] text-white ${
          isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col py-4">
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className="px-6 py-3.5 font-bold hover:bg-white/10 transition"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+79153830140"
            className="px-6 py-4 font-black flex items-center gap-2 border-t border-white/10 mt-2 text-[#f7b12a]"
          >
            <FiPhone />
            +7 (915) 383-01-40
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;