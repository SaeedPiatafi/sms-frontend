// app/teacher-dashboard-school-1234/test/check/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Calendar,
  BookOpen,
  FileCheck,
  FileText,
  BarChart3,
  X,
  Eye,
  ArrowRight
} from 'lucide-react';

// Mock data for tests - Only including tests that need checking
const allTests = [
  {
    id: '1',
    title: 'Mathematics Mid-term Assessment',
    subject: 'Mathematics',
    class: '10A',
    totalMarks: 100,
    passingMarks: 40,
    date: '2024-03-15',
    testType: 'mixed',
    status: 'completed',
    needsChecking: true,
    color: 'bg-gradient-to-br from-blue-500 to-blue-600'
  },
  {
    id: '2',
    title: 'Physics Newton Laws Quiz',
    subject: 'Physics',
    class: '11B',
    totalMarks: 50,
    passingMarks: 20,
    date: '2024-03-20',
    testType: 'mcqs',
    status: 'completed',
    needsChecking: true,
    color: 'bg-gradient-to-br from-purple-500 to-purple-600'
  },
  {
    id: '3',
    title: 'Chemistry Practical Evaluation',
    subject: 'Chemistry',
    class: '12A',
    totalMarks: 80,
    passingMarks: 32,
    date: '2024-03-10',
    testType: 'descriptive',
    status: 'completed',
    needsChecking: true,
    color: 'bg-gradient-to-br from-green-500 to-green-600'
  },
  {
    id: '4',
    title: 'Biology Cell Structure Test',
    subject: 'Biology',
    class: '10B',
    totalMarks: 60,
    passingMarks: 24,
    date: '2024-03-18',
    testType: 'mcqs',
    status: 'completed',
    needsChecking: true,
    color: 'bg-gradient-to-br from-emerald-500 to-emerald-600'
  },
  {
    id: '5',
    title: 'History Ancient Civilizations',
    subject: 'History',
    class: '9A',
    totalMarks: 55,
    passingMarks: 22,
    date: '2024-03-25',
    testType: 'mixed',
    status: 'completed',
    needsChecking: true,
    color: 'bg-gradient-to-br from-amber-500 to-amber-600'
  },
  {
    id: '6',
    title: 'English Literature Test',
    subject: 'English',
    class: '10A',
    totalMarks: 70,
    passingMarks: 28,
    date: '2024-03-12',
    testType: 'descriptive',
    status: 'completed',
    needsChecking: true,
    color: 'bg-gradient-to-br from-red-500 to-red-600'
  },
  {
    id: '7',
    title: 'Computer Science Basics',
    subject: 'Computer Science',
    class: '11A',
    totalMarks: 75,
    passingMarks: 30,
    date: '2024-03-22',
    testType: 'mixed',
    status: 'completed',
    needsChecking: true,
    color: 'bg-gradient-to-br from-indigo-500 to-indigo-600'
  },
];

export default function TestCheckingPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [tests, setTests] = useState(allTests);

  // Filter only tests that need checking
  const testsToCheck = allTests.filter(test => test.needsChecking);

  // Apply search
  useEffect(() => {
    let filtered = [...testsToCheck];

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(test =>
        test.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        test.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        test.class.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setTests(filtered);
  }, [searchQuery]);

  const handleCheckTest = (testId: string, classId: string) => {
    // Redirect to results page for this test to give marks
    router.push(`/teacher-dashboard-school-1234/test/${testId}/results?class=${classId}&mode=checking`);
  };

  const getTestTypeIcon = (type: string) => {
    switch (type) {
      case 'mcqs': return <FileCheck className="h-4 w-4" />;
      case 'descriptive': return <FileText className="h-4 w-4" />;
      case 'mixed': return <BarChart3 className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getTestTypeColor = (type: string) => {
    switch (type) {
      case 'mcqs': return 'bg-purple-100 text-purple-700';
      case 'descriptive': return 'bg-blue-100 text-blue-700';
      case 'mixed': return 'bg-indigo-100 text-indigo-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Check Tests</h1>
            <p className="text-gray-600 mt-2 text-sm md:text-base">Evaluate and mark student submissions</p>
          </div>
          
          <button
            onClick={() => router.push('/teacher-dashboard-school-1234/test')}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            <span>Back to Tests</span>
          </button>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-xl p-4 md:p-5 mb-6 shadow-sm border border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search tests that need checking..."
            className="w-full pl-10 pr-4 py-2.5 md:py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 hover:bg-gray-200 p-1 rounded-full transition-colors"
            >
              <X className="h-4 w-4 md:h-5 md:w-5 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
      </div>

      {/* Tests List */}
      {tests.length === 0 ? (
        <div className="bg-white rounded-xl p-8 md:p-12 text-center shadow-sm border border-gray-200">
          <div className="h-16 w-16 md:h-20 md:w-20 mx-auto mb-4 rounded-full bg-green-50 flex items-center justify-center">
            <FileCheck className="h-8 w-8 md:h-10 md:w-10 text-green-400" />
          </div>
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">All caught up!</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            {searchQuery ? 'No tests match your search criteria.' : 'No tests need checking at the moment.'}
          </p>
        </div>
      ) : (
        <>
          {/* Results Count */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base md:text-lg font-semibold text-gray-900">
              Tests to Check <span className="text-gray-500">({tests.length})</span>
            </h2>
            <div className="text-sm text-gray-500 hidden md:block">
              Click "Check" to evaluate submissions
            </div>
          </div>

          {/* Tests Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {tests.map((test) => (
              <div key={test.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className={`h-12 w-12 md:h-14 md:w-14 rounded-lg ${test.color} flex items-center justify-center flex-shrink-0`}>
                    <BookOpen className="h-6 w-6 md:h-7 md:w-7 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-base md:text-lg truncate">{test.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-gray-600 font-medium">{test.subject}</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-600">Grade {test.class}</span>
                    </div>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-500">Total Marks</span>
                    </div>
                    <div className="text-base md:text-lg font-bold text-gray-900">{test.totalMarks}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-500">Passing Marks</span>
                    </div>
                    <div className="text-base md:text-lg font-bold text-gray-900">{test.passingMarks}</div>
                  </div>
                </div>

                {/* Badges and Date */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex flex-wrap gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium ${getTestTypeColor(test.testType)}`}>
                      {getTestTypeIcon(test.testType)}
                      {test.testType.charAt(0).toUpperCase() + test.testType.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    {new Date(test.date).toLocaleDateString()}
                  </div>
                </div>

                {/* Check Button */}
                <button
                  onClick={() => handleCheckTest(test.id, test.class)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all font-medium text-sm shadow-sm hover:shadow-md"
                >
                  <Eye className="h-4 w-4" />
                  Check
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}