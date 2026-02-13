/* eslint-disable @typescript-eslint/no-explicit-any */
import { Badge } from '@/components/ui/badge';
import { getInterestEmoji } from '@/utils/interestAdapter';
import useLearningStore from '@/store/useLearningStore';
import { Code } from 'lucide-react';

const InterestBadge = () => {
    const { student } = useLearningStore();

    const primaryInterest = student.interests?.[0] || 'gaming';
    const language = student.language || 'javascript';

    const interestEmoji = getInterestEmoji(primaryInterest);

    const languageDisplay = {
        javascript: '🟨 JavaScript',
        python: '🐍 Python',
    };

    return (
        <div className="p-4 border-t border-border">
            <div className="space-y-2 px-2">
                <div>
                    <p className="text-xs text-muted-foreground mb-2">Learning with:</p>
                    <Badge variant="secondary" className="text-sm py-2 px-3">
                        <span className="mr-2">{interestEmoji}</span>
                        <span className="capitalize">{primaryInterest}</span>
                    </Badge>
                </div>

                <div>
                    <p className="text-xs text-muted-foreground mb-2">Language:</p>
                    <Badge variant="secondary" className="text-sm py-2 px-3">
                        <Code className="w-3 h-3 mr-2" />
                        <span>{languageDisplay[language]}</span>
                    </Badge>
                </div>
            </div>
        </div>
    );
};

export default InterestBadge;
