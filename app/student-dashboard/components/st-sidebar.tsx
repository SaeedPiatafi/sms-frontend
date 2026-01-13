// components/StudentSidebar.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Calendar,
  ClipboardList,
  User,
  School,
  ChevronLeft,
  ChevronRight,
  X,
  LogOut,
} from 'lucide-react';

interface StudentSidebarProps {
  onClose?: () => void;
}

export default function StudentSidebar({ onClose }: StudentSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  // Simplified menu items with only the required categories
  const menuItems = [
    {
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '/student-dashboard',
      exact: true, // Only active when exactly on /student-dashboard
    },
    {
      label: 'Timetable',
      icon: Calendar,
      href: '/student-dashboard/timetable',
      exact: false, // Active on /student-dashboard/timetable and any sub-routes
    },
    {
      label: 'Attendance',
      icon: LayoutDashboard,
      href: '/student-dashboard/attendance',
      exact: false, // Active on /student-dashboard/attendance and any sub-routes
    },
    {
      label: 'Tests',
      icon: ClipboardList,
      href: '/student-dashboard/tests',
      exact: false, // Active on /student-dashboard/tests and any sub-routes
    },
    {
      label: 'Profile',
      icon: User,
      href: '/student-dashboard/profile',
      exact: false, // Active on /student-dashboard/profile and any sub-routes
    },
  ];

  // Function to check if a menu item is active
  const isMenuItemActive = (href: string, exact: boolean) => {
    if (exact) {
      return pathname === href;
    }
    // For non-exact items, check if pathname starts with the href
    return pathname?.startsWith(href);
  };

  return (
    <aside className={`
      h-screen transition-all duration-300 flex flex-col 
      bg-white text-[#1F2937] border-r border-[#E5E7EB]
      ${isCollapsed ? 'w-20' : 'w-64'}
    `}>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E5E7EB] p-4">
        {!isCollapsed ? (
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]">
              <School className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-[#1F2937]">Student Portal</div>
              <div className="text-xs text-[#6B7280]">Dashboard v2.0</div>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]">
            <School className="h-5 w-5 text-white" />
          </div>
        )}
        
        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 hover:bg-[#F9FAFB] lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
        
        {/* Desktop collapse button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="rounded-lg p-1.5 hover:bg-[#F9FAFB] hidden lg:block"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Scrollable Menu */}
      <div className="flex-1 overflow-y-auto py-4 px-2">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = isMenuItemActive(item.href, item.exact);
            
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all relative
                  ${isActive 
                    ? 'bg-[#2563EB] text-white shadow-sm' 
                    : 'text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#1F2937]'
                  }
                `}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-[#6B7280]'}`} />
                
                {!isCollapsed && (
                  <>
                    <span className="flex-1 text-sm font-medium">{item.label}</span>
                    {isActive && (
                      <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    )}
                  </>
                )}
              </Link>
            );
          })}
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
              <div className="text-xs text-[#6B7280]">Class</div>
              <div className="text-sm font-medium text-[#10B981]">10-A</div>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FEF2F2] px-3 py-2 text-sm text-[#DC2626] hover:bg-[#FEE2E2]">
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
            <button className="rounded-lg p-2 text-[#DC2626] hover:bg-[#FEE2E2]">
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}