/**
 * Learning Store
 * 
 * Zustand store for managing application state including authentication,
 * student profile, LMS data, progress tracking, and UI state.
 */

import { create } from 'zustand';
import type { LearningStore } from '@/types';

const useLearningStore = create<LearningStore>((set) => ({
    // Authentication state
    auth: {
        isAuthenticated: false,
        user: null,
        loading: true, // Start as loading to check session
    },

    // Student profile
    student: {
        id: null,
        name: '',
        interests: [],
        language: 'javascript',
    },

    // LMS data
    lmsData: {
        courses: [],
        enrollments: [],
        currentCourse: null,
        chapters: [],
        lessons: [],
    },

    // Current lesson
    currentLesson: null,

    // Progress tracking
    progress: {
        completed: [],
        current: null,
        totalLessons: 0,
        completionPercentage: 0,
    },

    // UI state
    ui: {
        loading: false,
        error: null,
    },
    sidebarExpanded: true,
    underTheHoodEnabled: false,

    // Auth Actions
    setAuth: (authData) => set({ auth: authData }),

    setUser: (user) => set((state) => ({
        auth: { ...state.auth, user, isAuthenticated: !!user, loading: false },
    })),

    clearAuth: () => set({
        auth: { isAuthenticated: false, user: null, loading: false },
    }),

    // LMS Data Actions
    setLMSData: (data) => set((state) => ({
        lmsData: { ...state.lmsData, ...data },
    })),

    setCourses: (courses) => set((state) => ({
        lmsData: { ...state.lmsData, courses },
    })),

    setEnrollments: (enrollments) => set((state) => ({
        lmsData: { ...state.lmsData, enrollments },
    })),

    setCurrentCourse: (course) => set((state) => ({
        lmsData: { ...state.lmsData, currentCourse: course },
    })),

    setChapters: (chapters) => set((state) => ({
        lmsData: { ...state.lmsData, chapters },
    })),

    setLessons: (lessons) => set((state) => ({
        lmsData: { ...state.lmsData, lessons },
    })),

    // UI Actions
    setLoading: (loading) => set((state) => ({
        ui: { ...state.ui, loading },
    })),

    setError: (error) => set((state) => ({
        ui: { ...state.ui, error },
    })),

    clearError: () => set((state) => ({
        ui: { ...state.ui, error: null },
    })),

    // Student Actions
    setStudent: (student) => set({ student }),

    updateStudentInterests: (interests) => set((state) => ({
        student: { ...state.student, interests },
    })),

    updateStudentLanguage: (language) => set((state) => ({
        student: { ...state.student, language },
    })),

    // Lesson Actions
    setCurrentLesson: (lesson) => set({ currentLesson: lesson }),

    updateProgress: (progressData) => set({ progress: progressData }),

    markLessonComplete: (lessonId) => set((state) => ({
        progress: {
            ...state.progress,
            completed: [...state.progress.completed, lessonId],
        },
    })),

    // UI Toggle Actions
    toggleSidebar: () => set((state) => ({
        sidebarExpanded: !state.sidebarExpanded,
    })),

    toggleUnderTheHood: () => set((state) => ({
        underTheHoodEnabled: !state.underTheHoodEnabled,
    })),

    // Reset for new student
    reset: () => set({
        auth: { isAuthenticated: false, user: null, loading: false },
        student: { id: null, name: '', interests: [], language: 'javascript' },
        lmsData: { courses: [], enrollments: [], currentCourse: null, chapters: [], lessons: [] },
        currentLesson: null,
        progress: { completed: [], current: null, totalLessons: 0, completionPercentage: 0 },
        ui: { loading: false, error: null },
        sidebarExpanded: true,
        underTheHoodEnabled: false,
    }),
}));

export default useLearningStore;
