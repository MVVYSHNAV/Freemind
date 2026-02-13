/**
 * Component Prop Types
 * 
 * Shared prop type definitions for components
 */

// Side Panel Components
export interface SidePanelProps {
    onLessonSelect: (lessonId: string) => void;
    currentLessonMetadata: LessonMetadata;
}

export interface LessonMetadata {
    why: string;
    realWorld: string[];
    futureConcepts: string[];
}

export interface LearningPathTreeProps {
    onLessonSelect: (lessonId: string) => void;
}

export interface WhyAmIHereButtonProps {
    lessonMetadata: LessonMetadata;
}

// Lesson Content Components
export interface LessonContentProps {
    concept: string;
}

export interface ConceptSectionProps {
    concept: string;
}

export interface CodeSectionProps {
    concept: string;
}

export interface ProblemSectionProps {
    concept: string;
}

export interface InterestHookProps {
    concept: string;
}

export interface ThinkingQuestionProps {
    concept: string;
}

export interface UnderTheHoodProps {
    concept: string;
}

export interface WhyThisExistsProps {
    concept: string;
}

export interface InteractivePlaygroundProps {
    concept: string;
}

// Interest Badge
export interface InterestBadgeProps {
    interest: string;
    size?: 'sm' | 'md' | 'lg';
}
