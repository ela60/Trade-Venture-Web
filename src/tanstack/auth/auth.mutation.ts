"use client";
import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { registerUser } from './auth.action';
import Cookie from 'js-cookie';
import { signFormData } from '@/components/userForm/_schema';
import toast from 'react-hot-toast';


// Define the error type
interface RegisterError {
  message: string;
}

export const useAuthMutation = (): UseMutationResult<
  signFormData,unknown> => {
  return useMutation({
    mutationFn: registerUser,
    onSuccess: ({data}) => {
      Cookie.set('next-page', 'email-verification', { expires: 1 });
      Cookie.set('signup-email',data.email, { expires: 1 });
      window.location.href = '/email-verification';
    },
    onError: (error: RegisterError) => {
       toast.error(error.message);
    },
  });
};