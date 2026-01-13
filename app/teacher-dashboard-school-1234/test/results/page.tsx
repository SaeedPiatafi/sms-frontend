// app/teacher-dashboard-school-1234/test/[id]/results/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  Search,
  Filter,
  Download,
  Award,
  TrendingUp,
  TrendingDown,
  Star,
  CheckCircle,
  XCircle,
  Medal,
  User,
  Hash,
  Percent,
  Users,
  Calendar,
  BookOpen,
  ChevronUp,
  ChevronDown,
  Crown,
  Trophy,
  Target,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

// Mock data for student results - 30 students
const allStudentResults = [
  { id: '1', studentId: 'STU001', name: 'John Smith', rollNumber: '25', marksObtained: 92, percentage: 92, status: 'excellent', rank: 1 },
  { id: '2', studentId: 'STU002', name: 'Sarah Johnson', rollNumber: '12', marksObtained: 88, percentage: 88, status: 'excellent', rank: 2 },
  { id: '3', studentId: 'STU003', name: 'Michael Brown', rollNumber: '08', marksObtained: 85, percentage: 85, status: 'excellent', rank: 3 },
  { id: '4', studentId: 'STU004', name: 'Emily Davis', rollNumber: '19', marksObtained: 78, percentage: 78, status: 'pass', rank: 4 },
  { id: '5', studentId: 'STU005', name: 'David Wilson', rollNumber: '03', marksObtained: 72, percentage: 72, status: 'pass', rank: 5 },
  { id: '6', studentId: 'STU006', name: 'Lisa Anderson', rollNumber: '21', marksObtained: 65, percentage: 65, status: 'pass', rank: 6 },
  { id: '7', studentId: 'STU007', name: 'Robert Taylor', rollNumber: '15', marksObtained: 58, percentage: 58, status: 'pass', rank: 7 },
  { id: '8', studentId: 'STU008', name: 'Jessica Martinez', rollNumber: '30', marksObtained: 48, percentage: 48, status: 'pass', rank: 8 },
  { id: '9', studentId: 'STU009', name: 'William Thomas', rollNumber: '05', marksObtained: 38, percentage: 38, status: 'fail', rank: 9 },
  { id: '10', studentId: 'STU010', name: 'Amanda Garcia', rollNumber: '17', marksObtained: 28, percentage: 28, status: 'fail', rank: 10 },
  { id: '11', studentId: 'STU011', name: 'Daniel Lee', rollNumber: '14', marksObtained: 95, percentage: 95, status: 'excellent', rank: 11 },
  { id: '12', studentId: 'STU012', name: 'Sophia Clark', rollNumber: '22', marksObtained: 82, percentage: 82, status: 'pass', rank: 12 },
  { id: '13', studentId: 'STU013', name: 'James White', rollNumber: '07', marksObtained: 76, percentage: 76, status: 'pass', rank: 13 },
  { id: '14', studentId: 'STU014', name: 'Olivia Harris', rollNumber: '29', marksObtained: 68, percentage: 68, status: 'pass', rank: 14 },
  { id: '15', studentId: 'STU015', name: 'Benjamin Scott', rollNumber: '11', marksObtained: 54, percentage: 54, status: 'pass', rank: 15 },
  { id: '16', studentId: 'STU016', name: 'Mia Turner', rollNumber: '04', marksObtained: 42, percentage: 42, status: 'pass', rank: 16 },
  { id: '17', studentId: 'STU017', name: 'Henry Parker', rollNumber: '18', marksObtained: 36, percentage: 36, status: 'fail', rank: 17 },
  { id: '18', studentId: 'STU018', name: 'Charlotte King', rollNumber: '26', marksObtained: 31, percentage: 31, status: 'fail', rank: 18 },
  { id: '19', studentId: 'STU019', name: 'Alexander Wright', rollNumber: '02', marksObtained: 89, percentage: 89, status: 'excellent', rank: 19 },
  { id: '20', studentId: 'STU020', name: 'Grace Lewis', rollNumber: '13', marksObtained: 84, percentage: 84, status: 'pass', rank: 20 },
  { id: '21', studentId: 'STU021', name: 'Samuel Walker', rollNumber: '27', marksObtained: 77, percentage: 77, status: 'pass', rank: 21 },
  { id: '22', studentId: 'STU022', name: 'Chloe Hall', rollNumber: '09', marksObtained: 69, percentage: 69, status: 'pass', rank: 22 },
  { id: '23', studentId: 'STU023', name: 'Joseph Allen', rollNumber: '24', marksObtained: 62, percentage: 62, status: 'pass', rank: 23 },
  { id: '24', studentId: 'STU024', name: 'Ella Young', rollNumber: '06', marksObtained: 55, percentage: 55, status: 'pass', rank: 24 },
  { id: '25', studentId: 'STU025', name: 'Matthew Hernandez', rollNumber: '20', marksObtained: 47, percentage: 47, status: 'pass', rank: 25 },
  { id: '26', studentId: 'STU026', name: 'Victoria Nelson', rollNumber: '28', marksObtained: 39, percentage: 39, status: 'fail', rank: 26 },
  { id: '27', studentId: 'STU027', name: 'Andrew Carter', rollNumber: '01', marksObtained: 33, percentage: 33, status: 'fail', rank: 27 },
  { id: '28', studentId: 'STU028', name: 'Ava Mitchell', rollNumber: '16', marksObtained: 29, percentage: 29, status: 'fail', rank: 28 },
  { id: '29', studentId: 'STU029', name: 'Christopher Perez', rollNumber: '23', marksObtained: 86, percentage: 86, status: 'excellent', rank: 29 },
  { id: '30', studentId: 'STU030', name: 'Abigail Roberts', rollNumber: '10', marksObtained: 80, percentage: 80, status: 'pass', rank: 30 },
];

