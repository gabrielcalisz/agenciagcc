import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: 'Ricardo Silva',
    role: 'Proprietário',
    company: 'Restaurante Sabor Premium',
    text: 'O site da AGÊNCIA GCC transformou nosso negócio. Recebemos pedidos diariamente através do WhatsApp e nossos clientes elogiam o visual moderno.',
    rating: 5,
  },
  {
    name: 'Dra. Mariana Santos',
    role: 'Cirurgiã-dentista',
    company: 'Clínica Dentes Perfeitos',
    text: 'Profissionalismo e agilidade. O site ficou pronto em poucos dias e já estou recebendo mais agendamentos do que antes. Recomendo!',
    rating: 5,
  },
  {
    name: 'João Carlos Mendes',
    role: 'Advogado',
    company: 'Mendes & Associados',
    text: 'A equipe entendeu perfeitamente nossas necessidades. O site passa credibilidade e já trouxe novos clientes para nosso escritório.',
    rating: 5,
  },
  {
    name: 'Patrícia Costa',
    role: 'Gerente Comercial',
    company: 'Construtora Horizonte',
    text: 'Investimento que valeu a pena! O layout premium e a facilidade de contato aumentaram significativamente nossos orçamentos.',
    rating: 5,
  },
  {
    name: 'Fernando Oliveira',
    role: 'CEO',
    company: 'Tech Solutions',
    text: 'Site rápido, bonito e funcional. O agente de IA no WhatsApp foi um diferencial incrível para nosso atendimento.',
    rating: 5,
  },
  {
    name: 'Ana Paula Rodrigues',
    role: 'Proprietária',
    company: 'Estúdio Beleza Pura',
    text: 'Superou todas as expectativas. O site valoriza nossos serviços e facilita muito o agendamento dos clientes.',
    rating: 5,
  },
  {
    name: 'Carlos Eduardo Lima',
    role: 'Diretor',
    company: 'Escola Aprender+',
    text: 'A consultoria de marketing gratuita foi fundamental. O site está captando alunos todos os dias e os pais adoram a praticidade.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const visibleTestimonials = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
    testimonials[(currentIndex + 2) % testimonials.length],
  ];

  return (
    <section id="depoimentos" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111216]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-['Poppins'] font-semibold text-4xl sm:text-5xl mb-4">
            Clientes <span className="bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent">satisfeitos</span> em diversos segmentos
          </h2>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-[#0B0B0F] border border-[#D4AF37]/20 rounded-xl p-8 hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#D4AF37]/10 transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-[#B7B7B7] leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-[#D4AF37]/20 pt-4">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-[#D4AF37]">{testimonial.role}</p>
                  <p className="text-sm text-[#B7B7B7]">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] p-3 rounded-full hover:bg-[#D4AF37]/20 transition-all"
              aria-label="Anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-[#D4AF37] w-8' : 'bg-[#D4AF37]/30'
                  }`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] p-3 rounded-full hover:bg-[#D4AF37]/20 transition-all"
              aria-label="Próximo"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
