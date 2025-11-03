import { MessageSquare, Palette, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    number: '1',
    title: 'Peça seu orçamento no WhatsApp',
    description: 'Entendimento do seu objetivo',
  },
  {
    icon: Palette,
    number: '2',
    title: 'Produção do seu site',
    description: 'Layout premium, conteúdo e integrações',
  },
  {
    icon: CheckCircle,
    number: '3',
    title: 'Aprovação e pagamento',
    description: 'Você paga somente depois que estiver pronto',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0B0F]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-['Poppins'] font-semibold text-4xl sm:text-5xl mb-4">
            Como <span className="bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent">Funciona</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-full h-0.5 bg-gradient-to-r from-[#D4AF37] to-transparent"></div>
              )}
              <div className="relative z-10 bg-[#111216] border border-[#D4AF37]/20 rounded-xl p-8 text-center hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#D4AF37]/10 transition-all duration-300">
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37] to-[#C9A227] rounded-full opacity-20 blur-xl"></div>
                  <div className="relative bg-gradient-to-br from-[#D4AF37] to-[#C9A227] p-4 rounded-full">
                    <step.icon className="text-black" size={32} />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-[#D4AF37] text-black w-8 h-8 rounded-full flex items-center justify-center font-bold">
                    {step.number}
                  </div>
                </div>
                <h3 className="font-['Poppins'] font-semibold text-xl mb-3 text-white">
                  {step.title}
                </h3>
                <p className="text-[#B7B7B7] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
