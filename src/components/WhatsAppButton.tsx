import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      <a
        href="https://wa.me/5551980350623"
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-50 bg-gradient-to-br from-[#D4AF37] to-[#C9A227] text-black p-4 rounded-full shadow-2xl hover:shadow-[#D4AF37]/50 transition-all duration-300 transform hover:scale-110 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
        aria-label="Contato WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-ping"></span>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full"></span>
      </a>

      <a
        href="https://wa.me/5551980350623"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-[#D4AF37] to-[#C9A227] text-black px-6 py-4 rounded-full shadow-2xl hover:shadow-[#D4AF37]/50 transition-all duration-300 transform hover:scale-105 md:hidden flex items-center gap-2 font-semibold"
      >
        <MessageCircle size={24} />
        <span>Contato</span>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-ping"></span>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full"></span>
      </a>
    </>
  );
}
