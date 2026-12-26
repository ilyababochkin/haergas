const Hero = () => {
  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#eef5fc] py-6 md:py-10 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* ЕДИНСТВЕННЫЙ ГЛАВНЫЙ БАННЕР */}
        <div className="relative rounded-3xl overflow-hidden min-h-[400px] md:min-h-[520px] flex items-center shadow-xl border border-white">
          
          {/* Фоновое фото дома */}
          <img
            src="/service-hero.png"
            alt="Тепло в доме без газовой магистрали"
            className="absolute inset-0 w-full h-full object-cover object-center"
            onError={(e) => {
              // Если hero-house.jpg ещё не добавлен — пробуем service-hero.jpg
              e.target.src = '/service-hero.jpg';
            }}
          />

          {/* Тёмный градиент слева для читаемости текста */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b2239]/95 via-[#0b2239]/75 to-transparent"></div>

          {/* Контент баннера */}
          <div className="relative z-10 p-6 md:p-14 max-w-2xl">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-[1.12] mb-8">
              Тепло в доме без <br className="hidden sm:block" />
              газовой магистрали
            </h1>

            <button
              onClick={scrollToCalculator}
              className="bg-[#f7b12a] hover:bg-[#e59f15] text-[#0b2239] px-8 py-4 rounded-xl font-extrabold text-base md:text-lg transition-all shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5"
            >
              Рассчитать стоимость
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;