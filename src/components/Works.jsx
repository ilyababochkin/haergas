import { useState } from 'react';
import { FaTools, FaChevronDown } from 'react-icons/fa';

const Works = () => {
  const [openId, setOpenId] = useState(null);
  const toggleWork = (id) => setOpenId(openId === id ? null : id);

  const works = [
    {
      id: 1,
      cover: '/works/work-1.jpeg',
      title: 'Плановое ТО и опрессовка',
      desc: 'г. Видное. Проверка герметичности системы, опрессовка и приборная проверка.',
      extraPhotos: ['/works/work-1-1.jpeg', '/works/work-1-2.jpeg'],
    },
    {
      id: 2,
      cover: '/works/work-2.jpeg',
      title: 'Замена редуктора и шлангов',
      desc: 'Новая Рига. Заменили изношенные узлы, проверили настройки давления.',
      extraPhotos: ['/works/work-2-1.jpeg', '/works/work-2-2.jpeg'],
    },
    {
      id: 3,
      cover: '/works/work-3.webp',
      title: 'Ремонт испарителя СУГ',
      desc: 'Дмитровское шоссе. Восстановили работу испарительной установки.',
      extraPhotos: ['/works/work-3-1.webp', '/works/work-3-2.webp'],
    },
    {
      id: 4,
      cover: '/works/work-4.jpg',
      title: 'Сервис котельного оборудования',
      desc: 'Диагностика котла, очистка горелки и проверка автоматики.',
      extraPhotos: ['/works/work-4-1.jpg', '/works/work-4-2.jpg'],
    },
  ];

  return (
    <section id="works" className="py-16 md:py-24 px-4 bg-[#F4F1EA]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-[#FF5722]">Объекты</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-[#0E1B16] mt-2">
            Наши работы
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {works.map((work) => {
            const isOpen = openId === work.id;
            return (
              <div key={work.id} className="self-start">
                <div
                  className={`bg-white border-2 transition-all ${
                    isOpen
                      ? 'border-[#FF5722] shadow-[6px_6px_0_0_#FF5722]'
                      : 'border-[#0E1B16] shadow-[4px_4px_0_0_#0E1B16]'
                  }`}
                >
                  <div
                    onClick={() => toggleWork(work.id)}
                    className="relative h-56 w-full overflow-hidden bg-[#D6D1C4] cursor-pointer"
                  >
                    <img
                      src={work.cover}
                      alt={work.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden absolute inset-0 flex-col items-center justify-center text-[#0E1B16]/50 bg-[#E6E1D6] p-4 text-center">
                      <FaTools size={28} className="mb-2 text-[#FF5722]" />
                      <span className="text-xs font-bold uppercase">Фото в public/works/</span>
                    </div>

                    <div
                      className={`absolute bottom-3 right-3 w-8 h-8 flex items-center justify-center border-2 border-[#0E1B16] ${
                        isOpen ? 'bg-[#FF5722] text-white rotate-180' : 'bg-white text-[#0E1B16]'
                      }`}
                    >
                      <FaChevronDown size={14} />
                    </div>
                  </div>

                  <div
                    onClick={() => toggleWork(work.id)}
                    className="px-4 py-3.5 cursor-pointer bg-white border-t-2 border-[#0E1B16] min-h-[68px] flex items-center"
                  >
                    <span className="font-black text-sm uppercase leading-snug">{work.title}</span>
                  </div>

                  <div
                    className={`transition-all duration-500 overflow-hidden ${
                      isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-4 border-t-2 border-[#0E1B16] bg-[#F4F1EA] space-y-3">
                      <p className="text-xs font-medium text-[#0E1B16]/80">{work.desc}</p>
                      {work.extraPhotos.map((photo, idx) => (
                        <div key={idx} className="w-full h-32 bg-[#D6D1C4] border border-[#0E1B16]/20 overflow-hidden">
                          <img
                            src={photo}
                            alt=""
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                          <div className="hidden w-full h-full items-center justify-center text-xs font-bold text-[#0E1B16]/50">
                            Фото {idx + 1}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Works;