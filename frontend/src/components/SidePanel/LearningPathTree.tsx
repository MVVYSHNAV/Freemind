/* eslint-disable @typescript-eslint/no-explicit-any */
import { ChevronRight, ChevronDown, Check } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const LearningPathTree = ({ onLessonSelect }: any) => {
    const [expandedChapters, setExpandedChapters] = useState(['basics']);

    // Mock data - will be replaced with Frappe LMS data
    const learningPath = {
        title: 'Programming Basics',
        chapters: [
            {
                id: 'basics',
                title: 'Programming Basics',
                lessons: [
                    { id: 'what-is-programming', title: 'What is Programming?', completed: true },
                    { id: 'how-computers-think', title: 'How Computers Think', completed: true },
                    { id: 'variables', title: 'Variables', completed: false, current: true },
                    { id: 'data-types', title: 'Data Types', completed: false },
                    { id: 'conditions', title: 'Conditions', completed: false },
                    { id: 'loops', title: 'Loops', completed: false },
                    { id: 'functions', title: 'Functions', completed: false },
                ],
            },
        ],
    };

    const toggleChapter = (chapterId) => {
        setExpandedChapters((prev) =>
            prev.includes(chapterId)
                ? prev.filter((id) => id !== chapterId)
                : [...prev, chapterId]
        );
    };

    return (
        <div className="p-4">
            <h2 className="text-lg font-semibold mb-4 px-2">📚 Learning Path</h2>

            <div className="space-y-2">
                {learningPath.chapters.map((chapter) => {
                    const isExpanded = expandedChapters.includes(chapter.id);

                    return (
                        <div key={chapter.id}>
                            {/* Chapter Header */}
                            <button
                                onClick={() => toggleChapter(chapter.id)}
                                className="w-full flex items-center justify-between px-2 py-2 rounded-md hover:bg-accent transition-colors"
                            >
                                <span className="font-medium text-sm">{chapter.title}</span>
                                {isExpanded ? (
                                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                                ) : (
                                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                                )}
                            </button>

                            {/* Lessons */}
                            {isExpanded && (
                                <div className="ml-4 mt-1 space-y-1">
                                    {chapter.lessons.map((lesson) => (
                                        <button
                                            key={lesson.id}
                                            onClick={() => onLessonSelect?.(lesson.id)}
                                            className={cn(
                                                "w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-all",
                                                lesson.current
                                                    ? "bg-primary/10 border-l-2 border-primary font-medium"
                                                    : lesson.completed
                                                        ? "hover:bg-accent text-muted-foreground"
                                                        : "hover:bg-accent"
                                            )}
                                        >
                                            <div className="flex-shrink-0">
                                                {lesson.completed ? (
                                                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                                                        <Check className="w-3 h-3 text-white" />
                                                    </div>
                                                ) : lesson.current ? (
                                                    <div className="w-5 h-5 rounded-full bg-primary animate-pulse" />
                                                ) : (
                                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-600" />
                                                )}
                                            </div>
                                            <span className={lesson.current ? "font-medium" : ""}>
                                                {lesson.title}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default LearningPathTree;
