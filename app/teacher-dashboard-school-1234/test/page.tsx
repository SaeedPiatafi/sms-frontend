// app/teacher-dashboard-school-1234/test/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Filter,
  Calendar,
  BookOpen,
  Users,
  CheckCircle,
  Plus,
  ChevronDown,
  FileCheck,
  FileText,
  Hash,
  Percent,
  X,
  Award,
  BarChart3,
  CalendarDays
} from 'lucide-react';

// Mock data for tests
const mockTests = [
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
    status: 'pending',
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
    status: 'pending',
    color: 'bg-gradient-to-br from-emerald-500 to-emerald-600'
  },
  {
    id: '5',
    title: 'Mathematics Calculus Test',
    subject: 'Mathematics',
    class: '11A',
    totalMarks: 75,
    passingMarks: 30,
    date: '2024-03-22',
    testType: 'mixed',
    status: 'pending',
    color: 'bg-gradient-to-br from-blue-500 to-blue-600'
  },
  {
    id: '6',
    title: 'English Comprehension',
    subject: 'English',
    class: '10A',
    totalMarks: 70,
    passingMarks: 28,
    date: '2024-03-05',
    testType: 'descriptive',
    status: 'checked',
    color: 'bg-gradient-to-br from-red-500 to-red-600'
  },
  {
    id: '7',
    title: 'History Ancient Civilizations',
    subject: 'History',
    class: '9A',
    totalMarks: 55,
    passingMarks: 22,
    date: '2024-03-25',
    testType: 'mixed',
    status: 'pending',
    color: 'bg-gradient-to-br from-amber-500 to-amber-600'
  },
  {
    id: '8',
    title: 'Geography Climate Zones',
    subject: 'Geography',
    class: '11C',
    totalMarks: 40,
    passingMarks: 16,
    date: '2024-03-08',
    testType: 'mcqs',
    status: 'checked',
    color: 'bg-gradient-to-br from-teal-500 to-teal-600'
  },
];

