/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import useLearningStore from '@/store/useLearningStore';
import { getInterestExample } from '@/utils/interestAdapter';

const CodeSection = ({ concept }: any) => {
    const { student } = useLearningStore();
    const interest = student.interests?.[0] || 'games';
    const language = student.language || 'javascript';

    // Get the code example
    const codeExample = getInterestExample(interest, concept) || "let score = 0;";

    // Break code into lines for explanation
    const codeLines = codeExample.split('\n');

    const [selectedLine, setSelectedLine] = useState(null);

    // Line-by-line explanations
    const explanations = {
        variable: {
            js: {
                "let score = 0;": {
                    parts: [
                        { text: "let", label: "Keyword", explanation: "Tells JavaScript: 'I want to create a new variable'" },
                        { text: "score", label: "Name", explanation: "This is what we're calling our variable (our label for the box)" },
                        { text: "= 0", label: "Value", explanation: "We're putting the number 0 inside the variable" },
                        { text: ";", label: "End", explanation: "Marks the end of this instruction" },
                    ],
                },
            },
        },
    };

    const getLineExplanation = (line: any) => {
        return explanations[concept]?.[language === 'javascript' ? 'js' : 'py']?.[line.trim()];
    };

    return (
        <div className="p-8 border-b border-border">
            <div className="max-w-4xl mx-auto space-y-6">
                <div>
                    <h3 className="text-2xl font-semibold mb-3">💻 The Code</h3>
                    <p className="text-muted-foreground">
                        Here's how we write this in {language === 'javascript' ? 'JavaScript' : 'Python'}:
                    </p>
                </div>

                {/* Code Display */}
                <div className="bg-gray-900 text-gray-100 p-6 rounded-xl font-mono text-lg overflow-x-auto shadow-lg">
                    {codeLines.map((line, idx) => (
                        <div
                            key={idx}
                            onClick={() => setSelectedLine(selectedLine === idx ? null : idx)}
                            className="cursor-pointer hover:bg-gray-800 px-2 py-1 rounded transition-colors"
                        >
                            <span className="text-gray-500 select-none mr-4">{idx + 1}</span>
                            <span>{line}</span>
                        </div>
                    ))}
                </div>

                {/* Line Explanation */}
                {selectedLine !== null && getLineExplanation(codeLines[selectedLine]) && (
                    <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800 animate-slide-in">
                        <p className="font-semibold mb-4 text-blue-900 dark:text-blue-100">
                            Breaking down line {selectedLine + 1}:
                        </p>
                        <div className="space-y-3">
                            {getLineExplanation(codeLines[selectedLine])?.parts.map((part: any, idx: number) => (
                                <div key={idx} className="flex items-start space-x-3">
                                    <code className="bg-gray-800 text-white px-2 py-1 rounded font-mono text-sm flex-shrink-0">
                                        {part.text}
                                    </code>
                                    <div className="flex-1">
                                        <p className="font-medium text-sm text-blue-900 dark:text-blue-200">
                                            {part.label}:
                                        </p>
                                        <p className="text-sm text-blue-800 dark:text-blue-300">
                                            {part.explanation}
                                        </p>
                                    </div>
                                </div>
                            ))}</div>
                    </div>
                )}

                <p className="text-sm text-muted-foreground italic">
                    💡 Click on a line of code to see what each part means
                </p>
            </div>
        </div>
    );
};

export default CodeSection;
