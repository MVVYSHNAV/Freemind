/**
 * Application Types
 * 
 * Type definitions for application state and components
 */

// Student Profile
export interface StudentProfile {
    id: string | null;
    name: string;
    interests: string[];
    language: 'javascript' | 'python';
}

// Lesson
export interface Lesson {
    id: string;
    title: string;
    concept?: string;
}

// Progress
export interface Progress {
    completed: string[];
    current: string | null;
    totalLessons: number;
    completionPercentage: number;
}

// Auth State
export interface AuthState {
    isAuthenticated: boolean;
    user: import('./frappe').FrappeUser | null;
    loading: boolean;
}

// LMS Data State
export interface LMSDataState {
    courses: import('./frappe').LMSCourse[];
    enrollments: import('./frappe').LMSEnrollment[];
    currentCourse: import('./frappe').LMSCourse | null;
    chapters: import('./frappe').CourseChapter[];
    lessons: import('./frappe').CourseLesson[];
}

// UI State
export interface UIState {
    loading: boolean;
    error: string | null;
}

// Learning Store State
export interface LearningStoreState {
    auth: AuthState;
    student: StudentProfile;
    lmsData: LMSDataState;
    currentLesson: Lesson | null;
    progress: Progress;
    ui: UIState;
    sidebarExpanded: boolean;
    underTheHoodEnabled: boolean;
}

// Learning Store Actions
export interface LearningStoreActions {
    // Auth actions
    setAuth: (authData: AuthState) => void;
    setUser: (user: import('./frappe').FrappeUser | null) => void;
    clearAuth: () => void;

    // LMS data actions
    setLMSData: (data: Partial<LMSDataState>) => void;
    setCourses: (courses: import('./frappe').LMSCourse[]) => void;
    setEnrollments: (enrollments: import('./frappe').LMSEnrollment[]) => void;
    setCurrentCourse: (course: import('./frappe').LMSCourse | null) => void;
    setChapters: (chapters: import('./frappe').CourseChapter[]) => void;
    setLessons: (lessons: import('./frappe').CourseLesson[]) => void;

    // UI actions
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    clearError: () => void;

    // Student actions
    setStudent: (student: StudentProfile) => void;
    updateStudentInterests: (interests: string[]) => void;
    updateStudentLanguage: (language: 'javascript' | 'python') => void;

    // Lesson actions
    setCurrentLesson: (lesson: Lesson | null) => void;
    updateProgress: (progressData: Progress) => void;
    markLessonComplete: (lessonId: string) => void;

    // UI toggle actions
    toggleSidebar: () => void;
    toggleUnderTheHood: () => void;

    // Reset
    reset: () => void;
}

// Complete store type
export type LearningStore = LearningStoreState & LearningStoreActions;

// Interest
export interface Interest {
    id: string;
    name: string;
    emoji: string;
    description: string;
}

// Language
export interface Language {
    id: 'javascript' | 'python';
    name: string;
    icon: string;
}
