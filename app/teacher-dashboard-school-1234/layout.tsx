'use client';

import { useState, useEffect } from 'react';
import TeacherSidebar from './components/te-sidebar';
import TeacherHeader from './components/te-header';

export default function TeacherDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeMenuItem, setActiveMenuItem] = useState('dashboard');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Close mobile sidebar when clicking on backdrop
  const handleCloseMobileSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  // Close mobile sidebar on escape key
  useEffect(() => {
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileSidebarOpen) {
        setIsMobileSidebarOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => document.removeEventListener('keydown', handleEscKey);
  }, [isMobileSidebarOpen]);

  return (
    <div className="min-h-screen bg-[#F9FAFB]" suppressHydrationWarning>
      {/* Teacher Header - Fixed at top */}
      <TeacherHeader 
        onMenuClick={() => setIsMobileSidebarOpen(true)}
        activeMenuItem={activeMenuItem}
      />

      <div className="flex pt-16" suppressHydrationWarning> {/* Added pt-16 to account for fixed header height */}
        
        {/* Sidebar for Desktop - Fixed position below header */}
        <div 
          className="hidden lg:block fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 z-30 bg-white"
          suppressHydrationWarning
        >
          <TeacherSidebar 
            activeItem={activeMenuItem}
            onItemClick={setActiveMenuItem}
            onClose={handleCloseMobileSidebar}
          />
        </div>

        {/* Mobile Sidebar Overlay */}
        {isMobileSidebarOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              onClick={handleCloseMobileSidebar}
              suppressHydrationWarning
            />
            <div 
              className="fixed left-0 top-0 z-50 h-screen w-64 lg:hidden"
              suppressHydrationWarning
            >
              <TeacherSidebar 
                activeItem={activeMenuItem}
                onItemClick={(itemId) => {
                  setActiveMenuItem(itemId);
                  handleCloseMobileSidebar();
                }}
                onClose={handleCloseMobileSidebar}
              />
            </div>
          </>
        )}

        {/* Main Content - Adjusted for sidebar and header */}
        <main className="flex-1 lg:ml-64 min-h-[calc(100vh-4rem)]" suppressHydrationWarning>
          <div className="p-4 lg:p-6 h-full" suppressHydrationWarning>
            {children}
            
            {/* Footer */}
            <footer className="mt-8 pt-6 border-t border-[#E5E7EB] text-center text-sm text-[#6B7280]">
              <p>Teacher Portal • Academic Year 2024-25</p>
              <p className="mt-1">
                Need help? Contact{' '}
                <a 
                  href="mailto:teacher.support@ibaschool.edu" 
                  className="text-[#2563EB] hover:text-[#1D4ED8] hover:underline"
                >
                  teacher support
                </a>
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}