"use client";
import { roleFormData } from "@/components/userForm/_schema";



async function roleUpdate(data:roleFormData) {
    const response = await fetch('/server/auth/role/update', {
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
    roleUpdate
}