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
    { id: 'works', label: 'Кейсы' },
    { id: 'faq', label: 'Вопросы' },
  ];

  return (
    <header className="sticky top-4 z-50 px-4">
      <div className="max-w-6xl mx-auto bg-[#0C1210]/85 backdrop-blur-xl border border-white/10 text-white rounded-full px-4 md:px-6 py-2.5 shadow-2xl shadow-black/20 flex justify-between items-center">
        <Logo dark />

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className="px-4 py-2 rounded-full text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10 transition"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+79153830140"
            className="flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-[#0C1210] px-4 py-2 rounded-full font-black text-sm transition"
          >
            <FiPhone />
            +7 (915) 383-01-40
          </a>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Меню"
        >
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Мобильное меню */}
      {isMenuOpen && (
        <div className="lg:hidden max-w-6xl mx-auto mt-2 bg-[#0C1210] text-white rounded-3xl p-4 border border-white/10 shadow-2xl">
          <nav className="flex flex-col gap-1">
            {links.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className="px-4 py-3 rounded-2xl font-bold hover:bg-white/10 transition"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+79153830140"
              className="mt-2 bg-[#22C55E] text-[#0C1210] px-4 py-3 rounded-2xl font-black flex items-center justify-center gap-2"
            >
              <FiPhone />
              +7 (915) 383-01-40
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;