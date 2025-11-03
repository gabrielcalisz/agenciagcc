import { Mail, Phone, Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contato" className="bg-[#0B0B0F] border-t border-[#D4AF37]/20 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent mb-4">
              AGÊNCIA GCC
            </h3>
            <p className="text-[#B7B7B7] leading-relaxed mb-6">
              Criação de sites premium com foco total em conversão. Sites que vendem para todos os nichos.
            </p>
          </div>

          <div>
            <h4 className="font-['Poppins'] font-semibold text-lg text-white mb-4">Contato</h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/5551980350623"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#B7B7B7] hover:text-[#D4AF37] transition-colors"
              >
                <Phone size={18} className="text-[#D4AF37]" />
                <span>+55 51 98035-0623</span>
              </a>
              <a
                href="tel:+5551980350623"
                className="flex items-center gap-3 text-[#B7B7B7] hover:text-[#D4AF37] transition-colors"
              >
                <Phone size={18} className="text-[#D4AF37]" />
                <span>Ligar agora</span>
              </a>
              <a
                href="https://wa.me/5551980350623"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#B7B7B7] hover:text-[#D4AF37] transition-colors"
              >
                <Mail size={18} className="text-[#D4AF37]" />
                <span>contato@agenciagcc.com</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-['Poppins'] font-semibold text-lg text-white mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://wa.me/5551980350623"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-3 rounded-lg hover:bg-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all"
                aria-label="Instagram"
              >
                <Instagram size={20} className="text-[#D4AF37]" />
              </a>
              <a
                href="https://wa.me/5551980350623"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-3 rounded-lg hover:bg-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all"
                aria-label="Facebook"
              >
                <Facebook size={20} className="text-[#D4AF37]" />
              </a>
              <a
                href="https://wa.me/5551980350623"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-3 rounded-lg hover:bg-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} className="text-[#D4AF37]" />
              </a>
            </div>
            <p className="text-sm text-[#B7B7B7] mt-4">
              Fale conosco no WhatsApp para mais informações
            </p>
          </div>
        </div>

        <div className="border-t border-[#D4AF37]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#B7B7B7] text-sm text-center md:text-left">
              © {new Date().getFullYear()} AGÊNCIA GCC. Todos os direitos reservados.
            </p>
            <a
              href="https://wa.me/5551980350623"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#D4AF37]/50 transition-all text-sm"
            >
              Fazer orçamento no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
