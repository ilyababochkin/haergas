import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

const Calculator = () => {
  const [serviceType, setServiceType] = useState('Плановое ТО');
  const [distance, setDistance] = useState(10);
  const [volume, setVolume] = useState(1500);
  const [price, setPrice] = useState(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+7 (');
  const [isAgreed, setIsAgreed] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const serviceOptions = [
    'Плановое ТО',
    'Аварийный выезд',
    'Сервисное обслуживание котельного оборудования',
    'Заправка газгольдера СУГ'
  ];

  useEffect(() => {
    let total = 0;
    let transportCost = 0;

    if (distance <= 50) transportCost = 18000;
    else if (distance <= 100) transportCost = 21000;
    else {
      const extraKm = distance - 100;
      transportCost = 21000 + extraKm * (serviceType === 'Аварийный выезд' ? 200 : 150);
    }

    if (serviceType === 'Заправка газгольдера СУГ') {
      let pricePerLiter = 42;
      if (distance > 250) pricePerLiter = 47;
      else if (distance > 200) pricePerLiter = 46;
      else if (distance > 150) pricePerLiter = 46;
      else if (distance > 100) pricePerLiter = 44;
      else if (distance > 60) pricePerLiter = 43;
      total = volume * pricePerLiter;
    } else if (serviceType === 'Аварийный выезд') {
      const base = volume >= 11000 ? 25500 : volume >= 7600 ? 24500 : 22500;
      total = base + transportCost;
    } else if (serviceType === 'Плановое ТО') {
      const base = volume >= 11000 ? 18500 : volume >= 7600 ? 17500 : 15500;
      total = base + transportCost;
    } else {
      total = 5000 + transportCost;
    }

    setPrice(total);
  }, [volume, serviceType, distance]);

  const handlePhoneChange = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    if (input.startsWith('7')) input = input.substring(1);
    let formatted = '+7 (';
    if (input.length > 0) formatted += input.substring(0, 3);
    if (input.length >= 4) formatted += ') ' + input.substring(3, 6);
    if (input.length >= 7) formatted += '-' + input.substring(6, 8);
    if (input.length >= 9) formatted += '-' + input.substring(8, 10);
    setPhone(formatted);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || phone.length < 18 || !isAgreed || isSending) return;

    setIsSending(true);
    setErrorMsg('');

    const templateParams = {
      name,
      phone,
      service: serviceType,
      volume: `${volume} л`,
      distance: `${distance} км от МКАД`,
      price: `Примерно ${price.toLocaleString('ru-RU')} ₽`,
      form_name: 'Калькулятор ХаерГаз',
      page_url: window.location.href,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      setErrorMsg('Ошибка отправки. Попробуйте еще раз.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="calculator" className="py-16 md:py-24 px-4 bg-[#0C1210] text-white">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Левая колонка: крупная цена и описание */}
        <div className="lg:col-span-5">
          <span className="text-xs font-black uppercase tracking-widest text-[#4ADE80]">Instant Estimate</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mt-2 mb-5 leading-tight">
            Узнайте стоимость <br /> за 10 секунд
          </h2>
          <p className="text-white/60 text-base md:text-lg mb-8">
            Настройте параметры — стоимость пересчитается мгновенно.
          </p>

          <div className="bg-gradient-to-br from-[#16231E] to-[#0C1210] border border-[#22C55E]/30 rounded-[1.75rem] p-7">
            <div className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">
              Ориентировочно
            </div>
            <div className="text-4xl md:text-5xl font-black text-[#4ADE80] mb-2">
              {price.toLocaleString('ru-RU')} ₽
            </div>
            <p className="text-xs text-white/40">
              * Точная стоимость зависит от состояния оборудования
            </p>
          </div>
        </div>

        {/* Правая колонка: форма */}
        <div className="lg:col-span-7 bg-[#F7F6F2] text-[#0C1210] rounded-[2rem] p-6 md:p-10">
          {isSuccess ? (
            <div className="text-center py-10">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#22C55E]/20 text-[#16A34A] flex items-center justify-center text-2xl font-black mb-4">✓</div>
              <h3 className="text-2xl font-black mb-2">Заявка отправлена!</h3>
              <p className="text-black/60">Мы свяжемся с вами в ближайшее время.</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-6 bg-[#0C1210] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#22C55E] hover:text-[#0C1210] transition"
              >
                Новый расчёт
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Услуга */}
              <div>
                <label className="block font-black text-xs uppercase tracking-wider text-black/50 mb-2">
                  1. Тип услуги
                </label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {serviceOptions.map(option => (
                    <button
                      type="button"
                      key={option}
                      onClick={() => setServiceType(option)}
                      className={`text-left px-4 py-3 rounded-xl text-sm font-bold border transition ${
                        serviceType === option
                          ? 'bg-[#0C1210] text-white border-[#0C1210]'
                          : 'bg-white text-[#0C1210] border-black/10 hover:border-black/30'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Расстояние */}
              <div>
                <div className="flex justify-between font-black text-xs uppercase tracking-wider text-black/50 mb-2">
                  <span>2. Расстояние от МКАД</span>
                  <span className="text-[#16A34A] text-base">{distance} км</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="300"
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="w-full accent-[#22C55E] cursor-pointer"
                />
                <div className="flex justify-between text-xs font-bold text-black/40">
                  <span>0 км</span>
                  <span>300 км</span>
                </div>
              </div>

              {/* Объем */}
              <div>
                <div className="flex justify-between font-black text-xs uppercase tracking-wider text-black/50 mb-2">
                  <span>3. Объём газгольдера</span>
                  <span className="text-[#16A34A] text-base">{volume} л</span>
                </div>
                <input
                  type="range"
                  min="1500"
                  max="12000"
                  step="100"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full accent-[#22C55E] cursor-pointer"
                />
                <div className="flex justify-between text-xs font-bold text-black/40">
                  <span>1500 л</span>
                  <span>12000 л</span>
                </div>
              </div>

              {/* Контакты */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block font-black text-xs uppercase tracking-wider text-black/50 mb-1">Ваше имя</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 font-bold focus:outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-black text-xs uppercase tracking-wider text-black/50 mb-1">Ваш телефон</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={handlePhoneChange}
                    required
                    className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 font-bold focus:outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={isAgreed}
                  onChange={() => setIsAgreed(!isAgreed)}
                  required
                  className="mt-1 w-5 h-5 accent-[#22C55E]"
                />
                <p className="text-xs text-black/55 font-medium">
                  Нажимая на кнопку, вы даете согласие на обработку персональных данных
                </p>
              </div>

              {errorMsg && <div className="text-red-600 font-bold text-sm">{errorMsg}</div>}

              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-[#0C1210] py-4 rounded-2xl font-black uppercase tracking-wider text-base transition shadow-lg shadow-emerald-500/20"
              >
                {isSending ? 'Отправка...' : 'Отправить заявку'}
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};

export default Calculator;