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
          Немедленно перекройте вентиль подачи газа на газгольдере и на цокольном вводе. Не используйте открытый огонь и электроприборы. Незамедлительно вызовите специалиста ХаерГаз по телефону{' '}
          <a href="tel:+79153830140" className="text-red-600 font-black hover:underline">
            +7 (915) 383-01-40
          </a>.
        </>
      ),
    },
    { question: 'Вы работаете с газгольдерами любых производителей?', answer: 'Да, мы обслуживаем сосуды для хранения СУГ любых производителей.' },
    { question: 'Как часто нужно производить ТО газгольдера?', answer: 'Рекомендуется проводить плановое ТО минимум 1 раз в год — желательно перед заправкой и до начала отопительного сезона.' },
    { question: 'Что входит в сервисный выезд?', answer: 'Проверка системы на наличие утечек газа, опрессовка системы газоснабжения и приборная проверка на загазованность.' },
    { question: 'В соответствии с какими нормативными документами выполняется работа?', answer: 'Наши специалисты выполняют работы в соответствии с требованиями СП 62.13330 «Газораспределительные системы».' },
    { question: 'Ваши специалисты имеют разрешения на работы?', answer: 'Все специалисты прошли обучение и имеют необходимые допуски на работы по обслуживанию сосудов, работающих под давлением.' },
  ];

  return (
    <section id="faq" className="py-20 md:py-28 px-4 bg-[#F4F8FC] text-[#0B1221]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mb-3">
            Часто задаваемые <span className="text-[#0EA5E9]">вопросы</span>
          </h2>
          <p className="text-base md:text-lg text-slate-500 font-medium">
            Ответы на популярные вопросы о работе ХаерГаз
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-2xl border transition-all duration-300 ${
                openIndex === index
                  ? 'border-[#0EA5E9] bg-white shadow-md'
                  : 'border-slate-200 bg-white/80 hover:border-slate-300'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 md:p-6 text-left focus:outline-none"
              >
                <span className="font-black text-base md:text-lg pr-4">{faq.question}</span>
                <FaChevronDown
                  className={`flex-shrink-0 text-[#0EA5E9] transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-5 md:p-6 pt-0 text-sm md:text-base text-slate-600 leading-relaxed">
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