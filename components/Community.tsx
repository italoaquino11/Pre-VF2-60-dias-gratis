
import React from 'react';

const Community: React.FC = () => {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-black italic mb-8">
          VOCÊ NÃO CORRE <span className="text-[#FF5A1F]">SOZINHO</span>.
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-16">
          Correr em comunidade é o caminho mais rápido para a sua evolução pessoal. A Korah une tecnologia de ponta com o calor humano da nossa tribo.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 border-2 border-transparent hover:border-[#FF5A1F]">
              <img src={`https://picsum.photos/seed/comm${i}/400/400`} alt="Community" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-12 items-center opacity-60">
           <div className="flex flex-col items-center">
              <span className="text-3xl font-black italic leading-none">5k+</span>
              <span className="text-xs uppercase tracking-widest font-bold text-gray-500">Km Rodados</span>
           </div>
           <div className="flex flex-col items-center">
              <span className="text-3xl font-black italic leading-none">2.4k</span>
              <span className="text-xs uppercase tracking-widest font-bold text-gray-500">Membros</span>
           </div>
           <div className="flex flex-col items-center">
              <span className="text-3xl font-black italic leading-none">98%</span>
              <span className="text-xs uppercase tracking-widest font-bold text-gray-500">Satisfação</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
