import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B0F]/95 backdrop-blur-md border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent">
              AGÊNCIA GCC
            </span>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            <button onClick={() => scrollToSection('inicio')} className="text-white hover:text-[#D4AF37] transition-colors">
              Início
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="text-white hover:text-[#D4AF37] transition-colors">
              Portfólio
            </button>
            <button onClick={() => scrollToSection('como-funciona')} className="text-white hover:text-[#D4AF37] transition-colors">
              Como Funciona
            </button>
            <button onClick={() => scrollToSection('planos')} className="text-white hover:text-[#D4AF37] transition-colors">
              Planos
            </button>
            <button onClick={() => scrollToSection('depoimentos')} className="text-white hover:text-[#D4AF37] transition-colors">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-white hover:text-[#D4AF37] transition-colors">
              FAQ
            </button>
            <button onClick={() => scrollToSection('contato')} className="text-white hover:text-[#D4AF37] transition-colors">
              Contato
            </button>
            <a
              href="https://wa.me/5551980350623"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#D4AF37]/50 transition-all"
            >
              Fazer orçamento no WhatsApp
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-[#D4AF37] hover:text-[#E5C766] transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-[#111216] border-t border-[#D4AF37]/20">
          <div className="px-4 pt-4 pb-6 space-y-3">
            <button onClick={() => scrollToSection('inicio')} className="block w-full text-left px-4 py-2 text-white hover:text-[#D4AF37] transition-colors">
              Início
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="block w-full text-left px-4 py-2 text-white hover:text-[#D4AF37] transition-colors">
              Portfólio
            </button>
            <button onClick={() => scrollToSection('como-funciona')} className="block w-full text-left px-4 py-2 text-white hover:text-[#D4AF37] transition-colors">
              Como Funciona
            </button>
            <button onClick={() => scrollToSection('planos')} className="block w-full text-left px-4 py-2 text-white hover:text-[#D4AF37] transition-colors">
              Planos
            </button>
            <button onClick={() => scrollToSection('depoimentos')} className="block w-full text-left px-4 py-2 text-white hover:text-[#D4AF37] transition-colors">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('faq')} className="block w-full text-left px-4 py-2 text-white hover:text-[#D4AF37] transition-colors">
              FAQ
            </button>
            <button onClick={() => scrollToSection('contato')} className="block w-full text-left px-4 py-2 text-white hover:text-[#D4AF37] transition-colors">
              Contato
            </button>
            <a
              href="https://wa.me/5551980350623"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black px-6 py-3 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-[#D4AF37]/50 transition-all"
            >
              Fazer orçamento no WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
