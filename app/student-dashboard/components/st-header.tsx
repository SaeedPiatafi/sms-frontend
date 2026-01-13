// components/StudentHeader.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  Search, 
  Bell, 
  User, 
  Home,
  LogOut,
  MessageSquare,
  Download,
  HelpCircle,
  Settings,
  ChevronDown,
  School
} from 'lucide-react';

interface StudentHeaderProps {
  onMenuClick?: () => void;
}

export default function StudentHeader({ onMenuClick }: StudentHeaderProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const notifications = [
    { id: 1, title: 'Math Assignment Due Tomorrow', time: '2h ago', unread: true },
    { id: 2, title: 'Science Test on Friday', time: '1d ago', unread: true },
    { id: 3, title: 'PTA Meeting Notice', time: '2d ago', unread: false },
    { id: 4, title: 'Library Book Return', time: '3d ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Header */}
      <header className={`
        sticky top-0 z-40 w-full transition-all duration-300
        ${scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E5E7EB]' 
          : 'bg-white border-b border-[#E5E7EB]'
        }
      `}>
        <div className="flex h-16 items-center justify-between px-4 lg:px-6">
          {/* Left: Logo & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={onMenuClick}
              className="rounded-lg p-2 text-[#6B7280] hover:bg-[#F9FAFB] lg:hidden"
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6" />
            </button>

            <Link href="/student-dashboard" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]">
                <School className="h-5 w-5 text-white" />
              </div>
              <div className="hidden md:block">
                <div className="text-lg font-bold text-[#1F2937]">Student Portal</div>
                <div className="text-xs text-[#2563EB]">IBA School</div>
              </div>
            </Link>
          </div>



          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            {/* Mobile Search */}
            <button className="rounded-lg p-2 text-[#6B7280] hover:bg-[#F9FAFB] lg:hidden">
              <Search className="h-5 w-5" />
            </button>

           

           
            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 rounded-lg p-2 hover:bg-[#F9FAFB]"
              >
                <div className="h-9 w-9 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div className="hidden text-left lg:block">
                  <div className="text-sm font-medium text-[#1F2937]">Ali Ahmed</div>
                  <div className="text-xs text-[#6B7280]">Class 10</div>
                </div>
                <ChevronDown className="hidden h-4 w-4 text-[#6B7280] lg:block" />
              </button>

              {/* Profile Dropdown */}
              {isProfileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsProfileOpen(false)}
                  />
                  <div className="absolute right-0 top-full z-40 mt-2 w-48 rounded-xl border border-[#E5E7EB] bg-white shadow-xl">
                    <div className="p-4">
                      <div className="mb-3 flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6]" />
                        <div>
                          <div className="font-medium text-[#1F2937]">Ali Ahmed</div>
                          <div className="text-xs text-[#6B7280]">Roll #24</div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Link
                          href="/student-dashboard/profile"
                          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#1F2937] hover:bg-[#F9FAFB]"
                        >
                          <User className="h-4 w-4" />
                          My Profile
                        </Link>
                        
                        {/* <Link
                          href="/help"
                          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#1F2937] hover:bg-[#F9FAFB]"
                        >
                          <HelpCircle className="h-4 w-4" />
                          Help Center
                        </Link> */}
                        <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#DC2626] hover:bg-[#FEF2F2]">
                          <LogOut className="h-4 w-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}