"use client";
import Link from "next/link";
import OtpField from "../ui/input/OtpField";
import * as z from 'zod';
import { OtpSchema } from "./_schema";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOtpMutation } from "@/tanstack/auth/otp.mutation";
import { Loader } from "lucide-react";

interface VerifyFormProps {
  show?: boolean;
  requestBody: any;
}

const VerifyForm: React.FC<VerifyFormProps> = ({ show = true, requestBody }) => {
  const { 
    control, 
    handleSubmit, 
    watch,
    formState: { errors } 
  } = useForm<z.infer<typeof OtpSchema>>({
    resolver: zodResolver(OtpSchema),
    defaultValues: {
      otp: ""
    }
  });

  const { mutate, isPending, isError, error } = useOtpMutation();

  // Watch the OTP input to determine button state
  const otpValue = watch('otp');

  // Form submission handler
  const onSubmit = (data: z.infer<typeof OtpSchema>) => {
    requestBody.otp = parseInt(data.otp);
    mutate(requestBody)
  };

  return (
    <div className="flex w-full max-w-sm mx-auto overflow-hidden bg-white rounded-lg shadow-lg lg:max-w-4xl">
      <div className="hidden bg-cover lg:block lg:w-1/2 signup-bg"></div>
      
      <div className="w-full px-6 py-8 md:py-16 md:px-8 lg:w-1/2">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <Controller
              name="otp"
              control={control}
              render={({ field }) => (
                <div>
                  <OtpField
                    field={field}
                  />
                  
                  {errors.otp && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.otp.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>

          <div className="mt-5 lg:mt-10">
            <button 
              type="submit"
              disabled={otpValue.length < 4}
              className={`
                w-full px-6 py-3 text-sm font-medium tracking-wide 
                text-white capitalize transition-colors duration-300 
                transform rounded-lg focus:outline-none focus:ring 
                focus:ring-gray-300 focus:ring-opacity-50
                ${otpValue.length < 4 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-[#17C550] hover:bg-green-600'}
              `}
            >
              {isPending ? (
                <div className="flex items-center justify-center">
                  <Loader className="animate-spin -ml-1 mr-2 h-4 w-4" />
                  <span>Verifying...</span>
                </div>
              ) : (
                'Continue'
              )}
            </button>
          </div>
        </form>

        {show && (
          <div className="mt-5 lg:mt-10">
            <p className="text-sm text-gray-500 text-center flex gap-3 justify-center">
              Already a member?
              <Link href="/sign-in" className="text-[#17C550]">
                Sign In
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};


export default VerifyForm;
