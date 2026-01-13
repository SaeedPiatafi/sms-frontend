// app/(dashboard)/student-dashboard/subjects/page.tsx
'use client';

import { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  Calendar,
  BarChart3,
  Target,
  FileText,
  Video,
  Download,
  Filter,
  Search,
  MoreVertical,
  Award,
  Star,
  ChevronRight,
  Bookmark
} from 'lucide-react';

interface Subject {
  id: number;
  name: string;
  code: string;
  teacher: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  grade: string;
  color: string;
  gradientColors: string[];
  icon: string;
  lastAccessed: string;
  assignments: number;
  upcomingDeadlines: number;
}

export default function SubjectsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample subjects data - FIXED: Added gradientColors array
  const subjects: Subject[] = [
    {
      id: 1,
      name: 'Mathematics',
      code: 'MATH101',
      teacher: 'Dr. Sarah Johnson',
      progress: 85,
      totalLessons: 20,
      completedLessons: 17,
      grade: 'A',
      color: 'from-[#2563EB] to-[#0D9488]',
      gradientColors: ['#2563EB', '#0D9488'],
      icon: '📊',
      lastAccessed: '2 hours ago',
      assignments: 3,
      upcomingDeadlines: 1
    },
    {
      id: 2,
      name: 'Physics',
      code: 'PHY201',
      teacher: 'Prof. Michael Chen',
      progress: 65,
      totalLessons: 18,
      completedLessons: 12,
      grade: 'B+',
      color: 'from-[#8B5CF6] to-[#EC4899]',
      gradientColors: ['#8B5CF6', '#EC4899'],
      icon: '⚛️',
      lastAccessed: '1 day ago',
      assignments: 2,
      upcomingDeadlines: 2
    },
    {
      id: 3,
      name: 'Chemistry',
      code: 'CHEM101',
      teacher: 'Dr. Emily White',
      progress: 90,
      totalLessons: 15,
      completedLessons: 14,
      grade: 'A+',
      color: 'from-[#F97316] to-[#F59E0B]',
      gradientColors: ['#F97316', '#F59E0B'],
      icon: '🧪',
      lastAccessed: 'Today',
      assignments: 1,
      upcomingDeadlines: 0
    },
    {
      id: 4,
      name: 'English Literature',
      code: 'ENG202',
      teacher: 'Prof. David Miller',
      progress: 78,
      totalLessons: 22,
      completedLessons: 17,
      grade: 'A-',
      color: 'from-[#0D9488] to-[#16A34A]',
      gradientColors: ['#0D9488', '#16A34A'],
      icon: '📚',
      lastAccessed: '3 days ago',
      assignments: 4,
      upcomingDeadlines: 2
    },
    {
      id: 5,
      name: 'Computer Science',
      code: 'CS301',
      teacher: 'Dr. Alex Kumar',
      progress: 95,
      totalLessons: 25,
      completedLessons: 24,
      grade: 'A',
      color: 'from-[#2563EB] to-[#8B5CF6]',
      gradientColors: ['#2563EB', '#8B5CF6'],
      icon: '💻',
      lastAccessed: 'Today',
      assignments: 2,
      upcomingDeadlines: 1
    },
    {
      id: 6,
      name: 'History',
      code: 'HIS101',
      teacher: 'Dr. Robert King',
      progress: 60,
      totalLessons: 16,
      completedLessons: 10,
      grade: 'B',
      color: 'from-[#F59E0B] to-[#EC4899]',
      gradientColors: ['#F59E0B', '#EC4899'],
      icon: '🏛️',
      lastAccessed: '5 days ago',
      assignments: 3,
      upcomingDeadlines: 1
    }
  ];

  // Analytics data
  const analytics = {
    overallProgress: 78,
    totalSubjects: 6,
    completedAssignments: 15,
    pendingAssignments: 5,
    averageGrade: 'A-',
    studyHours: 45,
    attendance: 92,
    upcomingExams: 3
  };

  const filters = [
    { id: 'all', label: 'All Subjects', count: subjects.length },
    { id: 'in-progress', label: 'In Progress', count: subjects.filter(s => s.progress < 100).length },
    { id: 'completed', label: 'Completed', count: subjects.filter(s => s.progress === 100).length },
    { id: 'upcoming', label: 'Upcoming Deadlines', count: subjects.filter(s => s.upcomingDeadlines > 0).length },
  ];

  const filteredSubjects = subjects.filter(subject => {
    if (activeFilter === 'completed') return subject.progress === 100;
    if (activeFilter === 'in-progress') return subject.progress < 100;
    if (activeFilter === 'upcoming') return subject.upcomingDeadlines > 0;
    if (searchQuery) {
      return subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
             subject.code.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  // Performance metrics
  const performanceMetrics = [
    { label: 'Overall Progress', value: `${analytics.overallProgress}%`, icon: TrendingUp, color: 'text-[#2563EB]', bg: 'bg-blue-50' },
    { label: 'Average Grade', value: analytics.averageGrade, icon: Award, color: 'text-[#16A34A]', bg: 'bg-green-50' },
    { label: 'Attendance', value: `${analytics.attendance}%`, icon: CheckCircle, color: 'text-[#0D9488]', bg: 'bg-teal-50' },
    { label: 'Study Hours', value: `${analytics.studyHours}h`, icon: Clock, color: 'text-[#F97316]', bg: 'bg-orange-50' },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937] flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-[#2563EB]" />
              My Subjects & Analytics
            </h1>
            <p className="text-[#6B7280]">Track your course progress and academic performance</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
              <input
                type="text"
                placeholder="Search subjects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
              <Download className="h-4 w-4" />
              Export Report
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {performanceMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className={`${metric.bg} rounded-xl p-6 border border-[#E5E7EB]`}>
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`h-6 w-6 ${metric.color}`} />
                  <MoreVertical className="h-5 w-5 text-[#6B7280]" />
                </div>
                <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{metric.value}</h3>
                <p className="text-sm text-[#6B7280]">{metric.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Subjects List */}
          <div className="lg:col-span-2">
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {filters.map(filter => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    activeFilter === filter.id
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white'
                      : 'bg-white text-[#6B7280] border border-[#E5E7EB] hover:border-[#2563EB]'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    activeFilter === filter.id ? 'bg-white/20' : 'bg-[#F3F4F6] text-[#6B7280]'
                  }`}>
                    {filter.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Subjects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredSubjects.map(subject => (
                <div key={subject.id} className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${subject.color}`}>
                        <span className="text-xl">{subject.icon}</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#1F2937]">{subject.name}</h3>
                        <p className="text-sm text-[#6B7280]">{subject.code} • {subject.teacher}</p>
                      </div>
                    </div>
                    <button className="text-[#6B7280] hover:text-[#2563EB]">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-[#1F2937]">Progress</span>
                      <span className="text-sm font-bold text-[#2563EB]">{subject.progress}%</span>
                    </div>
                    <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full bg-gradient-to-r ${subject.color}`}
                        style={{ width: `${subject.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
                      <div className="text-lg font-bold text-[#1F2937]">
                        {subject.completedLessons}/{subject.totalLessons}
                      </div>
                      <div className="text-xs text-[#6B7280]">Lessons</div>
                    </div>
                    <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
                      <div className="text-lg font-bold text-[#1F2937]">{subject.assignments}</div>
                      <div className="text-xs text-[#6B7280]">Assignments</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                    <div className="flex items-center gap-1 text-sm text-[#6B7280]">
                      <Clock className="h-4 w-4" />
                      <span>Last accessed: {subject.lastAccessed}</span>
                    </div>
                    <button className="flex items-center gap-1 text-[#2563EB] hover:text-[#1D4ED8] font-medium">
                      Continue <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Analytics */}
          <div className="space-y-6">
            {/* Progress Chart - FIXED VERSION */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-[#1F2937] flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-[#2563EB]" />
                  Progress Overview
                </h3>
                <Filter className="h-5 w-5 text-[#6B7280]" />
              </div>
              
              {/* Simplified Progress Bars - FIXED */}
              <div className="space-y-4">
                {subjects.map(subject => (
                  <div key={subject.id} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#1F2937]">{subject.name}</span>
                      <span className="text-sm font-bold text-[#2563EB]">{subject.progress}%</span>
                    </div>
                    <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full"
                        style={{ 
                          width: `${subject.progress}%`,
                          background: subject.gradientColors ? 
                            `linear-gradient(to right, ${subject.gradientColors[0]}, ${subject.gradientColors[1]})` :
                            `linear-gradient(to right, #2563EB, #0D9488)`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-[#1F2937] flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-[#F59E0B]" />
                  Upcoming Deadlines
                </h3>
                <span className="px-2 py-1 bg-red-50 text-red-600 text-xs font-medium rounded">
                  {analytics.upcomingExams} upcoming
                </span>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div>
                    <div className="font-medium text-[#1F2937]">Math Assignment</div>
                    <div className="text-xs text-[#6B7280]">Due: Tomorrow, 11:59 PM</div>
                  </div>
                  <button className="text-[#2563EB] hover:text-[#1D4ED8]">
                    <FileText className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <div className="font-medium text-[#1F2937]">Physics Quiz</div>
                    <div className="text-xs text-[#6B7280]">Due: Dec 20, 2:00 PM</div>
                  </div>
                  <button className="text-[#2563EB] hover:text-[#1D4ED8]">
                    <BookOpen className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <div className="font-medium text-[#1F2937]">Chemistry Lab Report</div>
                    <div className="text-xs text-[#6B7280]">Due: Dec 22, 5:00 PM</div>
                  </div>
                  <button className="text-[#2563EB] hover:text-[#1D4ED8]">
                    <Video className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Study Goals */}
            <div className="bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Target className="h-6 w-6" />
                Weekly Study Goal
              </h3>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Target: 20 hours</span>
                  <span className="font-bold">{analytics.studyHours}/20h</span>
                </div>
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-white"
                    style={{ width: `${(analytics.studyHours / 20) * 100}%` }}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">6</div>
                  <div className="text-xs opacity-90">Subjects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">15</div>
                  <div className="text-xs opacity-90">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">92%</div>
                  <div className="text-xs opacity-90">Attendance</div>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-white text-[#2563EB] font-medium py-3 rounded-lg hover:bg-gray-50 transition-colors">
                View Detailed Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}