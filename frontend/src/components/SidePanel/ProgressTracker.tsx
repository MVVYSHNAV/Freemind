/* eslint-disable @typescript-eslint/no-explicit-any */
import { Progress } from '@/components/ui/progress';
import { Clock, AlertCircle } from 'lucide-react';

const ProgressTracker = () => {
    // Mock data - will be fetched from Frappe Student Progress
    const progressData = {
        completionPercentage: 28,
        lessonsCompleted: 2,
        totalLessons: 7,
        timeSpent: '45 min',
        weakConcepts: ['loops'], // Concepts to revisit
    };

    return (
        <div className="p-4 border-t border-border">
            <h3 className="text-sm font-semibold mb-3 px-2">📊 Your Progress</h3>

            <div className="space-y-4 px-2">
                {/* Overall Progress */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-muted-foreground">Course Progress</span>
                        <span className="text-xs font-semibold">{progressData.completionPercentage}%</span>
                    </div>
                    <Progress value={progressData.completionPercentage} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                        {progressData.lessonsCompleted} of {progressData.totalLessons} lessons completed
                    </p>
                </div>

                {/* Time Spent */}
                <div className="flex items-center space-x-2 text-sm">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Time spent:</span>
                    <span className="font-medium">{progressData.timeSpent}</span>
                </div>

                {/* Weak Concepts to Revisit */}
                {progressData.weakConcepts.length > 0 && (
                    <div className="bg-orange-50 dark:bg-orange-950/20 rounded-lg p-3 border border-orange-200 dark:border-orange-800">
                        <div className="flex items-start space-x-2">
                            <AlertCircle className="w-4 h-4 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                                <p className="text-xs font-medium text-orange-900 dark:text-orange-100 mb-1">
                                    Revisit These:
                                </p>
                                <ul className="text-xs text-orange-800 dark:text-orange-200 space-y-1">
                                    {progressData.weakConcepts.map((concept) => (
                                        <li key={concept} className="capitalize">
                                            • {concept}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProgressTracker;
