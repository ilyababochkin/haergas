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
      let base = volume >= 11000 ? 25500 : volume >= 7600 ? 24500 : 22500;
      total = base + transportCost;
    } else if (serviceType === 'Плановое ТО') {
      let base = volume >= 11000 ? 18500 : volume >= 7600 ? 17500 : 15500;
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
    <section id="calculator" className="bg-[#F4F8FC] pb-20 md:pb-28 px-4">
      <div className="max-w-3xl mx-auto bg-white text-[#0B1221] p-6 md:p-10 rounded-3xl shadow-xl shadow-slate-900/5 border border-slate-200/80">
        
        <h2 className="text-3xl md:text-4xl font-black mb-8 uppercase text-center leading-tight">
          Рассчитайте <span className="text-[#0EA5E9]">стоимость</span>
        </h2>

        {isSuccess ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl font-black mb-4">✓</div>
            <h3 className="text-2xl font-black mb-2">Заявка отправлена!</h3>
            <p className="text-slate-600">Мы свяжемся с вами для уточнения деталей.</p>
            <button onClick={() => window.location.reload()} className="mt-6 bg-[#0B1221] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#0EA5E9] transition">
              Новый расчет
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Тип услуги */}
            <div>
              <label className="block font-black mb-3 uppercase text-xs tracking-wider text-slate-500">Тип услуги</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {serviceOptions.map(option => (
                  <label
                    key={option}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                      serviceType === option
                        ? 'border-[#0EA5E9] bg-sky-50 text-[#0B1221]'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="service"
                      value={option}
                      checked={serviceType === option}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-4 h-4 accent-[#0EA5E9]"
                    />
                    <span className="text-sm font-bold leading-snug">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Расстояние */}
            <div className="pt-4 border-t border-slate-100">
              <label className="block font-black mb-2 uppercase text-xs tracking-wider text-slate-500 flex justify-between items-center">
                <span>Расстояние от МКАД</span>
                <span className="text-[#0EA5E9] text-lg font-black">{distance} км</span>
              </label>
              <input
                type="range"
                min="0"
                max="300"
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                className="w-full cursor-pointer accent-[#0EA5E9]"
              />
              <div className="flex justify-between text-xs font-bold text-slate-400 mt-1">
                <span>0 км</span>
                <span>300 км</span>
              </div>
            </div>

            {/* Объем */}
            <div className="pt-4 border-t border-slate-100">
              <label className="block font-black mb-2 uppercase text-xs tracking-wider text-slate-500 flex justify-between items-center">
                <span>Объём газгольдера</span>
                <span className="text-[#0EA5E9] text-lg font-black">{volume} л</span>
              </label>
              <input
                type="range"
                min="1500"
                max="12000"
                step="100"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full cursor-pointer accent-[#0EA5E9]"
              />
              <div className="flex justify-between text-xs font-bold text-slate-400 mt-1">
                <span>1500 л</span>
                <span>12000 л</span>
              </div>
            </div>

            {/* Стоимость */}
            <div className="bg-gradient-to-r from-[#0B1221] to-[#1E293B] text-white p-6 rounded-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Примерная стоимость:</p>
              <p className="text-3xl md:text-4xl font-black text-sky-400">{price.toLocaleString('ru-RU')} ₽</p>
              <p className="text-xs text-slate-400 mt-2">* Точная цена зависит от состояния оборудования</p>
            </div>

            {/* Контакты */}
            <div className="space-y-5 pt-4 border-t border-slate-100">
              <div>
                <label className="block font-black mb-1.5 uppercase text-xs tracking-wider text-slate-500">Ваше имя</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full border-b-2 border-slate-200 py-2 text-lg font-bold focus:outline-none focus:border-[#0EA5E9] bg-transparent"
                />
              </div>
              <div>
                <label className="block font-black mb-1.5 uppercase text-xs tracking-wider text-slate-500">Ваш телефон</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={handlePhoneChange}
                  required
                  className="w-full border-b-2 border-slate-200 py-2 text-lg font-bold focus:outline-none focus:border-[#0EA5E9] bg-transparent"
                />
              </div>
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={isAgreed}
                  onChange={() => setIsAgreed(!isAgreed)}
                  required
                  className="mt-1 w-5 h-5 accent-[#0EA5E9]"
                />
                <p className="text-xs text-slate-500 font-medium">
                  Нажимая на кнопку, вы даете согласие на обработку персональных данных
                </p>
              </div>
            </div>

            {errorMsg && <div className="text-red-500 font-bold text-sm">{errorMsg}</div>}

            <button
              type="submit"
              disabled={isSending}
              className="w-full bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] text-white py-4 rounded-xl font-black uppercase tracking-wider text-base hover:opacity-95 transition shadow-lg shadow-sky-500/25"
            >
              {isSending ? 'Отправка...' : 'Отправить заявку'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Calculator;