"use client";
import { signFormData } from "@/components/userForm/_schema";



async function registerUser(data:signFormData) {
    const response = await fetch('/server/auth/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: data.email,
        password: data.password,

      }),
    });
  
    if (!response.ok) {
      throw new Error('Failed to register user');
    }
  
    return response.json(); // You can return the response data, if needed
  }
  

export {
    registerUser
}