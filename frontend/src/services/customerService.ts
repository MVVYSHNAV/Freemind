/**
 * Customer Service
 * 
 * Handles Customer DocType operations in Frappe backend.
 * Used to save student onboarding data (name, interests, language preference).
 */

import { createResource, getResource, updateResource } from '@/utils/apiClient';
import type { Customer, CreateCustomerRequest } from '@/types/frappe';
import { getCurrentUser } from './authService';

/**
 * Create a new customer record
 * 
 * @param data - Customer data from onboarding
 * @returns Created customer record
 * @throws Error if customer creation fails
 */
export async function createCustomer(data: CreateCustomerRequest): Promise<Customer> {
    try {
        const response = await createResource<Customer>('Customer', data);
        return response.data;
    } catch (error: any) {
        console.error('Failed to create customer:', error);
        throw new Error(error.message || 'Failed to save your information');
    }
}

/**
 * Get customer record for the current logged-in user
 * 
 * Searches for a customer where the owner matches the current user's email.
 * 
 * @returns Customer record or null if not found
 */
export async function getCurrentCustomer(): Promise<Customer | null> {
    try {
        const user = await getCurrentUser();
        if (!user) {
            return null;
        }

        // Search for customer owned by current user
        const response = await getResource<Customer[]>('Customer', null, {
            fields: ['*'],
            filters: [['owner', '=', user.email]],
            limit_page_length: 1,
        });

        if (response.data && response.data.length > 0) {
            return response.data[0];
        }

        return null;
    } catch (error: any) {
        console.error('Failed to get current customer:', error);
        return null;
    }
}

/**
 * Update an existing customer record
 * 
 * @param name - Customer record name (ID)
 * @param data - Partial customer data to update
 * @returns Updated customer record
 * @throws Error if update fails
 */
export async function updateCustomer(
    name: string,
    data: Partial<Customer>
): Promise<Customer> {
    try {
        const response = await updateResource<Customer>('Customer', name, data);
        return response.data;
    } catch (error: any) {
        console.error('Failed to update customer:', error);
        throw new Error(error.message || 'Failed to update your information');
    }
}

/**
 * Create or update customer record for current user
 * 
 * Checks if customer already exists for the current user.
 * If exists, updates it. If not, creates a new one.
 * 
 * @param data - Customer data from onboarding
 * @returns Customer record (created or updated)
 */
export async function createOrUpdateCustomer(
    data: CreateCustomerRequest
): Promise<Customer> {
    try {
        // Check if customer already exists
        const existingCustomer = await getCurrentCustomer();

        if (existingCustomer) {
            // Update existing customer
            return await updateCustomer(existingCustomer.name, {
                customer_name: data.customer_name,
                custom_interests: data.custom_interests,
                custom_language_preference: data.custom_language_preference,
            });
        } else {
            // Create new customer
            return await createCustomer(data);
        }
    } catch (error: any) {
        console.error('Failed to create or update customer:', error);
        throw error;
    }
}

export default {
    createCustomer,
    getCurrentCustomer,
    updateCustomer,
    createOrUpdateCustomer,
};
