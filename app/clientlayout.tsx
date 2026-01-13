// app/ClientLayout.tsx
'use client';

import { usePathname } from "next/navigation";
import Header from "./components/header";
import Footer from "./components/footer";

interface ClientLayoutProps {
  children: React.ReactNode;
}

// Function to check if current path is a dashboard route
function isDashboardRoute(pathname: string): boolean {
  return (
    pathname.startsWith("/student-dashboard") ||
    pathname.startsWith("/user-dashboard") ||
    pathname.startsWith("/teacher-dashboard") ||
    pathname.startsWith("/admin-dashboard") ||
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/")
  );
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const pathname = usePathname();
  const showHeaderFooter = !isDashboardRoute(pathname || "");

  return (
    <>
      {showHeaderFooter && <Header />}
      {children}
      {showHeaderFooter && <Footer />}
    </>
  );
}