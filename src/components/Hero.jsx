const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#F4F1EA] pt-10 md:pt-16 pb-14 md:pb-24 px-4 border-b-2 border-[#0E1B16]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
        
        {/* ЛЕВАЯ ЧАСТЬ: ТИПОГРАФИКА */}
        <div className="lg:col-span-7">
          <div className="inline-block bg-[#FF5722] text-white text-xs font-black uppercase tracking-widest px-3 py-1.5 mb-6">
            Автономная газификация · Москва и МО
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black uppercase leading-[0.98] text-[#0E1B16] mb-8">
            Тепло в доме <br />
            <span className="text-[#12382B]">без газовой</span> <br />
            магистрали
          </h1>

          <p className="text-lg md:text-xl text-[#0E1B16]/80 font-medium max-w-xl mb-10 leading-relaxed">
            Подбираем, монтируем и обслуживаем газгольдеры под ключ. 
            Работаем по области, гарантия на монтаж и сервис — 12 месяцев.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollTo('calculator')}
              className="bg-[#FF5722] hover:bg-[#E64A19] text-white px-8 py-4 font-black uppercase tracking-wider text-base border-2 border-[#0E1B16] shadow-[6px_6px_0_0_#0E1B16] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_0_#0E1B16] transition-all"
            >
              Рассчитать стоимость
            </button>
            <button
              onClick={() => scrollTo('services')}
              className="bg-transparent hover:bg-[#0E1B16] hover:text-white text-[#0E1B16] px-8 py-4 font-black uppercase tracking-wider text-base border-2 border-[#0E1B16] transition-colors"
            >
              Все услуги
            </button>
          </div>

          {/* Цифры доверия */}
          <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t-2 border-[#0E1B16]/15 max-w-xl">
            <div>
              <div className="text-3xl md:text-4xl font-black text-[#0E1B16]">12+</div>
              <div className="text-xs font-bold uppercase text-[#0E1B16]/60 mt-1">лет опыта</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-black text-[#0E1B16]">1 день</div>
              <div className="text-xs font-bold uppercase text-[#0E1B16]/60 mt-1">монтаж под ключ</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-black text-[#0E1B16]">24/7</div>
              <div className="text-xs font-bold uppercase text-[#0E1B16]/60 mt-1">аварийный выезд</div>
            </div>
          </div>
        </div>

        {/* ПРАВАЯ ЧАСТЬ: ФОТО-КОЛЛАЖ В РАМКАХ */}
        <div className="lg:col-span-5 relative">
          <div className="relative border-2 border-[#0E1B16] bg-white p-3 shadow-[10px_10px_0_0_#12382B]">
            <div className="aspect-[4/5] overflow-hidden bg-[#D6D1C4]">
              <img
                src="/service-hero.png"
                alt="Газификация частного дома"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = '/service-hero.jpg';
                }}
              />
            </div>

            {/* Плавающий бейдж */}
            <div className="absolute -bottom-5 -left-4 bg-[#0E1B16] text-white px-5 py-3 border-2 border-[#F4F1EA]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#FF5722]">Под ключ</div>
              <div className="text-lg font-black">от 120 000 ₽</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;