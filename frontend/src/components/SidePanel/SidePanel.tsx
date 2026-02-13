/* eslint-disable @typescript-eslint/no-explicit-any */
import LearningPathTree from './LearningPathTree';
import ProgressTracker from './ProgressTracker';
import InterestBadge from './InterestBadge';
import WhyAmIHereButton from './WhyAmIHereButton';

const SidePanel = ({ onLessonSelect, currentLessonMetadata }: any) => {
    return (
        <div className="h-full flex flex-col">
            <div className="flex-shrink-0 p-4 border-b border-border">
                <h1 className="text-xl font-bold">FreeMind</h1>
                <p className="text-xs text-muted-foreground">Think First, Code Second</p>
            </div>

            <div className="flex-1 overflow-y-auto">
                <LearningPathTree onLessonSelect={onLessonSelect} />
                <ProgressTracker />
                <InterestBadge />
                <WhyAmIHereButton lessonMetadata={currentLessonMetadata} />
            </div>
        </div>
    );
};

export default SidePanel;
