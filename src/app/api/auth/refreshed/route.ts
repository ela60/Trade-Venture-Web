// pages/api/hello.ts
import { baseURl } from '@/config';
import axios from 'axios';
import { cookies } from 'next/dist/client/components/headers';
import { NextResponse,NextRequest } from 'next/server';



export  async function POST(req:NextRequest) {

    try {
        console.log("i am in ")
 
      const refresh =  cookies().get("refresh");
      // console.log(refresh)
      // Perform authentication logic here with phone_number and password
      // For simplicity, let's just check if both fields are present
      

      if (refresh&&refresh?.value) {
        console.log("i am in  if ")
        
        console.log(refresh)
        // Authentication successful
        const response:any = await axios.post(baseURl+"users/jwt/refresh/",{
            refresh:refresh.value
        },{
            withCredentials: true,       
            headers:{
                Cookie: `refresh=${refresh.value}`
            }
        })
        // console.log(response)

        const cookieHeader = response.headers['set-cookie']; 
 
        return NextResponse.json({ message: 'Authentication successful!',data:response.data }, { headers: { 'Set-Cookie': cookieHeader } });
      } else {
        // Authentication failed
        return NextResponse.json({ message: 'Authentication failed. Please provide valid credentials.' });
      }
    } catch (error) {
      console.error('Error processing request:', error);
      return NextResponse.json({ message: 'Internal Server Error' });
    }
 
}