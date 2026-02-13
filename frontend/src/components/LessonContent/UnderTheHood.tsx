/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useLearningStore from '@/store/useLearningStore';

const UnderTheHood = ({ concept }: any) => {
    const { underTheHoodEnabled, toggleUnderTheHood } = useLearningStore();

    // Mock visualization data
    const visualizations = {
        variable: {
            memoryBoxes: [
                { address: '0x001', label: 'score', value: '0', highlighted: true },
                { address: '0x002', label: 'empty', value: '', highlighted: false },
                { address: '0x003', label: 'empty', value: '', highlighted: false },
            ],
            steps: [
                {
                    title: "1. Computer allocates memory",
                    description: "When you write 'let score = 0', the computer finds an empty spot in RAM",
                },
                {
                    title: "2. Creates label mapping",
                    description: "It remembers: 'score' → memory address 0x001",
                },
                {
                    title: "3. Stores the value",
                    description: "It puts the number 0 in that memory location",
                },
            ],
        },
    };

    const data = visualizations[concept] || visualizations.variable;

    return (
        <div className="p-8 border-b border-border bg-gray-50 dark:bg-gray-900/30">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                        {underTheHoodEnabled ? (
                            <Eye className="w-6 h-6 text-primary" />
                        ) : (
                            <EyeOff className="w-6 h-6 text-muted-foreground" />
                        )}
                        <h3 className="text-2xl font-semibold">Under the Hood</h3>
                    </div>
                    <Button
                        variant={underTheHoodEnabled ? "default" : "outline"}
                        onClick={toggleUnderTheHood}
                        size="sm"
                    >
                        {underTheHoodEnabled ? "Hide" : "Show"} Internal Workings
                    </Button>
                </div>

                {underTheHoodEnabled && (
                    <div className="space-y-6 animate-slide-in">
                        <p className="text-muted-foreground">
                            Let's open up the computer's brain and see what actually happens...
                        </p>

                        {/* Memory Visualization */}
                        <div>
                            <p className="font-semibold mb-3">🧠 Memory (RAM):</p>
                            <div className="grid grid-cols-3 gap-3">
                                {data.memoryBoxes.map((box) => (
                                    <div
                                        key={box.address}
                                        className={`p-4 rounded-lg border-2 ${box.highlighted
                                                ? 'border-primary bg-primary/10'
                                                : 'border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800'
                                            }`}
                                    >
                                        <p className="text-xs text-muted-foreground font-mono mb-1">
                                            {box.address}
                                        </p>
                                        <p className="font-semibold">{box.label}</p>
                                        {box.value && (
                                            <p className="text-2xl font-bold text-primary mt-2">{box.value}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Execution Steps */}
                        <div>
                            <p className="font-semibold mb-3">⚙️ What the Computer Does:</p>
                            <div className="space-y-3">
                                {data.steps.map((step, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-start space-x-3 bg-white dark:bg-gray-800 p-4 rounded-lg border"
                                    >
                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                                            {idx + 1}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold">{step.title}</p>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Key Insight */}
                        <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-300 dark:border-blue-700">
                            <p className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                                🔑 Key Insight:
                            </p>
                            <p className="text-blue-800 dark:text-blue-200">
                                When you use 'score' in your code, the computer looks up the memory address
                                and fetches the value stored there. You never have to worry about addresses -
                                the computer handles it all!
                            </p>
                        </div>
                    </div>
                )}

                {!underTheHoodEnabled && (
                    <div className="text-center py-8 text-muted-foreground">
                        <p>Click "Show Internal Workings" to see what happens inside the computer! 🔍</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UnderTheHood;
