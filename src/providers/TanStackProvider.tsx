"use client";
import { QueryClientProvider,QueryClient } from '@tanstack/react-query';
import { SessionProvider } from "next-auth/react"


// import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import React from 'react';
import { Toaster } from 'react-hot-toast';


const queryClient =  new QueryClient()

const TanStackProvider = ({
    children
}:{
    children:React.ReactNode
}) => {
  return (
    <SessionProvider>

    <QueryClientProvider client={queryClient}>
        {children}
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
      <Toaster></Toaster>
        
    </QueryClientProvider>
    </SessionProvider>
  )
}

export default TanStackProvider