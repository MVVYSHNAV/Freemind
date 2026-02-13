/**
 * Authentication Service
 * 
 * Handles user authentication using Frappe's standard auth endpoints.
 * Uses session-based authentication with cookies.
 * 
 * @module services/authService
 */

import { call } from '@/utils/apiClient';
import type { FrappeUser } from '@/types';

/**
 * Login user with username and password
 * 
 * @param username - User's username or email
 * @param password - User's password
 * @returns User data
 * @throws {FrappeError} If login fails
 */
export async function login(username: string, password: string): Promise<FrappeUser> {
    try {
        await call('login', {
            usr: username,
            pwd: password,
        });

        // After successful login, get user details
        const user = await getCurrentUser();

        if (!user) {
            throw new Error('Failed to get user details after login');
        }

        return user;
    } catch (error: any) {
        // Enhance error message for login failures
        if (error.status === 401) {
            throw new Error('Invalid username or password');
        }
        throw error;
    }
}

/**
 * Logout current user
 * 
 * @returns Promise that resolves when logout is complete
 */
export async function logout(): Promise<void> {
    try {
        await call('logout');
    } catch (error) {
        // Even if logout fails, we should clear local state
        console.error('Logout error:', error);
    }
}

/**
 * Get currently logged-in user
 * 
 * @returns User object or null if not logged in
 */
export async function getCurrentUser(): Promise<FrappeUser | null> {
    try {
        const response = await call<string>('frappe.auth.get_logged_user');
        const username = response.message;

        // If user is Guest, they're not logged in
        if (!username || username === 'Guest') {
            return null;
        }

        // Get full user details
        const userDetails = await getUserDetails(username);

        return {
            username,
            ...userDetails,
        };
    } catch (error: any) {
        // If we get a 401, user is not authenticated
        if (error.status === 401) {
            return null;
        }
        throw error;
    }
}

/**
 * Get user details from User doctype
 * 
 * @param username - Username
 * @returns User details
 */
async function getUserDetails(username: string): Promise<Partial<FrappeUser>> {
    try {
        const response = await call<any>('frappe.client.get', {
            doctype: 'User',
            name: username,
        });

        const userData = response.message;

        return {
            full_name: userData.full_name || username,
            email: userData.email,
            user_image: userData.user_image,
            roles: userData.roles || [],
        };
    } catch (error) {
        // If we can't get user details, return minimal info
        console.error('Error fetching user details:', error);
        return {
            full_name: username,
            email: username,
        };
    }
}

/**
 * Check if user is authenticated
 * 
 * @returns True if authenticated
 */
export async function isAuthenticated(): Promise<boolean> {
    const user = await getCurrentUser();
    return user !== null;
}

/**
 * Check if user has a specific role
 * 
 * @param role - Role name to check
 * @returns True if user has role
 */
export async function hasRole(role: string): Promise<boolean> {
    try {
        const response = await call<boolean>('frappe.core.doctype.user.user.has_role', {
            role,
        });
        return response.message === true;
    } catch (error) {
        console.error('Error checking role:', error);
        return false;
    }
}

export default {
    login,
    logout,
    getCurrentUser,
    isAuthenticated,
    hasRole,
};
