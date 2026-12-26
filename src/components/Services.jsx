import { FaWrench, FaTruck, FaSnowflake, FaShieldAlt, FaCog, FaFire } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaSnowflake />,
      title: 'Плановое ТО (подготовка к отопительному сезону)',
      desc: 'Проверка герметичности, редукторов, датчиков. Комплексная диагностика системы газоснабжения перед отопительным сезоном.'
    },
    {
      icon: <FaCog />,
      title: 'Сервисное обслуживание котельного оборудования',
      desc: 'Диагностика котла, очистка горелки и теплообменника, проверка автоматики безопасности, настройка и проверка работы.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Аварийный выезд',
      desc: 'Оперативное устранение утечек и неисправностей 24/7.'
    },
    {
      icon: <FaTruck />,
      title: 'Заправка резервуара газом',
      desc: 'Доставим качественный сжиженный углеводородный газ (СУГ).'
    },
    {
      icon: <FaWrench />,
      title: 'Ремонт и замена',
      desc: 'Замена редукторов, шлангов, арматуры. Работаем с любыми брендами.'
    },
    {
      icon: <FaFire />,
      title: 'Ремонт испарительного оборудования для СУГ',
      desc: 'Применяются для принудительного испарения жидкой фазы сжиженного газа, когда естественного испарения в резервуарах недостаточно.'
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 px-4 bg-[#F4F8FC]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-[#0EA5E9] mb-3 block">Наши направления</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#0B1221] uppercase leading-tight">
            Каталог оказываемых <span className="text-[#0EA5E9]">услуг</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-white p-7 rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-xl hover:shadow-sky-900/10 hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E0F2FE] to-[#BAE6FD] text-[#0284C7] flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                {s.icon}
              </div>
              <h3 className="font-black text-lg md:text-xl mb-3 text-[#0B1221] uppercase leading-snug">
                {s.title}
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed flex-grow">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;