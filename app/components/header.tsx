// components/header.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  School, 
  Menu, 
  X, 
  User, 
  BookOpen,
  Bell,
  ChevronDown,
  Home,
  Info,
  Phone,
  DollarSign
} from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: Info },
    { name: 'Fee Structure', href: '/fee', icon: DollarSign },
    { name: 'Contact', href: '/contact', icon: Phone },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#2563EB] to-[#0D9488] px-4 py-2">
        <div className="container mx-auto flex items-center justify-between">
          {/* Announcement */}
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-white" />
            <p className="text-sm text-white">
              Admissions Open 2025-26 | Last date: 31st December
            </p>
          </div>

          {/* Quick Links */}
          <div className="hidden items-center gap-6 md:flex">
            <Link 
              href="/portal/student" 
              className="flex items-center gap-1 text-sm text-white hover:text-[#F9FAFB]"
            >
              <BookOpen className="h-4 w-4" />
              <span>Student Portal</span>
            </Link>
            <Link 
              href="/portal/teacher" 
              className="flex items-center gap-1 text-sm text-white hover:text-[#F9FAFB]"
            >
              <User className="h-4 w-4" />
              <span>Teacher Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-[#E5E7EB] bg-white">
        <div className="container mx-auto px-4">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0D9488]">
                <School className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#1F2937]">IBA School</h1>
                <p className="text-xs text-[#0D9488] font-medium">Excellence in Education</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="group flex items-center gap-2 text-[#6B7280] hover:text-[#2563EB] transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium relative">
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#2563EB] group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
  {/* Login Button */}
  <div className="relative">
    <Link 
      href="/login"
      className="hidden md:flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] px-6 py-2.5 text-white hover:shadow-lg transition-all hover:from-[#1D4ED8] hover:to-[#0F766E]"
    >
      <User className="h-4 w-4" />
      <span>Login</span>
      <ChevronDown className="h-4 w-4" />
    </Link>
  </div>

  {/* Mobile Menu Button */}
  <button
    onClick={() => setIsMenuOpen(!isMenuOpen)}
    className="rounded-lg p-2 text-[#6B7280] hover:bg-[#F9FAFB] md:hidden"
  >
    {isMenuOpen ? (
      <X className="h-6 w-6" />
    ) : (
      <Menu className="h-6 w-6" />
    )}
  </button>
</div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t border-[#E5E7EB] bg-white md:hidden">
            <div className="container mx-auto px-4 py-4">
              <div className="space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg px-4 py-3 text-[#1F2937] hover:bg-[#F9FAFB]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Icon className="h-5 w-5 text-[#2563EB]" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  );
                })}

              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}