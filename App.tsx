
import React, { useState, useEffect, useCallback } from 'react';
import { Step, GameState, ViewMode, QuizData } from './types';
import { RICE_STEPS } from './constants';
import { getStepFunFact, getStepQuiz } from './services/geminiService';
import GameScene from './components/GameScene';

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    currentStep: Step.Sowing,
    viewMode: ViewMode.Interaction,
    isComplete: false,
    score: 0,
    aiComment: "你好呀！我是你的農業小管家。今天我們要來體驗稻米的一生！",
    currentQuiz: null,
  });

  const [isStepReady, setIsStepReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [quizFeedback, setQuizFeedback] = useState<'correct' | 'wrong' | null>(null);

  const fetchStepData = useCallback(async (step: Step, title: string) => {
    setLoading(true);
    const [fact, quiz] = await Promise.all([
      getStepFunFact(step, title),
      getStepQuiz(step, title)
    ]);
    setState(prev => ({ 
      ...prev, 
      aiComment: fact,
      currentQuiz: quiz
    }));
    setLoading(false);
  }, []);

  // 初始化第一步的數據
  useEffect(() => {
    fetchStepData(Step.Sowing, RICE_STEPS[0].title);
  }, []);

  const currentStepInfo = RICE_STEPS.find(s => s.id === state.currentStep)!;

  const handleStepComplete = () => {
    setIsStepReady(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  const handleGoToQuiz = () => {
    setState(prev => ({ ...prev, viewMode: ViewMode.Quiz }));
    setIsStepReady(false);
  };

  const handleQuizAnswer = (index: number) => {
    if (quizFeedback) return;

    if (state.currentQuiz && index === state.currentQuiz.correctIndex) {
      setQuizFeedback('correct');
      setState(prev => ({ 
        ...prev, 
        score: prev.score + 150,
        aiComment: state.currentQuiz?.explanation || prev.aiComment
      }));
      
      setTimeout(() => {
        setQuizFeedback(null);
        handleNextStep();
      }, 3000);
    } else {
      setQuizFeedback('wrong');
      setTimeout(() => setQuizFeedback(null), 1500);
    }
  };

  const handleNextStep = () => {
    if (state.currentStep < Step.Eating) {
      const nextStep = (state.currentStep + 1) as Step;
      const nextStepInfo = RICE_STEPS.find(s => s.id === nextStep)!;
      
      setState(prev => ({ 
        ...prev, 
        currentStep: nextStep,
        viewMode: ViewMode.Interaction,
        score: prev.score + 100
      }));
      
      fetchStepData(nextStep, nextStepInfo.title);
    } else {
      setState(prev => ({ ...prev, isComplete: true }));
    }
  };

  const handleReset = () => {
    setState({
      currentStep: Step.Sowing,
      viewMode: ViewMode.Interaction,
      isComplete: false,
      score: 0,
      aiComment: "歡迎回來！準備好再次體驗大自然的奇妙了嗎？",
      currentQuiz: null,
    });
    fetchStepData(Step.Sowing, RICE_STEPS[0].title);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center max-w-5xl mx-auto overflow-y-auto">
      {/* 頂部徽章 */}
      <header className="w-full mb-8 flex flex-col items-center animate-pop-in">
        <div className="bg-[#fef9c3] px-10 py-4 rounded-[3rem] border-8 border-white shadow-2xl rotate-[-2deg] mb-6">
          <h1 className="text-4xl md:text-5xl font-black text-[#5d4037] flex items-center gap-3">
             <span className="text-5xl">🍃</span> 米的一生
          </h1>
        </div>
        
        <div className="w-full flex justify-between items-center bg-white/40 backdrop-blur-md rounded-full p-2 px-6 border-4 border-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow-inner">🌾</div>
            <div className="flex flex-col">
              <span className="text-xs font-black text-green-900/60 uppercase tracking-tighter">Village Journey</span>
              <div className="flex gap-1">
                {RICE_STEPS.map(s => (
                  <div key={s.id} className={`w-3 h-3 rounded-full border-2 border-white transition-all ${s.id <= state.currentStep ? 'bg-green-500 scale-110' : 'bg-white/50'}`} />
                ))}
              </div>
            </div>
          </div>
          <div className="bg-[#5d4037] text-white px-6 py-2 rounded-full font-black text-xl shadow-lg flex items-center gap-2">
            <span className="text-yellow-400">★</span> {state.score}
          </div>
        </div>
      </header>

      {!state.isComplete ? (
        <div className="w-full flex flex-col gap-8 animate-pop-in">
          {/* NPC 對話框 */}
          <div className="relative group">
            <div className={`absolute -left-4 -top-6 text-7xl z-20 transition-transform ${loading ? 'animate-bounce' : 'animate-wiggle'}`}>
              {quizFeedback === 'correct' ? '🤩' : quizFeedback === 'wrong' ? '😅' : '🐶'}
            </div>
            <div className={`bg-white border-[6px] border-[#5d4037] rounded-[2.5rem] p-8 pt-10 shadow-[0_12px_0_rgba(0,0,0,0.1)] relative transition-all ${quizFeedback === 'correct' ? 'border-green-500 bg-green-50' : ''}`}>
              <div className="absolute -top-4 left-20 bg-[#5d4037] text-white px-6 py-1 rounded-full text-sm font-black uppercase">
                Village Guide
              </div>
              <p className={`text-[#5d4037] font-black text-2xl leading-relaxed ${loading ? 'animate-pulse' : ''}`}>
                「 {loading ? '正在準備有趣的知識...' : state.aiComment} 」
              </p>
              <div className="absolute -bottom-4 left-10 w-8 h-8 bg-white border-r-[6px] border-b-[6px] border-[#5d4037] rotate-45" />
            </div>
          </div>

          <main className="bg-white rounded-[4rem] border-8 border-white shadow-2xl overflow-hidden relative">
            {state.viewMode === ViewMode.Interaction ? (
              <>
                <div className={`p-8 ${currentStepInfo.color} border-b-8 border-[#f3f4f6] flex items-center justify-between`}>
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center text-6xl shadow-xl transform -rotate-3 border-4 border-[#5d4037]/5">
                      {currentStepInfo.emoji}
                    </div>
                    <div>
                       <h2 className="text-3xl font-black text-[#5d4037]">{currentStepInfo.title}</h2>
                       <p className="text-[#5d4037]/60 font-bold text-lg">{currentStepInfo.description}</p>
                    </div>
                  </div>
                </div>

                <GameScene 
                  step={state.currentStep} 
                  onActionComplete={handleStepComplete} 
                  isActionInProgress={isStepReady} 
                />

                <footer className="p-10 pt-4">
                  <button 
                    onClick={handleGoToQuiz}
                    disabled={!isStepReady}
                    className={`w-full py-6 rounded-[2.5rem] text-3xl font-black text-white transition-all ac-button-shadow flex items-center justify-center gap-4
                      ${isStepReady 
                        ? 'bg-orange-500 hover:bg-orange-400' 
                        : 'bg-gray-300 ac-shadow-none cursor-not-allowed translate-y-2 grayscale'}`}
                  >
                    {isStepReady ? "挑戰小問答！" : `快來完成這一步！`}
                    <span className="text-4xl">❓</span>
                  </button>
                </footer>
              </>
            ) : (
              <div className="p-12 flex flex-col items-center animate-pop-in">
                <div className="bg-[#f0f9ff] px-8 py-4 rounded-full mb-8 border-4 border-blue-200">
                  <h3 className="text-2xl font-black text-blue-800">村莊小知識時間 🧠</h3>
                </div>
                
                <p className="text-3xl font-black text-[#5d4037] text-center mb-12 leading-tight max-w-2xl">
                  {state.currentQuiz?.question}
                </p>

                <div className="grid grid-cols-1 gap-4 w-full max-w-md">
                  {state.currentQuiz?.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuizAnswer(idx)}
                      disabled={!!quizFeedback}
                      className={`py-5 px-8 rounded-[2rem] text-xl font-black text-left transition-all border-4 transform active:scale-95
                        ${quizFeedback === null ? 'bg-white border-[#5d4037] text-[#5d4037] hover:bg-stone-50 hover:-translate-y-1 ac-button-shadow' : 
                          idx === state.currentQuiz?.correctIndex ? 'bg-green-500 border-green-700 text-white translate-y-1' : 
                          'bg-gray-100 border-gray-300 text-gray-400 opacity-50'}
                      `}
                    >
                      <span className="inline-block w-10 h-10 bg-[#5d4037]/10 rounded-full text-center leading-10 mr-4">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      {option}
                      {quizFeedback === 'correct' && idx === state.currentQuiz?.correctIndex && <span className="float-right">✅</span>}
                      {quizFeedback === 'wrong' && idx !== state.currentQuiz?.correctIndex && <span className="float-right">❌</span>}
                    </button>
                  ))}
                </div>

                {quizFeedback === 'correct' && (
                  <div className="mt-8 animate-bounce text-green-600 font-black text-2xl">
                    答對了！好聰明喔！🌟 +150
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      ) : (
        <div className="w-full bg-[#fef9c3] rounded-[5rem] border-[12px] border-white shadow-2xl p-16 text-center animate-pop-in flex flex-col items-center">
          <div className="text-[12rem] animate-float mb-10 drop-shadow-xl">🎁</div>
          <h2 className="text-6xl font-black text-[#5d4037] mb-6">任務大成功！</h2>
          <p className="text-2xl text-[#5d4037]/70 mb-12 font-black leading-relaxed max-w-lg">
            你不僅完成了所有工作，還答對了好多問題！<br/>
            現在你是一位真正的「智慧小農夫」了！
          </p>
          <div className="bg-white rounded-[3rem] p-10 mb-12 shadow-inner border-4 border-[#5d4037]/10 transform rotate-1">
             <div className="text-orange-500 text-3xl font-black mb-2 uppercase tracking-widest">Village Score</div>
             <div className="text-9xl font-black text-[#5d4037]">{state.score}</div>
          </div>
          <button 
            onClick={handleReset}
            className="px-20 py-6 bg-green-500 hover:bg-green-400 text-white text-3xl font-black rounded-[3rem] ac-button-shadow transition-all border-8 border-white"
          >
            再次挑戰 🔄
          </button>
        </div>
      )}

      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 30 }).map((_, i) => (
            <div 
              key={i} 
              className="absolute animate-confetti text-4xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-5%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            >
              {['✨', '🌾', '🌱', '🌟'][Math.floor(Math.random() * 4)]}
            </div>
          ))}
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes confetti {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        .animate-confetti { animation: confetti 2.5s forwards ease-in; }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes pop-in {
          0% { transform: scale(0.9); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-wiggle { animation: wiggle 2s infinite ease-in-out; }
        .animate-float { animation: float 4s infinite ease-in-out; }
        .animate-pop-in { animation: pop-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
      `}} />
    </div>
  );
};

export default App;
