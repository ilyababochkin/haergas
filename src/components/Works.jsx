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
      desc: 'г. Видное. Проверка герметичности системы, опрессовка и приборная проверка на загазованность.',
      extraPhotos: ['/works/work-1-1.jpeg', '/works/work-1-2.jpeg'],
    },
    {
      id: 2,
      cover: '/works/work-2.jpeg',
      title: 'Замена редуктора и шлангов',
      desc: 'Новая Рига, 45 км от МКАД. Заменили изношенные узлы, проверили настройки давления.',
      extraPhotos: ['/works/work-2-1.jpeg', '/works/work-2-2.jpeg'],
    },
    {
      id: 3,
      cover: '/works/work-3.webp',
      title: 'Ремонт испарителя СУГ',
      desc: 'Дмитровское шоссе. Восстановили работу испарительной установки для стабильной подачи газа.',
      extraPhotos: ['/works/work-3-1.webp', '/works/work-3-2.webp'],
    },
    {
      id: 4,
      cover: '/works/work-4.jpg',
      title: 'Сервисное обслуживание котельного оборудования',
      desc: 'Диагностика котла, очистка горелки и теплообменника, проверка автоматики безопасности.',
      extraPhotos: ['/works/work-4-1.jpg', '/works/work-4-2.jpg'],
    },
  ];

  return (
    <section id="works" className="py-20 md:py-28 px-4 bg-white text-[#0B1221]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-[#0EA5E9] mb-3 block">Реальные объекты</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mb-3">
            Наши <span className="text-[#0EA5E9]">работы</span>
          </h2>
          <p className="text-base md:text-lg font-medium text-slate-500">
            Нажмите на фотографию, чтобы открыть ещё фото с объекта
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {works.map((work) => {
            const isOpen = openId === work.id;
            return (
              <div key={work.id} className="self-start">
                <div
                  className={`bg-white rounded-2xl border-2 overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'border-[#0EA5E9] shadow-xl shadow-sky-500/15'
                      : 'border-slate-200/80 hover:border-slate-300 hover:shadow-lg'
                  }`}
                >
                  <div
                    onClick={() => toggleWork(work.id)}
                    className="relative h-56 w-full overflow-hidden bg-slate-200 cursor-pointer group"
                  >
                    <img
                      src={work.cover}
                      alt={work.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden absolute inset-0 flex-col items-center justify-center text-slate-500 bg-sky-50 p-4 text-center">
                      <FaTools size={32} className="mb-2 text-[#0EA5E9]" />
                      <span className="text-xs font-bold uppercase">Добавьте фото в public/works/</span>
                    </div>

                    <div
                      className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isOpen
                          ? 'bg-[#0EA5E9] text-white rotate-180'
                          : 'bg-white/90 text-slate-800 group-hover:bg-[#0EA5E9] group-hover:text-white'
                      }`}
                    >
                      <FaChevronDown size={14} />
                    </div>
                  </div>

                  <div
                    onClick={() => toggleWork(work.id)}
                    className="px-4 py-3.5 cursor-pointer bg-slate-50 hover:bg-sky-50/60 transition-colors flex items-center min-h-[68px]"
                  >
                    <span className="font-black text-sm uppercase leading-snug">{work.title}</span>
                  </div>

                  <div
                    className={`transition-all duration-500 ease-in-out overflow-hidden ${
                      isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-4 bg-slate-50 border-t border-sky-100 space-y-3">
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">{work.desc}</p>
                      {work.extraPhotos.map((photo, idx) => (
                        <div key={idx} className="w-full h-36 rounded-xl bg-slate-200 overflow-hidden">
                          <img
                            src={photo}
                            alt={`${work.title} — фото ${idx + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                          <div className="hidden w-full h-full items-center justify-center text-slate-500 bg-sky-50 text-center p-2">
                            <span className="text-[11px] font-bold uppercase">Фото {idx + 1}</span>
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