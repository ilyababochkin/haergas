import { FaWrench, FaTruck, FaSnowflake, FaShieldAlt, FaCog, FaFire } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaSnowflake />,
      title: 'Плановое ТО',
      desc: 'Проверка герметичности, редукторов, датчиков. Подготовка к отопительному сезону.',
      featured: false,
    },
    {
      icon: <FaCog />,
      title: 'Обслуживание котла',
      desc: 'Диагностика, чистка горелки и теплообменника, проверка автоматики.',
      featured: false,
    },
    {
      icon: <FaShieldAlt />,
      title: 'Аварийный выезд 24/7',
      desc: 'Оперативное устранение утечек и неисправностей в любое время суток.',
      featured: true,
    },
    {
      icon: <FaTruck />,
      title: 'Заправка СУГ',
      desc: 'Доставка качественного сжиженного газа с контролем объёма.',
      featured: false,
    },
    {
      icon: <FaWrench />,
      title: 'Ремонт и замена',
      desc: 'Замена редукторов, шлангов, арматуры. Работаем с любыми брендами.',
      featured: false,
    },
    {
      icon: <FaFire />,
      title: 'Ремонт испарителей',
      desc: 'Принудительное испарение жидкой фазы для стабильной работы системы.',
      featured: false,
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 px-4 bg-[#F7F6F2]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#16A34A]">Spectrum</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-[#0C1210] mt-1">
              Что входит в сервис
            </h2>
          </div>
          <p className="text-black/50 font-medium max-w-sm">
            Полный цикл обслуживания газгольдера и котельного оборудования.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <div
              key={i}
              className={`rounded-[1.75rem] p-7 transition-all duration-300 flex flex-col justify-between ${
                s.featured
                  ? 'bg-[#0C1210] text-white shadow-xl md:col-span-1'
                  : 'bg-white text-[#0C1210] border border-black/5 hover:border-[#22C55E]/40 hover:shadow-lg'
              }`}
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-6 ${
                    s.featured
                      ? 'bg-[#22C55E] text-[#0C1210]'
                      : 'bg-[#22C55E]/12 text-[#16A34A]'
                  }`}
                >
                  {s.icon}
                </div>
                <h3 className="font-black text-xl mb-2 leading-snug">{s.title}</h3>
                <p className={`text-sm leading-relaxed ${s.featured ? 'text-white/70' : 'text-black/55'}`}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;