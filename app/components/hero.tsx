// components/Hero.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, GraduationCap, Users, Award, BookOpen, Calendar, Sparkles, UserCheck } from 'lucide-react';

export default function Hero() {
  const [hovered, setHovered] = useState(false);

  // Background image
  const bgImage = "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80')";

  const highlights = [
    { value: 'A+', label: 'Academic Excellence', icon: Award },
    { value: '98%', label: 'Student Satisfaction', icon: UserCheck },
    { value: '25+', label: 'Years Legacy', icon: Calendar },
    { value: '50+', label: 'Expert Faculty', icon: Users },
  ];

  return (
    <section 
      className="relative min-h-screen overflow-hidden"
      style={{
        backgroundImage: bgImage,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/85 to-blue-700/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent" />

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* LEFT COLUMN - Text Content */}
          <div className="text-white">
            {/* School Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-yellow-300" />
              <span className="text-sm font-semibold">Est. 1999 • CBSE Affiliated</span>
            </div>

            {/* Main Heading */}
            <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Shaping Future
              <span className="block bg-gradient-to-r from-blue-200 to-cyan-100 bg-clip-text text-transparent">
                Leaders at IBA
              </span>
            </h1>

            {/* School Tagline */}
            <p className="mb-8 text-xl text-blue-100">
              Where excellence meets innovation in education.
              <span className="block mt-2 text-lg text-blue-200/90">
                Nurturing young minds for a brighter tomorrow since 1999
              </span>
            </p>

            {/* CTA Buttons */}
            {/* <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/admissions"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3.5 text-base font-semibold text-white shadow-xl transition-all duration-300 hover:from-blue-700 hover:to-blue-800 hover:shadow-2xl"
              >
                <GraduationCap className="h-5 w-5" />
                Apply for Admission
                <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${
                  hovered ? 'translate-x-1' : ''
                }`} />
              </Link>

              <Link
                href="/virtual-tour"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
              >
                <BookOpen className="h-5 w-5" />
                Virtual Tour
              </Link>
            </div> */}

            {/* Quick Links */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/parent-portal"
                className="rounded-lg bg-blue-500/20 px-4 py-2 text-sm text-blue-200 hover:bg-blue-500/30 hover:text-white transition-colors"
              >
                Parent Portal
              </Link>
              <Link
                href="/student-portal"
                className="rounded-lg bg-green-500/20 px-4 py-2 text-sm text-green-200 hover:bg-green-500/30 hover:text-white transition-colors"
              >
                Student Login
              </Link>
              <Link
                href="/calendar"
                className="rounded-lg bg-purple-500/20 px-4 py-2 text-sm text-purple-200 hover:bg-purple-500/30 hover:text-white transition-colors"
              >
                School Calendar
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN - Stats Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className={`rounded-xl bg-white/10 p-6 backdrop-blur-sm border border-white/20 transition-all duration-300 hover:bg-white/15 hover:border-white/30 hover:scale-105
                  ${index === 0 ? 'bg-gradient-to-br from-blue-500/20 to-blue-600/20' : ''}
                  ${index === 1 ? 'bg-gradient-to-br from-green-500/20 to-green-600/20' : ''}
                  ${index === 2 ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/20' : ''}
                  ${index === 3 ? 'bg-gradient-to-br from-purple-500/20 to-purple-600/20' : ''}
                `}
              >
                <div className="flex flex-col items-center text-center">
                  {/* Icon */}
                  <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full 
                    ${index === 0 ? 'bg-blue-500/30' : ''}
                    ${index === 1 ? 'bg-green-500/30' : ''}
                    ${index === 2 ? 'bg-amber-500/30' : ''}
                    ${index === 3 ? 'bg-purple-500/30' : ''}
                  `}>
                    <item.icon className={`h-6 w-6
                      ${index === 0 ? 'text-blue-300' : ''}
                      ${index === 1 ? 'text-green-300' : ''}
                      ${index === 2 ? 'text-amber-300' : ''}
                      ${index === 3 ? 'text-purple-300' : ''}
                    `} />
                  </div>
                  
                  {/* Value */}
                  <div className="text-3xl font-bold text-white mb-1">
                    {item.value}
                  </div>
                  
                  {/* Label */}
                  <div className="text-sm font-medium text-blue-100">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
        <div className="animate-bounce">
          <div className="flex flex-col items-center gap-1">
            <span className="text-xs text-white/60">Explore More</span>
            <div className="h-6 w-px bg-gradient-to-t from-transparent via-white/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}