import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface Notification {
  id: string;
  name: string;
  plan: string;
  exiting: boolean;
}

const firstNames = [
  'Isabela Ferreira',
  'Lucas Mendes',
  'Carla Rodrigues',
  'Fernando Silva',
  'Marina Costa',
  'Pedro Santos',
  'Juliana Oliveira',
  'André Pereira',
  'Beatriz Martins',
  'Rafael Alves',
  'Camila Sousa',
  'Gustavo Ribeiro',
  'Natasha Gomes',
  'Felipe Barbosa',
  'Larissa Teixeira',
  'Bruno Cesar',
  'Ana Paula',
  'Marcos Oliveira',
  'Tania Silva',
  'Ricardo Dias',
  'Sofia Machado',
  'Leonardo Costa',
  'Fernanda Lopes',
  'Thiago Rocha',
  'Patricia Lima',
  'Daniel Costa',
  'Aline Rocha',
  'Victor Santos',
  'Heloisa Mendes',
  'Cristiano Silva',
  'Viviana Gomes',
  'Mateus Oliveira',
  'Brenda Ribeiro',
  'Alessandro Pereira',
  'Gabriela Martins',
  'Renato Alves',
  'Érica Sousa',
  'Leandro Machado',
  'Priscila Teixeira',
  'Fabio Cesar',
  'Vanessa Lima',
  'Rodrigo Barbosa',
  'Mariana Dias',
  'Igor Lopes',
  'Fernanda Costa',
  'Claudio Rocha',
  'Tatiana Silva',
  'Warren Mendes',
  'Bethania Gomes',
];

const plans = ['Essencial', 'Avançado', 'Premium'];

export default function NotificationSystem() {
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);

  useEffect(() => {
    const generateNotification = () => {
      const randomName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const randomPlan = plans[Math.floor(Math.random() * plans.length)];
      const newNotification: Notification = {
        id: Date.now().toString(),
        name: randomName,
        plan: randomPlan,
        exiting: false,
      };

      setCurrentNotification(newNotification);

      const exitTimer = setTimeout(() => {
        setCurrentNotification((prev) =>
          prev?.id === newNotification.id ? { ...prev, exiting: true } : prev
        );
      }, 4000);

      return exitTimer;
    };

    const initialNotification = generateNotification();
    const interval = setInterval(generateNotification, 20000);

    return () => {
      clearTimeout(initialNotification);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed top-28 right-4 sm:right-8 z-40 max-w-sm">
      {currentNotification && (
        <div
          style={{
            animation: currentNotification.exiting
              ? `slideOut 0.4s ease-in forwards`
              : `slideIn 0.4s ease-out forwards`,
          }}
        >
          <div className="bg-[#111216] border border-[#D4AF37]/60 rounded-xl p-4 shadow-2xl shadow-[#D4AF37]/30 backdrop-blur-md">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C9A227]">
                  <CheckCircle2 size={18} className="text-black" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold truncate">
                  {currentNotification.name}
                </p>
                <p className="text-[#B7B7B7] text-sm">
                  contratou o plano <span className="text-[#D4AF37] font-semibold">{currentNotification.plan}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideOut {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
