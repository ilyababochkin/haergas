import { FaTelegramPlane, FaWhatsapp, FaPhone } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer id="contacts" className="bg-[#0C1210] text-white pt-16 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#16231E] rounded-[2rem] p-8 md:p-12 border border-white/10 mb-10 grid md:grid-cols-3 gap-8 items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#4ADE80] mb-2">Контакты</div>
            <a href="tel:+79153830140" className="text-2xl md:text-3xl font-black hover:text-[#4ADE80] transition">
              +7 (915) 383-01-40
            </a>
            <p className="text-white/50 text-sm mt-2">Ежедневно с 8:00 до 22:00</p>
          </div>

          <div className="flex md:justify-center gap-3">
            <a href="https://t.me/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/10 hover:bg-[#22C55E] hover:text-[#0C1210] transition">
              <FaTelegramPlane size={20} />
            </a>
            <a href="https://wa.me/79153830140" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/10 hover:bg-[#22C55E] hover:text-[#0C1210] transition">
              <FaWhatsapp size={20} />
            </a>
          </div>

          <div className="md:text-right">
            <Logo dark />
          </div>
        </div>

        <div className="text-center text-sm text-white/50">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6">
            <Link to="/privacy" className="hover:text-[#4ADE80] transition">Политика конфиденциальности</Link>
            <Link to="/consent" className="hover:text-[#4ADE80] transition">Согласие на обработку данных</Link>
          </div>

          <div className="space-y-1 text-white/40 text-xs mb-4">
            <p className="font-bold text-white/70">ООО «ХаерГаз»</p>
            <p>ИНН 5003066506, КПП 500301001</p>
            <p>142714, Московская область, г. Видное, с. Молоково, ул. Школьная, 6А</p>
          </div>

          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} ХаёрГаз. Не является публичной офертой.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;