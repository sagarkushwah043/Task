"use client";

import { usePathname } from "next/navigation";
import DashboardLayout from "./layouts/Dashboard";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  
  // Check if the current route is an auth route
  if (pathname.includes('/login') || 
      pathname.includes('/signup') || 
      pathname.includes('/(auth)')) {
    return <>{children}</>;
  }
  
  // For non-auth routes, wrap with DashboardLayout
  return (
    <DashboardLayout>{children}</DashboardLayout>
  );
}