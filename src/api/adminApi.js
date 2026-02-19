import axiosInstance from './axiosInstance';

// Fetches system-wide statistics for the Admin Dashboard
export const getStats = () => axiosInstance.get('/admin/stats'); 

// Retrieves all registered hospital profiles and donor profiles
export const getAllHospitals = () => axiosInstance.get('/admin/hospitals'); 
export const getAllDonors = () => axiosInstance.get('/admin/donors'); 

/**
 * Hospital Verification Actions
 * These endpoints interact with the hospital_profiles table
 */

// Grants a hospital 'Verified' status, allowing them to broadcast requests
export const verifyHospital = (data) => axiosInstance.patch('/admin/verify-hospital', data);

// Revokes 'Verified' status, moving the hospital back to 'Pending Review'
export const unverifyHospital = (data) => axiosInstance.patch('/admin/unverify-hospital', data);