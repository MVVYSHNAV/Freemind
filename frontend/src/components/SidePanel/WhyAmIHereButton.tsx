/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { HelpCircle, X } from 'lucide-react';

const WhyAmIHereButton = ({ lessonMetadata }: any) => {
    const [isOpen, setIsOpen] = useState(false);

    // Mock data - will come from Frappe lesson metadata
    const whyData = lessonMetadata || {
        why: "Variables are the foundation of all programming. Without them, computers can't remember anything, and programs would be useless!",
        realWorld: [
            "Every app you use stores data in variables - your Instagram likes, Spotify playlists, game scores",
            "Banking apps use variables to track your balance",
            "Weather apps use variables to store temperature and forecast data",
        ],
        futureConcepts: [
            "Functions need variables to receive and return data",
            "Loops use variables to track iterations",
            "Objects and Arrays are advanced ways to organize variables",
        ],
    };

    if (!isOpen) {
        return (
            <div className="p-4 border-t border-border">
                <Button
                    variant="outline"
                    onClick={() => setIsOpen(true)}
                    className="w-full justify-start text-left"
                    size="sm"
                >
                    <HelpCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span className="text-xs">Why Am I Here?</span>
                </Button>
            </div>
        );
    }

    return (
        <div className="p-4 border-t border-border bg-blue-50 dark:bg-blue-950/20">
            <div className="flex items-start justify-between mb-3">
                <h4 className="font-semibold text-sm flex items-center">
                    <HelpCircle className="w-4 h-4 mr-2 text-primary" />
                    Why This Lesson Matters
                </h4>
                <button
                    onClick={() => setIsOpen(false)}
                    className="text-muted-foreground hover:text-foreground"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            <div className="space-y-3 text-xs">
                {/* Why it matters */}
                <div>
                    <p className="font-medium mb-1">💡 The Big Picture:</p>
                    <p className="text-muted-foreground">{whyData.why}</p>
                </div>

                {/* Real-world usage */}
                <div>
                    <p className="font-medium mb-1">🌍 Real-World Uses:</p>
                    <ul className="space-y-1 text-muted-foreground">
                        {whyData.realWorld.map((use, idx) => (
                            <li key={idx}>• {use}</li>
                        ))}
                    </ul>
                </div>

                {/* Future concepts */}
                <div>
                    <p className="font-medium mb-1">🚀 What This Unlocks:</p>
                    <ul className="space-y-1 text-muted-foreground">
                        {whyData.futureConcepts.map((concept, idx) => (
                            <li key={idx}>• {concept}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default WhyAmIHereButton;
