// "use client"

// import * as React from "react"
// import { X, Grid, Users, Store, BarChart2, ShieldAlert, UserCheck, FileText, Settings as IconSettingsLucide } from 'lucide-react'
// import Link from "next/link"
// import Image from "next/image"
// import { usePathname } from "next/navigation"
// import { NavUser } from "@/components/nav-user"
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
// } from "@/components/ui/sidebar"

// const data = {
//   user: {
//     name: "shadcn",
//     email: "m@example.com",
//     avatar: "/avatars/shadcn.jpg",
//   },
//   navMain: [
//     { title: "Dashboard", url: "/dashboard", icon: Grid },
//     { title: "Customer Management", url: "/customer-management", icon: Users },
//     { title: "Merchant Management", url: "/merchant-management", icon: Store },
//     { title: "Transaction Analytics", url: "/transaction-analytics", icon: BarChart2 },
//     { title: "Fraud Detection & Audit", url: "/fraud-detection", icon: ShieldAlert },
//     { title: "Role Management", url: "/roles", icon: UserCheck },
//     { title: "Reports", url: "/reports", icon: FileText },
//     { title: "System Settings", url: "/settings", icon: IconSettingsLucide },
//   ],
// }

// export function AppSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
//   const pathname = usePathname()

//   return (
//     <>
//       {/* Sidebar */}
//       <aside
//         className={`
//           fixed top-0 left-0 z-50 h-full w-64 bg-white border-r shadow-lg transition-transform duration-300 ease-in-out
//           ${isOpen ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0 lg:static lg:z-auto
//         `}
//       >
//         <Sidebar collapsible="offcanvas">
//           <SidebarHeader className="relative">
//             <SidebarMenu>
//               <SidebarMenuItem>
//                 <SidebarMenuButton asChild className="!p-1.5">
//                   <a href="#" className="flex items-center gap-3">
//                     <Image
//                       src="/logo1.png"
//                       alt="Kasi Wasi Logo"
//                       width={40}
//                       height={40}
//                       className="!size-10"
//                     />
//                     <span
//                       style={{
//                         fontFamily: 'Poppins',
//                         fontWeight: 700,
//                         fontSize: '22px',
//                         lineHeight: '100%',
//                       }}
//                     >
//                       KASI WASI
//                     </span>
//                   </a>
//                 </SidebarMenuButton>
//               </SidebarMenuItem>
//             </SidebarMenu>

//             {/* Mobile Close Button */}
//             <button
//               className="lg:hidden absolute right-3 top-3"
//               onClick={onClose}
//               aria-label="Close sidebar"
//             >
//               <X className="w-5 h-5 text-gray-600" />
//             </button>
//           </SidebarHeader>

//           <SidebarContent>
//             <SidebarMenu>
//               {data.navMain.map((item) => {
//                 const isActive = pathname === item.url
//                 return (
//                   <SidebarMenuItem key={item.title}>
//                     <SidebarMenuButton
//                       asChild
//                       className={isActive
//                         ? "bg-[#282828] text-white"
//                         : "hover:bg-[#FAA51F] hover:text-white"}
//                     >
//                       <Link
//                         href={item.url}
//                         className="flex items-center gap-3 px-3 py-2 rounded"
//                         onClick={onClose}
//                       >
//                         <item.icon className="w-5 h-5" />
//                         <span className="text-sm font-medium">{item.title}</span>
//                       </Link>
//                     </SidebarMenuButton>
//                   </SidebarMenuItem>
//                 )
//               })}
//             </SidebarMenu>
//           </SidebarContent>

//           <SidebarFooter>
//             <NavUser user={data.user} />
//           </SidebarFooter>
//         </Sidebar>
//       </aside>
//     </>
//   )
// }


"use client"

import * as React from "react"
import { X, Grid, Users, Store, BarChart2, ShieldAlert, UserCheck, FileText, Settings as IconSettingsLucide } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    { title: "Dashboard", url: "/dashboard", icon: Grid },
    { title: "Customer Management", url: "/customer-management", icon: Users },
    { title: "Merchant Management", url: "/merchant-management", icon: Store },
    { title: "Transaction Analytics", url: "/transaction-analytics", icon: BarChart2 },
    { title: "Fraud Detection & Audit", url: "/fraud-detection", icon: ShieldAlert },
    { title: "Role Management", url: "/roles", icon: UserCheck },
    { title: "Reports", url: "/reports", icon: FileText },
    { title: "System Settings", url: "/settings", icon: IconSettingsLucide },
  ],
}

export function AppSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname()

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-full bg-white border-r shadow-lg transition-transform duration-300 ease-in-out
          sm:w-72 md:w-64
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:z-auto lg:w-64
        `}
      >
        <Sidebar collapsible="offcanvas" className="h-full">
          <SidebarHeader className="relative p-4 sm:p-5 md:p-4">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild className="!p-1.5 w-full">
                  <a href="#" className="flex items-center gap-2 sm:gap-3">
                    <Image
                      src="/logo1.png"
                      alt="Kasi Wasi Logo"
                      width={40}
                      height={40}
                      className="!size-8 sm:!size-10 flex-shrink-0"
                    />
                    <span
                      className="text-lg sm:text-xl md:text-[22px] font-bold truncate"
                      style={{
                        fontFamily: 'Poppins',
                        fontWeight: 700,
                        lineHeight: '100%',
                      }}
                    >
                      KASI WASI
                    </span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>

            {/* Mobile Close Button */}
            <button
              className="lg:hidden absolute right-3 top-3 sm:right-4 sm:top-4 p-1 hover:bg-gray-100 rounded-md transition-colors"
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
            </button>
          </SidebarHeader>

          <SidebarContent className="px-2 sm:px-3 overflow-y-auto">
            <SidebarMenu>
              {data.navMain.map((item) => {
                const isActive = pathname === item.url
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className={`
                        ${isActive
                          ? "bg-[#282828] text-white"
                          : "hover:bg-[#FAA51F] hover:text-white"}
                        transition-colors duration-200
                      `}
                    >
                      <Link
                        href={item.url}
                        className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:py-2 rounded-md w-full"
                        onClick={onClose}
                      >
                        <item.icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-medium truncate">
                          {item.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarContent>

          <SidebarFooter className="p-2 sm:p-3 md:p-4 border-t">
            <NavUser user={data.user} />
          </SidebarFooter>
        </Sidebar>
      </aside>
    </>
  )
}