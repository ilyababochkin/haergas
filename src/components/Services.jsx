import { FaWrench, FaTruck, FaSnowflake, FaShieldAlt, FaCog, FaFire } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      num: '01',
      icon: <FaSnowflake />,
      title: 'Плановое ТО',
      desc: 'Проверка герметичности, редукторов, датчиков. Комплексная диагностика перед отопительным сезоном.'
    },
    {
      num: '02',
      icon: <FaCog />,
      title: 'Обслуживание котла',
      desc: 'Диагностика котла, очистка горелки и теплообменника, проверка автоматики безопасности.'
    },
    {
      num: '03',
      icon: <FaShieldAlt />,
      title: 'Аварийный выезд',
      desc: 'Оперативное устранение утечек и неисправностей 24/7 по Москве и области.'
    },
    {
      num: '04',
      icon: <FaTruck />,
      title: 'Заправка газом',
      desc: 'Доставка качественного сжиженного углеводородного газа (СУГ) с контролем объёма.'
    },
    {
      num: '05',
      icon: <FaWrench />,
      title: 'Ремонт и замена',
      desc: 'Замена редукторов, шлангов, арматуры. Работаем с любыми брендами оборудования.'
    },
    {
      num: '06',
      icon: <FaFire />,
      title: 'Ремонт испарителей СУГ',
      desc: 'Принудительное испарение жидкой фазы, когда естественного испарения в резервуаре недостаточно.'
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 px-4 bg-[#F4F1EA]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#FF5722]">Что мы делаем</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-[#0E1B16] mt-2">
              Услуги ХаёрГаз
            </h2>
          </div>
          <p className="text-[#0E1B16]/70 font-medium max-w-md">
            Полный цикл работ: от подбора оборудования и монтажа до планового сервиса и аварийного выезда.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-white border-2 border-[#0E1B16] p-6 flex flex-col justify-between hover:bg-[#12382B] hover:text-white group transition-colors duration-300 shadow-[4px_4px_0_0_#0E1B16]"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="text-2xl text-[#12382B] group-hover:text-[#FF5722] transition-colors">
                    {s.icon}
                  </span>
                  <span className="text-xs font-black text-[#0E1B16]/40 group-hover:text-white/40">
                    {s.num}
                  </span>
                </div>
                <h3 className="font-black text-xl uppercase mb-3 text-[#0E1B16] group-hover:text-white">
                  {s.title}
                </h3>
                <p className="text-sm text-[#0E1B16]/75 group-hover:text-white/80 leading-relaxed">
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