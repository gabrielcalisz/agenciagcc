import { Sparkles } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111216]">
      <div className="max-w-5xl mx-auto">
        <div className="relative bg-gradient-to-br from-[#0B0B0F] to-[#111216] border-2 border-[#D4AF37] rounded-2xl p-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#C9A227]/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-2 rounded-full mb-6">
              <Sparkles size={18} className="text-[#D4AF37]" />
              <span className="text-[#D4AF37] font-semibold text-sm">Atendimento imediato</span>
            </div>

            <h2 className="font-['Poppins'] font-semibold text-4xl sm:text-5xl lg:text-6xl mb-6">
              Pronto para ter um site premium que <span className="bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent">vende</span>?
            </h2>

            <p className="text-xl text-[#B7B7B7] mb-10 max-w-2xl mx-auto">
              Fale agora mesmo — nossos programadores irão te atender imediatamente
            </p>

            <a
              href="https://wa.me/5551980350623"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black px-12 py-5 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-[#D4AF37]/50 transition-all duration-300 transform hover:scale-105"
            >
              Fazer orçamento no WhatsApp
            </a>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-[#B7B7B7]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                <span>Pagamento só depois de pronto</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                <span>Design premium exclusivo</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                <span>Bônus: IA + Consultoria</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
