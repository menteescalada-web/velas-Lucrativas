
import React, { useState, useEffect, useMemo } from 'react';
import { COURSE_MODULES } from './constants';
import { Lesson, Module, Resource } from './types';
import VideoPlayer from './components/VideoPlayer';
import Sidebar from './components/Sidebar';
import ResourceModal from './components/ResourceModal';
import { askDonaFlorAI } from './services/geminiService';

const App: React.FC = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [currentLessonId, setCurrentLessonId] = useState(COURSE_MODULES[0].lessons[0].id);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [chatQuestion, setChatQuestion] = useState('');
  const [chatResponse, setChatResponse] = useState('');
  const [isAsking, setIsAsking] = useState(false);
  const [isPlayingIntro, setIsPlayingIntro] = useState(false);
  const [activeResource, setActiveResource] = useState<Resource | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const allLessons = useMemo(() => COURSE_MODULES.flatMap(m => m.lessons), []);
  const currentLesson = useMemo(() => allLessons.find(l => l.id === currentLessonId) || allLessons[0], [currentLessonId, allLessons]);
  const progress = Math.round((completedLessonIds.length / allLessons.length) * 100);

  useEffect(() => {
    if (completedLessonIds.length === allLessons.length && allLessons.length > 0) {
      setShowCelebration(true);
    }
  }, [completedLessonIds, allLessons]);

  const handleComplete = () => {
    if (!completedLessonIds.includes(currentLessonId)) {
      setCompletedLessonIds(prev => [...prev, currentLessonId]);
    }
  };

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatQuestion.trim()) return;
    
    setIsAsking(true);
    setChatResponse(""); 
    const response = await askDonaFlorAI(chatQuestion, currentLesson.description);
    setChatResponse(response);
    setIsAsking(false);
  };

  if (showLanding) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col selection:bg-amber-500 selection:text-black">
        <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full z-20">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full border-2 border-amber-500/30 overflow-hidden shadow-lg shadow-amber-500/10">
              <img src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/dona-flor-placeholder.png" alt="Dona Flor Logo" className="w-full h-full object-cover scale-150" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold gold-text tracking-tight leading-none">Dona Flor</span>
              <span className="text-[9px] text-amber-500/70 font-black uppercase tracking-[0.3em] mt-1">Artesanatos</span>
            </div>
          </div>
          <button 
            onClick={() => setShowLanding(false)}
            className="px-8 py-3 gold-gradient text-black font-extrabold rounded-full transition-all active:scale-95 shadow-xl shadow-amber-500/10 hover:brightness-110"
          >
            Acessar Aulas
          </button>
        </nav>

        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center px-6 py-12 gap-16 max-w-7xl mx-auto w-full relative">
          <div className="absolute top-1/3 -left-20 w-80 h-80 bg-purple-900/10 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="absolute bottom-1/3 -right-20 w-[400px] h-[400px] bg-amber-900/10 rounded-full blur-[160px] pointer-events-none"></div>

          <div className="lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-950/20 text-amber-500 rounded-full text-[10px] font-black tracking-[0.2em] uppercase mb-10 border border-amber-500/20 backdrop-blur-md">
              CURSO DE VELAS LUCRATIVAS
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-10 leading-[1]">
              Deixe sua marca com <span className="gold-text italic">Luz e Aroma</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-400 mb-12 max-w-xl leading-relaxed font-light">
              Aprenda a criar velas artesanais que encantam clientes e geram lucro real. Método <span className="text-purple-400 italic font-serif">Artesão de Elite.</span>
            </p>
            <button 
              onClick={() => setShowLanding(false)}
              className="px-14 py-6 gold-gradient text-black font-black text-2xl rounded-3xl shadow-[0_20px_50px_-15px_rgba(217,119,6,0.5)] hover:scale-105 transition-all active:scale-95"
            >
              Começar Agora
            </button>
          </div>

          <div className="lg:w-1/2 relative w-full group">
            <div className="absolute -inset-10 bg-amber-500/20 blur-[100px] opacity-30 animate-pulse"></div>
            <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_40px_100px_-20px_rgba(0,0,0,1)] bg-neutral-900">
              {isPlayingIntro ? (
                <div className="w-full h-full">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${COURSE_MODULES[0].lessons[0].youtubeId}?autoplay=1&rel=0`}
                    title="Dona Flor Intro"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              ) : (
                <div className="relative w-full h-full cursor-pointer" onClick={() => setIsPlayingIntro(true)}>
                  <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center p-8">
                     <img 
                        src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/dona-flor-placeholder.png" 
                        alt="Dona Flor" 
                        className="w-full h-full object-contain transition-transform duration-1000 group-hover:scale-105"
                      />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-24 h-24 rounded-full bg-amber-500 flex items-center justify-center shadow-[0_0_50px_rgba(251,191,36,0.5)]">
                        <svg className="w-10 h-10 text-black ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        <footer className="mt-auto py-10 px-6 border-t border-white/5 bg-black/50 backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start">
              <span className="font-serif text-xl font-bold gold-text">Dona Flor Artesanatos</span>
              <p className="text-neutral-500 text-xs mt-2">© 2024 • Feito com amor e dedicação para futuras empreendedoras.</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-neutral-400 hover:text-amber-500 transition-colors text-xs font-bold uppercase tracking-widest">Instagram</a>
              <a href="#" className="text-neutral-400 hover:text-amber-500 transition-colors text-xs font-bold uppercase tracking-widest">WhatsApp</a>
              <a href="#" className="text-neutral-400 hover:text-amber-500 transition-colors text-xs font-bold uppercase tracking-widest">Política de Privacidade</a>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-[#050505] overflow-hidden selection:bg-amber-500 selection:text-black">
      {activeResource && <ResourceModal resource={activeResource} onClose={() => setActiveResource(null)} />}
      
      {showCelebration && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in">
          <div className="max-w-md w-full bg-neutral-900 border border-amber-500/30 p-10 rounded-[3rem] text-center space-y-8 shadow-[0_0_100px_rgba(217,119,6,0.2)]">
            <div className="w-24 h-24 gold-gradient rounded-full mx-auto flex items-center justify-center text-black">
              <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-4xl font-serif font-bold text-white">Parabéns, Aluna de Elite!</h2>
            <p className="text-neutral-400 text-lg">Você concluiu todas as aulas do Curso de Velas Lucrativas. Agora é hora de colocar em prática e prosperar!</p>
            <button 
              onClick={() => setShowCelebration(false)}
              className="w-full py-5 gold-gradient text-black font-black rounded-2xl transition-transform active:scale-95"
            >
              Continuar Estudando
            </button>
          </div>
        </div>
      )}

      <header className="h-20 flex items-center justify-between px-8 bg-neutral-900/50 backdrop-blur-xl border-b border-white/5 shrink-0 z-20">
        <div className="flex items-center gap-6">
          <button onClick={() => setShowLanding(true)} className="text-neutral-500 hover:text-white transition-all flex items-center gap-2 text-xs font-black tracking-widest">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            VOLTAR
          </button>
          <div className="h-6 w-[1px] bg-white/10 mx-2"></div>
          <div className="flex items-center gap-3">
            <img src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/dona-flor-placeholder.png" alt="DF" className="w-8 h-8 rounded-full border border-amber-500/50 object-cover scale-150" />
            <h1 className="font-serif text-lg font-bold text-white hidden sm:block">Dona Flor Artesanatos</h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <div className="flex gap-1 h-1 w-24 bg-neutral-800 rounded-full overflow-hidden mb-1">
              <div className="gold-gradient h-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="text-[8px] text-neutral-500 font-black uppercase tracking-[0.2em]">{progress}% CONCLUÍDO</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <main className="flex-1 overflow-y-auto no-scrollbar bg-[#050505] p-6 lg:p-10 relative">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="max-w-5xl mx-auto space-y-10 relative">
            <VideoPlayer videoId={currentLesson.youtubeId} />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
              <div className="xl:col-span-2 space-y-8">
                <div className="space-y-4">
                    <span className="text-purple-400 font-black text-[10px] uppercase tracking-[0.3em] block">{currentLesson.duration} • MÓDULO {currentLesson.id.slice(-1)}</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">{currentLesson.title}</h2>
                    <p className="text-lg text-neutral-400 font-light leading-relaxed">{currentLesson.description}</p>
                </div>
                <div className="flex flex-wrap gap-4 pt-8 border-t border-white/5">
                  <button 
                    onClick={handleComplete}
                    className={`px-10 py-5 rounded-2xl font-black text-xs transition-all flex items-center gap-3 active:scale-95 ${completedLessonIds.includes(currentLessonId) ? 'bg-green-600/10 text-green-500 border border-green-600/30' : 'bg-amber-500 text-black hover:scale-105'}`}
                  >
                    {completedLessonIds.includes(currentLessonId) ? 'Aula Concluída' : 'Marcar como Concluída'}
                  </button>
                  {currentLesson.resource && (
                    <button onClick={() => setActiveResource(currentLesson.resource!)} className="px-10 py-5 bg-neutral-900 border border-white/5 text-white rounded-2xl font-black text-xs hover:bg-neutral-800 transition-all active:scale-95">
                      Abrir Apostila Digital
                    </button>
                  )}
                </div>
              </div>

              <div className="xl:col-span-1">
                <div className="bg-neutral-900/40 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-8 shadow-2xl sticky top-6 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full border border-amber-500/30 overflow-hidden bg-black">
                         <img src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/dona-flor-placeholder.png" className="w-full h-full object-cover scale-[2.5] translate-y-1.5" alt="Dona Flor AI" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-base leading-none">Dona Flor AI</h4>
                      <p className="text-amber-500 text-[9px] font-black uppercase tracking-[0.2em] mt-1.5">Sua Mentora</p>
                    </div>
                  </div>
                  <form onSubmit={handleAskAI} className="space-y-4">
                    <textarea value={chatQuestion} onChange={(e) => setChatQuestion(e.target.value)} placeholder="Tire sua dúvida técnica..." className="w-full bg-black/40 border border-neutral-800 rounded-2xl p-4 text-xs text-white focus:outline-none focus:border-amber-500/50 transition-all resize-none h-28" />
                    <button type="submit" disabled={isAsking} className="w-full py-5 gold-gradient text-black font-black rounded-2xl text-xs hover:brightness-110 transition-all disabled:opacity-50">
                      {isAsking ? 'Pensando...' : 'Perguntar à Dona Flor'}
                    </button>
                  </form>
                  {chatResponse && (
                    <div className="p-5 bg-amber-500/5 rounded-2xl border border-amber-500/20 animate-in overflow-y-auto max-h-40 no-scrollbar">
                      <p className="text-xs text-neutral-300 leading-relaxed italic">"{chatResponse}"</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
        <aside className="hidden lg:block w-[380px] shrink-0 border-l border-white/5 bg-neutral-950 z-10">
          <Sidebar modules={COURSE_MODULES} currentLessonId={currentLessonId} completedLessonIds={completedLessonIds} onSelectLesson={setCurrentLessonId} />
        </aside>
      </div>
    </div>
  );
};

export default App;
