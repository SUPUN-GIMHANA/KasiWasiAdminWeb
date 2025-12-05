"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add reset logic here
  };

  return (
    <div className="flex w-screen h-screen items-center justify-center bg-white relative overflow-hidden">
      {/* Logo */}
      <div className="absolute top-[2.8vh] left-[2.5vw] sm:top-[4vh] sm:left-[4vw]">
        <Image
          src="/logo.png"
          alt="Kasi Wasi Logo"
          width={212}
          height={42}
          className="object-contain w-[120px] sm:w-[160px] lg:w-[212px] h-auto"
        />
      </div>

      {/* Main Content */}
      <div
        className="flex flex-col lg:flex-row items-center justify-center 
                   w-[85%] sm:w-[75%] lg:w-[65%] xl:w-[58%] 2xl:max-w-[1100px]
                   h-auto
                   px-4 sm:px-6 lg:px-0
                   gap-5 sm:gap-6 md:gap-8 lg:gap-[6vw] xl:gap-[140px] 2xl:gap-[170px]"
      >
        {/* Left Illustration */}
        <div
          className="relative w-full lg:w-[42%] max-w-[160px] sm:max-w-[220px] md:max-w-[260px] 
                     lg:max-w-[300px] xl:max-w-[350px] 2xl:max-w-[400px] 
                     aspect-square flex-shrink-0"
        >
          <Image
            src="/images/Reset-password.png"
            alt="Reset Password Illustration"
            fill
            className="object-contain"
          />
        </div>

        {/* Right Section */}
        <div
          className="w-full lg:w-[58%] max-w-[280px] sm:max-w-[340px] md:max-w-[380px] 
                     lg:max-w-[400px] xl:max-w-[440px] 2xl:max-w-[480px]
                     flex flex-col justify-center gap-4 sm:gap-5 lg:gap-6 xl:gap-[32px]"
        >
          {/* Header with Back Button */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={handleBack}
              className="flex-shrink-0 text-[#15153D] hover:opacity-70 transition-opacity"
              aria-label="Go back"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 18L9 12L15 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <h1 className="text-[#15153D] font-bold text-[clamp(22px,4vw,40px)] leading-tight">
              Reset Password
            </h1>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:gap-4 lg:gap-5 xl:gap-[22px] w-full"
          >
            {/* New Password Field */}
            <div
              className="bg-[#CCCCCC66] rounded-[14px] lg:rounded-[18px] 
                         px-3 sm:px-4 lg:px-5 xl:px-6 
                         py-2 sm:py-2.5 lg:py-3 xl:py-[14px] 
                         flex items-center gap-2"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="flex-shrink-0 opacity-60"
              >
                <path
                  d="M17 10H7V8a5 5 0 0 1 10 0v2Z"
                  stroke="#666"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="5"
                  y="10"
                  width="14"
                  height="10"
                  rx="2"
                  stroke="#666"
                  strokeWidth="1.8"
                />
              </svg>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="New password"
                className="w-full bg-transparent outline-none placeholder:text-gray-600 text-xs sm:text-sm lg:text-[15px]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="opacity-60 hover:opacity-100 transition"
              >
                {showPassword ? (
                  // Eye open
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#666"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                ) : (
                  // Eye closed
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#666"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a20.78 20.78 0 0 1 5.1-5.88" />
                    <path d="M1 1l22 22" />
                  </svg>
                )}
              </button>
            </div>

            {/* Confirm Password Field */}
            <div
              className="bg-[#CCCCCC66] rounded-[14px] lg:rounded-[18px] 
                         px-3 sm:px-4 lg:px-5 xl:px-6 
                         py-2 sm:py-2.5 lg:py-3 xl:py-[14px] 
                         flex items-center gap-2"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="flex-shrink-0 opacity-60"
              >
                <path
                  d="M17 10H7V8a5 5 0 0 1 10 0v2Z"
                  stroke="#666"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="5"
                  y="10"
                  width="14"
                  height="10"
                  rx="2"
                  stroke="#666"
                  strokeWidth="1.8"
                />
              </svg>

              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm new password"
                className="w-full bg-transparent outline-none placeholder:text-gray-600 text-xs sm:text-sm lg:text-[15px]"
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="opacity-60 hover:opacity-100 transition"
              >
                {showConfirm ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#666"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#666"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a20.78 20.78 0 0 1 5.1-5.88" />
                    <path d="M1 1l22 22" />
                  </svg>
                )}
              </button>
            </div>

            {/* Validation Info */}
            <div className="flex flex-col gap-[6px] text-gray-600 text-[11px] sm:text-xs">
              <div className="flex items-center gap-2">
                <span>✔</span>
                <p>Must be at least 8 characters</p>
              </div>
              <div className="flex items-center gap-2">
                <span>✔</span>
                <p>Both passwords need to be the same</p>
              </div>
            </div>

            {/* Log In Button */}
            <button
              type="submit"
              className="w-full bg-[#15153D] text-white rounded-[14px] lg:rounded-[18px] font-semibold 
                       text-xs sm:text-sm lg:text-[15px] 
                       py-2 sm:py-2.5 lg:py-3 xl:py-[14px] 
                       hover:bg-[#27275A] transition-colors duration-200
                       active:scale-[0.98]"
            >
              Log In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