// Test details
const testDetails = {
  id: '1',
  title: 'Mathematics Mid-term Assessment',
  subject: 'Mathematics',
  class: '10A',
  totalMarks: 100,
  passingMarks: 40,
  date: '2024-03-15',
  totalStudents: 30
};

export default function ResultsPage() {
  const router = useRouter();
  const params = useParams();
  const testId = params.id;

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('rank');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [results, setResults] = useState(allStudentResults);
  const [filteredResults, setFilteredResults] = useState(allStudentResults);
  const [stats, setStats] = useState({
    avgScore: 0,
    topScore: 0,
    lowScore: 0
  });

  const studentsPerPage = 10;
  const totalPages = Math.ceil(filteredResults.length / studentsPerPage);

  // Calculate pagination
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = filteredResults.slice(indexOfFirstStudent, indexOfLastStudent);

  // Calculate stats
  useEffect(() => {
    const scores = filteredResults.map(r => r.percentage);
    const avgScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
    const topScore = Math.max(...scores);
    const lowScore = Math.min(...scores);

    setStats({
      avgScore: Math.round(avgScore),
      topScore,
      lowScore
    });
  }, [filteredResults]);

  // Apply filters and search
  useEffect(() => {
    let filtered = [...allStudentResults];

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(student =>
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(student => student.status === filterStatus);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'rollNumber':
          aValue = parseInt(a.rollNumber);
          bValue = parseInt(b.rollNumber);
          break;
        case 'marksObtained':
          aValue = a.marksObtained;
          bValue = b.marksObtained;
          break;
        case 'percentage':
          aValue = a.percentage;
          bValue = b.percentage;
          break;
        case 'rank':
        default:
          aValue = a.rank;
          bValue = b.rank;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredResults(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [searchQuery, filterStatus, sortBy, sortOrder]);

  const toggleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'pass': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'fail': return 'bg-rose-50 text-rose-700 border-rose-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent': return <Star className="h-3.5 w-3.5" />;
      case 'pass': return <CheckCircle className="h-3.5 w-3.5" />;
      case 'fail': return <XCircle className="h-3.5 w-3.5" />;
      default: return null;
    }
  };

  const topThreeStudents = allStudentResults.slice(0, 3);

  // Pagination controls
  const goToPage = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Generate page numbers
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    
    return pageNumbers;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Tests</span>
        </button>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Test Results</h1>
            <p className="text-gray-600 mt-2 text-sm md:text-base">
              {testDetails.title} • Grade {testDetails.class}
            </p>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 shadow-sm">
            <Download className="h-4 w-4" />
            <span className="text-sm font-medium">Export Results</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {/* Average Score */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Average Score</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.avgScore}%</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Top Score */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Top Score</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.topScore}%</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Trophy className="h-5 w-5 text-emerald-600" />
            </div>
          </div>
        </div>

        {/* Low Score */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Low Score</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.lowScore}%</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-amber-50 flex items-center justify-center">
              <TrendingDown className="h-5 w-5 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Test Info and Top Performers - Full Width */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Test Information - Full Width */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Test Information</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <BookOpen className="h-4 w-4 text-gray-500" />
                <span className="text-xs text-gray-500">Subject</span>
              </div>
              <div className="text-sm font-medium text-gray-900">{testDetails.subject}</div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-xs text-gray-500">Class</span>
              </div>
              <div className="text-sm font-medium text-gray-900">Grade {testDetails.class}</div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Hash className="h-4 w-4 text-gray-500" />
                <span className="text-xs text-gray-500">Total Marks</span>
              </div>
              <div className="text-sm font-medium text-gray-900">{testDetails.totalMarks}</div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Target className="h-4 w-4 text-gray-500" />
                <span className="text-xs text-gray-500">Passing Marks</span>
              </div>
              <div className="text-sm font-medium text-gray-900">{testDetails.passingMarks}</div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-xs text-gray-500">Test Date</span>
              </div>
              <div className="text-sm font-medium text-gray-900">
                {new Date(testDetails.date).toLocaleDateString()}
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Award className="h-4 w-4 text-gray-500" />
                <span className="text-xs text-gray-500">Total Students</span>
              </div>
              <div className="text-sm font-medium text-gray-900">{testDetails.totalStudents}</div>
            </div>
          </div>
        </div>

        {/* Top 3 Students - Full Width */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 shadow-sm border border-amber-200">
          <div className="flex items-center gap-2 mb-4">
            <Crown className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-semibold text-gray-900">Top Performers</h2>
          </div>
          
          <div className="space-y-3">
            {topThreeStudents.map((student, index) => (
              <div key={student.id} className="bg-white/80 backdrop-blur-sm rounded-lg p-3 border border-amber-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                      index === 0 ? 'bg-amber-100 text-amber-700' :
                      index === 1 ? 'bg-gray-100 text-gray-600' :
                      'bg-orange-100 text-orange-600'
                    }`}>
                      <Medal className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{student.name}</div>
                      <div className="text-xs text-gray-500">Roll: {student.rollNumber}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900">{student.percentage}%</div>
                    <div className="text-xs text-gray-500">
                      {student.marksObtained}/{testDetails.totalMarks} marks
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Results Table Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Search and Filter Header */}
        <div className="p-4 md:p-5 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search students by name or roll number..."
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Students</option>
                <option value="excellent">Excellent</option>
                <option value="pass">Passed</option>
                <option value="fail">Failed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="px-4 md:px-5 py-3 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {indexOfFirstStudent + 1}-{Math.min(indexOfLastStudent, filteredResults.length)} of {filteredResults.length} students
            </div>
            <div className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => toggleSort('rank')}
                >
                  <div className="flex items-center gap-1">
                    Rank
                    {sortBy === 'rank' && (
                      sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => toggleSort('name')}
                >
                  <div className="flex items-center gap-1">
                    Student Name
                    {sortBy === 'name' && (
                      sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => toggleSort('marksObtained')}
                >
                  <div className="flex items-center gap-1">
                    Marks
                    {sortBy === 'marksObtained' && (
                      sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => toggleSort('percentage')}
                >
                  <div className="flex items-center gap-1">
                    Percentage
                    {sortBy === 'percentage' && (
                      sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                        student.rank === 1 ? 'bg-amber-100 text-amber-700' :
                        student.rank === 2 ? 'bg-gray-100 text-gray-700' :
                        student.rank === 3 ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        <span className="text-sm font-bold">{student.rank}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                        <User className="h-4 w-4 text-gray-500" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{student.name}</div>
                        <div className="text-xs text-gray-500">Roll: {student.rollNumber}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {student.marksObtained}/{testDetails.totalMarks}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-sm font-bold text-gray-900">{student.percentage}%</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(student.status)}`}>
                      {getStatusIcon(student.status)}
                      {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards View */}
        <div className="md:hidden divide-y divide-gray-200">
          {currentStudents.map((student) => (
            <div key={student.id} className="p-4 hover:bg-gray-50">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    student.rank === 1 ? 'bg-amber-100 text-amber-700' :
                    student.rank === 2 ? 'bg-gray-100 text-gray-700' :
                    student.rank === 3 ? 'bg-orange-100 text-orange-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    <span className="text-sm font-bold">{student.rank}</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{student.name}</div>
                    <div className="text-sm text-gray-500">Roll: {student.rollNumber}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{student.percentage}%</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-1">Marks</div>
                  <div className="text-sm font-semibold">{student.marksObtained}/{testDetails.totalMarks}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-1">Status</div>
                  <div>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
                      {getStatusIcon(student.status)}
                      {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredResults.length === 0 && (
          <div className="p-8 text-center">
            <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <Users className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No students found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Pagination */}
        {filteredResults.length > 0 && (
          <div className="px-4 md:px-5 py-4 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-sm text-gray-500">
                Page {currentPage} of {totalPages} • {filteredResults.length} students
              </div>
              
              <div className="flex items-center gap-2">
                {/* Previous Button */}
                <button
                  onClick={prevPage}
                  disabled={currentPage === 1}
                  className={`p-2 rounded-lg border ${
                    currentPage === 1
                      ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Page Numbers */}
                <div className="flex items-center gap-1">
                  {getPageNumbers().map((pageNumber) => (
                    <button
                      key={pageNumber}
                      onClick={() => goToPage(pageNumber)}
                      className={`h-9 w-9 flex items-center justify-center rounded-lg text-sm font-medium ${
                        currentPage === pageNumber
                          ? 'bg-blue-600 text-white'
                          : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  ))}
                  
                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <>
                      <span className="px-2 text-gray-400">...</span>
                      <button
                        onClick={() => goToPage(totalPages)}
                        className={`h-9 w-9 flex items-center justify-center rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50`}
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                </div>

                {/* Next Button */}
                <button
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className={`p-2 rounded-lg border ${
                    currentPage === totalPages
                      ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}