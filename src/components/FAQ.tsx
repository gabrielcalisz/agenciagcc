import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'Posso pagar depois que o site estiver pronto?',
    answer: 'Sim, essa é nossa política. Você só paga quando o site estiver completo e aprovado por você.',
  },
  {
    question: 'O que está incluso nos bônus?',
    answer: 'Todos os planos incluem: 1 Agente de IA Atendente de WhatsApp (atendimento automático 24/7) + CONSULTORIA DE MARKETING GRATUITA (estratégias para atrair e converter mais clientes).',
  },
  {
    question: 'Vocês atendem qualquer nicho?',
    answer: 'Sim! Atendemos todos os segmentos: restaurantes, clínicas, advocacia, e-commerce, construção, educação, saúde, serviços locais e muito mais. Do simples ao complexo, do local ao nacional.',
  },
  {
    question: 'Consigo pedir ajustes?',
    answer: 'Sim! Você pode solicitar ajustes até a aprovação final. Queremos garantir que o site atenda perfeitamente suas expectativas.',
  },
  {
    question: 'Em quanto tempo o site fica pronto?',
    answer: 'O prazo é informado após o briefing inicial, mas trabalhamos com agilidade. Geralmente, sites essenciais ficam prontos em 7 a 10 dias úteis.',
  },
  {
    question: 'O domínio e a hospedagem estão inclusos?',
    answer: 'Orientamos você sobre as melhores opções de domínio e hospedagem. Podemos auxiliar na configuração completa para garantir que tudo funcione perfeitamente.',
  },
  {
    question: 'Como funciona o Agente de IA no WhatsApp?',
    answer: 'É um assistente virtual que atende seus clientes automaticamente 24/7 pelo WhatsApp, respondendo dúvidas frequentes, qualificando leads e direcionando para atendimento humano quando necessário.',
  },
  {
    question: 'O site será responsivo (funciona em celular)?',
    answer: 'Sim! Todos os nossos sites são 100% responsivos e otimizados para funcionar perfeitamente em celulares, tablets e desktops.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0B0F]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-['Poppins'] font-semibold text-4xl sm:text-5xl mb-4">
            Perguntas <span className="bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent">Frequentes</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#111216] border border-[#D4AF37]/20 rounded-xl overflow-hidden hover:border-[#D4AF37]/60 transition-all duration-300"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-['Poppins'] font-semibold text-lg text-white pr-4">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus className="text-[#D4AF37] flex-shrink-0" size={24} />
                ) : (
                  <Plus className="text-[#D4AF37] flex-shrink-0" size={24} />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-[#B7B7B7] leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-[#B7B7B7] mb-6">Ainda tem dúvidas? Fale conosco agora mesmo!</p>
          <a
            href="https://wa.me/5551980350623"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-[#D4AF37]/50 transition-all"
          >
            Fazer orçamento no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
