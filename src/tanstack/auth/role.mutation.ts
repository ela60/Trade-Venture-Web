"use client";
import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { roleFormData} from '@/components/userForm/_schema';
import { roleUpdate } from './role.action';
import Cookie from 'js-cookie';


// Define the error type
interface RegisterError {
  message: string;
}

export const useRoleMutation = (): UseMutationResult<
  roleFormData,unknown> => {
  return useMutation({
    mutationFn: roleUpdate,
    onSuccess: ({data}) => {
        console.log(data);
        Cookie.set('next-page', 'login', { expires: 1 });
        window.location.href = '/sign-in';
    
    },
    onError: (error: RegisterError) => {
      console.error('Role Selection failed:', error.message);
    },
  });
};