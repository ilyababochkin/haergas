import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (index) => setOpenIndex(openIndex === index ? null : index);

  const faqs = [
    {
      question: 'Как долго ожидать приезда специалиста?',
      answer: 'Мы стараемся реагировать максимально быстро и приезжаем в день обращения.'
    },
    {
      question: 'Что делать, если почувствовал запах газа?',
      answer: (
        <>
          Немедленно перекройте вентиль подачи газа на газгольдере и на цокольном вводе. Не используйте открытый огонь и электроприборы. Вызовите специалиста по телефону{' '}
          <a href="tel:+79153830140" className="text-[#16A34A] font-black underline">
            +7 (915) 383-01-40
          </a>.
        </>
      ),
    },
    {
      question: 'Вы работаете с газгольдерами любых производителей?',
      answer: 'Да, мы обслуживаем сосуды для хранения СУГ любых производителей.'
    },
    {
      question: 'Как часто нужно производить ТО газгольдера?',
      answer: 'Минимум 1 раз в год — желательно перед заправкой и до начала отопительного сезона.'
    },
    {
      question: 'Что входит в сервисный выезд?',
      answer: 'Проверка на утечки, опрессовка газоснабжения и приборная проверка на загазованность.'
    },
    {
      question: 'По каким нормативам выполняется работа?',
      answer: 'Наши специалисты работают в соответствии с требованиями СП 62.13330 «Газораспределительные системы».'
    },
  ];

  return (
    <section id="faq" className="py-16 md:py-24 px-4 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        
        {/* items-stretch выравнивает колонки по одной высоте */}
        <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
          
          {/* ЛЕВАЯ КОЛОНКА: ЗАГОЛОВОК + КАРТОЧКА С БОБОМ */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="mb-5">
              <span className="text-xs font-black uppercase tracking-widest text-[#16A34A]">FAQ</span>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[#0C1210] mt-1 mb-2 leading-tight">
                Частые вопросы
              </h2>
              <p className="text-black/55 font-medium text-sm">
                Ответы на популярные вопросы о монтаже и обслуживании газгольдеров.
              </p>
            </div>

            {/* Карточка с Бобом растягивается на остаток высоты */}
            <div className="bg-[#F7F6F2] rounded-[2rem] p-5 md:p-6 border border-black/5 shadow-sm flex flex-col items-center justify-between flex-grow text-center">
              <div className="inline-flex items-center gap-2 bg-[#22C55E]/15 text-[#16A34A] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-4">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
                Наш мастер всегда на связи
              </div>

              <div className="my-auto py-2 flex items-center justify-center">
                <img
                  src="/faq-bob.gif"
                  alt="Мастер ХаёрГаз"
                  className="w-40 md:w-44 max-h-[240px] object-contain rounded-2xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden h-44 w-44 items-center justify-center text-xs font-bold text-black/40 bg-white rounded-2xl border border-dashed border-black/15 p-2">
                  Положите faq-bob.gif в public/
                </div>
              </div>

              <p className="text-xs text-black/50 font-medium mt-4">
                Не нашли ответ? Позвоните нам — всё объясним простыми словами.
              </p>
            </div>
          </div>

          {/* ПРАВАЯ КОЛОНКА: ВОПРОСЫ РАВНОЙ ВЫСОТЫ ПОД БОБА */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`rounded-2xl border transition-all flex flex-col flex-1 ${
                  openIndex === index
                    ? 'border-[#22C55E] bg-[#F7F6F2]'
                    : 'border-black/8 bg-[#F7F6F2]/60 hover:border-black/20'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex-1 flex justify-between items-center px-5 py-3.5 text-left cursor-pointer"
                >
                  <span className="font-black text-base md:text-lg text-[#0C1210] pr-4">
                    {faq.question}
                  </span>
                  <FaChevronDown
                    className={`text-[#16A34A] flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-5 pb-4 pt-1 text-sm md:text-base text-black/70 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default FAQ;