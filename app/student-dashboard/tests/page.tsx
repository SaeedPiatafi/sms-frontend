// app/student-dashboard/tests/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  CheckCircle,
  Clock,
  Award,
  BarChart3,
  FileText,
  Calendar,
  BookMarked,
  FileQuestion,
  Edit3,
} from 'lucide-react';

interface Test {
  id: number;
  title: string;
  description: string;
  subject: string;
  totalMarks: number;
  scoredMarks?: number;
  status: 'upcoming' | 'completed' | 'checked';
  date: string;
  time: string;
  duration: string;
  teacher: string;
  type: 'mcqs' | 'descriptive' | 'mixed';
}

export default function TestsPage() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'checked' | 'upcoming'>('all');

  // Test data
  const tests: Test[] = [
    {
      id: 1,
      title: 'Algebra Chapter Test',
      description: 'Covering chapters 1-3 with focus on quadratic equations',
      subject: 'Mathematics',
      totalMarks: 50,
      scoredMarks: 45,
      status: 'checked',
      date: 'Dec 15, 2024',
      time: '9:00 AM',
      duration: '90 mins',
      teacher: 'Mr. Sharma',
      type: 'mixed'
    },
    {
      id: 2,
      title: 'Physics Mid-Term',
      description: 'Mechanics and Thermodynamics',
      subject: 'Physics',
      totalMarks: 100,
      scoredMarks: 88,
      status: 'checked',
      date: 'Dec 10, 2024',
      time: '10:30 AM',
      duration: '120 mins',
      teacher: 'Dr. Patel',
      type: 'descriptive'
    },
    {
      id: 3,
      title: 'English Literature',
      description: 'Poetry analysis and comprehension',
      subject: 'English',
      totalMarks: 40,
      status: 'completed',
      date: 'Dec 18, 2024',
      time: '11:00 AM',
      duration: '60 mins',
      teacher: 'Ms. Johnson',
      type: 'descriptive'
    },
    {
      id: 4,
      title: 'Chemistry Practical',
      description: 'Lab experiments and observations',
      subject: 'Chemistry',
      totalMarks: 30,
      status: 'upcoming',
      date: 'Dec 20, 2024',
      time: '2:00 PM',
      duration: '120 mins',
      teacher: 'Mrs. Gupta',
      type: 'mcqs'
    },
    {
      id: 5,
      title: 'Computer Science Theory',
      description: 'Programming concepts and algorithms',
      subject: 'Computer Science',
      totalMarks: 75,
      status: 'upcoming',
      date: 'Dec 22, 2024',
      time: '9:30 AM',
      duration: '90 mins',
      teacher: 'Mr. Ahmed',
      type: 'mixed'
    },
    {
      id: 6,
      title: 'History Unit Test',
      description: 'World War I and II',
      subject: 'History',
      totalMarks: 60,
      scoredMarks: 52,
      status: 'checked',
      date: 'Dec 05, 2024',
      time: '10:00 AM',
      duration: '75 mins',
      teacher: 'Mrs. Khan',
      type: 'mcqs'
    },
  ];

  // Calculate stats
  const totalTests = tests.length;
  const completedTests = tests.filter(test => test.status === 'completed' || test.status === 'checked').length;
  const checkedTests = tests.filter(test => test.status === 'checked').length;
  const averageScore = tests.filter(test => test.scoredMarks !== undefined)
    .reduce((sum, test) => sum + (test.scoredMarks! / test.totalMarks * 100), 0) / checkedTests || 0;

  // Filter tests based on selection
  const filteredTests = tests.filter(test => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'checked') return test.status === 'checked';
    if (selectedFilter === 'upcoming') return test.status === 'upcoming';
    return true;
  });

  // Get status color and icon
  const getStatusInfo = (status: Test['status']) => {
    switch (status) {
      case 'checked':
        return {
          color: 'text-[#10B981]',
          bgColor: 'bg-[#D1FAE5]',
          borderColor: 'border-[#10B981]',
          icon: CheckCircle,
          text: 'Checked'
        };
      case 'completed':
        return {
          color: 'text-[#3B82F6]',
          bgColor: 'bg-[#DBEAFE]',
          borderColor: 'border-[#3B82F6]',
          icon: Clock,
          text: 'Completed'
        };
      case 'upcoming':
        return {
          color: 'text-[#F59E0B]',
          bgColor: 'bg-[#FEF3C7]',
          borderColor: 'border-[#F59E0B]',
          icon: Calendar,
          text: 'Upcoming'
        };
    }
  };

  // Get subject color
  const getSubjectColor = (subject: string) => {
    const colors: Record<string, string> = {
      'Mathematics': 'bg-[#2563EB]',
      'Physics': 'bg-[#EF4444]',
      'English': 'bg-[#8B5CF6]',
      'Chemistry': 'bg-[#10B981]',
      'Computer Science': 'bg-[#F59E0B]',
      'History': 'bg-[#EC4899]',
    };
    return colors[subject] || 'bg-[#6B7280]';
  };

  // Get test type info
  const getTestTypeInfo = (type: Test['type']) => {
    switch (type) {
      case 'mcqs':
        return {
          icon: FileQuestion,
          text: 'MCQs',
          color: 'bg-purple-100 text-purple-700'
        };
      case 'descriptive':
        return {
          icon: Edit3,
          text: 'Descriptive',
          color: 'bg-blue-100 text-blue-700'
        };
      case 'mixed':
        return {
          icon: FileText,
          text: 'Mixed',
          color: 'bg-green-100 text-green-700'
        };
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded-lg bg-[#2563EB] flex items-center justify-center">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Tests & Exams</h1>
                <p className="text-gray-600 mt-1">Track your test performance and results</p>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <span className="text-gray-600">Class 10 • Section A</span>
              <span className="h-1 w-1 rounded-full bg-gray-600"></span>
              <span className="text-[#10B981] flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-[#10B981]"></div>
                Active Student
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Total Tests */}
        <div className="rounded-xl bg-white p-5 border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{totalTests}</div>
          <div className="text-sm text-gray-600">Total Tests</div>
        </div>

        {/* Completed Tests */}
        <div className="rounded-xl bg-white p-5 border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-green-100">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{completedTests}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>

        {/* Checked Tests */}
        <div className="rounded-xl bg-white p-5 border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-purple-100">
              <Award className="h-5 w-5 text-purple-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{checkedTests}</div>
          <div className="text-sm text-gray-600">Checked</div>
        </div>

        {/* Average Score */}
        <div className="rounded-xl bg-white p-5 border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-amber-100">
              <BarChart3 className="h-5 w-5 text-amber-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{averageScore.toFixed(1)}%</div>
          <div className="text-sm text-gray-600">Average Score</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="rounded-2xl bg-white p-4 sm:p-6 border border-gray-200">
        {/* Filter Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Test History</h2>
            <p className="text-gray-600 text-sm">View and manage your test results</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-600 hidden sm:block">Filter:</div>
            <div className="flex bg-gray-100 rounded-lg p-1">
              {(['all', 'checked', 'upcoming'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                    selectedFilter === filter
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tests Grid */}
        <div className="space-y-4">
          {filteredTests.map((test) => {
            const statusInfo = getStatusInfo(test.status);
            const StatusIcon = statusInfo.icon;
            const subjectColor = getSubjectColor(test.subject);
            const typeInfo = getTestTypeInfo(test.type);
            const TypeIcon = typeInfo.icon;

            return (
              <div key={test.id} className="border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="p-4 sm:p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    {/* Left Side - Test Info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className={`h-12 w-12 rounded-lg ${subjectColor} flex items-center justify-center`}>
                          <BookOpen className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <h3 className="text-lg font-bold text-gray-900">{test.title}</h3>
                            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${statusInfo.bgColor} ${statusInfo.color}`}>
                              <StatusIcon className="h-3 w-3" />
                              {statusInfo.text}
                            </span>
                            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${typeInfo.color}`}>
                              <TypeIcon className="h-3 w-3" />
                              {typeInfo.text}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm mb-3">{test.description}</p>
                          
                          <div className="flex flex-wrap gap-4 text-sm">
                            <div className="flex items-center gap-2">
                              <BookMarked className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-700">{test.subject}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Award className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-700">
                                {test.scoredMarks !== undefined ? `${test.scoredMarks}/${test.totalMarks}` : `${test.totalMarks} marks`}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-700">{test.duration}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Side - Actions & Date */}
                    <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4">
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Date & Time</div>
                        <div className="font-medium text-gray-900">{test.date}</div>
                        <div className="text-sm text-gray-600">{test.time}</div>
                        <div className="text-xs text-gray-500 mt-1">By: {test.teacher}</div>
                      </div>

                      <div className="flex gap-2">
                        <Link
                          href={`/student-dashboard/tests/result/${test.id}`}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium flex items-center gap-2"
                        >
                          <Award className="h-4 w-4" />
                          View Result
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="text-sm font-medium text-gray-700 mb-3">Status Legend</div>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#10B981]"></div>
              <span className="text-sm text-gray-600">Checked - Results Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#3B82F6]"></div>
              <span className="text-sm text-gray-600">Completed - Awaiting Results</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#F59E0B]"></div>
              <span className="text-sm text-gray-600">Upcoming - Scheduled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}