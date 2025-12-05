// "use client";

// import Image from "next/image";
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function Page() {
//   const [error, setError] = useState(false);
//   const router = useRouter();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Call backend admin login
//     setError(false);
//     const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:7001";
//     const loginUrl = `${API_BASE}/api/v1/admin/login`;
//     // Note: if you use the API gateway, set NEXT_PUBLIC_API_BASE to the gateway URL (e.g. http://localhost:8080)
//     fetch(loginUrl, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ username: formData.email, password: formData.password }),
//     })
//       .then(async (res) => {
//         if (!res.ok) {
//           const text = await res.text();
//           console.error("Login failed:", res.status, text);
//           setError(true);
//           return;
//         }
//         const data = await res.json();
//         // expected response shape: { token, time, error, message, refreshToken, adminId }
//         if (data && data.message && data.message.toLowerCase().includes("login successful")) {
//           // store admin id in session and navigate
//           if (data.adminId) sessionStorage.setItem("adminId", data.adminId);
//           router.push("/dashboard");
//         } else {
//           console.warn("Login response indicates error:", data);
//           // show backend's message if available
//           setError(true);
//           if (data && data.message) {
//             // temporarily re-use error boolean; we can show text instead later
//             // store last error message in session to show in UI if you want
//             sessionStorage.setItem("loginErrorMessage", data.message);
//           }
//         }
//       })
//       .catch((err) => {
//         console.error("Login request failed", err);
//         setError(true);
//       });
//   };

//   return (
//     <div className="flex w-screen h-screen items-center justify-center bg-white relative overflow-hidden">
//       {/* Top-left logo */}
//       <div className="absolute top-[2.8vh] left-[2.5vw] sm:top-[4vh] sm:left-[4vw]">
//         <Image
//           src="/logo.png"
//           alt="Kasi Wasi Logo"
//           width={212}
//           height={42}
//           className="object-contain w-[120px] sm:w-[160px] lg:w-[212px] h-auto"
//         />
//       </div>

//       {/* Main container */}
//       <div
//         className="flex flex-col lg:flex-row items-center justify-center 
//                   w-[85%] sm:w-[75%] lg:w-[65%] xl:w-[58%] 2xl:max-w-[1100px]
//                   h-auto
//                   px-4 sm:px-6 lg:px-0
//                   gap-5 sm:gap-6 md:gap-8 lg:gap-[6vw] xl:gap-[140px] 2xl:gap-[170px]"
//     >
//         {/* Left Image Section */}
//         <div className="relative w-full lg:w-[42%] max-w-[160px] sm:max-w-[220px] md:max-w-[260px] lg:max-w-[300px] xl:max-w-[350px] 2xl:max-w-[400px] aspect-square flex-shrink-0">
//           <Image
//             src="/images/login-image.png"
//             alt="Login Illustration"
//             fill
//             className="object-contain"
//           />
//         </div>

//         {/* Right Section */}
//         <div className="w-full lg:w-[58%] max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[400px] xl:max-w-[440px] 2xl:max-w-[480px] 
//                       flex flex-col justify-center gap-4 sm:gap-5 lg:gap-6 xl:gap-[32px] flex-shrink-0">
//           {/* Heading */}
//           <div className="text-center">
//             <h1 className="text-[#15153D] font-bold text-[clamp(18px,3vw,32px)] leading-tight">
//               Welcome back to
//             </h1>
//             <h2 className="text-[#15153D] font-bold text-[clamp(24px,4.5vw,48px)] leading-tight mt-2 sm:mt-3">
//               KASI WASI
//             </h2>
//           </div>

//           {/* Form */}
//           <form
//             onSubmit={handleSubmit}
//             className="flex flex-col gap-3 sm:gap-4 lg:gap-5 xl:gap-[22px] w-full"
//           >
//             {/* Username Input */}
//             <div className="bg-[#CCCCCC66] rounded-[20px] px-5 sm:px-6 lg:px-[30px] py-3 sm:py-4 lg:py-[20px] flex items-center gap-3">
//               <svg
//                 width="20"
//                 height="20"
//                 viewBox="0 0 20 20"
//                 fill="none"
//                 className="flex-shrink-0 opacity-60"
//               >
//                 <path
//                   d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z"
//                   fill="#666"
//                 />
//                 <path
//                   d="M10 12C4.47715 12 0 14.4772 0 17.5V20H20V17.5C20 14.4772 15.5228 12 10 12Z"
//                   fill="#666"
//                 />
//               </svg>
//               <input
//                 type="text"
//                 name="email"
//                 placeholder="User name or Email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="w-full bg-transparent outline-none placeholder:text-gray-600 text-sm sm:text-base lg:text-lg"
//               />
//             </div>

//             {/* Password Input */}
//             <div className="bg-[#CCCCCC66] rounded-[20px] px-5 sm:px-6 lg:px-[30px] py-3 sm:py-4 lg:py-[20px] flex items-center gap-3">
//               <svg
//                 width="20"
//                 height="20"
//                 viewBox="0 0 20 20"
//                 fill="none"
//                 className="flex-shrink-0 opacity-60"
//               >
//                 <path
//                   d="M15 7H14V5C14 2.24 11.76 0 9 0C6.24 0 4 2.24 4 5V7H3C1.9 7 1 7.9 1 9V18C1 19.1 1.9 20 3 20H15C16.1 20 17 19.1 17 18V9C17 7.9 16.1 7 15 7ZM9 15C7.9 15 7 14.1 7 13C7 11.9 7.9 11 9 11C10.1 11 11 11.9 11 13C11 14.1 10.1 15 9 15ZM12 7H6V5C6 3.34 7.34 2 9 2C10.66 2 12 3.34 12 5V7Z"
//                   fill="#666"
//                 />
//               </svg>
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className="w-full bg-transparent outline-none placeholder:text-gray-600 text-sm sm:text-base lg:text-lg"
//               />
//             </div>

//             {/* Error Message */}
//             {error && (
//               <p className="text-red-500 text-[11px] sm:text-xs -mt-1 lg:-mt-2">
//                 User name or password incorrect
//               </p>
//             )}

//             {/* Options */}
//             <div className="flex justify-between items-center text-[11px] sm:text-xs flex-wrap gap-2">
//               <label className="flex items-center gap-1.5 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   className="accent-[#15153D] w-3.5 h-3.5"
//                 />
//                 <span>Keep me login</span>
//               </label>
//               <a href="/forgot-password" className="text-[#15153D] hover:underline">
//                 Forgot password?
//               </a>
//             </div>

//             {/* Sign In Button */}
//             <button
//               type="submit"
//               className="w-full bg-[#15153D] text-white rounded-[14px] lg:rounded-[18px] font-semibold 
//                        text-xs sm:text-sm lg:text-[15px] 
//                        py-2 sm:py-2.5 lg:py-3 xl:py-[14px] 
//                        hover:bg-[#27275A] transition-colors duration-200
//                        active:scale-[0.98]"
//             >
//               Sign In
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const [error, setError] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:7001";
    const loginUrl = `${API_BASE}/api/v1/admin/login`;
    // Note: if you use the API gateway, set NEXT_PUBLIC_API_BASE to the gateway URL (e.g. http://localhost:8080)
    fetch(loginUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: formData.email, password: formData.password }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text();
          console.error("Login failed:", res.status, text);
          setError(true);
          return;
        }
        const data = await res.json();
        // expected response shape: { token, time, error, message, refreshToken, adminId }
        if (data && data.message && data.message.toLowerCase().includes("login successful")) {
          // store token and admin id in session and navigate
          if (data.token) {
            sessionStorage.setItem("authToken", data.token);
          } else {
            console.warn('Login returned no token');
          }
          if (data.adminId) sessionStorage.setItem("adminId", data.adminId);
          router.push("/dashboard");
        } else {
          console.warn("Login response indicates error:", data);
          // show backend's message if available
          setError(true);
          if (data && data.message) {
            // temporarily re-use error boolean; we can show text instead later
            // store last error message in session to show in UI if you want
            sessionStorage.setItem("loginErrorMessage", data.message);
          }
        }
      })
      .catch((err) => {
        console.error("Login request failed", err);
        setError(true);
      });
  };

  return (
    <div className="flex w-screen h-screen items-center justify-center bg-white relative overflow-hidden">
      {/* Top-left logo */}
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
        <div className="relative w-full lg:w-[42%] max-w-[160px] sm:max-w-[220px] md:max-w-[260px] lg:max-w-[300px] xl:max-w-[350px] 2xl:max-w-[400px] aspect-square flex-shrink-0">
          <Image
            src="/images/login-image.png"
            alt="Login Illustration"
            fill
            className="object-contain"
          />
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-[58%] max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[400px] xl:max-w-[440px] 2xl:max-w-[480px] 
                      flex flex-col justify-center gap-4 sm:gap-5 lg:gap-6 xl:gap-[32px] flex-shrink-0">
          {/* Heading */}
          <div className="text-center">
            <h1 className="text-[#15153D] font-bold text-[clamp(18px,3vw,32px)] leading-tight">
              Welcome back to
            </h1>
            <h2 className="text-[#15153D] font-bold text-[clamp(24px,4.5vw,48px)] leading-tight mt-2 sm:mt-3">
              KASI WASI
            </h2>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:gap-4 lg:gap-5 xl:gap-[22px] w-full"
          >
            {/* Username Input */}
            <div className="bg-[#CCCCCC66] rounded-[20px] px-5 sm:px-6 lg:px-[30px] py-3 sm:py-4 lg:py-[20px] flex items-center gap-3">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="flex-shrink-0 opacity-60"
              >
                <path
                  d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z"
                  fill="#666"
                />
                <path
                  d="M10 12C4.47715 12 0 14.4772 0 17.5V20H20V17.5C20 14.4772 15.5228 12 10 12Z"
                  fill="#666"
                />
              </svg>
              <input
                type="text"
                name="email"
                placeholder="User name or Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent outline-none placeholder:text-gray-600 text-sm sm:text-base lg:text-lg"
              />
            </div>

            {/* Password Input */}
            <div className="bg-[#CCCCCC66] rounded-[20px] px-5 sm:px-6 lg:px-[30px] py-3 sm:py-4 lg:py-[20px] flex items-center gap-3">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="flex-shrink-0 opacity-60"
              >
                <path
                  d="M15 7H14V5C14 2.24 11.76 0 9 0C6.24 0 4 2.24 4 5V7H3C1.9 7 1 7.9 1 9V18C1 19.1 1.9 20 3 20H15C16.1 20 17 19.1 17 18V9C17 7.9 16.1 7 15 7ZM9 15C7.9 15 7 14.1 7 13C7 11.9 7.9 11 9 11C10.1 11 11 11.9 11 13C11 14.1 10.1 15 9 15ZM12 7H6V5C6 3.34 7.34 2 9 2C10.66 2 12 3.34 12 5V7Z"
                  fill="#666"
                />
              </svg>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-transparent outline-none placeholder:text-gray-600 text-sm sm:text-base lg:text-lg"
              />
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-red-500 text-[11px] sm:text-xs -mt-1 lg:-mt-2">
                User name or password incorrect
              </p>
            )}

            {/* Options */}
            <div className="flex justify-between items-center text-[11px] sm:text-xs flex-wrap gap-2">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-[#15153D] w-3.5 h-3.5"
                />
                <span>Keep me login</span>
              </label>
              <a href="/forgot-password" className="text-[#15153D] hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full bg-[#15153D] text-white rounded-[14px] lg:rounded-[18px] font-semibold 
                       text-xs sm:text-sm lg:text-[15px] 
                       py-2 sm:py-2.5 lg:py-3 xl:py-[14px] 
                       hover:bg-[#27275A] transition-colors duration-200
                       active:scale-[0.98]"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};