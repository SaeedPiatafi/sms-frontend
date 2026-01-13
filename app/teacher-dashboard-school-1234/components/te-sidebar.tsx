// components/TeacherSidebar.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Calendar,
  ClipboardCheck,
  FileBarChart,
  MessageCircle,
  BookOpen,
  FileText,
  Users2,
  ClipboardList,
  FileCheck,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  School,
  LogOut,
  FilePlus,
  FileStack,
  BarChart,
  Users,
  UserCheck,
  UserPen,
  ClipboardPen,
  Award,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface TeacherSidebarProps {
  onClose?: () => void;
}

export default function TeacherSidebar({ onClose }: TeacherSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [testExpanded, setTestExpanded] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Auto-expand test menu when on any test page
    if (pathname?.startsWith('/teacher-dashboard-school-1234/test')) {
      setTestExpanded(true);
    } else {
      setTestExpanded(false);
    }
  }, [pathname]);

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard size={20} />,
      href: '/teacher-dashboard-school-1234',
      group: 'dashboard'
    },
    {
      id: 'timetable',
      label: 'Timetable',
      icon: <Calendar size={20} />,
      href: '/teacher-dashboard-school-1234/timetable',
      group: 'teaching'
    },
    {
      id: 'attendance',
      label: 'Attendance',
      icon: <ClipboardCheck size={20} />,
      href: '/teacher-dashboard-school-1234/attendance',
      group: 'attendance'
    },
    {
      id: 'student-attendance',
      label: 'Student Attendance',
      icon: <Users size={20} />,
      href: '/teacher-dashboard-school-1234/student-attendance',
      group: 'attendance'
    },
  ];

  const testItems = [
    {
      id: 'newtest',
      label: 'New Test',
      icon: <FilePlus size={20} />,
      href: '/teacher-dashboard-school-1234/test/create',
    },
    {
      id: 'alltest',
      label: 'All Tests',
      icon: <FileStack size={20} />,
      href: '/teacher-dashboard-school-1234/test',
    },
    {
      id: 'check',
      label: 'Check',
      icon: <FileCheck size={20} />,
      href: '/teacher-dashboard-school-1234/test/check',
    }
  ];

  const profileItem = {
    id: 'profile',
    label: 'Profile',
    icon: <User size={20} />,
    href: '/teacher-dashboard-school-1234/profile',
  };

  // Check if a path is active
  const isActive = (href: string) => {
    if (href === '/teacher-dashboard-school-1234') {
      return pathname === '/teacher-dashboard-school-1234';
    }
    
    // For non-dashboard routes, check if pathname starts with the href
    return pathname?.startsWith(href) && href !== '/teacher-dashboard-school-1234';
  };

  // Check if a test item is active
  const isTestItemActive = (href: string) => {
    return pathname === href;
  };

  // Check if we're on any test page
  const isOnTestPage = pathname?.startsWith('/teacher-dashboard-school-1234/test');

  return (
    <aside className={`
      h-screen transition-all duration-300 flex flex-col 
      bg-white text-[#1F2937] border-r border-[#E5E7EB]
      ${isCollapsed ? 'w-20' : 'w-64'}
    `}>
      {/* Scrollable Menu */}
      <div className="flex-1 overflow-y-auto py-4">
        {/* Main Menu Items */}
        <div className="mb-6">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const active = isActive(item.href);
              
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  className={`
                    mx-2 flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all relative
                    ${active 
                      ? 'bg-[#2563EB] text-white shadow-sm' 
                      : 'text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#1F2937]'
                    }
                  `}
                >
                  <div className="relative">
                    {item.icon}
                  </div>
                  
                  {!isCollapsed && (
                    <>
                      <span className="flex-1 text-sm font-medium">{item.label}</span>
                      {active && (
                        <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                      )}
                    </>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Tests Dropdown */}
        {isCollapsed ? (
          // Collapsed view - show test icon
          <div className="mb-6">
            <button
              onClick={() => setTestExpanded(!testExpanded)}
              className={`
                mx-2 flex items-center justify-center rounded-lg px-3 py-2.5 transition-all relative w-full
                ${isOnTestPage 
                  ? 'bg-[#2563EB] text-white shadow-sm' 
                  : 'text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#1F2937]'
                }
              `}
              title="Tests"
            >
              <FilePlus size={20} />
            </button>
          </div>
        ) : (
          // Expanded view with dropdown
          <div className="mb-6">
            <div className="space-y-1">
              {/* Test dropdown header */}
              <button
                onClick={() => setTestExpanded(!testExpanded)}
                className={`
                  mx-2 flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all relative w-full
                  ${isOnTestPage 
                    ? 'bg-[#2563EB] text-white shadow-sm' 
                    : 'text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#1F2937]'
                  }
                `}
              >
                <FilePlus size={20} />
                <span className="flex-1 text-sm font-medium text-left">Tests</span>
                {testExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>

              {/* Test dropdown items */}
              {testExpanded && (
                <div className="space-y-1 ml-4 mt-1">
                  {testItems.map((item) => {
                    const active = isTestItemActive(item.href);
                    
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={onClose}
                        className={`
                          mx-2 flex items-center gap-3 rounded-lg px-3 py-2 transition-all relative
                          ${active 
                            ? 'bg-[#2563EB] text-white shadow-sm' 
                            : 'text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#1F2937]'
                          }
                        `}
                      >
                        <div className="relative">
                          {item.icon}
                        </div>
                        
                        <span className="flex-1 text-sm font-medium">{item.label}</span>
                        {active && (
                          <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Profile Item */}
        <div className="mb-6">
          <div className="space-y-1">
            <Link
              href={profileItem.href}
              onClick={onClose}
              className={`
                mx-2 flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all relative
                ${isActive(profileItem.href)
                  ? 'bg-[#2563EB] text-white shadow-sm' 
                  : 'text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#1F2937]'
                }
              `}
            >
              <div className="relative">
                {profileItem.icon}
              </div>
              
              {!isCollapsed && (
                <>
                  <span className="flex-1 text-sm font-medium">{profileItem.label}</span>
                  {isActive(profileItem.href) && (
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                  )}
                </>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-[#E5E7EB] p-4">
        {!isCollapsed ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs text-[#6B7280]">Academic Year</div>
              <div className="text-sm font-medium text-[#1F2937]">2024-25</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-xs text-[#6B7280]">Status</div>
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <div className="text-sm font-medium text-[#1F2937]">Active</div>
              </div>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FEF2F2] px-3 py-2 text-sm text-[#DC2626] hover:bg-[#FEE2E2] transition-colors">
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-3">
            <div className="text-center">
              <div className="text-xs text-[#6B7280]">AY</div>
              <div className="text-sm font-medium text-[#1F2937]">24-25</div>
            </div>
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <button 
              className="rounded-lg p-2 text-[#DC2626] hover:bg-[#FEE2E2] transition-colors"
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}