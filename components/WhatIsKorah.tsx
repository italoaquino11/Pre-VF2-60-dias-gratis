
import React, { useEffect, useRef, useState } from 'react';

const WhatIsKorah: React.FC = () => {
  const imageUrl = "https://lh3.google.com/u/0/d/1MJm1RT0QAZUgamIBqO07qCSrIXN9NK9E=w2940-h1476-iv1";

  const ProtocolStep = ({ number, title, description, children, side = 'right' }: any) => {
    const stepRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        },
        { threshold: 0.15 }
      );

      if (stepRef.current) observer.observe(stepRef.current);
      return () => observer.disconnect();
    }, []);

    return (
      <div 
        ref={stepRef}
        className={`relative flex flex-col md:flex-row items-center mb-24 md:mb-40 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        } ${side === 'left' ? 'md:flex-row-reverse' : ''}`}
      >
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-[-96px] md:bottom-[-160px] w-px bg-gradient-to-b from-[#FF5A1F] to-transparent hidden md:block opacity-20"></div>
        
        <div className="z-10 flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-full bg-white border-2 border-[#FF5A1F] shadow-[0_10px_30px_rgba(255,90,31,0.2)] mb-8 md:mb-0 md:absolute md:left-1/2 md:-translate-x-1/2">
          <span className="text-2xl md:text-3xl font-black italic text-[#FF5A1F]">{number}</span>
        </div>

        <div className={`w-full md:w-[45%] ${side === 'right' ? 'md:pl-24' : 'md:pr-24'} text-center md:text-left`}>
          <div className="inline-block px-3 py-1 rounded bg-[#FF5A1F]/10 text-[#FF5A1F] text-[10px] font-black uppercase tracking-widest mb-4">Etapa {number}</div>
          <h4 className="text-3xl md:text-4xl font-black italic uppercase text-black mb-6 tracking-tighter leading-none">
            {title}
          </h4>
          <p className="text-gray-600 font-medium leading-relaxed text-lg md:text-xl">
            {description}
          </p>
        </div>

        <div className={`w-full md:w-[45%] mt-12 md:mt-0 ${side === 'right' ? 'md:pr-24 flex justify-center md:justify-end' : 'md:pl-24 flex justify-center md:justify-start'}`}>
          <div className="w-full max-w-sm">
             {/* Use render prop pattern to provide isVisible to children */}
             {typeof children === 'function' ? children(isVisible) : children}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="py-24 bg-[#F9F9F9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="relative w-full rounded-[40px] md:rounded-[56px] overflow-hidden shadow-2xl shadow-black/5 border border-black/5 group mb-32 bg-white">
          <img 
            src={imageUrl} 
            alt="Interface do Sistema Korah" 
            className="w-full h-auto block object-cover transform transition-transform duration-700 group-hover:scale-[1.01]"
            loading="lazy"
          />
        </div>

        <div className="text-center space-y-6 mb-32">
          <h2 className="text-5xl md:text-8xl font-black italic uppercase leading-none text-black tracking-tighter">
            COMO FUNCIONA O <span className="text-[#FF5A1F]">PROTOCOLO</span>
          </h2>
          <p className="text-gray-600 font-medium text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto">
            A primeira tecnologia do mundo que combina inteligência de ponta com ciência da corrida para criar o coaching mais avançado já feito.
          </p>
        </div>

        <div className="relative pb-20">
          <ProtocolStep 
            number="1" side="right" title="Cadastro Rápido"
            description="Conexão segura via WhatsApp. Definimos seus objetivos principais (Maratona, 5k, Saúde) em menos de 2 minutos."
          >
            <div className="p-8 rounded-[32px] bg-white border border-black/5 shadow-2xl transform hover:-rotate-1 hover:scale-[1.02] transition-all duration-500">
               <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full korah-gradient flex items-center justify-center shadow-lg shadow-[#FF5A1F]/20">
                     <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 4v16m8-8H4" strokeWidth="3"/></svg>
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase text-[#FF5A1F] tracking-[0.2em] mb-1">Status: Conectando</div>
                    <div className="text-lg font-bold text-black italic">Novo Atleta</div>
                  </div>
               </div>
               <div className="space-y-3">
                 <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase">
                    <span>Configurando Perfil IA</span>
                    <span>100%</span>
                 </div>
                 <div className="h-3 w-full bg-black/5 rounded-full overflow-hidden">
                    <div className="h-full w-full korah-gradient animate-pulse"></div>
                 </div>
               </div>
            </div>
          </ProtocolStep>

          <ProtocolStep 
            number="2" side="left" title="Avaliação Inicial"
            description="Questionário de histórico + Teste de 1km opcional. Calibramos suas zonas de frequência cardíaca e pace ideal."
          >
            <div className="p-8 rounded-[32px] bg-white border border-black/5 shadow-2xl border-r-4 border-r-[#FF5A1F] transform hover:scale-[1.02] transition-all duration-500">
               <div className="text-[10px] font-black uppercase text-gray-400 mb-6 tracking-widest">Métricas Biométricas</div>
               <div className="space-y-4">
                  <div className="bg-[#f8f8f8] p-4 rounded-2xl flex justify-between items-center">
                     <span className="text-xs text-gray-500 font-bold uppercase">Z2 (Aeróbico)</span>
                     <span className="text-xl font-black text-black italic">6:15/km</span>
                  </div>
                  <div className="bg-[#FF5A1F]/5 p-4 rounded-2xl flex justify-between items-center border border-[#FF5A1F]/10">
                     <span className="text-xs text-[#FF5A1F] font-bold uppercase">Z5 (Anaeróbico)</span>
                     <span className="text-xl font-black text-[#FF5A1F] italic">4:10/km</span>
                  </div>
               </div>
            </div>
          </ProtocolStep>

          <ProtocolStep 
            number="3" side="right" title="Plano Inteligente"
            description="Nossa IA desenha sua semana ideal, equilibrando carga, repouso e evolução progressiva para evitar lesões."
          >
            {/* Fix: Pass isVisible via render prop to child scope */}
            {(isVisible: boolean) => (
              <div className="p-8 rounded-[32px] bg-white border border-black/5 shadow-2xl relative overflow-hidden group transform hover:scale-[1.02] transition-all duration-500">
                 <div className="flex justify-between items-center mb-8">
                    <div className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Ciclo de Evolução</div>
                    <span className="px-3 py-1 rounded-full bg-[#FF5A1F]/10 text-[#FF5A1F] text-[8px] font-black uppercase italic">Otimizado</span>
                 </div>
                 <div className="flex items-end gap-2.5 h-24">
                    {[25, 45, 35, 90, 20, 70, 55].map((h, i) => (
                      <div key={i} className={`flex-1 rounded-t-xl transition-all duration-1000 ${i === 3 ? 'bg-[#FF5A1F] shadow-[0_5px_15px_rgba(255,90,31,0.3)]' : 'bg-gray-100'}`} style={{ height: isVisible ? `${h}%` : '0%' }}></div>
                    ))}
                 </div>
              </div>
            )}
          </ProtocolStep>

          <ProtocolStep 
            number="4" side="left" title="Entrega Diária"
            description="Todo dia às 06:00, seu treino chega pronto no chat. Interação real com botões de feedback rápido."
          >
            <div className="rounded-[40px] bg-white border border-black/5 shadow-2xl overflow-hidden transform md:-rotate-2 hover:rotate-0 transition-transform duration-500">
               <div className="bg-gray-50 p-6 flex items-center gap-4 border-b border-black/5">
                  <div className="w-12 h-12 rounded-full korah-gradient flex items-center justify-center font-black text-lg text-white">K</div>
                  <div>
                     <div className="text-sm font-black text-black">Coach Korah</div>
                     <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-[9px] text-green-600 font-bold uppercase tracking-widest">WhatsApp Ativo</span>
                     </div>
                  </div>
               </div>
               <div className="p-6 space-y-5">
                  <div className="bg-white border border-gray-100 p-5 rounded-[28px] rounded-tl-none shadow-sm text-xs leading-relaxed max-w-[95%] text-gray-600">
                     <p className="text-black text-base font-black italic mb-2 tracking-tight">6x400m @ 4:20/km</p>
                  </div>
                  <div className="flex gap-3">
                     <div className="flex-1 py-4 rounded-2xl bg-black text-white text-[11px] font-black uppercase italic text-center">Concluí</div>
                     <div className="flex-1 py-4 rounded-2xl border border-gray-200 text-gray-600 text-[11px] font-black uppercase italic text-center">Difícil</div>
                  </div>
               </div>
            </div>
          </ProtocolStep>

          <ProtocolStep 
            number="5" side="right" title="Feedback & Ajuste"
            description="Responda como foi. Se estiver cansado, o treino de amanhã muda automaticamente para preservar seu corpo."
          >
            <div className="p-8 rounded-[32px] bg-white border-2 border-dashed border-[#FF5A1F]/20 shadow-xl relative transform hover:scale-[1.02] transition-all duration-500">
               <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth="3"/></svg>
                  </div>
                  <span className="text-[11px] font-black uppercase text-[#FF5A1F] tracking-widest">Análise de Fadiga</span>
               </div>
               <div className="p-5 bg-red-500/[0.02] rounded-2xl border border-red-500/10">
                  <p className="text-[11px] text-red-500 font-bold italic">
                    Fadiga detectada. Carga de amanhã reduzida em 30%.
                  </p>
               </div>
            </div>
          </ProtocolStep>
        </div>
      </div>
    </section>
  );
};

export default WhatIsKorah;