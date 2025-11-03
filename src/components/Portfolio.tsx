import { ExternalLink, TrendingUp, Check } from 'lucide-react';
import { useState } from 'react';

interface Project {
  title: string;
  niche: string;
  result: string;
  image: string;
  sections: string[];
  benefits: string[];
}

const projects: Project[] = [
  {
    title: 'Restaurante Premium',
    niche: 'Gastronomia',
    result: '+42% de leads em 30 dias',
    image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Cardápio Digital', 'Galeria de Pratos', 'Reservas Online', 'Contato'],
    benefits: ['Menu interativo e responsivo', 'Sistema de reservas integrado', 'Avaliações de clientes', 'Integração com WhatsApp', 'SEO otimizado para buscas locais'],
  },
  {
    title: 'Clínica de Estética',
    niche: 'Saúde & Beleza',
    result: '+65% de agendamentos',
    image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Serviços', 'Galeria de Resultados', 'Agendamento Online', 'Blog', 'Contato'],
    benefits: ['Agendamento online 24/7', 'Galeria com antes e depois', 'Perfil profissional dos terapeutas', 'Sistema de avaliações', 'Chat com consultoria'],
  },
  {
    title: 'Escritório de Advocacia',
    niche: 'Jurídico',
    result: '+38% de consultas',
    image: 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Áreas de Atuação', 'Sobre os Advogados', 'Jurisprudência', 'Contato', 'Blog Jurídico'],
    benefits: ['Design profissional e confiável', 'Página de especialidades', 'Formulário de consulta', 'Blog com dicas jurídicas', 'Certificações em destaque'],
  },
  {
    title: 'Loja Virtual',
    niche: 'E-commerce',
    result: '+120% em vendas online',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Catálogo', 'Carrinho de Compras', 'Checkout', 'Página de Produtos', 'Avaliações', 'Atendimento'],
    benefits: ['Carrinho inteligente', 'Filtros avançados de busca', 'Sistema de avaliações', 'Múltiplas formas de pagamento', 'Rastreamento de pedidos'],
  },
  {
    title: 'Construtora',
    niche: 'Construção Civil',
    result: '+50% em orçamentos',
    image: 'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Empreendimentos', 'Galeria 3D', 'Localização', 'Simulador de Financiamento', 'Contato'],
    benefits: ['Galeria de projetos em 3D', 'Mapa interativo', 'Calculadora de financiamento', 'Videos dos empreendimentos', 'Formulário de interessados'],
  },
  {
    title: 'Cursos Online',
    niche: 'Educação',
    result: '+85% em matrículas',
    image: 'https://images.pexels.com/photos/5905700/pexels-photo-5905700.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Catálogo de Cursos', 'Área do Aluno', 'Certificados', 'Depoimentos', 'Contato'],
    benefits: ['Plataforma de aprendizado integrada', 'Certificados automáticos', 'Área de aluno exclusiva', 'Sistema de pagamento', 'Suporte ao aluno 24/7'],
  },
  {
    title: 'Consultório Médico',
    niche: 'Saúde',
    result: '+55% em agendamentos',
    image: 'https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Especialidades', 'Médicos', 'Agendamento', 'Receitas Online', 'Contato'],
    benefits: ['Agendamento online', 'Histórico médico do paciente', 'Prescrições eletrônicas', 'Telemedicina integrada', 'Lembretes de consulta'],
  },
  {
    title: 'Consultoria Financeira',
    niche: 'Finanças',
    result: '+72% em clientes captados',
    image: 'https://images.pexels.com/photos/6694543/pexels-photo-6694543.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Serviços', 'Sobre', 'Simuladores', 'Blog de Finanças', 'Contato'],
    benefits: ['Simuladores financeiros', 'Blog com artigos especializados', 'Calculadora de investimentos', 'Formulário de consultoria', 'Certificações visíveis'],
  },
  {
    title: 'Serviços de Limpeza',
    niche: 'Serviços Locais',
    result: '+90% em solicitações',
    image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Serviços', 'Galeria', 'Agendamento', 'Avaliações', 'Contato'],
    benefits: ['Agendamento fácil', 'Galeria de serviços realizados', 'Avaliações de clientes', 'Integração WhatsApp', 'Orçamento online'],
  },
  {
    title: 'Academia Premium',
    niche: 'Fitness',
    result: '+48% em novos alunos',
    image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Modalidades', 'Professores', 'Horários', 'Planos', 'Contato'],
    benefits: ['Galeria de equipamentos', 'Horários em tempo real', 'Perfil dos instrutores', 'Planos de mensalidade', 'Comunidade de alunos'],
  },
  {
    title: 'Imobiliária',
    niche: 'Imóveis',
    result: '+63% em visitas agendadas',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Imóveis', 'Filtros Avançados', 'Mapa Interativo', 'Agendamento', 'Contato'],
    benefits: ['Busca avançada de imóveis', 'Mapa interativo', 'Galeria com múltiplas fotos', 'Agendamento de visita', 'Simulador de financiamento'],
  },
  {
    title: 'Pet Shop',
    niche: 'Pet Care',
    result: '+77% em vendas',
    image: 'https://images.pexels.com/photos/4587998/pexels-photo-4587998.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: ['Home', 'Produtos', 'Serviços', 'Grooming', 'Agendamento', 'Contato'],
    benefits: ['Loja online integrada', 'Agendamento de grooming', 'Perfil de pet do cliente', 'Dicas de pet care', 'Programa de fidelidade'],
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111216]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-['Poppins'] font-semibold text-4xl sm:text-5xl mb-4">
            Resultados em <span className="bg-gradient-to-r from-[#D4AF37] to-[#E5C766] bg-clip-text text-transparent">diferentes nichos</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-[#0B0B0F] border border-[#D4AF37]/20 rounded-xl overflow-hidden hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#D4AF37]/10 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F]/50 to-transparent"></div>
              </div>
              <div className="p-6">
                <span className="inline-block text-xs font-semibold text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1 rounded-full mb-3">
                  {project.niche}
                </span>
                <h3 className="font-['Poppins'] font-semibold text-lg mb-2 text-white">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 mb-4 text-[#B7B7B7]">
                  <TrendingUp size={16} className="text-[#D4AF37]" />
                  <span className="text-sm">{project.result}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedProject(index)}
                    className="flex-1 bg-transparent border border-[#D4AF37] text-[#D4AF37] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#D4AF37]/10 transition-all"
                  >
                    <ExternalLink size={14} className="inline mr-1" />
                    Ver detalhes
                  </button>
                  <a
                    href="https://wa.me/5551980350623"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-[#D4AF37]/50 transition-all text-center"
                  >
                    Solicitar orçamento
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject !== null && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#111216] border border-[#D4AF37]/40 rounded-2xl max-w-3xl w-full p-8 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={projects[selectedProject].image}
              alt={projects[selectedProject].title}
              className="w-full h-64 object-cover rounded-xl mb-6"
            />
            <span className="inline-block text-sm font-semibold text-[#D4AF37] bg-[#D4AF37]/10 px-4 py-2 rounded-full mb-4">
              {projects[selectedProject].niche}
            </span>
            <h3 className="font-['Poppins'] font-semibold text-3xl mb-2 text-white">
              {projects[selectedProject].title}
            </h3>
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp size={20} className="text-[#D4AF37]" />
              <span className="text-lg text-[#B7B7B7]">{projects[selectedProject].result}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="font-['Poppins'] font-semibold text-lg text-[#D4AF37] mb-4">
                  Seções do Site
                </h4>
                <div className="space-y-2">
                  {projects[selectedProject].sections.map((section, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-[#B7B7B7]">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37]"></div>
                      <span>{section}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-['Poppins'] font-semibold text-lg text-[#D4AF37] mb-4">
                  Benefícios Inclusos
                </h4>
                <div className="space-y-2">
                  {projects[selectedProject].benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check size={18} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <span className="text-[#B7B7B7] text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#D4AF37]/20 pt-6 flex gap-4">
              <button
                onClick={() => setSelectedProject(null)}
                className="flex-1 bg-transparent border border-[#D4AF37] text-[#D4AF37] px-6 py-3 rounded-lg font-semibold hover:bg-[#D4AF37]/10 transition-all"
              >
                Fechar
              </button>
              <a
                href="https://wa.me/5551980350623"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black px-6 py-3 rounded-lg font-semibold hover:shadow-xl hover:shadow-[#D4AF37]/50 transition-all text-center"
              >
                Solicitar orçamento
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
