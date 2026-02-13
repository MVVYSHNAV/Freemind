import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw } from 'lucide-react';
import useLearningStore from '@/store/useLearningStore';
import { getInterestEmoji } from '@/utils/interestAdapter';

const InteractivePlayground = ({ concept }: any) => {
    const { student } = useLearningStore();
    const interest = student.interests?.[0] || 'gaming';
    const interestEmoji = getInterestEmoji(interest);

    // Default code based on concept
    const defaultCode = {
        variable: `let score = 0;\nconsole.log("Starting score:", score);\n\nscore = 10;\nconsole.log("After collecting coins:", score);\n\nscore = score + 5;\nconsole.log("Final score:", score);`,
    };

    const [code, setCode] = useState(defaultCode[concept] || defaultCode.variable);
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);

    const runCode = () => {
        setIsRunning(true);
        setOutput('');

        // Create a custom console.log that captures output
        let capturedOutput = '';
        const customConsole = {
            log: (...args) => {
                capturedOutput += args.join(' ') + '\n';
            },
        };

        try {
            // Execute the code in a safe context
            const wrappedCode = `
        (function() {
          const console = arguments[0];
          ${code}
        })
      `;

            // eslint-disable-next-line no-eval
            const func = eval(wrappedCode);
            func(customConsole);

            setOutput(capturedOutput || 'Code executed successfully! ✓');
        } catch (error) {
            setOutput(`❌ Error: ${error.message}`);
        }

        setIsRunning(false);
    };

    const resetCode = () => {
        setCode(defaultCode[concept] || defaultCode.variable);
        setOutput('');
    };

    return (
        <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <div className="max-w-6xl mx-auto space-y-6">
                <div>
                    <h3 className="text-2xl font-semibold mb-3 flex items-center">
                        <span className="mr-3">🧪</span>
                        Interactive Playground
                    </h3>
                    <p className="text-muted-foreground">
                        Try modifying the code and see what happens! Experiment freely - you can't break anything.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Code Editor */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-sm font-medium">Code Editor:</p>
                            <div className="flex space-x-2">
                                <Button variant="outline" size="sm" onClick={resetCode}>
                                    <RotateCcw className="w-4 h-4 mr-1" />
                                    Reset
                                </Button>
                                <Button size="sm" onClick={runCode} disabled={isRunning}>
                                    <Play className="w-4 h-4 mr-1" />
                                    Run Code
                                </Button>
                            </div>
                        </div>
                        <div className="border rounded-lg overflow-hidden shadow-lg">
                            <Editor
                                height="300px"
                                defaultLanguage="javascript"
                                value={code}
                                onChange={(value) => setCode(value || '')}
                                theme="vs-dark"
                                options={{
                                    minimap: { enabled: false },
                                    fontSize: 14,
                                    lineNumbers: 'on',
                                    scrollBeyondLastLine: false,
                                    automaticLayout: true,
                                }}
                            />
                        </div>
                    </div>

                    {/* Output Panel */}
                    <div>
                        <p className="text-sm font-medium mb-2">Output:</p>
                        <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm h-[300px] overflow-y-auto shadow-lg border border-gray-700">
                            {output ? (
                                <pre className="whitespace-pre-wrap">{output}</pre>
                            ) : (
                                <p className="text-gray-500">Click "Run Code" to see the output...</p>
                            )}
                        </div>

                        {/* Interest-specific visualization */}
                        {output && !output.includes('Error') && (
                            <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg border shadow-sm">
                                <p className="text-sm font-medium mb-2 flex items-center">
                                    <span className="mr-2">{interestEmoji}</span>
                                    Visual Output:
                                </p>
                                <div className="flex items-center space-x-2">
                                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-8 overflow-hidden">
                                        <div
                                            className="bg-gradient-to-r from-primary to-purple-500 h-full flex items-center justify-center text-white text-sm font-semibold transition-all duration-500"
                                            style={{ width: '75%' }}
                                        >
                                            Score: 15
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Challenges */}
                <div className="bg-purple-50 dark:bg-purple-950/20 p-6 rounded-xl border border-purple-200 dark:border-purple-800">
                    <p className="font-semibold mb-3">🎯 Try These Challenges:</p>
                    <ul className="space-y-2 text-sm">
                        <li>• Change the starting score to a different number</li>
                        <li>• Add another line that increases the score by 20</li>
                        <li>• Create a second variable called "lives" and set it to 3</li>
                        <li>• Try removing "let" from one line and see what error you get</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default InteractivePlayground;
