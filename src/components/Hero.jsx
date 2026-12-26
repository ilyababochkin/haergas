const Hero = () => {
  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#0B1221] text-white py-16 md:py-28 px-4 overflow-hidden">
      
      {/* Фоновое фото справа */}
      <div className="hidden md:block absolute inset-y-0 right-0 w-[65%] h-full z-0">
        <img
          src="/service-hero.png"
          alt="Обслуживание газгольдера"
          className="w-full h-full object-cover object-[70%_35%] contrast-[1.05]"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, #0B1221 0%, rgba(11,18,33,0.95) 28%, rgba(11,18,33,0.55) 48%, rgba(11,18,33,0.1) 70%, transparent 88%)'
          }}
        ></div>
      </div>

      {/* Декоративное свечение */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0EA5E9]/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-md text-sky-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
            ХаерГаз — Сервисный центр
          </span>
          
          <h1 className="text-4xl md:text-6xl font-black uppercase leading-[1.08] mb-6 tracking-tight">
            Обслуживание <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#2563EB]">
              газгольдера
            </span> под <br/>
            ключ
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-8 font-medium leading-relaxed">
            Плановое ТО, заправка, ремонт и аварийный выезд. Работаем по Москве и области. Гарантия на все работы — 1 год.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 text-sm md:text-base font-semibold">
            {['Выезд за 24 часа', 'Официальный договор', 'Свои специалисты', 'Гарантия 12 мес.'].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 backdrop-blur-sm">
                <span className="text-[#38BDF8] font-black">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={scrollToCalculator}
              className="w-full sm:w-auto bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] text-white px-8 py-4 rounded-xl font-black uppercase tracking-wider text-base hover:opacity-95 transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 hover:-translate-y-0.5"
            >
              Рассчитать стоимость
            </button>
          </div>

          {/* Мобильное фото */}
          <div className="md:hidden mt-10 relative w-full rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
            <img
              src="/service-hero.jpg"
              alt="Обслуживание газгольдера"
              className="w-full h-56 object-cover object-[70%_35%]"
              onError={(e) => (e.target.style.display = 'none')}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;