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
      desc: 'г. Видное. Проверка герметичности, опрессовка и приборный контроль.',
      extraPhotos: ['/works/work-1-1.jpeg', '/works/work-1-2.jpeg'],
    },
    {
      id: 2,
      cover: '/works/work-2.jpeg',
      title: 'Замена редуктора и шлангов',
      desc: 'Новая Рига. Замена узлов и проверка давления.',
      extraPhotos: ['/works/work-2-1.jpeg', '/works/work-2-2.jpeg'],
    },
    {
      id: 3,
      cover: '/works/work-3.webp',
      title: 'Ремонт испарителя СУГ',
      desc: 'Дмитровское шоссе. Восстановление испарительной установки.',
      extraPhotos: ['/works/work-3-1.webp', '/works/work-3-2.webp'],
    },
    {
      id: 4,
      cover: '/works/work-4.jpg',
      title: 'Сервис котельного оборудования',
      desc: 'Диагностика котла, чистка горелки и автоматики.',
      extraPhotos: ['/works/work-4-1.jpg', '/works/work-4-2.jpg'],
    },
  ];

  return (
    <section id="works" className="py-16 md:py-24 px-4 bg-[#F7F6F2]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <span className="text-xs font-black uppercase tracking-widest text-[#16A34A]">Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-[#0C1210] mt-1">
            Выполненные работы
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {works.map((work) => {
            const isOpen = openId === work.id;
            return (
              <div key={work.id} className="self-start">
                <div
                  className={`bg-white rounded-[1.75rem] overflow-hidden border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#22C55E] shadow-xl shadow-emerald-500/10'
                      : 'border-black/5 hover:shadow-md'
                  }`}
                >
                  <div
                    onClick={() => toggleWork(work.id)}
                    className="relative h-52 w-full overflow-hidden bg-slate-200 cursor-pointer group"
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
                      <FaTools size={28} className="mb-2 text-[#22C55E]" />
                      <span className="text-xs font-bold uppercase">Фото в public/works/</span>
                    </div>

                    <div
                      className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isOpen
                          ? 'bg-[#0C1210] text-[#4ADE80] rotate-180'
                          : 'bg-white text-[#0C1210] group-hover:bg-[#0C1210] group-hover:text-white'
                      }`}
                    >
                      <FaChevronDown size={14} />
                    </div>
                  </div>

                  <div
                    onClick={() => toggleWork(work.id)}
                    className="px-4 py-3.5 cursor-pointer flex items-center min-h-[64px]"
                  >
                    <span className="font-black text-sm leading-snug text-[#0C1210]">{work.title}</span>
                  </div>

                  <div
                    className={`transition-all duration-500 overflow-hidden ${
                      isOpen ? 'max-h-[700px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-4 pt-0 space-y-3">
                      <p className="text-xs text-black/60 font-medium">{work.desc}</p>
                      {work.extraPhotos.map((photo, idx) => (
                        <div key={idx} className="w-full h-32 rounded-xl bg-slate-200 overflow-hidden">
                          <img
                            src={photo}
                            alt=""
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                          <div className="hidden w-full h-full items-center justify-center text-xs font-bold text-slate-400">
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