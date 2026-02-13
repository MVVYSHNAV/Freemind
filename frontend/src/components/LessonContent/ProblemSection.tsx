/* eslint-disable @typescript-eslint/no-explicit-any */
const ProblemSection = ({ concept }: any) => {
    // Mock problem explanations for different concepts
    const problems = {
        variable: {
            problem: "Imagine you're playing a game. You collect 10 coins. Then you collect 5 more. Then you lose 3.",
            humanChallenge: "As a human, you can remember: 'I had 10, then 15, now 12 coins.' Your brain naturally keeps track.",
            computerChallenge: "But computers? They're incredibly dumb. They can't 'remember' anything unless you explicitly tell them where to store it.",
            whyItMatters: "Without a way to remember numbers, computers would be useless. Every calculation would be forgotten instantly!",
        },
    };

    const data = problems[concept] || problems.variable;

    return (
        <div className="p-8 border-b border-border">
            <div className="max-w-4xl mx-auto space-y-6">
                <div>
                    <h3 className="text-2xl font-semibold mb-3">🤔 The Problem</h3>
                </div>

                <div className="space-y-4 text-lg leading-relaxed">
                    <p>{data.problem}</p>

                    <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border-l-4 border-green-500">
                        <p className="font-medium text-green-900 dark:text-green-100 mb-1">
                            ✅ As a Human:
                        </p>
                        <p className="text-green-800 dark:text-green-200">{data.humanChallenge}</p>
                    </div>

                    <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-lg border-l-4 border-red-500">
                        <p className="font-medium text-red-900 dark:text-red-100 mb-1">
                            ❌ As a Computer:
                        </p>
                        <p className="text-red-800 dark:text-red-200">{data.computerChallenge}</p>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border-l-4 border-blue-500">
                        <p className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                            💡 Why This Matters:
                        </p>
                        <p className="text-blue-800 dark:text-blue-200">{data.whyItMatters}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProblemSection;
