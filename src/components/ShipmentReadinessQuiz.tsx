import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, ArrowRight, RefreshCcw, ClipboardCheck } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: { text: string; isCorrect: boolean; feedback: string }[];
}

const questions: Question[] = [
  {
    id: 1,
    text: "Do you have a valid Tax Registration Number (TRN)?",
    options: [
      { text: "Yes, I have it ready", isCorrect: true, feedback: "Great! This is essential for customs clearance in Jamaica." },
      { text: "No, or I'm not sure", isCorrect: false, feedback: "You'll need a TRN to clear any commercial or personal shipment. You can apply for one at any Tax Office." }
    ]
  },
  {
    id: 2,
    text: "Do you have the original commercial invoice for your items?",
    options: [
      { text: "Yes, I have the invoice", isCorrect: true, feedback: "Perfect. Customs needs this to verify the value of your goods." },
      { text: "No, I only have a receipt", isCorrect: false, feedback: "A formal commercial invoice is preferred. If it's a gift, you may need a valuation statement." }
    ]
  },
  {
    id: 3,
    text: "Is your ID (Passport or Driver's License) valid and not expired?",
    options: [
      { text: "Yes, it's valid", isCorrect: true, feedback: "Excellent. Expired IDs are the #1 cause of pickup delays." },
      { text: "It might be expired", isCorrect: false, feedback: "Please renew your ID before your shipment arrives to avoid storage fees at the warehouse." }
    ]
  }
];

export const ShipmentReadinessQuiz: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleOptionSelect = (index: number) => {
    setSelectedOption(index);
    if (questions[currentStep].options[index].isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep(prev => prev + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
  };

  return (
    <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl border border-black/5 max-w-2xl mx-auto overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
      
      {!showResult ? (
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest">
              <ClipboardCheck size={18} />
              <span>Step {currentStep + 1} of {questions.length}</span>
            </div>
            <div className="h-1 w-24 bg-black/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                className="h-full bg-primary"
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <h3 className="text-2xl md:text-3xl font-display font-bold text-secondary leading-tight">
                {questions[currentStep].text}
              </h3>

              <div className="grid gap-4">
                {questions[currentStep].options.map((option, index) => (
                  <button
                    key={index}
                    disabled={selectedOption !== null}
                    onClick={() => handleOptionSelect(index)}
                    className={`
                      w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 flex items-start gap-4
                      ${selectedOption === index 
                        ? (option.isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50')
                        : 'border-black/5 hover:border-primary/30 hover:bg-primary/5 bg-white'}
                    `}
                  >
                    <div className={`
                      mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0
                      ${selectedOption === index 
                        ? (option.isCorrect ? 'border-green-500 bg-green-500 text-white' : 'border-red-500 bg-red-500 text-white')
                        : 'border-black/20'}
                    `}>
                      {selectedOption === index && (
                        option.isCorrect ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />
                      )}
                    </div>
                    <div>
                      <span className="font-bold text-lg block mb-1">{option.text}</span>
                      {selectedOption === index && (
                        <motion.p 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className={`text-sm leading-relaxed ${option.isCorrect ? 'text-green-700' : 'text-red-700'}`}
                        >
                          {option.feedback}
                        </motion.p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <div className={`
            w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8
            ${score === questions.length ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}
          `}>
            {score === questions.length ? <CheckCircle2 size={48} /> : <AlertCircle size={48} />}
          </div>
          
          <h2 className="text-4xl font-display font-bold mb-4">
            {score === questions.length ? "You're Ready to Ship!" : "Almost Ready!"}
          </h2>
          
          <p className="text-xl text-secondary/60 mb-12 max-w-md mx-auto leading-relaxed">
            {score === questions.length 
              ? "You have all the core requirements met. Let's get your items moving with PAS Cargo JA."
              : "You're missing a few key items. Don't worry, we can help you get sorted before you ship."}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {score === questions.length ? (
              <a href="/quote" className="btn-primary w-full sm:w-auto px-12 py-5 text-lg flex items-center justify-center gap-2">
                Get a Quote <ArrowRight size={20} />
              </a>
            ) : (
              <a href="/knowledge-hub" className="btn-primary w-full sm:w-auto px-12 py-5 text-lg flex items-center justify-center gap-2">
                Read Shipping Guide <ArrowRight size={20} />
              </a>
            )}
            <button onClick={resetQuiz} className="btn-outline w-full sm:w-auto flex items-center justify-center gap-2">
              <RefreshCcw size={18} /> Retake Quiz
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
