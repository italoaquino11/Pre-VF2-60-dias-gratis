
import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative pt-32 pb-12 lg:pt-48 lg:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Badge com efeito de brilho pulsante */}
          <div className="inline-flex px-5 py-2.5 rounded-full bg-[#FF5A1F]/10 border border-[#FF5A1F]/30 text-[#FF5A1F] text-[10px] font-black tracking-widest uppercase italic animate-glow">
            <span className="relative flex h-2 w-2 mr-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A1F] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5A1F]"></span>
            </span>
            Pré-lançamento exclusivo
          </div>
          
          <h1 className="text-5xl md:text-8xl font-extrabold leading-[1.05] tracking-tighter uppercase italic max-w-5xl">
            Ganhe <span className="text-[#FF5A1F]">60 dias grátis</span> de treino inteligente no WhatsApp
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed font-medium">
            Seja um dos primeiros a usar a IA treinadora, especializada nos melhores métodos de corrida.
          </p>

          <div className="pt-6">
            <button 
              onClick={onCtaClick}
              className="w-full sm:w-auto px-12 py-6 rounded-2xl korah-gradient text-white font-black text-2xl hover:brightness-110 transition-all active:scale-95 shadow-2xl shadow-[#FF5A1F]/30 uppercase italic"
            >
              Quero Participar do Pré-lançamento
            </button>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} src={`https://i.pravatar.cc/100?u=runner${i}`} className="w-12 h-12 rounded-full border-2 border-black object-cover shadow-xl" alt="Atleta" />
              ))}
            </div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">+387 inscritos hoje</p>
          </div>
        </div>
      </div>
      
      {/* Background Decor com leve animação de pulso */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-[#FF5A1F]/5 rounded-full blur-[180px] -z-10 animate-pulse duration-[10000ms]"></div>
    </section>
  );
};

export default Hero;