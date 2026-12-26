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
    <section id="calculator" className="bg-[#0E1B16] text-white py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
        
        {/* Левая колонка с ценой */}
        <div className="lg:col-span-5">
          <span className="text-xs font-black uppercase tracking-widest text-[#FF5722]">Онлайн-расчёт</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mt-2 mb-6">
            Рассчитайте <br /> стоимость
          </h2>
          <p className="text-white/70 mb-8">
            Выберите услугу, расстояние от МКАД и объём газгольдера — калькулятор покажет ориентировочную стоимость.
          </p>

          <div className="bg-[#162922] border-2 border-[#FF5722] p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-white/60 mb-1">
              Примерная стоимость
            </div>
            <div className="text-4xl md:text-5xl font-black text-[#FF5722]">
              {price.toLocaleString('ru-RU')} ₽
            </div>
            <div className="text-xs text-white/50 mt-2">
              * Точная цена зависит от состояния оборудования
            </div>
          </div>
        </div>

        {/* Правая колонка с формой */}
        <div className="lg:col-span-7 bg-[#F4F1EA] text-[#0E1B16] p-6 md:p-8 border-2 border-white">
          {isSuccess ? (
            <div className="text-center py-12">
              <div className="text-5xl font-black text-[#FF5722] mb-4">✓</div>
              <h3 className="text-2xl font-black uppercase mb-2">Заявка отправлена!</h3>
              <p className="text-[#0E1B16]/70">Мы свяжемся с вами для уточнения деталей.</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-6 bg-[#0E1B16] text-white px-6 py-3 font-black uppercase text-sm hover:bg-[#FF5722] transition"
              >
                Новый расчёт
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Услуга */}
              <div>
                <label className="block font-black uppercase text-xs tracking-wider mb-2">
                  1. Тип услуги
                </label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {serviceOptions.map(option => (
                    <label
                      key={option}
                      className={`flex items-center gap-2 p-3 border-2 cursor-pointer text-sm font-bold transition ${
                        serviceType === option
                          ? 'border-[#FF5722] bg-[#FF5722]/10'
                          : 'border-[#0E1B16]/20 hover:border-[#0E1B16]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={option}
                        checked={serviceType === option}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="accent-[#FF5722]"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>

              {/* Расстояние */}
              <div>
                <label className="flex justify-between font-black uppercase text-xs tracking-wider mb-2">
                  <span>2. Расстояние от МКАД</span>
                  <span className="text-[#FF5722] text-base">{distance} км</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="300"
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="w-full accent-[#FF5722] cursor-pointer"
                />
                <div className="flex justify-between text-xs font-bold text-[#0E1B16]/50">
                  <span>0 км</span>
                  <span>300 км</span>
                </div>
              </div>

              {/* Объем */}
              <div>
                <label className="flex justify-between font-black uppercase text-xs tracking-wider mb-2">
                  <span>3. Объём газгольдера</span>
                  <span className="text-[#FF5722] text-base">{volume} л</span>
                </label>
                <input
                  type="range"
                  min="1500"
                  max="12000"
                  step="100"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full accent-[#FF5722] cursor-pointer"
                />
                <div className="flex justify-between text-xs font-bold text-[#0E1B16]/50">
                  <span>1500 л</span>
                  <span>12000 л</span>
                </div>
              </div>

              {/* Контакты */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block font-black uppercase text-xs tracking-wider mb-1">Ваше имя</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full border-b-2 border-[#0E1B16] bg-transparent py-2 font-bold focus:outline-none focus:border-[#FF5722]"
                  />
                </div>
                <div>
                  <label className="block font-black uppercase text-xs tracking-wider mb-1">Ваш телефон</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={handlePhoneChange}
                    required
                    className="w-full border-b-2 border-[#0E1B16] bg-transparent py-2 font-bold focus:outline-none focus:border-[#FF5722]"
                  />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={isAgreed}
                  onChange={() => setIsAgreed(!isAgreed)}
                  required
                  className="mt-1 w-5 h-5 accent-[#FF5722]"
                />
                <p className="text-xs text-[#0E1B16]/70 font-medium">
                  Нажимая на кнопку, вы даете согласие на обработку персональных данных
                </p>
              </div>

              {errorMsg && <div className="text-red-600 font-bold text-sm">{errorMsg}</div>}

              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white py-4 font-black uppercase tracking-wider text-base border-2 border-[#0E1B16] shadow-[4px_4px_0_0_#0E1B16] transition"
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