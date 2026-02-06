
import React, { useState, useCallback } from 'react';
import Hero from './components/Hero';
import WhatIsKorah from './components/WhatIsKorah';
import WhyJoin from './components/WhyJoin';
import Giveaways from './components/Giveaways';
import QuizModal from './components/QuizModal';
import FinalVisual from './components/FinalVisual';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const logoUrl = "https://lh3.google.com/u/0/d/1ISOHJribC1iLyjXlzPxvu2d_4i5z2Az9=w2940-h1476-iv1?auditContext=prefetch";

  const openQuiz = useCallback(() => {
    setIsQuizOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeQuiz = useCallback(() => {
    setIsQuizOpen(false);
    document.body.style.overflow = 'unset';
  }, []);

  const KorahLogo = () => (
    <div className="flex items-center group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
      <img src={logoUrl} alt="KORAH" className="h-8 md:h-10 w-auto object-contain" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-[#FF5A1F] selection:text-white">
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <KorahLogo />
          <button 
            onClick={openQuiz}
            className="hidden md:block px-8 py-3 rounded-full korah-gradient font-black text-sm hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-[#FF5A1F]/20 uppercase italic text-white"
          >
            Participar Agora
          </button>
        </div>
      </nav>

      <main>
        <Hero onCtaClick={openQuiz} />
        <WhatIsKorah />
        <Giveaways />
        <WhyJoin onCtaClick={openQuiz} />
        <FinalVisual onCtaClick={openQuiz} />
      </main>

      <Footer />

      {isQuizOpen && <QuizModal onClose={closeQuiz} />}
      
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-30">
        <button 
          onClick={openQuiz}
          className="w-full py-5 rounded-2xl korah-gradient font-black text-lg shadow-2xl shadow-[#FF5A1F]/40 hover:brightness-110 active:scale-95 transition-all italic uppercase text-white"
        >
          GARANTIR MINHA VAGA
        </button>
      </div>
    </div>
  );
};

export default App;
