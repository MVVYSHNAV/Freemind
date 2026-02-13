/* eslint-disable @typescript-eslint/no-explicit-any */
import useLearningStore from '@/store/useLearningStore';
import { getAdaptedExample, getInterestEmoji } from '@/utils/interestAdapter';

const InterestHook = ({ concept }: any) => {
    const { student } = useLearningStore();
    const interest = student.interests?.[0] || 'gaming';

    // Mock hooks for different concepts
    const hooks = {
        variable: {
            gaming: "🎮 When you pick up coins in a game, how does the game remember your score?",
            music: "🎵 When you adjust the volume slider, how does the music know how loud to play?",
            drawing: "🎨 When you choose a bigger brush, how does the app remember which size you want?",
            acting: "🎭 When you're rehearsing a play, how do you remember which scene you're on?",
            sports: "⚽ When your team scores a goal, how does the scoreboard remember the new score?",
        },
    };

    const emoji = getInterestEmoji(interest);
    const hookText = hooks[concept]?.[interest] || hooks[concept]?.['gaming'];

    return (
        <div className="p-8 bg-gradient-to-br from-primary/5 via-purple-50/50 to-blue-50/50 dark:from-primary/10 dark:via-purple-900/20 dark:to-blue-900/20 border-b border-border">
            <div className="max-w-4xl mx-auto">
                <div className="text-center space-y-4">
                    <div className="text-6xl mb-4 animate-bounce">{emoji}</div>
                    <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                        {hookText}
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Let's figure this out together...
                    </p>
                </div>
            </div>
        </div>
    );
};

export default InterestHook;
