import { Palette, Zap, Target, Globe, Bot, TrendingUp } from 'lucide-react';

const benefits = [
  {
    icon: Palette,
    title: 'Design Premium',
    description: 'Visual que valoriza sua marca',
  },
  {
    icon: Zap,
    title: 'Velocidade & SEO inicial',
    description: 'Páginas rápidas e preparadas para o Google',
  },
  {
    icon: Target,
    title: 'Foco em conversão',
    description: 'Estrutura pensada para vender',
  },
  {
    icon: Globe,
    title: 'Sites para todos os nichos',
    description: 'Do local ao nacional, do simples ao complexo',
  },
  {
    icon: Bot,
    title: 'Bônus: 1 Agente de IA no WhatsApp',
    description: 'Atendimento automático 24/7',
  },
  {
    icon: TrendingUp,
    title: 'Bônus: CONSULTORIA DE MARKETING GRATUITA',
    description: 'Estratégia para atrair e converter',
  },
];

export default function Benefits() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111216]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-['Poppins'] font-semibold text-4xl sm:text-5xl mb-4">
            Por que escolher a <span className="bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent">AGÊNCIA GCC</span>?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group bg-[#0B0B0F] border border-[#D4AF37]/20 rounded-xl p-8 hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#D4AF37]/10 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="mb-6 inline-flex p-3 bg-gradient-to-br from-[#D4AF37]/20 to-[#C9A227]/10 rounded-lg">
                <benefit.icon className="text-[#D4AF37]" size={32} />
              </div>
              <h3 className="font-['Poppins'] font-semibold text-xl mb-3 text-white group-hover:text-[#D4AF37] transition-colors">
                {benefit.title}
              </h3>
              <p className="text-[#B7B7B7] leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
