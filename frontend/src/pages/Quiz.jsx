import React, { useState, useEffect } from 'react';
import { getQuiz, gradeQuiz } from '../lib/api';

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading | answering | grading | results
  const [result, setResult] = useState({});

  useEffect(() => {
    if (phase === 'loading') {
      fetchNewQuiz();
    }
  }, [phase]);

  const fetchNewQuiz = async () => {
    try {
      const data = await getQuiz();
      setQuestions(data);
      setAnswers({});
      setCurrentQIndex(0);
      setPhase('answering');
    } catch (error) {
      console.error('Failed to fetch quiz:', error);
    }
  };

  const handleSelect = (optionIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQIndex].id]: optionIndex
    }));
  };

  const handleNext = async () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      setPhase('grading');
      try {
        // Convert answers object to list in same order as questions
        const answersList = questions.map(q => answers[q.id]);
        const gradingResult = await gradeQuiz(questions, answersList);
        setResult(gradingResult);
        setPhase('results');
      } catch (error) {
        console.error('Grading failed:', error);
        setPhase('answering'); // fall back
      }
    }
  };

  if (phase === 'loading') {
    return (
      <div className="flex flex-col justify-center items-center py-20">
        <p className="text-[#888888] text-sm animate-pulse">Generating quiz...</p>
      </div>
    );
  }

  if (phase === 'grading') {
    return (
      <div className="flex flex-col justify-center items-center py-20">
        <p className="text-[#888888] text-sm animate-pulse">Grading your answers...</p>
      </div>
    );
  }

  if (phase === 'results') {
    const score = result.score || 0;
    let message = "Keep learning! 📚";
    if (score >= 5) message = "Election expert! 🏆";
    else if (score >= 3) message = "Good effort! 🗳️";

    return (
      <div className="animate-in zoom-in duration-300">
        <header className="text-center mb-10">
          <div className="text-[#FF6B00] text-6xl font-bold mb-2">{score}/5</div>
          <p className="text-white text-xl font-medium">{message}</p>
        </header>

        <div className="space-y-6 mb-10">
          {result.results?.map((res, index) => (
            <div key={index} className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-4">
              <p className="text-white text-sm font-medium mb-3">
                {questions.find(q => q.id === res.id)?.question}
              </p>
              <div className="flex flex-col gap-2">
                <div className="text-green-400 text-xs flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-2" />
                  Correct: {questions.find(q => q.id === res.id)?.options[res.correct_index]}
                </div>
                {!res.correct && (
                  <div className="text-red-400 text-xs flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mr-2" />
                    You chose: {questions.find(q => q.id === res.id)?.options[res.selected]}
                  </div>
                )}
                <p className="text-[#888888] text-xs italic mt-2 border-t border-[#2A2A2A] pt-2">
                  {res.explanation}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={() => setPhase('loading')}
          className="w-full border border-[#FF6B00] text-[#FF6B00] px-4 py-3 rounded-lg font-medium hover:bg-[#FF6B00]/10 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQIndex];
  const selectedOption = answers[currentQuestion.id];

  return (
    <div className="animate-in fade-in duration-500">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-[#1A1A1A] z-[60]">
        <div 
          className="h-full bg-[#FF6B00] transition-all duration-500" 
          style={{ width: `${((currentQIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="mb-8">
        <p className="text-[#888888] text-xs mb-2">Question {currentQIndex + 1} of 5</p>
        <h2 className="text-white text-lg font-medium leading-relaxed">
          {currentQuestion.question}
        </h2>
      </div>

      <div className="space-y-3">
        {currentQuestion.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(idx)}
            className={`w-full text-left px-4 py-4 rounded-xl border transition-all duration-200 text-sm
              ${selectedOption === idx 
                ? 'bg-[#FF6B00]/10 border-[#FF6B00] text-white shadow-[0_0_15px_rgba(255,107,0,0.1)]' 
                : 'bg-[#1A1A1A] border-[#2A2A2A] text-white/70 hover:border-[#FF6B00]/50 hover:text-white'
              }`}
          >
            <div className="flex items-center">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 border text-[10px] font-bold
                ${selectedOption === idx ? 'bg-[#FF6B00] border-[#FF6B00] text-white' : 'border-[#2A2A2A] text-[#888888]'}`}>
                {String.fromCharCode(65 + idx)}
              </span>
              {option}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        {selectedOption !== undefined && (
          <button
            onClick={handleNext}
            className="text-[#FF6B00] text-sm font-semibold flex items-center hover:translate-x-1 transition-transform"
          >
            {currentQIndex === questions.length - 1 ? 'Finish' : 'Next'} <span className="ml-1">→</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
