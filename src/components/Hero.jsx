const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#F7F6F2] pt-8 pb-16 md:pb-24 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* BENTO СЕТКА */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Карточка 1: Главный заголовок (тёмная, 7 колонок) */}
          <div className="md:col-span-7 bg-[#0C1210] text-white rounded-[2rem] p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
            {/* Декоративное свечение */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#22C55E]/25 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-[#4ADE80] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse"></span>
                Автономная газификация
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] tracking-tight mb-6">
                Тепло в доме <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ADE80] to-[#EAB308]">
                  без магистрали
                </span>
              </h1>

              <p className="text-white/70 text-base md:text-lg max-w-md mb-8">
                Проектируем, монтируем и обслуживаем газгольдеры под ключ в Москве и области.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-3">
              <button
                onClick={() => scrollTo('calculator')}
                className="bg-[#22C55E] hover:bg-[#16A34A] text-[#0C1210] px-7 py-4 rounded-2xl font-black text-base transition shadow-lg shadow-emerald-500/20"
              >
                Рассчитать стоимость
              </button>
              <button
                onClick={() => scrollTo('services')}
                className="bg-white/10 hover:bg-white/15 text-white px-7 py-4 rounded-2xl font-bold text-base border border-white/15 transition"
              >
                Смотреть услуги
              </button>
            </div>
          </div>

          {/* Карточка 2: Фото дома (5 колонок) */}
          <div className="md:col-span-5 relative rounded-[2rem] overflow-hidden bg-[#16231E] min-h-[340px]">
            <img
              src="/service-hero.png"
              alt="Дом с газгольдером"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => (e.target.src = '/service-hero.jpg')}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#4ADE80]">Под ключ</div>
                <div className="text-2xl md:text-3xl font-black text-white">от 120 000 ₽</div>
              </div>
              <div className="bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                Монтаж за 1 день
              </div>
            </div>
          </div>

          {/* Карточка 3: Преимущества (светлая, 12 колонок как ряд мини-плиток) */}
          <div className="md:col-span-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Выезд 24/7', sub: 'Аварийная служба без выходных' },
              { title: 'Гарантия 12 мес', sub: 'Официальный договор и акты' },
              { title: 'Зоны А-107 / А-108', sub: 'Фиксированная цена выезда' },
              { title: 'Свои инженеры', sub: 'Допуски и аттестации' },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-[1.5rem] p-5 border border-black/5 shadow-sm hover:shadow-md transition"
              >
                <div className="w-8 h-8 rounded-full bg-[#22C55E]/15 text-[#16A34A] flex items-center justify-center font-black text-sm mb-3">
                  ✓
                </div>
                <div className="font-black text-[#0C1210] text-base md:text-lg leading-snug">{item.title}</div>
                <div className="text-xs md:text-sm text-black/50 font-medium mt-1">{item.sub}</div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;