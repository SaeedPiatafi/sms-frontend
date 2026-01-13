'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Menu, User, ChevronDown, LogOut, Settings, BookOpen, Bell, Calendar } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface TeacherHeaderProps {
  onMenuClick?: () => void;
  userName?: string;
  userRole?: string;
  activeMenuItem?: string;
}

const TeacherHeader: React.FC<TeacherHeaderProps> = ({
  onMenuClick,
  userName = 'Dr. Sarah Johnson',
  userRole = 'Mathematics Department',
  activeMenuItem = 'dashboard'
}) => {
  const router = useRouter();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    console.log('Teacher logging out...');
    router.push('/login');
  };

  const handleNavigation = (path: string) => {
    setIsUserMenuOpen(false);
    router.push(path);
  };

  const getPageTitle = () => {
    const titles: Record<string, string> = {
      'dashboard': 'Teacher Dashboard',
      'timetable': 'Teaching Schedule',
      'subject': 'Subjects Management',
      'class': 'My Classes',
      'assignments': 'Assignments Management',
      'exams': 'Exams Management',
      'test': 'Tests & Quizzes',
      'leave': 'Leave Applications',
      'chat': 'Messages',
      'notification': 'Notifications',
      'complain': 'Complaints & Feedback',
      'profile': 'Teacher Profile',
      'settings': 'Settings',
      'reports': 'Reports & Analytics',
      'performance': 'Student Performance',
      'analytics': 'Class Analytics'
    };
    return titles[activeMenuItem] || 'Teacher Dashboard';
  };

  return (
    <header className="bg-white shadow-sm border-b border-[#E5E7EB] fixed top-0 left-0 right-0 z-40 h-16">
      <div className="h-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-full">
          
          {/* Left Section: Mobile Menu Button and Logo */}
          <div className="flex items-center">
            {/* Mobile Menu Button */}
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-md text-[#6B7280] hover:text-[#1F2937] hover:bg-[#F9FAFB] mr-3"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
            
            {/* Logo and Page Title */}
            <div className="flex items-center">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#2563EB] text-white mr-3">
                <BookOpen size={24} />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-[#1F2937]">Teacher Portal</h1>
                <p className="hidden sm:block text-xs text-[#6B7280]">
                  {getPageTitle()}
                </p>
              </div>
            </div>
          </div>

          {/* Right Section: Quick Actions and User Profile */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            

            {/* User Profile with Dropdown */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-2 sm:space-x-3 p-2 rounded-lg hover:bg-[#F9FAFB] transition-colors"
                aria-label="Teacher menu"
              >
                {/* Avatar */}
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#2563EB] rounded-full flex items-center justify-center text-white font-semibold text-sm sm:text-base">
                  {userName.charAt(0)}
                </div>
                
                {/* User Info - Hidden on mobile, shows on medium+ */}
                <div className="hidden md:block text-left">
                  <p className="font-medium text-[#1F2937] text-sm truncate max-w-[120px] lg:max-w-[150px]">
                    {userName}
                  </p>
                  <p className="text-xs text-[#6B7280] truncate max-w-[120px] lg:max-w-[150px]">
                    {userRole}
                  </p>
                </div>
                
                {/* Chevron - Hidden on mobile, shows on medium+ */}
                <ChevronDown 
                  size={18} 
                  className={`hidden md:block text-[#6B7280] transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* User Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-[#E5E7EB] z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="p-4 border-b border-[#E5E7EB]">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-full flex items-center justify-center text-white font-semibold">
                        {userName.charAt(0)}
                      </div>
                      <div className="ml-3">
                        <h3 className="font-semibold text-[#1F2937] text-sm">{userName}</h3>
                        <p className="text-xs text-[#6B7280]">{userRole}</p>
                        <p className="text-xs text-[#6B7280] mt-1">Teacher ID: TCH-2024-001</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="py-1">
                    <button
                      onClick={() => handleNavigation('/teacher-dashboard/profile')}
                      className="flex items-center w-full px-4 py-2.5 text-sm text-[#1F2937] hover:bg-[#F9FAFB]"
                    >
                      <User size={16} className="mr-3 text-[#6B7280]" />
                      <span>Teacher Profile</span>
                    </button>
                    <button
                      onClick={() => handleNavigation('/teacher-dashboard/settings')}
                      className="flex items-center w-full px-4 py-2.5 text-sm text-[#1F2937] hover:bg-[#F9FAFB]"
                    >
                      <Settings size={16} className="mr-3 text-[#6B7280]" />
                      <span>Account Settings</span>
                    </button>
                  </div>
                  
                  <div className="border-t border-[#E5E7EB] py-1">
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2.5 text-sm text-[#EF4444] hover:bg-red-50"
                    >
                      <LogOut size={16} className="mr-3" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TeacherHeader;