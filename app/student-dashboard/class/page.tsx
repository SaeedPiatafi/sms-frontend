// app/(dashboard)/student-dashboard/class-performance/page.tsx
'use client';

import { useState } from 'react';
import { 
  Users, 
  TrendingUp, 
  Award, 
  BarChart,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Target,
  Trophy,
  Star,
  Crown,
  User,
  BookOpen,
  Activity,
  Filter,
  Search,
  Download,
  ChevronUp,
  ChevronDown,
  MoreVertical,
  MessageSquare,
  Eye,
  Bell,
  Bookmark,
  GraduationCap,
  Brain,
  Zap,
  TrendingDown
} from 'lucide-react';

interface Student {
  id: number;
  name: string;
  rank: number;
  avatarColor: string;
  attendance: number;
  assignments: number;
  averageScore: number;
  improvement: number; // positive or negative percentage
  status: 'improving' | 'declining' | 'stable';
  subjects: {
    name: string;
    score: number;
    trend: 'up' | 'down' | 'stable';
  }[];
}

interface ClassStats {
  totalStudents: number;
  averageAttendance: number;
  classAverage: number;
  assignmentsSubmitted: number;
  topPerformer: string;
  mostImproved: string;
  subjects: {
    name: string;
    classAverage: number;
    attendance: number;
    topScorer: string;
  }[];
  attendanceTrend: number[];
  performanceTrend: number[];
}

