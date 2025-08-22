import * as yup from 'yup';

export const signUpSchema = yup.object().shape({
  mobile: yup.string().matches(/^\d{10}$/, 'Enter valid 10-digit mobile number').required(),
  email: yup.string().email('Enter valid email').required(),
  name: yup.string().min(2, 'Name too short').required(),
});

export const otpSchema = yup.object().shape({
  otp: yup.string().matches(/^\d{6}$/, 'Enter 6-digit OTP').required(),
});

export const loginSchema = yup.object().shape({
  email: yup.string().email().required(),
  password: yup.string().min(8).required(),
});