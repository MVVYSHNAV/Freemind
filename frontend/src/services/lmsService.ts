/**
 * LMS Service
 * 
 * Handles all LMS-related API calls using standard Frappe REST API.
 * Fetches courses, chapters, lessons, progress, and enrollments.
 * 
 * @module services/lmsService
 */

import { getResource, createResource, call } from '@/utils/apiClient';
import type {
    LMSCourse,
    CourseChapter,
    CourseLesson,
    LMSEnrollment,
    CourseActivity,
    UserProgress,
    CourseStructure
} from '@/types';

/**
 * Get all published courses
 * 
 * @returns List of published courses
 */
export async function getCourses(): Promise<LMSCourse[]> {
    try {
        const response = await getResource<LMSCourse[]>('LMS Course', null, {
            fields: ['*'],
            filters: [['published', '=', 1]],
        });

        return response.data || [];
    } catch (error) {
        console.error('Error fetching courses:', error);
        throw error;
    }
}

/**
 * Get course details by name
 * 
 * @param courseName - Course name/ID
 * @returns Course details
 */
export async function getCourseDetails(courseName: string): Promise<LMSCourse> {
    try {
        const response = await getResource<LMSCourse>('LMS Course', courseName);
        return response.data!;
    } catch (error) {
        console.error('Error fetching course details:', error);
        throw error;
    }
}

/**
 * Get chapters for a course
 * 
 * @param courseName - Course name/ID
 * @returns List of chapters
 */
export async function getChapters(courseName: string): Promise<CourseChapter[]> {
    try {
        const response = await getResource<CourseChapter[]>('Course Chapter', null, {
            fields: ['*'],
            filters: [['course', '=', courseName]],
            order_by: 'idx asc',
        });

        return response.data || [];
    } catch (error) {
        console.error('Error fetching chapters:', error);
        throw error;
    }
}

/**
 * Get lessons for a chapter
 * 
 * @param chapterName - Chapter name/ID
 * @returns List of lessons
 */
export async function getLessons(chapterName: string): Promise<CourseLesson[]> {
    try {
        const response = await getResource<CourseLesson[]>('Course Lesson', null, {
            fields: ['*'],
            filters: [['chapter', '=', chapterName]],
            order_by: 'idx asc',
        });

        return response.data || [];
    } catch (error) {
        console.error('Error fetching lessons:', error);
        throw error;
    }
}

/**
 * Get lesson details by name
 * 
 * @param lessonName - Lesson name/ID
 * @returns Lesson details
 */
export async function getLessonDetails(lessonName: string): Promise<CourseLesson> {
    try {
        const response = await getResource<CourseLesson>('Course Lesson', lessonName);
        return response.data!;
    } catch (error) {
        console.error('Error fetching lesson details:', error);
        throw error;
    }
}

/**
 * Get user's enrollments
 * 
 * @param username - User's username
 * @returns List of enrollments
 */
export async function getUserEnrollments(username: string): Promise<LMSEnrollment[]> {
    try {
        const response = await getResource<LMSEnrollment[]>('LMS Enrollment', null, {
            fields: ['*'],
            filters: [['member', '=', username]],
        });

        return response.data || [];
    } catch (error) {
        console.error('Error fetching enrollments:', error);
        throw error;
    }
}

/**
 * Enroll user in a course
 * 
 * @param username - User's username
 * @param courseName - Course name/ID
 * @returns Created enrollment
 */
export async function enrollInCourse(
    username: string,
    courseName: string
): Promise<LMSEnrollment> {
    try {
        const response = await createResource<LMSEnrollment>('LMS Enrollment', {
            member: username,
            course: courseName,
        });

        return response.data!;
    } catch (error) {
        console.error('Error enrolling in course:', error);
        throw error;
    }
}

/**
 * Get user's progress for a course
 * 
 * @param username - User's username
 * @param courseName - Course name/ID
 * @returns Progress data
 */
export async function getUserProgress(
    username: string,
    courseName: string
): Promise<UserProgress> {
    try {
        const response = await getResource<CourseActivity[]>('Course Activity', null, {
            fields: ['*'],
            filters: [
                ['user', '=', username],
                ['course', '=', courseName],
            ],
        });

        const activities = response.data || [];

        // Calculate progress from activities
        const completedLessons = activities.filter(a => a.is_complete).length;
        const totalLessons = activities.length;
        const completionPercentage = totalLessons > 0
            ? Math.round((completedLessons / totalLessons) * 100)
            : 0;

        return {
            activities,
            completedLessons,
            totalLessons,
            completionPercentage,
        };
    } catch (error) {
        console.error('Error fetching user progress:', error);
        // Return empty progress if error
        return {
            activities: [],
            completedLessons: 0,
            totalLessons: 0,
            completionPercentage: 0,
        };
    }
}

/**
 * Mark a lesson as complete
 * 
 * @param lessonName - Lesson name/ID
 * @param courseName - Course name/ID
 * @returns Updated activity
 */
export async function markLessonComplete(
    lessonName: string,
    courseName: string
): Promise<any> {
    try {
        // Use Frappe LMS's built-in method for marking lessons complete
        const response = await call('lms.lms.doctype.course_lesson.course_lesson.save_progress', {
            lesson: lessonName,
            course: courseName,
            status: 'Complete',
        });

        return response.message;
    } catch (error) {
        console.error('Error marking lesson complete:', error);
        throw error;
    }
}

/**
 * Get course structure (course with chapters and lessons)
 * 
 * @param courseName - Course name/ID
 * @returns Complete course structure
 */
export async function getCourseStructure(courseName: string): Promise<CourseStructure> {
    try {
        const course = await getCourseDetails(courseName);
        const chapters = await getChapters(courseName);

        // Fetch lessons for each chapter
        const chaptersWithLessons = await Promise.all(
            chapters.map(async (chapter) => {
                const lessons = await getLessons(chapter.name);
                return {
                    ...chapter,
                    lessons,
                };
            })
        );

        return {
            ...course,
            chapters: chaptersWithLessons,
        };
    } catch (error) {
        console.error('Error fetching course structure:', error);
        throw error;
    }
}

export default {
    getCourses,
    getCourseDetails,
    getChapters,
    getLessons,
    getLessonDetails,
    getUserEnrollments,
    enrollInCourse,
    getUserProgress,
    markLessonComplete,
    getCourseStructure,
};