export default function ClassPerformancePage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  // Sample class data
  const classStats: ClassStats = {
    totalStudents: 45,
    averageAttendance: 92,
    classAverage: 78,
    assignmentsSubmitted: 420,
    topPerformer: 'Alex Johnson',
    mostImproved: 'Sarah Williams',
    subjects: [
      { name: 'Mathematics', classAverage: 82, attendance: 95, topScorer: 'Alex Johnson' },
      { name: 'Physics', classAverage: 76, attendance: 90, topScorer: 'Michael Chen' },
      { name: 'Chemistry', classAverage: 79, attendance: 92, topScorer: 'Sarah Williams' },
      { name: 'English', classAverage: 85, attendance: 94, topScorer: 'Emma Davis' },
      { name: 'Computer Science', classAverage: 88, attendance: 96, topScorer: 'Alex Johnson' },
      { name: 'History', classAverage: 74, attendance: 88, topScorer: 'James Wilson' },
    ],
    attendanceTrend: [90, 91, 92, 93, 92, 91, 92],
    performanceTrend: [75, 76, 77, 78, 77, 78, 78],
  };

  // Sample students data
  const students: Student[] = [
    {
      id: 1,
      name: 'Alex Johnson',
      rank: 1,
      avatarColor: 'from-[#2563EB] to-[#0D9488]',
      attendance: 98,
      assignments: 48,
      averageScore: 92,
      improvement: 12,
      status: 'improving',
      subjects: [
        { name: 'Math', score: 95, trend: 'up' },
        { name: 'Physics', score: 88, trend: 'up' },
        { name: 'Chemistry', score: 90, trend: 'stable' },
        { name: 'CS', score: 96, trend: 'up' },
      ]
    },
    {
      id: 2,
      name: 'Sarah Williams',
      rank: 2,
      avatarColor: 'from-[#8B5CF6] to-[#EC4899]',
      attendance: 95,
      assignments: 46,
      averageScore: 88,
      improvement: 15,
      status: 'improving',
      subjects: [
        { name: 'Math', score: 85, trend: 'up' },
        { name: 'Physics', score: 82, trend: 'up' },
        { name: 'Chemistry', score: 94, trend: 'up' },
        { name: 'English', score: 91, trend: 'up' },
      ]
    },
    {
      id: 3,
      name: 'Michael Chen',
      rank: 3,
      avatarColor: 'from-[#F97316] to-[#F59E0B]',
      attendance: 96,
      assignments: 47,
      averageScore: 86,
      improvement: 8,
      status: 'improving',
      subjects: [
        { name: 'Math', score: 90, trend: 'stable' },
        { name: 'Physics', score: 91, trend: 'up' },
        { name: 'Chemistry', score: 84, trend: 'up' },
        { name: 'CS', score: 79, trend: 'down' },
      ]
    },
    {
      id: 4,
      name: 'Emma Davis',
      rank: 4,
      avatarColor: 'from-[#0D9488] to-[#16A34A]',
      attendance: 94,
      assignments: 45,
      averageScore: 85,
      improvement: 5,
      status: 'stable',
      subjects: [
        { name: 'English', score: 94, trend: 'up' },
        { name: 'History', score: 89, trend: 'stable' },
        { name: 'Math', score: 82, trend: 'stable' },
        { name: 'Chemistry', score: 75, trend: 'down' },
      ]
    },
    {
      id: 5,
      name: 'James Wilson',
      rank: 5,
      avatarColor: 'from-[#F59E0B] to-[#EC4899]',
      attendance: 90,
      assignments: 42,
      averageScore: 82,
      improvement: -3,
      status: 'declining',
      subjects: [
        { name: 'History', score: 92, trend: 'up' },
        { name: 'English', score: 85, trend: 'stable' },
        { name: 'Math', score: 78, trend: 'down' },
        { name: 'Physics', score: 73, trend: 'down' },
      ]
    },
    {
      id: 6,
      name: 'You',
      rank: 12,
      avatarColor: 'from-[#2563EB] to-[#8B5CF6]',
      attendance: 92,
      assignments: 44,
      averageScore: 78,
      improvement: 6,
      status: 'improving',
      subjects: [
        { name: 'CS', score: 85, trend: 'up' },
        { name: 'Math', score: 76, trend: 'up' },
        { name: 'Physics', score: 72, trend: 'stable' },
        { name: 'Chemistry', score: 79, trend: 'up' },
      ]
    },
  ];

  // Filters
  const filters = [
    { id: 'all', label: 'All Students' },
    { id: 'top10', label: 'Top 10' },
    { id: 'improving', label: 'Most Improved' },
    { id: 'attention', label: 'Needs Attention' },
  ];

  const subjects = [
    { id: 'all', name: 'All Subjects' },
    { id: 'Mathematics', name: 'Mathematics' },
    { id: 'Physics', name: 'Physics' },
    { id: 'Chemistry', name: 'Chemistry' },
    { id: 'English', name: 'English' },
    { id: 'Computer Science', name: 'Computer Science' },
    { id: 'History', name: 'History' },
  ];

  // Filter students
  const filteredStudents = students.filter(student => {
    if (activeFilter === 'top10' && student.rank > 10) return false;
    if (activeFilter === 'improving' && student.status !== 'improving') return false;
    if (activeFilter === 'attention' && student.averageScore >= 80) return false;
    
    if (searchQuery) {
      return student.name.toLowerCase().includes(searchQuery.toLowerCase());
    }
    
    return true;
  });

  // Sort by rank
  const sortedStudents = [...filteredStudents].sort((a, b) => a.rank - b.rank);

  // Get status style
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'improving':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'declining':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'stable':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  // Get rank badge style
  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-br from-yellow-400 to-yellow-500 text-white';
      case 2:
        return 'bg-gradient-to-br from-gray-400 to-gray-500 text-white';
      case 3:
        return 'bg-gradient-to-br from-amber-600 to-amber-700 text-white';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  // Get improvement style
  const getImprovementStyle = (improvement: number) => {
    if (improvement > 0) return 'text-green-600';
    if (improvement < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937] flex items-center gap-2">
              <Users className="h-6 w-6 text-[#2563EB]" />
              Class Performance Dashboard
            </h1>
            <p className="text-[#6B7280]">Track class rankings, attendance, and academic progress</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
              <Bell className="h-4 w-4" />
              Class Rank: 12/45
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Class Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Users className="h-8 w-8 text-[#2563EB]" />
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{classStats.totalStudents}</h3>
            <p className="text-sm text-[#6B7280]">Total Students</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="h-8 w-8 text-[#0D9488]" />
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{classStats.averageAttendance}%</h3>
            <p className="text-sm text-[#6B7280]">Avg. Attendance</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <BarChart className="h-8 w-8 text-[#8B5CF6]" />
              <Star className="h-5 w-5 text-yellow-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{classStats.classAverage}%</h3>
            <p className="text-sm text-[#6B7280]">Class Average</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <BookOpen className="h-8 w-8 text-[#F59E0B]" />
              <Target className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{classStats.assignmentsSubmitted}</h3>
            <p className="text-sm text-[#6B7280]">Total Submissions</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Filters & Top Performers */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <Filter className="h-4 w-4 text-[#2563EB]" />
                Filter Students
              </h3>
              <div className="space-y-2">
                {filters.map(filter => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      activeFilter === filter.id
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white'
                        : 'text-[#6B7280] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <span>{filter.label}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      activeFilter === filter.id ? 'bg-white/20' : 'bg-[#F3F4F6] text-[#6B7280]'
                    }`}>
                      {filter.id === 'all' ? students.length :
                       filter.id === 'top10' ? 10 :
                       filter.id === 'improving' ? students.filter(s => s.status === 'improving').length :
                       students.filter(s => s.averageScore < 80).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Top 3 Performers */}
            <div className="bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Crown className="h-5 w-5" />
                Top 3 Performers
              </h3>
              
              <div className="space-y-4">
                {students.slice(0, 3).map(student => (
                  <div key={student.id} className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${student.avatarColor}`}>
                        <span className="font-bold text-lg">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium">{student.name}</div>
                        <div className="text-xs opacity-90">Rank #{student.rank}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold">{student.averageScore}%</div>
                      <div className="text-xs opacity-90">Avg. Score</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm opacity-90">Top Performer</div>
                    <div className="font-bold">{classStats.topPerformer}</div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90">Most Improved</div>
                    <div className="font-bold">{classStats.mostImproved}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subject Performance */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#0D9488]" />
                Subject Filters
              </h3>
              <div className="space-y-2">
                {subjects.map(subject => (
                  <button
                    key={subject.id}
                    onClick={() => setSelectedSubject(subject.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      selectedSubject === subject.id
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white'
                        : 'text-[#6B7280] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <span>{subject.name}</span>
                    {subject.id !== 'all' && (
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        selectedSubject === subject.id ? 'bg-white/20' : 'bg-[#F3F4F6] text-[#6B7280]'
                      }`}>
                        {classStats.subjects.find(s => s.name === subject.id)?.classAverage}%
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Class Performance */}
          <div className="lg:col-span-2">
            {/* Performance Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#1F2937]">
                Class Rankings & Performance
              </h2>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-4 py-2 rounded-lg hover:border-[#2563EB] transition-colors">
                  <Download className="h-4 w-4" />
                  Export Report
                </button>
              </div>
            </div>

            {/* Subject Performance Summary */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 mb-6">
              <h3 className="font-bold text-[#1F2937] mb-4 flex items-center gap-2">
                <BarChart className="h-5 w-5 text-[#2563EB]" />
                Subject-wise Performance
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {classStats.subjects.map((subject, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-[#1F2937]">{subject.name}</span>
                      <span className="text-sm px-2 py-1 bg-blue-50 text-blue-700 rounded">
                        {subject.classAverage}%
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#6B7280]">Attendance:</span>
                        <span className="font-medium">{subject.attendance}%</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#6B7280]">Top Scorer:</span>
                        <span className="font-medium text-[#2563EB]">{subject.topScorer}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Student Performance Table */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 p-6 border-b border-[#E5E7EB] bg-gray-50">
                <div className="col-span-1 font-semibold text-[#1F2937]">Rank</div>
                <div className="col-span-3 font-semibold text-[#1F2937]">Student</div>
                <div className="col-span-2 font-semibold text-[#1F2937]">Attendance</div>
                <div className="col-span-2 font-semibold text-[#1F2937]">Avg. Score</div>
                <div className="col-span-2 font-semibold text-[#1F2937]">Improvement</div>
                <div className="col-span-2 font-semibold text-[#1F2937]">Status</div>
              </div>

              {/* Table Body */}
              <div className="divide-y divide-[#E5E7EB]">
                {sortedStudents.map(student => {
                  const isCurrentUser = student.name === 'You';
                  
                  return (
                    <div 
                      key={student.id} 
                      className={`grid grid-cols-12 gap-4 p-6 hover:bg-gray-50 transition-colors ${
                        isCurrentUser ? 'bg-blue-50/50' : ''
                      }`}
                    >
                      {/* Rank */}
                      <div className="col-span-1 flex items-center">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${getRankStyle(student.rank)}`}>
                          <span className="font-bold text-sm">{student.rank}</span>
                        </div>
                      </div>

                      {/* Student Info */}
                      <div className="col-span-3">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${student.avatarColor}`}>
                            <span className="font-bold">
                              {student.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <div className={`font-medium ${isCurrentUser ? 'text-[#2563EB] font-bold' : 'text-[#1F2937]'}`}>
                              {student.name}
                              {isCurrentUser && <span className="ml-2 text-xs bg-[#2563EB] text-white px-2 py-0.5 rounded">You</span>}
                            </div>
                            <div className="text-sm text-[#6B7280]">
                              {student.assignments} assignments
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Attendance */}
                      <div className="col-span-2">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-600 h-2 rounded-full"
                              style={{ width: `${student.attendance}%` }}
                            />
                          </div>
                          <span className="font-medium text-[#1F2937]">{student.attendance}%</span>
                        </div>
                      </div>

                      {/* Average Score */}
                      <div className="col-span-2">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-[#2563EB] h-2 rounded-full"
                              style={{ width: `${student.averageScore}%` }}
                            />
                          </div>
                          <span className={`font-bold ${
                            student.averageScore >= 90 ? 'text-green-600' :
                            student.averageScore >= 80 ? 'text-blue-600' :
                            student.averageScore >= 70 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {student.averageScore}%
                          </span>
                        </div>
                      </div>

                      {/* Improvement */}
                      <div className="col-span-2">
                        <div className="flex items-center gap-1">
                          {student.improvement > 0 ? (
                            <ChevronUp className="h-4 w-4 text-green-600" />
                          ) : student.improvement < 0 ? (
                            <ChevronDown className="h-4 w-4 text-red-600" />
                          ) : null}
                          <span className={`font-medium ${getImprovementStyle(student.improvement)}`}>
                            {student.improvement > 0 ? '+' : ''}{student.improvement}%
                          </span>
                        </div>
                      </div>

                      {/* Status */}
                      <div className="col-span-2">
                        <div className="flex items-center justify-between">
                          <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusStyle(student.status)}`}>
                            {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                          </span>
                          <button className="p-1 text-[#6B7280] hover:text-[#2563EB]">
                            <MoreVertical className="h-5 w-5" />
                          </button>
                        </div>
                      </div>

                      {/* Subject Scores (Expandable) */}
                      <div className="col-span-12 mt-4 pt-4 border-t border-[#E5E7EB]">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {student.subjects.map((subject, index) => (
                            <div key={index} className="bg-gray-50 p-3 rounded">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-medium text-[#1F2937]">{subject.name}</span>
                                <div className="flex items-center gap-1">
                                  <span className={`text-sm font-bold ${
                                    subject.score >= 90 ? 'text-green-600' :
                                    subject.score >= 80 ? 'text-blue-600' :
                                    subject.score >= 70 ? 'text-yellow-600' : 'text-red-600'
                                  }`}>
                                    {subject.score}%
                                  </span>
                                  {subject.trend === 'up' && <ChevronUp className="h-3 w-3 text-green-600" />}
                                  {subject.trend === 'down' && <ChevronDown className="h-3 w-3 text-red-600" />}
                                </div>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div 
                                  className={`h-1.5 rounded-full ${
                                    subject.score >= 90 ? 'bg-green-500' :
                                    subject.score >= 80 ? 'bg-blue-500' :
                                    subject.score >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${subject.score}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Performance Trends */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {/* Attendance Trend */}
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                <h3 className="font-bold text-[#1F2937] mb-4 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-[#0D9488]" />
                  Attendance Trend
                </h3>
                <div className="flex items-end h-32 gap-1">
                  {classStats.attendanceTrend.map((value, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div 
                        className="w-full bg-gradient-to-t from-[#0D9488] to-[#16A34A] rounded-t"
                        style={{ height: `${value}%` }}
                      />
                      <div className="text-xs text-[#6B7280] mt-1">W{index+1}</div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-sm text-[#6B7280]">Weekly attendance percentage</span>
                  <span className="text-sm font-medium text-[#0D9488]">
                    {classStats.attendanceTrend[classStats.attendanceTrend.length - 1]}% this week
                  </span>
                </div>
              </div>

              {/* Performance Trend */}
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                <h3 className="font-bold text-[#1F2937] mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-[#2563EB]" />
                  Class Performance Trend
                </h3>
                <div className="flex items-end h-32 gap-1">
                  {classStats.performanceTrend.map((value, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div 
                        className="w-full bg-gradient-to-t from-[#2563EB] to-[#8B5CF6] rounded-t"
                        style={{ height: `${value}%` }}
                      />
                      <div className="text-xs text-[#6B7280] mt-1">W{index+1}</div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-sm text-[#6B7280]">Average scores over weeks</span>
                  <span className="text-sm font-medium text-[#2563EB]">
                    {classStats.performanceTrend[classStats.performanceTrend.length - 1]}% this week
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-3 rounded-xl hover:shadow-lg transition-shadow">
                <MessageSquare className="h-5 w-5" />
                Compare with Class
              </button>
              <button className="flex items-center justify-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-4 py-3 rounded-xl hover:border-[#2563EB] transition-colors">
                <Eye className="h-5 w-5" />
                View Detailed Analytics
              </button>
              <button className="flex items-center justify-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-4 py-3 rounded-xl hover:border-[#2563EB] transition-colors">
                <Bell className="h-5 w-5" />
                Set Improvement Goals
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}