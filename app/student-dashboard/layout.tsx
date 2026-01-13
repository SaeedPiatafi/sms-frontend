// app/student-dashboard/layout.tsx
'use client';

import { useState } from 'react';
import StudentSidebar from './components/st-sidebar';
import StudentHeader from './components/st-header';

export default function StudentDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Student Header */}
      <StudentHeader onMenuClick={() => setIsMobileSidebarOpen(true)} />

      <div className="flex relative">
        {/* Sidebar for Desktop - Fixed position */}
        <aside className="hidden lg:block fixed left-0 top-0 h-screen z-30">
          <StudentSidebar />
        </aside>

        {/* Mobile Sidebar Overlay */}
        {isMobileSidebarOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              onClick={() => setIsMobileSidebarOpen(false)}
            />
            <aside className="fixed left-0 top-0 z-50 h-screen w-64 lg:hidden">
              <StudentSidebar onClose={() => setIsMobileSidebarOpen(false)} />
            </aside>
          </>
        )}

        {/* Main Content - Adjusted margin for fixed sidebar */}
        <main className="flex-1 p-4 lg:ml-64 lg:p-6 w-full">
          {/* <div className="rounded-2xl bg-white p-4 lg:p-6 shadow-sm border border-[#E5E7EB]"> */}
            {children}
          {/* </div> */}

          {/* Footer */}
          <footer className="mt-6 text-center text-sm text-[#6B7280]">
            <p>IBA Student Portal • Academic Year 2024-25</p>
            <p className="mt-1">
              Need help? Contact{' '}
              <a href="mailto:student.support@ibaschool.edu" className="text-[#2563EB] hover:text-[#1D4ED8]">
                student support
              </a>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}