export default function TestManagementPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSubject, setFilterSubject] = useState('all');
  const [filterClass, setFilterClass] = useState('all');
  const [tests, setTests] = useState(mockTests);
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState({
    totalTests: 0,
    pendingTests: 0,
    completedTests: 0,
    checkedTests: 0
  });

  // Extract unique subjects and classes for filters
  const uniqueSubjects = Array.from(new Set(mockTests.map(test => test.subject)));
  const uniqueClasses = Array.from(new Set(mockTests.map(test => test.class)));

  // Calculate stats
  useEffect(() => {
    const totalTests = mockTests.length;
    const pendingTests = mockTests.filter(t => t.status === 'pending').length;
    const completedTests = mockTests.filter(t => t.status === 'completed').length;
    const checkedTests = mockTests.filter(t => t.status === 'checked').length;

    setStats({
      totalTests,
      pendingTests,
      completedTests,
      checkedTests
    });
  }, []);

  // Apply filters and search
  useEffect(() => {
    let filtered = [...mockTests];

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(test =>
        test.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        test.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        test.class.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(test => test.status === filterStatus);
    }

    // Apply subject filter
    if (filterSubject !== 'all') {
      filtered = filtered.filter(test => test.subject === filterSubject);
    }

    // Apply class filter
    if (filterClass !== 'all') {
      filtered = filtered.filter(test => test.class === filterClass);
    }

    setTests(filtered);
  }, [searchQuery, filterStatus, filterSubject, filterClass]);

  const handleCheckResult = (testId: string, classId: string) => {
    router.push(`/teacher-dashboard-school-1234/test/${testId}/results?class=${classId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'checked': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-3.5 w-3.5" />;
      case 'pending': return <CalendarDays className="h-3.5 w-3.5" />;
      case 'checked': return <FileCheck className="h-3.5 w-3.5" />;
      default: return null;
    }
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
      case 'mcqs': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'descriptive': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'mixed': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterStatus('all');
    setFilterSubject('all');
    setFilterClass('all');
    setShowFilters(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My Tests</h1>
            <p className="text-gray-600 mt-2 text-sm md:text-base">Manage all your created tests</p>
          </div>
          
          <button
            onClick={() => router.push('/teacher-dashboard-school-1234/test/create')}
            className="flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm md:text-base font-medium shadow-sm"
          >
            <Plus className="h-4 w-4 md:h-5 md:w-5" />
            <span>Create New Test</span>
          </button>
        </div>
      </div>

      {/* Stats Cards - Now 4 cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {/* Total Tests */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Tests</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1">{stats.totalTests}</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
              <Award className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Pending Tests */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Pending</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1">{stats.pendingTests}</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-amber-50 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-amber-600" />
            </div>
          </div>
        </div>

        {/* Completed Tests */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Completed</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1">{stats.completedTests}</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Checked Tests */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Checked</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1">{stats.checkedTests}</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <FileCheck className="h-5 w-5 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-xl p-4 md:p-5 mb-6 shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tests by title, subject, or class..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                showFilters 
                  ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                  : 'bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100'
              }`}
            >
              <Filter className="h-4 w-4" />
              <span className="hidden sm:inline">Filters</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {(searchQuery || filterStatus !== 'all' || filterSubject !== 'all' || filterClass !== 'all') && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-2 px-4 py-2.5 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg text-sm font-medium"
              >
                <X className="h-4 w-4" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200 animate-slideDown">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="checked">Checked</option>
                </select>
              </div>

              {/* Subject Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <select
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  value={filterSubject}
                  onChange={(e) => setFilterSubject(e.target.value)}
                >
                  <option value="all">All Subjects</option>
                  {uniqueSubjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>

              {/* Class Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
                <select
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  value={filterClass}
                  onChange={(e) => setFilterClass(e.target.value)}
                >
                  <option value="all">All Classes</option>
                  {uniqueClasses.map(cls => (
                    <option key={cls} value={cls}>Grade {cls}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tests List */}
      {tests.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-gray-200">
          <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-blue-50 flex items-center justify-center">
            <FileText className="h-8 w-8 text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No tests found</h3>
          <p className="text-gray-600 mb-6">
            {searchQuery || filterStatus !== 'all' ? 'No tests match your search criteria.' : 'You haven\'t created any tests yet.'}
          </p>
          <button
            onClick={() => router.push('/teacher-dashboard-school-1234/test/create')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus className="h-4 w-4" />
            Create Your First Test
          </button>
        </div>
      ) : (
        <>
          {/* Results Count */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">
              All Tests <span className="text-gray-500">({tests.length})</span>
            </h2>
            <div className="text-sm text-gray-500">
              Showing {tests.length} tests
            </div>
          </div>

          {/* Tests Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {tests.map((test) => (
              <div key={test.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className={`h-12 w-12 rounded-lg ${test.color} flex items-center justify-center flex-shrink-0`}>
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-base truncate">{test.title}</h3>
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
                      <Hash className="h-4 w-4 text-gray-500" />
                      <span className="text-xs text-gray-500">Total Marks</span>
                    </div>
                    <div className="text-base font-bold text-gray-900">{test.totalMarks}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Percent className="h-4 w-4 text-gray-500" />
                      <span className="text-xs text-gray-500">Passing Marks</span>
                    </div>
                    <div className="text-base font-bold text-gray-900">{test.passingMarks}</div>
                  </div>
                </div>

                {/* Badges and Date */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex flex-wrap gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${getStatusColor(test.status)}`}>
                      {getStatusIcon(test.status)}
                      {test.status.charAt(0).toUpperCase() + test.status.slice(1)}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${getTestTypeColor(test.testType)}`}>
                      {getTestTypeIcon(test.testType)}
                      {test.testType.charAt(0).toUpperCase() + test.testType.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    {new Date(test.date).toLocaleDateString()}
                  </div>
                </div>

                {/* Result Button - Shows for both completed and checked tests */}
                {(test.status === 'completed' || test.status === 'checked') && (
                  <button
                    onClick={() => handleCheckResult(test.id, test.class)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                  >
                    <FileCheck className="h-4 w-4" />
                    Results
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* CSS for animation */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}