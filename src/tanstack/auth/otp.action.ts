"use client";
import { otpFormData } from "@/components/userForm/_schema";



async function verifyOtp(data:otpFormData) {
    const response = await fetch('/server/auth/verify-otp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
  
    if (!response.ok) {
      throw new Error('Failed to verify OTP');
    }
  
    return response.json();
  }
  

export {
    verifyOtp
}