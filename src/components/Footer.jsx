import { FaTelegramPlane, FaWhatsapp, FaPhone } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-[#0B1221] text-white pt-14 pb-10 px-4 border-t-4 border-[#0EA5E9]">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center text-center md:text-left mb-10">
          <div className="flex justify-center md:justify-start">
            <Logo dark />
          </div>

          <div className="text-center">
            <p className="text-slate-400 text-sm max-w-xs mx-auto">
              Профессиональное обслуживание, заправка и ремонт газгольдеров в Москве и области.
            </p>
          </div>

          <div className="flex justify-center md:justify-end gap-3">
            <a href="https://t.me/" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/10 hover:bg-[#0EA5E9] transition text-white">
              <FaTelegramPlane size={20} />
            </a>
            <a href="https://wa.me/79153830140" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/10 hover:bg-[#0EA5E9] transition text-white">
              <FaWhatsapp size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-slate-400">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 mb-6">
            <Link to="/privacy" className="hover:text-sky-400 transition">Политика конфиденциальности</Link>
            <Link to="/consent" className="hover:text-sky-400 transition">Согласие на обработку персональных данных</Link>
          </div>

          <div className="flex items-center justify-center gap-2 mb-6">
            <FaPhone className="text-[#0EA5E9]" />
            <a href="tel:+79153830140" className="hover:text-sky-400 transition font-black text-lg text-white">
              +7 (915) 383-01-40
            </a>
          </div>

          <div className="space-y-1 text-slate-300 text-xs md:text-sm mb-4">
            <p className="font-bold text-white">ООО «ХаерГаз»</p>
            <p>ИНН 5003066506, КПП 500301001</p>
            <p>142714, Московская область, г. Видное, с. Молоково, ул. Школьная, 6А</p>
          </div>

          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} ХаерГаз. Не является публичной офертой.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;