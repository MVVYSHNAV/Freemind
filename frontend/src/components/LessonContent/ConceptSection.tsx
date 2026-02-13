/* eslint-disable @typescript-eslint/no-explicit-any */
const ConceptSection = ({ concept }: any) => {
    // Mock concept explanations
    const concepts = {
        variable: {
            title: "What's a Variable?",
            explanation: "A variable is just a labeled box where the computer stores something.",
            analogy: "Think of it like a labeled jar in your kitchen. You can put sugar in a jar and label it 'sugar'. Later, you can check the jar to see how much sugar you have, or add more sugar to it.",
            computerPerspective: "In a computer, a variable is a labeled spot in memory where you can store a value. You give it a name (like 'score' or 'health'), and the computer will remember what's stored there.",
            keyInsight: "The beautiful part? You can change what's inside the box anytime you want. That's why it's called a 'variable' - it can vary!",
        },
    };

    const data = concepts[concept] || concepts.variable;

    return (
        <div className="p-8 border-b border-border bg-purple-50/30 dark:bg-purple-950/10">
            <div className="max-w-4xl mx-auto space-y-6">
                <div>
                    <h3 className="text-2xl font-semibold mb-3">{data.title}</h3>
                </div>

                <div className="space-y-4 text-lg leading-relaxed">
                    <p className="font-medium text-xl">{data.explanation}</p>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border">
                        <p className="text-purple-900 dark:text-purple-100 mb-2 font-medium">
                            📦 The Jar Analogy:
                        </p>
                        <p className="text-gray-700 dark:text-gray-300">{data.analogy}</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border">
                        <p className="text-purple-900 dark:text-purple-100 mb-2 font-medium">
                            💻 In Computer Terms:
                        </p>
                        <p className="text-gray-700 dark:text-gray-300">{data.computerPerspective}</p>
                    </div>

                    <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 p-6 rounded-xl border-2 border-purple-300 dark:border-purple-700">
                        <p className="text-purple-900 dark:text-purple-100 mb-2 font-semibold flex items-center">
                            <span className="text-2xl mr-2">✨</span>
                            Key Insight:
                        </p>
                        <p className="text-purple-800 dark:text-purple-200 font-medium">{data.keyInsight}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConceptSection;
