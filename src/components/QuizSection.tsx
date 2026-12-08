import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { getQuizResultFeedback, QUIZ_QUESTIONS } from '../data/content';

type OptionLetter = 'A' | 'B' | 'C' | 'D';

const CONFETTI_PIECES = [
  { left: '8%', color: '#22C55E', delay: '0s' },
  { left: '18%', color: '#FACC15', delay: '0.3s' },
  { left: '28%', color: '#0EA5E9', delay: '0.6s' },
  { left: '40%', color: '#16A34A', delay: '0.15s' },
  { left: '52%', color: '#EAB308', delay: '0.45s' },
  { left: '64%', color: '#0284C7', delay: '0.25s' },
  { left: '76%', color: '#4ADE80', delay: '0.55s' },
  { left: '86%', color: '#F59E0B', delay: '0.1s' },
  { left: '93%', color: '#38BDF8', delay: '0.7s' },
];

export function QuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedLetter, setSelectedLetter] = useState<OptionLetter | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const score = correctCount * 10;
  const progressPercent = Math.round(
    ((currentIndex + (isConfirmed ? 1 : 0)) / totalQuestions) * 100
  );

  const handleSelectOption = (letter: OptionLetter) => {
    if (isConfirmed) return;
    setSelectedLetter(letter);
  };

  const handleConfirmAnswer = () => {
    if (!selectedLetter || isConfirmed) return;
    setIsConfirmed(true);
    if (selectedLetter === currentQuestion.correctLetter) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedLetter(null);
      setIsConfirmed(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedLetter(null);
    setIsConfirmed(false);
    setCorrectCount(0);
    setIsFinished(false);
  };

  const isAnswerCorrect = isConfirmed && selectedLetter === currentQuestion.correctLetter;
  const result = getQuizResultFeedback(score);

  return (
    <section id="quiz" className="py-16 sm:py-24 bg-[#F8FAF8]/45 lg:bg-[#F8FAF8]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-sm font-medium text-[#15803D] mb-2">Teste seus conhecimentos</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14261C] mb-3">
            Você conhece a Saúde Única?
          </h2>
          <p className="text-base sm:text-lg text-[#465C50] leading-relaxed">
            Responda às perguntas e descubra quanto você sabe sobre o assunto!
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#14261C]/10 p-6 sm:p-8 shadow-sm relative overflow-hidden">
          {!isFinished ? (
            <>
              {/* Top progress bar & question counter */}
              <div className="flex items-center justify-between gap-4 mb-3 text-sm">
                <span className="font-semibold text-[#14261C] tabular-nums">
                  Pergunta {currentIndex + 1} de {totalQuestions}
                </span>
                <span className="font-semibold text-[#15803D] tabular-nums">
                  Pontuação: {score} pts
                </span>
              </div>

              <div
                role="progressbar"
                aria-valuenow={currentIndex + (isConfirmed ? 1 : 0)}
                aria-valuemin={0}
                aria-valuemax={totalQuestions}
                aria-label={`Progresso do quiz: pergunta ${currentIndex + 1} de ${totalQuestions}`}
                className="w-full h-2.5 rounded-full bg-[#EAF2EC] overflow-hidden mb-7"
              >
                <div
                  className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Question text */}
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#14261C] leading-snug mb-6">
                {currentQuestion.id}. {currentQuestion.question}
              </h3>

              {/* 4 Options */}
              <div role="radiogroup" aria-label={currentQuestion.question} className="space-y-3">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedLetter === option.letter;
                  const isCorrectOption = option.letter === currentQuestion.correctLetter;

                  let cardClasses =
                    'bg-white border-[#14261C]/12 hover:border-[#15803D]/50 hover:bg-[#F8FAF8] text-[#14261C]';
                  let letterClasses = 'bg-[#F2F6F3] text-[#14261C]';

                  if (!isConfirmed && isSelected) {
                    cardClasses = 'bg-[#F0F9FF] border-[#0284C7] text-[#14261C]';
                    letterClasses = 'bg-[#0284C7] text-white';
                  } else if (isConfirmed && isCorrectOption) {
                    cardClasses = 'bg-[#F2FBF4] border-[#15803D] text-[#14532D]';
                    letterClasses = 'bg-[#15803D] text-white';
                  } else if (isConfirmed && isSelected && !isCorrectOption) {
                    cardClasses = 'bg-[#FEF2F2] border-[#DC2626] text-[#7F1D1D]';
                    letterClasses = 'bg-[#DC2626] text-white';
                  } else if (isConfirmed) {
                    cardClasses = 'bg-white border-[#14261C]/8 text-[#64748B] opacity-75';
                  }

                  return (
                    <button
                      key={option.letter}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isConfirmed}
                      onClick={() => handleSelectOption(option.letter)}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-150 flex items-center gap-3.5 min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isConfirmed ? 'cursor-default' : 'cursor-pointer'
                      } ${cardClasses}`}
                    >
                      <span
                        className={`w-9 h-9 rounded-xl font-display font-bold text-sm flex items-center justify-center shrink-0 transition-colors ${letterClasses}`}
                      >
                        {option.letter}
                      </span>

                      <span className="flex-1 text-sm sm:text-base font-medium leading-snug">
                        {option.text}
                      </span>

                      {isConfirmed && isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#15803D] shrink-0">
                          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                          <span className="hidden sm:inline">Correta</span>
                        </span>
                      )}

                      {isConfirmed && isSelected && !isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626] shrink-0">
                          <XCircle className="w-5 h-5" aria-hidden="true" />
                          <span className="hidden sm:inline">Incorreta</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & educational explanation */}
              {isConfirmed && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-6 rounded-2xl p-5 border ${
                    isAnswerCorrect
                      ? 'bg-[#F2FBF4] border-[#15803D]/30 text-[#14532D]'
                      : 'bg-[#FEF2F2] border-[#DC2626]/30 text-[#7F1D1D]'
                  }`}
                >
                  <div className="flex items-center gap-2 font-display font-bold text-base mb-1.5">
                    {isAnswerCorrect ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
                        <span>Resposta correta! (+10 pontos)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" aria-hidden="true" />
                        <span>
                          Resposta incorreta. A alternativa correta é a letra{' '}
                          {currentQuestion.correctLetter}.
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#14261C]">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Action bar */}
              <div className="mt-7 flex items-center justify-end">
                {!isConfirmed ? (
                  <button
                    type="button"
                    disabled={!selectedLetter}
                    onClick={handleConfirmAnswer}
                    className={`px-7 py-3 rounded-2xl text-sm sm:text-base font-semibold transition-colors min-h-[48px] whitespace-nowrap ${
                      selectedLetter
                        ? 'bg-[#15803D] hover:bg-[#166534] text-white cursor-pointer'
                        : 'bg-[#E2E8F0] text-[#64748B] cursor-not-allowed'
                    }`}
                  >
                    Confirmar resposta
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
                  >
                    <span>
                      {currentIndex + 1 < totalQuestions ? 'Próxima pergunta' : 'Ver resultado'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </>
          ) : (
            /* Final Result Screen */
            <div className="text-center py-4 relative">
              {/* Celebratory animation for 100-point perfect score (respects prefers-reduced-motion) */}
              {score === 100 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden"
                >
                  {CONFETTI_PIECES.map((piece, idx) => (
                    <span
                      key={idx}
                      className="absolute top-0 w-2.5 h-4 rounded-xs anim-confetti"
                      style={{
                        left: piece.left,
                        backgroundColor: piece.color,
                        animationDelay: piece.delay,
                      }}
                    />
                  ))}
                </div>
              )}

              <div
                className={`w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center ${
                  score === 100
                    ? 'bg-[#FEF08A] text-[#A16207]'
                    : score >= 80
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#E0F2FE] text-[#0284C7]'
                }`}
              >
                {score === 100 ? (
                  <Trophy className="w-8 h-8" aria-hidden="true" />
                ) : (
                  <Award className="w-8 h-8" aria-hidden="true" />
                )}
              </div>

              <p className="text-sm font-semibold text-[#15803D] mb-1">Resultado do Quiz</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#14261C] mb-4">
                {result.title}
              </h3>

              {/* Score readout */}
              <div className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 px-6 rounded-2xl bg-[#F2FBF4] border border-[#15803D]/20 mb-6">
                <div>
                  <span className="block text-xs text-[#465C50]">Pontuação final</span>
                  <span className="font-display text-3xl font-extrabold text-[#14532D] tabular-nums">
                    {score} / 100
                  </span>
                </div>
                <div className="w-px h-10 bg-[#15803D]/20 hidden sm:block" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#465C50]">Acertos</span>
                  <span className="font-display text-3xl font-extrabold text-[#0284C7] tabular-nums">
                    {correctCount} de {totalQuestions}
                  </span>
                </div>
              </div>

              <p className="text-base sm:text-lg text-[#213B2C] leading-relaxed max-w-xl mx-auto mb-8">
                {result.message}
              </p>

              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#15803D] hover:bg-[#166534] text-white text-base font-semibold transition-colors cursor-pointer min-h-[48px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Jogar novamente</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
