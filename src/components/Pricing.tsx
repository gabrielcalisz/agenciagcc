import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Essencial',
    price: 'R$497',
    features: [
      'Até 3 páginas (Home, Serviços, Contato)',
      'Layout premium responsivo',
      'Integração WhatsApp e mapa',
      'SEO inicial e performance básica',
      'Bônus: 1 Agente de IA Atendente de WhatsApp',
      'Bônus: CONSULTORIA DE MARKETING GRATUITA',
    ],
  },
  {
    name: 'Avançado',
    price: 'R$697',
    popular: true,
    features: [
      'Até 5 páginas + Blog',
      'Formulários de captação + Pixel/Analytics',
      'Seção de depoimentos e portfólio ampliado',
      'Otimizações de conversão (copy & UX)',
      'Bônus: 1 Agente de IA Atendente de WhatsApp',
      'Bônus: CONSULTORIA DE MARKETING GRATUITA',
    ],
  },
  {
    name: 'Premium',
    price: 'R$997',
    features: [
      'Até 10 páginas + Landing de campanha',
      'SEO on-page avançado e alta performance',
      'Integrações extras (automação básica, chat, CRM simples)',
      'Copy profissional e componentes premium',
      'Bônus: 1 Agente de IA Atendente de WhatsApp',
      'Bônus: CONSULTORIA DE MARKETING GRATUITA',
    ],
  },
];

export default function Pricing() {
  return (
    <section id="planos" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0B0F]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-4">
          <h2 className="font-['Poppins'] font-semibold text-4xl sm:text-5xl mb-4">
            Planos sob <span className="bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent">medida</span> para você
          </h2>
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-6 py-3 rounded-full">
            <Sparkles size={18} className="text-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold">A partir de R$497,00 • Pagamento só depois de pronto</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-[#111216] border ${
                plan.popular ? 'border-[#D4AF37] shadow-2xl shadow-[#D4AF37]/20 scale-105' : 'border-[#D4AF37]/20'
              } rounded-2xl p-8 hover:border-[#D4AF37]/60 transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black px-6 py-2 rounded-full text-sm font-bold">
                    MAIS POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-['Poppins'] font-semibold text-2xl text-white mb-4">
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-[#D4AF37]">{plan.price}</span>
                  <span className="text-[#B7B7B7] text-sm">,00</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="text-[#D4AF37] flex-shrink-0 mt-0.5" size={20} />
                    <span className={`text-[#B7B7B7] leading-relaxed ${feature.includes('Bônus:') ? 'font-semibold text-[#D4AF37]' : ''}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/5551980350623"
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center py-4 rounded-xl font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black hover:shadow-xl hover:shadow-[#D4AF37]/50'
                    : 'bg-transparent border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10'
                }`}
              >
                <div className="flex flex-col items-center">
                  <span>Fazer orçamento no WhatsApp</span>
                  <span className="text-xs font-normal opacity-90 mt-1">
                    Nossos programadores irão te atender imediatamente
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
