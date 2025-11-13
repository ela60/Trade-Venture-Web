"use client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { z } from 'zod';
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

// Create a schema for signin validation
const signinSchema = z.object({
  email: z.string().email("Invalid email address").min(1, "Email is required"),
  password: z.string().min(1, "Password is required"),
});

// Type for form data
type SigninFormData = z.infer<typeof signinSchema>;

const SignInForm = () => {
  const [passwordShow, setPasswordShow] = useState(false);
  const router = useRouter();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
  });

  const [isPending, setIsPending] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async (data: SigninFormData) => {
    console.log("Submitting:", data);
    setIsPending(true);
    setIsError(false);
    setErrorMessage("");
    
    try {
      const result = await signIn('credentials', {
        redirect: false,
        email: data.email,
        password: data.password
      });
      console.log("Result:", result);
      
      if (result?.error) {
        setIsError(true);
        setErrorMessage(result.error);
      } else {
        // Successful login - redirect to homepage
        // window.location.href = "/home";
        router.push("/home");
      }
    } catch (error) {
      setIsError(true);
      setErrorMessage(error instanceof Error ? error.message : "Failed to sign in. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="flex w-full max-w-sm mx-auto overflow-hidden bg-white rounded-lg shadow-lg lg:max-w-4xl xl:mt-[110px] lg:mt-[90px] md:mt-[60px] mt-10">
      <div className="hidden bg-cover lg:block lg:w-1/2 signup-bg"></div>

      <form className="w-full px-6 py-8 md:px-8 lg:w-1/2" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label htmlFor="email" className="text-lg font-medium text-text">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            placeholder="Enter your email address..."
            className="placeholder-[#bbb] outline-none py-[10px] px-[20px] block w-full border border-[#E4E3E3] rounded-md mt-3"
          />
          {errors.email && (
            <span className="text-red-500 text-sm mt-1 block">{errors.email.message}</span>
          )}
        </div>

        <div className="lg:mt-10 mt-5">
          <label htmlFor="password" className="text-lg font-medium text-text">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={passwordShow ? "text" : "password"}
              {...register('password')}
              placeholder="Enter your password ..."
              className="placeholder-[#bbb] outline-none py-[10px] px-[20px] block w-full border border-[#E4E3E3] rounded-md mt-3 z-0"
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
            {errors.password && (
              <span className="text-red-500 text-sm mt-1 block">{errors.password.message}</span>
            )}
          </div>
        </div>

        <div className="flex flex-row justify-between lg:mt-10 mt-5">
          <div className="flex items-center mb-2">
            <input type="checkbox" id="rememberMe" className="mr-2" />
            <label htmlFor="rememberMe" className="text-sm text-gray-500">Remember me</label>
          </div>
          <div>
            <Link href="/forgot-password" className="text-sm text-red-500 cursor-pointer">
              Forgot Password?
            </Link>
          </div>
        </div>

        <div className="mt-5 lg:mt-10">
          <button 
            type="submit"
            disabled={isPending}
            className="w-full px-6 py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-[#17C550] rounded-lg hover:bg-[#056b27] focus:outline-none focus:ring focus:ring-gray-300 focus:ring-opacity-50"
          >
            {isPending ? "Signing in..." : "Sign In"}
          </button>
        </div>

        {isError && (
          <div className="mt-4 p-3 bg-red-100 border border-red-300 text-red-500 rounded-md">
            {errorMessage || "Failed to sign in. Please try again."}
          </div>
        )}

        <div className="mt-5 lg:mt-10">
          <p className="text-sm text-gray-500 text-center flex gap-3 justify-center">
            Don't have an account?
            <Link href="/sign-up" className="text-[#17C550]">
              Sign Up
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;