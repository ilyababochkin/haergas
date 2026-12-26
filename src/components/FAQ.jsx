import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (index) => setOpenIndex(openIndex === index ? null : index);

  const faqs = [
    { question: 'Как долго ожидать приезда специалиста?', answer: 'Мы стараемся реагировать максимально быстро и приезжаем в день обращения.' },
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
    { question: 'Вы работаете с газгольдерами любых производителей?', answer: 'Да, мы обслуживаем сосуды для хранения СУГ любых производителей.' },
    { question: 'Как часто нужно производить ТО газгольдера?', answer: 'Минимум 1 раз в год — желательно перед заправкой и до начала отопительного сезона.' },
    { question: 'Что входит в сервисный выезд?', answer: 'Проверка на утечки, опрессовка газоснабжения и приборная проверка на загазованность.' },
    { question: 'По каким нормативам выполняется работа?', answer: 'Наши специалисты работают в соответствии с требованиями СП 62.13330 «Газораспределительные системы».' },
  ];

  return (
    <section id="faq" className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <span className="text-xs font-black uppercase tracking-widest text-[#16A34A]">FAQ</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-[#0C1210] mt-1">
            Частые вопросы
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-2xl border transition-all ${
                openIndex === index
                  ? 'border-[#22C55E] bg-[#F7F6F2]'
                  : 'border-black/8 bg-[#F7F6F2]/60 hover:border-black/20'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 text-left"
              >
                <span className="font-black text-base md:text-lg text-[#0C1210] pr-4">{faq.question}</span>
                <FaChevronDown
                  className={`text-[#16A34A] transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-5 pb-5 pt-1 text-sm md:text-base text-black/70 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;