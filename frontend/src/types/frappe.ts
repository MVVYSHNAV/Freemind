/**
 * Frappe API Types
 * 
 * Type definitions for Frappe REST API responses and requests
 */

// Base Frappe Response
export interface FrappeResponse<T = any> {
    message?: T;
    data?: T;
    _server_messages?: string;
    exc?: string;
}

// Error Response
export interface FrappeError {
    message: string;
    status: number;
    type: 'UNAUTHORIZED' | 'FORBIDDEN' | 'NOT_FOUND' | 'SERVER_ERROR' | 'UNKNOWN';
    details?: any;
}

// User Types
export interface FrappeUser {
    username: string;
    full_name?: string;
    email?: string;
    user_image?: string;
    roles?: Array<{ role: string }>;
}

// Customer DocType
export interface Customer {
    name: string;
    customer_name: string;
    customer_type?: 'Individual' | 'Company';
    customer_group?: string;
    territory?: string;
    custom_interests?: string;
    custom_language_preference?: string;
    owner?: string;
    creation?: string;
    modified?: string;
}

// Request payload for creating a customer
export interface CreateCustomerRequest {
    customer_name: string;
    customer_type: 'Individual';
    custom_interests: string;
    custom_language_preference: string;
}

// LMS Course
export interface LMSCourse {
    name: string;
    title: string;
    short_introduction?: string;
    description?: string;
    image?: string;
    published?: number;
    upcoming?: number;
    instructor?: string;
    creation?: string;
    modified?: string;
}

// Course Chapter
export interface CourseChapter {
    name: string;
    title: string;
    description?: string;
    course?: string;
    idx?: number;
    lessons?: CourseLesson[];
}

// Course Lesson
export interface CourseLesson {
    name: string;
    title: string;
    body?: string;
    chapter?: string;
    include_in_preview?: number;
    idx?: number;
}

// LMS Enrollment
export interface LMSEnrollment {
    name: string;
    member: string;
    course: string;
    creation?: string;
    modified?: string;
}

// Course Activity (Progress)
export interface CourseActivity {
    name: string;
    user: string;
    course: string;
    lesson?: string;
    is_complete?: number;
    creation?: string;
    modified?: string;
}

// Progress Data
export interface UserProgress {
    activities: CourseActivity[];
    completedLessons: number;
    totalLessons: number;
    completionPercentage: number;
}

// Course Structure (with nested data)
export interface CourseStructure extends LMSCourse {
    chapters: CourseChapter[];
}

// API Request Options
export interface ApiRequestOptions extends RequestInit {
    headers?: Record<string, string>;
}

// Resource Query Params
export interface ResourceQueryParams {
    fields?: string | string[];
    filters?: string | Array<[string, string, any]>;
    limit_page_length?: number;
    limit_start?: number;
    order_by?: string;
}
