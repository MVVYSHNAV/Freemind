/* eslint-disable @typescript-eslint/no-explicit-any */
import { Lightbulb } from 'lucide-react';

const WhyThisExists = ({ concept }: any) => {
    // Mock historical data
    const history = {
        variable: {
            invention: "In the 1940s, early programmers had to write computer instructions using actual memory addresses (like 0x7FFF2A40). Imagine writing: 'Put the number 5 in memory location 0x7FFF2A40.' What a nightmare!",
            earlyStruggle: [
                "Programmers had to manually track which memory address stored what",
                "If you needed a number later, you had to remember its exact address",
                "Changing code meant recalculating all memory addresses",
                "Reading someone else's code was nearly impossible",
            ],
            breakthrough: "In 1954, John Backus and his team created FORTRAN, one of the first languages to let programmers use names instead of addresses. Instead of 0x7FFF2A40, you could just write 'score'. Revolutionary!",
            withoutIt: [
                "📱 No apps - they couldn't store user data",
                "🎮 No games - no way to track score, health, or position",
                "🌐 No websites - couldn't remember your login or shopping cart",
                "💰 No digital banking - couldn't track your money",
            ],
        },
    };

    const data = history[concept] || history.variable;

    return (
        <div className="p-8 border-b border-border bg-yellow-50/30 dark:bg-yellow-950/10">
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center space-x-3 mb-4">
                    <Lightbulb className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
                    <h3 className="text-2xl font-semibold">Why Does This Even Exist?</h3>
                </div>

                <div className="bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 p-6 rounded-xl border-2 border-yellow-400 dark:border-yellow-700">
                    <p className="text-yellow-900 dark:text-yellow-50 font-semibold mb-2 text-lg">
                        ⏰ The Backstory:
                    </p>
                    <p className="text-yellow-800 dark:text-yellow-100 leading-relaxed">
                        {data.invention}
                    </p>
                </div>

                <div>
                    <p className="font-semibold text-lg mb-3">😫 What Early Programmers Struggled With:</p>
                    <ul className="space-y-2">
                        {data.earlyStruggle.map((struggle, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                                <span className="text-red-500 font-bold">×</span>
                                <span className="text-gray-700 dark:text-gray-300">{struggle}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-green-50 dark:bg-green-950/20 p-6 rounded-xl border border-green-300 dark:border-green-700">
                    <p className="text-green-900 dark:text-green-50 font-semibold mb-2 text-lg">
                        🎉 The Breakthrough:
                    </p>
                    <p className="text-green-800 dark:text-green-100 leading-relaxed">
                        {data.breakthrough}
                    </p>
                </div>

                <div className="bg-red-50 dark:bg-red-950/20 p-6 rounded-xl border border-red-300 dark:border-red-700">
                    <p className="text-red-900 dark:text-red-50 font-semibold mb-3 text-lg">
                        💥 What Would Break Without This:
                    </p>
                    <ul className="space-y-2">
                        {data.withoutIt.map((item, idx) => (
                            <li key={idx} className="text-red-800 dark:text-red-100 font-medium">
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-purple-50 dark:bg-purple-950/20 p-4 rounded-lg border-l-4 border-purple-500">
                    <p className="text-purple-900 dark:text-purple-100 font-semibold">
                        💡 Bottom Line: Variables aren't just syntax. They're the reason modern programming exists!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default WhyThisExists;
