"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(true); 
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="flex w-screen h-screen items-center justify-center bg-white relative overflow-hidden">
     
      <div className="absolute top-[2.8vh] left-[2.5vw] sm:top-[4vh] sm:left-[4vw]">
        <Image 
          src="/logo.png" 
          alt="Kasi Wasi Logo" 
          width={212} 
          height={42} 
          className="object-contain w-[120px] sm:w-[160px] lg:w-[212px] h-auto" 
        />
      </div>

      {/* Main container */}
      <div 
        className="flex flex-col lg:flex-row items-center justify-center 
                   w-[85%] sm:w-[75%] lg:w-[65%] xl:w-[58%] 2xl:max-w-[1100px]
                   h-auto
                   px-4 sm:px-6 lg:px-0
                   gap-5 sm:gap-6 md:gap-8 lg:gap-[6vw] xl:gap-[140px] 2xl:gap-[170px]"
      >
        {/* Left Image Section */}
        <div className="relative w-full lg:w-[42%] max-w-[160px] sm:max-w-[220px] md:max-w-[260px] lg:max-w-[300px] xl:max-w-[350px] 2xl:max-w-[400px] 
                      aspect-square flex-shrink-0">
          <Image
            src="/images/forgotPassword-image.png"
            alt="Forgot Password Illustration"
            fill
            className="object-contain"
          />
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-[58%] max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[400px] xl:max-w-[440px] 2xl:max-w-[480px] 
                      flex flex-col justify-center gap-4 sm:gap-5 lg:gap-6 xl:gap-[32px] flex-shrink-0">
          
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={handleBack}
              className="flex-shrink-0 text-[#15153D] hover:opacity-70 transition-opacity"
              aria-label="Go back"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <h1 className="text-[#15153D] font-bold text-[clamp(22px,4vw,40px)] leading-tight">
              Forgot Password
            </h1>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:gap-4 lg:gap-5 xl:gap-[22px] w-full"
          >
            {/* Email/Phone Input */}
            <div className="bg-[#CCCCCC66] rounded-[14px] lg:rounded-[18px] px-3 sm:px-4 lg:px-5 xl:px-6 py-2 sm:py-2.5 lg:py-3 xl:py-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="flex-shrink-0 opacity-60">
                <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="#666"/>
                <path d="M10 12C4.47715 12 0 14.4772 0 17.5V20H20V17.5C20 14.4772 15.5228 12 10 12Z" fill="#666"/>
              </svg>
              <input
                type="text"
                placeholder="Email or Phone number"
                className="w-full bg-transparent outline-none placeholder:text-gray-600 text-xs sm:text-sm lg:text-[15px]"
              />
            </div>

            {/* Info message */}
            <p className="text-gray-500 text-[10px] sm:text-[11px] italic -mt-1 lg:-mt-2">
              *We've sent a reset link if this account exists.*
            </p>

            {/* Error Message */}
            {error && (
              <p className="text-red-500 text-[11px] sm:text-xs -mt-1 lg:-mt-2">
                The email or phone number you entered is not registered
              </p>
            )}

            {/* Send OTP Button */}
            <button
              type="submit"
              className="w-full bg-[#15153D] text-white rounded-[14px] lg:rounded-[18px] font-semibold 
                       text-xs sm:text-sm lg:text-[15px] 
                       py-2 sm:py-2.5 lg:py-3 xl:py-[14px] 
                       hover:bg-[#27275A] transition-colors duration-200
                       active:scale-[0.98]"
            >
              Send OTP
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}