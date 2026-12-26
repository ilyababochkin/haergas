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
    { id: 'services', label: 'Услуги' },
    { id: 'calculator', label: 'Калькулятор' },
    { id: 'works', label: 'Работы' },
    { id: 'faq', label: 'Вопросы' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F4F1EA]/95 backdrop-blur-md border-b-2 border-[#0E1B16]">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-8 py-3.5">
        <Logo />

        <nav className="hidden lg:flex items-center gap-8 text-sm font-black uppercase tracking-wider text-[#0E1B16]">
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className="hover:text-[#FF5722] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+79153830140"
            className="flex items-center gap-2 bg-[#12382B] hover:bg-[#0E1B16] text-white px-5 py-2.5 font-black text-sm transition-colors"
          >
            <FiPhone className="text-[#FF5722]" />
            +7 (915) 383-01-40
          </a>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-[#0E1B16] p-2"
          aria-label="Меню"
        >
          {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-[#0E1B16] text-white ${
          isMenuOpen ? 'max-h-[450px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col py-4">
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className="px-6 py-4 font-black uppercase tracking-wider hover:bg-[#FF5722] transition"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+79153830140"
            className="px-6 py-4 font-black flex items-center gap-2 border-t border-white/15 mt-2 text-[#FF5722]"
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