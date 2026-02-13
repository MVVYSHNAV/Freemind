/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';

const ThinkingQuestion = ({ concept }: any) => {
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);

    // Mock questions
    const questions = {
        variable: {
            question: "What happens if we remove the line 'let score = 0;' but try to use 'score' later?",
            options: [
                { id: 'a', text: "The computer will assume score is 0", correct: false },
                { id: 'b', text: "The program will crash with an error", correct: true },
                { id: 'c', text: "The computer will ask the user for a value", correct: false },
                { id: 'd', text: "Nothing happens, it works fine", correct: false },
            ],
            explanation: "Correct! ✅ The computer has no memory of 'score' unless you explicitly create it. It will throw an error like 'score is not defined' because the computer only knows about variables you've declared.",
            wrongExplanation: "Not quite! The computer doesn't make assumptions. If you never create a variable but try to use it, the program will crash. The computer needs explicit instructions for everything!",
        },
    };

    const data = questions[concept] || questions.variable;

    const handleAnswer = (optionId) => {
        setSelectedAnswer(optionId);
        setShowResult(false);
    };

    const handleCheck = () => {
        setShowResult(true);
    };

    const isCorrect = data.options.find((opt) => opt.id === selectedAnswer)?.correct;

    return (
        <div className="p-8 border-b border-border bg-indigo-50/30 dark:bg-indigo-950/10">
            <div className="max-w-4xl mx-auto space-y-6">
                <div>
                    <h3 className="text-2xl font-semibold mb-3">🤔 Make You Think</h3>
                    <p className="text-muted-foreground">
                        Before I tell you the answer, what do YOU think?
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border">
                    <p className="text-lg font-medium mb-4">{data.question}</p>

                    <div className="space-y-3">
                        {data.options.map((option) => (
                            <button
                                key={option.id}
                                onClick={() => handleAnswer(option.id)}
                                disabled={showResult}
                                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${selectedAnswer === option.id
                                        ? 'border-primary bg-primary/5'
                                        : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'
                                    } ${showResult ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                                <div className="flex items-center space-x-3">
                                    <div
                                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedAnswer === option.id
                                                ? 'border-primary bg-primary text-primary-foreground'
                                                : 'border-gray-300 dark:border-gray-600'
                                            }`}
                                    >
                                        {selectedAnswer === option.id && '✓'}
                                    </div>
                                    <span>{option.text}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    {!showResult && selectedAnswer && (
                        <Button onClick={handleCheck} className="w-full mt-4">
                            Check My Answer
                        </Button>
                    )}
                </div>

                {showResult && (
                    <div
                        className={`p-6 rounded-xl border-2 animate-slide-in ${isCorrect
                                ? 'bg-green-50 dark:bg-green-950/20 border-green-500'
                                : 'bg-orange-50 dark:bg-orange-950/20 border-orange-500'
                            }`}
                    >
                        <div className="flex items-start space-x-3">
                            {isCorrect ? (
                                <Check className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                            ) : (
                                <X className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-1" />
                            )}
                            <div>
                                <p
                                    className={`font-semibold text-lg mb-2 ${isCorrect
                                            ? 'text-green-900 dark:text-green-100'
                                            : 'text-orange-900 dark:text-orange-100'
                                        }`}
                                >
                                    {isCorrect ? 'Excellent thinking! 🎉' : 'Good try! 💪'}
                                </p>
                                <p
                                    className={
                                        isCorrect
                                            ? 'text-green-800 dark:text-green-200'
                                            : 'text-orange-800 dark:text-orange-200'
                                    }
                                >
                                    {isCorrect ? data.explanation : data.wrongExplanation}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ThinkingQuestion;
