// 'use client';

// import ThemeToggle from './ThemeToggle';
// import React, { useState } from 'react';
// import Link from 'next/link';
// import { usePathname, useRouter } from 'next/navigation';
// import { Droplet, Menu, X, LayoutDashboard, LogOut, HeartHandshake } from 'lucide-react';
// import { useAuth } from '@/providers/AuthProvider';
// import { Button } from '@/components/ui/button';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import { toast } from 'sonner';

// export default function Navbar() {
//   const { user, sessionUser, loading, logoutUser } = useAuth();
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const pathname = usePathname();
//   const router = useRouter();

//   const isLoggedIn = Boolean(sessionUser || user);

//   const handleLogout = async () => {
//     await logoutUser();
//     toast.success('Logged out successfully!');
//     router.push('/');
//   };

//   const navLinkClass = (path) =>
//     `text-sm font-medium transition-colors hover:text-rose-600 ${
//       pathname === path ? 'text-rose-600 font-semibold' : 'text-slate-700'
//     }`;

//   return (
//     <header className="sticky top-0 z-50 w-full border-b border-rose-100 bg-white/90 backdrop-blur-md dark:bg-slate-950/90 dark:border-slate-800">
//       <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
//         {/* Brand Logo */}
//         <Link href="/" className="flex items-center gap-2.5 group">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-600 text-white shadow-md shadow-rose-200 transition-transform group-hover:scale-105">
//             <Droplet className="h-6 w-6 fill-current" />
//           </div>
//           <span className="text-xl font-bold tracking-tight text-slate-900">
//             Pulse<span className="text-rose-600">Drop</span>
//           </span>
//         </Link>

//         {/* Desktop Navigation Links */}
//         <nav className="hidden md:flex items-center gap-8">
//           <Link href="/" className={navLinkClass('/')} dark:text-slate-200>
//             Home
//           </Link>
//           <Link href="/donation-requests" className={navLinkClass('/donation-requests')} dark:text-slate-200>
//             Donation Requests
//           </Link>
//           {isLoggedIn && (
//             <Link href="/funding" className={navLinkClass('/funding')} dark:text-slate-200>
//               Funding
//             </Link>
//           )}
//         </nav>

