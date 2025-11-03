import { TrendingUp, Zap, Users, Star, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: TrendingUp,
    title: 'Gestão de Tráfego',
    description: 'Potencialize seus anúncios com estratégias de tráfego pago',
  },
  {
    icon: Zap,
    title: 'Automatização de Tarefas',
    description: 'Automatize processos e ganhe mais tempo',
  },
  {
    icon: Users,
    title: 'Captação de Leads',
    description: 'Atraia clientes qualificados para seu negócio',
  },
  {
    icon: Star,
    title: 'E muitas outras formas',
    description: 'Estratégias personalizadas para alavancar seu negócio',
  },
];

export default function AdditionalServices() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#D4AF37]/5 via-[#0B0B0F] to-[#C9A227]/5">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-[#111216] via-[#0B0B0F] to-[#111216] border-2 border-[#D4AF37] rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-['Poppins'] font-semibold text-3xl md:text-4xl mb-6">
                Trabalhamos também com outras formas de <span className="bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent">alavancar</span> sua empresa
              </h3>

              <div className="space-y-4 mb-8">
                {services.map((service, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-[#D4AF37]/20 to-[#C9A227]/10">
                        <service.icon className="text-[#D4AF37]" size={24} />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{service.title}</h4>
                      <p className="text-[#B7B7B7] text-sm">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/5551980350623"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-[#D4AF37]/50 transition-all duration-300 group"
              >
                <span>Solicitar Consultoria</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/20 to-[#C9A227]/20 rounded-2xl blur-3xl"></div>
                <div className="relative bg-gradient-to-br from-[#1A1A20] to-[#0F0F14] border border-[#D4AF37]/30 rounded-2xl p-8 text-center">
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#C9A227]/10 border border-[#D4AF37]/40">
                      <TrendingUp className="text-[#D4AF37]" size={40} />
                    </div>
                  </div>
                  <h4 className="font-['Poppins'] font-semibold text-xl text-white mb-3">
                    Crescimento Acelerado
                  </h4>
                  <p className="text-[#B7B7B7] text-sm leading-relaxed mb-6">
                    Combinamos criação de sites premium com estratégias de marketing e automação para impulsionar seu negócio a novos patamares
                  </p>
                  <div className="flex justify-center gap-2">
                    <div className="w-3 h-3 bg-[#D4AF37] rounded-full"></div>
                    <div className="w-3 h-3 bg-[#D4AF37]/50 rounded-full"></div>
                    <div className="w-3 h-3 bg-[#D4AF37]/30 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
