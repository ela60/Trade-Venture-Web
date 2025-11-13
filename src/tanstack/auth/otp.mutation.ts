"use client";
import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { otpFormData} from '@/components/userForm/_schema';
import { verifyOtp } from './otp.action';
import Cookie from 'js-cookie';


// Define the error type
interface RegisterError {
  message: string;
}

export const useOtpMutation = (): UseMutationResult<
  otpFormData,unknown> => {
  return useMutation({
    mutationFn: verifyOtp,
    onSuccess: ({data}) => {
        console.log(data);
        Cookie.set('next-page', 'role-selection', { expires: 1 });
        
        window.location.href = '/role-verification';
    
    },
    onError: (error: RegisterError) => {
      console.error('Verify OTP failed:', error.message);
    },
  });
};