//         {/* Desktop Right Side: Login or User Avatar Dropdown */}
//         <div className="hidden md:flex items-center gap-4">
//           {loading ? (
//             <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-100" />
//           ) : isLoggedIn ? (
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <button className="flex items-center gap-2.5 rounded-full border border-rose-100 bg-rose-50/50 p-1 pr-3 transition hover:bg-rose-100/60 focus:outline-none">
//                   <Avatar className="h-8 w-8 border border-rose-200">
//                     <AvatarImage src={user?.avatar || sessionUser?.image} alt={user?.name || 'User'} />
//                     <AvatarFallback className="bg-rose-600 text-xs font-bold text-white">
//                       {user?.name?.charAt(0)?.toUpperCase() || 'U'}
//                     </AvatarFallback>
//                   </Avatar>
//                   <span className="text-sm font-medium text-slate-800 max-w-[120px] truncate">
//                     {user?.name || sessionUser?.name || 'Account'}
//                   </span>
//                 </button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end" className="w-56">
//                 <DropdownMenuLabel>
//                   <div className="flex flex-col space-y-1">
//                     <p className="text-sm font-medium leading-none">{user?.name || sessionUser?.name}</p>
//                     <p className="text-xs leading-none text-muted-foreground">{user?.email || sessionUser?.email}</p>
//                   </div>
//                 </DropdownMenuLabel>
//                 <DropdownMenuSeparator />
//                 <DropdownMenuItem asChild className="cursor-pointer">
//                   <Link href="/dashboard" className="flex items-center gap-2">
//                     <LayoutDashboard className="h-4 w-4 text-rose-600" />
//                     <span>Dashboard</span>
//                   </Link>
//                 </DropdownMenuItem>
//                 <DropdownMenuItem asChild className="cursor-pointer">
//                   <Link href="/funding" className="flex items-center gap-2">
//                     <HeartHandshake className="h-4 w-4 text-rose-600" />
//                     <span>Give Funding</span>
//                   </Link>
//                 </DropdownMenuItem>
//                 <DropdownMenuSeparator />
//                 <DropdownMenuItem
//                   onClick={handleLogout}
//                   className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
//                 >
//                   <LogOut className="mr-2 h-4 w-4" />
//                   <span>Logout</span>
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           ) : (
//             <Button asChild className="bg-rose-600 hover:bg-rose-700 text-white shadow-sm">
//               <Link href="/login">Login</Link>
//             </Button>
//           )}
//         </div>

//         {/* Mobile Hamburger Button */}
//         <button
//           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           className="md:hidden rounded-lg p-2 text-slate-700 hover:bg-slate-100"
//           aria-label="Toggle Menu"
//         >
//           {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//         </button>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {mobileMenuOpen && (
//         <div className="md:hidden border-t border-rose-100 bg-white px-4 py-4 space-y-3 shadow-lg">
//           <Link
//             href="/"
//             onClick={() => setMobileMenuOpen(false)}
//             className="block py-2 text-sm font-medium text-slate-700 hover:text-rose-600"
//           >
//             Home
//           </Link>
//           <Link
//             href="/donation-requests"
//             onClick={() => setMobileMenuOpen(false)}
//             className="block py-2 text-sm font-medium text-slate-700 hover:text-rose-600"
//           >
//             Donation Requests
//           </Link>
//           {isLoggedIn && (
//             <>
//               <Link
//                 href="/funding"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block py-2 text-sm font-medium text-slate-700 hover:text-rose-600"
//               >
//                 Funding
//               </Link>
//               <Link
//                 href="/dashboard"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block py-2 text-sm font-semibold text-rose-600"
//               >
//                 Dashboard
//               </Link>
//               <Button
//                 onClick={() => {
//                   setMobileMenuOpen(false);
//                   handleLogout();
//                 }}
//                 variant="destructive"
//                 className="w-full mt-2"
//               >
//                 Logout
//               </Button>
//             </>
//           )}
//           {!isLoggedIn && !loading && (
//             <Button asChild className="w-full bg-rose-600 hover:bg-rose-700 text-white">
//               <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
//                 Login
//               </Link>
//             </Button>
//           )}
//         </div>
//       )}
//     </header>
//   );
// }

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Droplet,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  HeartHandshake,
} from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { user, sessionUser, loading, logoutUser } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isLoggedIn = Boolean(sessionUser || user);

  const handleLogout = async () => {
    await logoutUser();
    toast.success("Logged out successfully!");
    router.push("/");
  };

  const navLinkClass = (path) =>
    `text-sm font-medium transition-colors hover:text-rose-600 ${
      pathname === path
        ? "text-rose-600 font-semibold"
        : "text-slate-700 dark:text-slate-200"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rose-100 bg-white/90 backdrop-blur-md dark:bg-slate-950/90 dark:border-slate-800">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-600 text-white shadow-md shadow-rose-200 dark:shadow-none transition-transform group-hover:scale-105">
            <Droplet className="h-6 w-6 fill-current" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Pulse<span className="text-rose-600">Drop</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link
            href="/donation-requests"
            className={navLinkClass("/donation-requests")}
          >
            Donation Requests
          </Link>
          {isLoggedIn && (
            <Link href="/funding" className={navLinkClass("/funding")}>
              Funding
            </Link>
          )}
        </nav>

        {/* Desktop Right Side: ThemeToggle + Login or User Avatar Dropdown */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />

          {loading ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
          ) : isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2.5 rounded-full border border-rose-100 dark:border-slate-800 bg-rose-50/50 dark:bg-slate-900 p-1 pr-3 transition hover:bg-rose-100/60 dark:hover:bg-slate-800 focus:outline-none">
                  <Avatar className="h-8 w-8 border border-rose-200">
                    <AvatarImage
                      src={user?.avatar || sessionUser?.image}
                      alt={user?.name || "User"}
                    />
                    <AvatarFallback className="bg-rose-600 text-xs font-bold text-white">
                      {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200 max-w-[120px] truncate">
                    {user?.name || sessionUser?.name || "Account"}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.name || sessionUser?.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email || sessionUser?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/dashboard" className="flex items-center gap-2">
                    <LayoutDashboard className="h-4 w-4 text-rose-600" />
                    <span>Dashboard</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/funding" className="flex items-center gap-2">
                    <HeartHandshake className="h-4 w-4 text-rose-600" />
                    <span>Give Funding</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              asChild
              className="bg-rose-600 hover:bg-rose-700 text-white shadow-sm"
            >
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
        {/* Mobile Theme Toggle & Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-rose-100 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-3 shadow-lg">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-rose-600"
          >
            Home
          </Link>
          <Link
            href="/donation-requests"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-rose-600"
          >
            Donation Requests
          </Link>
          {isLoggedIn && (
            <>
              <Link
                href="/funding"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-rose-600"
              >
                Funding
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-semibold text-rose-600"
              >
                Dashboard
              </Link>
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                variant="destructive"
                className="w-full mt-2"
              >
                Logout
              </Button>
            </>
          )}
          {!isLoggedIn && !loading && (
            <Button
              asChild
              className="w-full bg-rose-600 hover:bg-rose-700 text-white"
            >
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
            </Button>
          )}
        </div>
      )}
    </header>
  );
}
