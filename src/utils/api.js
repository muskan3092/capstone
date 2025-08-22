import axios from 'axios';

const BASE_URL = 'https://your-backend-api.com';

export const sendOTP = async (mobile) => axios.post(`${BASE_URL}/send-otp`, { mobile });
export const verifyOTP = async (otp) => axios.post(`${BASE_URL}/verify-otp`, { otp });
export const registerUser = async (data) => axios.post(`${BASE_URL}/signup`, data);
export const loginUser = async (data) => axios.post(`${BASE_URL}/login`, data);
export const loginAdmin = async (data) => axios.post(`${BASE_URL}/admin-login`, data);