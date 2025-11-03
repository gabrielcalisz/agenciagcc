import { CheckCircle2, Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/5 via-transparent to-transparent"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#C9A227]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-2 rounded-full mb-8">
            <Sparkles size={18} className="text-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold text-sm">Pagamento só depois de pronto</span>
          </div>

          <h1 className="font-['Poppins'] font-semibold text-5xl sm:text-6xl lg:text-7xl mb-6 leading-tight">
            Sites premium que <span className="bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent">vendem</span> para qualquer nicho
          </h1>

          <p className="text-xl sm:text-2xl text-[#B7B7B7] mb-4">
            Criação de sites modernos e rápidos a partir de <span className="text-[#D4AF37] font-semibold">R$497,00</span>
          </p>

          <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-[#111216] border border-[#D4AF37]/20 rounded-xl p-6 mb-10">
            <div className="flex flex-col sm:flex-row items-center gap-3 text-left">
              <CheckCircle2 className="text-[#D4AF37] flex-shrink-0" size={20} />
              <span className="text-white">Design exclusivo e responsivo</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 text-left">
              <CheckCircle2 className="text-[#D4AF37] flex-shrink-0" size={20} />
              <span className="text-white">Entrega ágil e otimizada para conversão</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 text-left">
              <CheckCircle2 className="text-[#D4AF37] flex-shrink-0" size={20} />
              <span className="text-white">Integrações essenciais (WhatsApp, Analytics, Pixel)</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/5551980350623"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#D4AF37]/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex flex-col items-center">
                <span>Fazer orçamento no WhatsApp</span>
                <span className="text-sm font-normal opacity-90">Nossos programadores irão te atender imediatamente</span>
              </div>
            </a>
            <button
              onClick={scrollToPortfolio}
              className="w-full sm:w-auto bg-transparent border-2 border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#D4AF37]/10 transition-all duration-300"
            >
              Ver portfólio
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
