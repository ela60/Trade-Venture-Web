"use client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';

import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { signFormData, signupSchema } from "./_schema";
import { useAuthMutation } from "@/tanstack";


const SignUpForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<signFormData>({
    resolver: zodResolver(signupSchema), // Apply Zod schema validation
  });

  const { mutate, isPending, isError, error } = useAuthMutation();

  console.log("isPending", isPending)


  const onSubmit = (data: signFormData) => {
    console.log(data)
    mutate(data) // Here you would call your API to handle the signup
  };
  const [passwordShow, setPasswordShow] = useState(false);
  return (
    <div className="flex w-full max-w-sm mx-auto overflow-hidden bg-white rounded-lg shadow-lg  lg:max-w-4xl xl:mt-[110px] lg:mt-[90px] md:mt-[60px] mt-10">
      <div className="hidden bg-cover lg:block lg:w-1/2 signup-bg"></div>
       <form className="w-full px-6 py-8 md:px-8 lg:w-1/2" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label htmlFor="name" className="text-lg font-medium text-text ">
            Email
          </label>
          <input
            type="text"
            {...register('email')}

            placeholder="Enter your email address..."
            className="placeholder-[#bbb] outline-none py-[10px] px-[20px] block w-full border border-[#E4E3E3] rounded-md mt-3"
          />
          {errors.email && <span>{errors.email.message}</span>}

        </div>

        <div className="mt-5">
          <label htmlFor="name" className="text-lg font-medium text-text ">
            Password
          </label>
          <div className="relative">
            <input
              type={passwordShow ? "text" : "password"}
              {...register('password')}
              placeholder="Enter your password ..."
              className="placeholder-[#bbb] outline-none py-[10px] px-[20px] block w-full border border-[#E4E3E3] rounded-md mt-3"
            />
            <div
              className="absolute right-3 top-2 cursor-pointer"

              onClick={() => setPasswordShow(!passwordShow)}
            >
              {passwordShow ? (
                <AiOutlineEye className="text-[24px]" color="#bbb" />
              ) : (
                <AiOutlineEyeInvisible className="text-[24px]" color="#bbb" />
              )}
            </div>
            {errors.password && <span>{errors.password.message}</span>}

          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="name" className="text-lg font-medium text-text ">
            Confirm Password
          </label>
          <div className="relative">
            <input
              {...register('confirm_password')}

              type={passwordShow ? "text" : "password"}
              placeholder="Retype your password ..."
              className="placeholder-[#bbb] outline-none py-[10px] px-[20px] block w-full border border-[#E4E3E3] rounded-md mt-3"
            />
            <div
              className="absolute right-3 top-2 cursor-pointer"
              onClick={() => setPasswordShow(!passwordShow)}
            >
              {passwordShow ? (
                <AiOutlineEye className="text-[24px]" color="#bbb" />
              ) : (
                <AiOutlineEyeInvisible className="text-[24px]" color="#bbb" />
              )}
            </div>
            {errors.confirm_password && <span>{errors.confirm_password.message}</span>}

          </div>
        </div>

        <div className="mt-6">
            <button type="submit" className="w-full px-6 py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-[#17C550] rounded-lg hover:bg-[#056b27] focus:outline-none focus:ring focus:ring-gray-300 focus:ring-opacity-50">
              Sign Up
            </button>
        </div>

        <div className=" mt-4">
          <p className="text-sm text-gray-500 text-center">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-[#17C550]">
              sign in
            </Link>
          </p>
        </div>
       </form>
   
    </div>
  );
};

export default SignUpForm;
