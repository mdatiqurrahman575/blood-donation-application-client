"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Droplet,
  LayoutDashboard,
  UserCircle,
  ListChecks,
  PlusCircle,
  Users,
  Home,
  LogOut,
  Menu,
} from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { toast } from "sonner";

export default function DashboardSidebar() {
  const { user, role, logoutUser } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logoutUser();
    toast.success("Logged out successfully!");
    router.push("/");
  };

  // Role-based navigation links
  const navItems = [
    { label: "Dashboard Home", href: "/dashboard", icon: LayoutDashboard },
    { label: "My Profile", href: "/dashboard/profile", icon: UserCircle },
  ];

  if (role === "donor") {
    navItems.push(
      {
        label: "My Donation Requests",
        href: "/dashboard/my-donation-requests",
        icon: ListChecks,
      },
      {
        label: "Create Donation Request",
        href: "/dashboard/create-donation-request",
        icon: PlusCircle,
      },
    );
  }

  if (role === "admin") {
    navItems.push(
      { label: "All Users", href: "/dashboard/all-users", icon: Users },
      {
        label: "All Blood Requests",
        href: "/dashboard/all-blood-donation-request",
        icon: ListChecks,
      },
    );
  }

  if (role === "volunteer") {
    navItems.push({
      label: "All Blood Requests",
      href: "/dashboard/all-blood-donation-request",
      icon: ListChecks,
    });
  }
  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-slate-950 text-slate-200 p-4">
      <div className="space-y-6">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 px-2 pt-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-600 text-white">
            <Droplet className="h-5 w-5 fill-current" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Pulse<span className="text-rose-500">Drop</span>
          </span>
        </Link>

        {/* User Info Card */}
        <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 flex items-center gap-3">
          <Avatar className="h-10 w-10 border border-rose-500/40 shrink-0">
            <AvatarImage src={user?.avatar} alt={user?.name} />
            <AvatarFallback className="bg-rose-600 text-white font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white truncate">
              {user?.name || "User"}
            </p>
            <Badge className="mt-1 bg-rose-600/20 text-rose-400 border-rose-500/30 capitalize text-[10px]">
              {role}
            </Badge>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-rose-600 text-white shadow-md shadow-rose-950/50"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Links: Public Home & Logout */}
      <div className="space-y-2 border-t border-slate-800 pt-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-400 hover:bg-slate-900 hover:text-white transition-colors"
        >
          <Home className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Trigger Bar */}
      <div className="lg:hidden flex items-center justify-between bg-slate-950 text-white px-4 py-3 border-b border-slate-800 sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600 text-white">
            <Droplet className="h-4 w-4 fill-current" />
          </div>
          <span className="text-lg font-bold">
            Pulse<span className="text-rose-500">Drop</span>
          </span>
        </Link>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-slate-800"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="p-0 w-64 border-slate-800 bg-slate-950"
          >
            <SheetTitle className="sr-only">Dashboard Navigation</SheetTitle>
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
