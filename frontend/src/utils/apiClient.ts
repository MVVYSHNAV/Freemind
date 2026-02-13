/**
 * Frappe API Client
 * 
 * Core API client for communicating with Frappe backend.
 * Handles CSRF tokens, session cookies, and standardized error handling.
 * 
 * @module utils/apiClient
 */

import type {
    FrappeResponse,
    FrappeError,
    ApiRequestOptions,
    ResourceQueryParams
} from '@/types';

const API_BASE_URL = import.meta.env.VITE_FRAPPE_BACKEND_URL || window.location.origin;

/**
 * Get CSRF token from cookie
 * Frappe stores CSRF token in a cookie named 'csrf_token'
 */
function getCSRFToken(): string | null {
    const cookies = document.cookie.split(';');
    for (const cookie of cookies) {
        const [name, value] = cookie.trim().split('=');
        if (name === 'csrf_token') {
            return decodeURIComponent(value);
        }
    }

    // Fallback: check if token is in window object (set by Frappe in some contexts)
    if ((window as any).csrf_token) {
        return (window as any).csrf_token;
    }

    return null;
}

/**
 * Make API request to Frappe
 * 
 * @param endpoint - API endpoint (e.g., '/api/resource/LMS Course')
 * @param options - Fetch options
 * @returns Response data
 * @throws {FrappeError} If request fails
 */
async function apiRequest<T = any>(
    endpoint: string,
    options: ApiRequestOptions = {}
): Promise<FrappeResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;

    // Default headers
    const headers: Record<string, string> = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        ...options.headers,
    };

    // Add CSRF token for non-GET requests
    if (options.method && options.method !== 'GET') {
        const csrfToken = getCSRFToken();
        if (csrfToken) {
            headers['X-Frappe-CSRF-Token'] = csrfToken;
        }
    }

    // Make request with credentials to include cookies
    const response = await fetch(url, {
        ...options,
        headers,
        credentials: 'include', // Important: include cookies for session management
    });

    // Handle errors
    if (!response.ok) {
        const error = await handleErrorResponse(response);
        throw error;
    }

    // Parse JSON response
    const data: FrappeResponse<T> = await response.json();
    return data;
}

/**
 * Handle error responses from Frappe
 * 
 * @param response - Fetch response object
 * @returns Formatted error object
 */
async function handleErrorResponse(response: Response): Promise<FrappeError> {
    let errorMessage = 'An error occurred';
    let errorDetails: any = null;

    try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData._server_messages || errorMessage;
        errorDetails = errorData;
    } catch (e) {
        // If response is not JSON, use status text
        errorMessage = response.statusText || errorMessage;
    }

    const error: FrappeError = {
        message: errorMessage,
        status: response.status,
        type: 'UNKNOWN',
        details: errorDetails,
    };

    // Add specific error types for easier handling
    switch (response.status) {
        case 401:
            error.type = 'UNAUTHORIZED';
            error.message = 'Please log in to continue';
            break;
        case 403:
            error.type = 'FORBIDDEN';
            error.message = 'You do not have permission to access this resource';
            break;
        case 404:
            error.type = 'NOT_FOUND';
            error.message = 'Resource not found';
            break;
        case 500:
            error.type = 'SERVER_ERROR';
            error.message = 'Server error. Please try again later';
            break;
    }

    return error;
}

/**
 * Serialize query parameters for Frappe API
 */
function serializeParams(params: ResourceQueryParams): Record<string, string> {
    const serialized: Record<string, string> = {};

    if (params.fields) {
        serialized.fields = typeof params.fields === 'string'
            ? params.fields
            : JSON.stringify(params.fields);
    }

    if (params.filters) {
        serialized.filters = typeof params.filters === 'string'
            ? params.filters
            : JSON.stringify(params.filters);
    }

    if (params.limit_page_length) {
        serialized.limit_page_length = String(params.limit_page_length);
    }

    if (params.limit_start) {
        serialized.limit_start = String(params.limit_start);
    }

    if (params.order_by) {
        serialized.order_by = params.order_by;
    }

    return serialized;
}

/**
 * GET request
 */
export async function get<T = any>(
    endpoint: string,
    params: ResourceQueryParams = {}
): Promise<FrappeResponse<T>> {
    // Build query string from params
    const serializedParams = serializeParams(params);
    const queryString = new URLSearchParams(serializedParams).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;

    return apiRequest<T>(url, {
        method: 'GET',
    });
}

/**
 * POST request
 */
export async function post<T = any>(
    endpoint: string,
    data: any = {}
): Promise<FrappeResponse<T>> {
    return apiRequest<T>(endpoint, {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

/**
 * PUT request
 */
export async function put<T = any>(
    endpoint: string,
    data: any = {}
): Promise<FrappeResponse<T>> {
    return apiRequest<T>(endpoint, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

/**
 * DELETE request
 */
export async function del<T = any>(
    endpoint: string
): Promise<FrappeResponse<T>> {
    return apiRequest<T>(endpoint, {
        method: 'DELETE',
    });
}

/**
 * Call a whitelisted Frappe method
 * 
 * @param method - Dotted path to method (e.g., 'frappe.auth.get_logged_user')
 * @param args - Method arguments
 * @returns Method response
 */
export async function call<T = any>(
    method: string,
    args: Record<string, any> = {}
): Promise<FrappeResponse<T>> {
    return post<T>('/api/method/' + method, args);
}

/**
 * Get a resource from Frappe
 * 
 * @param doctype - DocType name (e.g., 'LMS Course')
 * @param name - Document name (optional)
 * @param params - Additional query parameters
 * @returns Resource data
 */
export async function getResource<T = any>(
    doctype: string,
    name: string | null = null,
    params: ResourceQueryParams = {}
): Promise<FrappeResponse<T>> {
    const endpoint = name
        ? `/api/resource/${doctype}/${name}`
        : `/api/resource/${doctype}`;

    return get<T>(endpoint, params);
}

/**
 * Create a resource in Frappe
 * 
 * @param doctype - DocType name
 * @param data - Document data
 * @returns Created resource
 */
export async function createResource<T = any>(
    doctype: string,
    data: Record<string, any>
): Promise<FrappeResponse<T>> {
    return post<T>(`/api/resource/${doctype}`, data);
}

/**
 * Update a resource in Frappe
 * 
 * @param doctype - DocType name
 * @param name - Document name
 * @param data - Updated data
 * @returns Updated resource
 */
export async function updateResource<T = any>(
    doctype: string,
    name: string,
    data: Record<string, any>
): Promise<FrappeResponse<T>> {
    return put<T>(`/api/resource/${doctype}/${name}`, data);
}

/**
 * Delete a resource in Frappe
 * 
 * @param doctype - DocType name
 * @param name - Document name
 * @returns Deletion response
 */
export async function deleteResource<T = any>(
    doctype: string,
    name: string
): Promise<FrappeResponse<T>> {
    return del<T>(`/api/resource/${doctype}/${name}`);
}

export default {
    get,
    post,
    put,
    del,
    call,
    getResource,
    createResource,
    updateResource,
    deleteResource,
};
