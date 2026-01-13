// app/teacher-dashboard-school-1234/reports/student/page.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  ChevronDown,
  Download,
  Printer,
  Mail,
  Eye,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Award,
  Target,
  Clock,
  Calendar,
  FileText,
  User,
  CheckCircle,
  XCircle,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ExternalLink,
  PieChart,
  LineChart,
  Hash,
  Percent,
  BookOpen
} from 'lucide-react';

interface StudentPerformance {
  id: string;
  studentId: string;
  name: string;
  className: string;
  subject: string;
  overallGrade: string;
  averageScore: number;
  attendance: number;
  assignmentsSubmitted: number;
  assignmentsTotal: number;
  testsTaken: number;
  testsTotal: number;
  lastTestScore?: number;
  lastTestDate?: string;
  improvement: number; // percentage improvement
  status: 'improving' | 'declining' | 'stable';
  weakTopics: string[];
  strongTopics: string[];
}

interface ClassPerformance {
  className: string;
  subject: string;
  averageScore: number;
  totalStudents: number;
  attendanceRate: number;
  assignmentsCompletion: number;
  testsCompletion: number;
  topStudents: string[];
  bottomStudents: string[];
}

export default function StudentPerformanceReportPage() {
  // Teacher's current classes and subjects
  const teacherClasses = [
    { id: '12A', name: 'Grade 12-A', subject: 'Mathematics', students: 31 },
    { id: '11B', name: 'Grade 11-B', subject: 'Mathematics', students: 28 },
    { id: '10A', name: 'Grade 10-A', subject: 'Mathematics', students: 32 }
  ];

  const [selectedClass, setSelectedClass] = useState(teacherClasses[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('averageScore');
  const [viewMode, setViewMode] = useState<'list' | 'detailed'>('list');
  
  const [studentPerformances, setStudentPerformances] = useState<StudentPerformance[]>([
    {
      id: '1',
      studentId: 'STU001',
      name: 'John Smith',
      className: 'Grade 12-A',
      subject: 'Mathematics',
      overallGrade: 'A',
      averageScore: 88.5,
      attendance: 94,
      assignmentsSubmitted: 8,
      assignmentsTotal: 10,
      testsTaken: 5,
      testsTotal: 6,
      lastTestScore: 92,
      lastTestDate: '2024-12-10',
      improvement: 12.5,
      status: 'improving',
      weakTopics: ['Trigonometry', 'Calculus'],
      strongTopics: ['Algebra', 'Geometry']
    },
    {
      id: '2',
      studentId: 'STU002',
      name: 'Sarah Johnson',
      className: 'Grade 12-A',
      subject: 'Mathematics',
      overallGrade: 'B+',
      averageScore: 82.3,
      attendance: 98,
      assignmentsSubmitted: 10,
      assignmentsTotal: 10,
      testsTaken: 6,
      testsTotal: 6,
      lastTestScore: 85,
      lastTestDate: '2024-12-10',
      improvement: 5.2,
      status: 'improving',
      weakTopics: ['Statistics'],
      strongTopics: ['Calculus', 'Algebra']
    },
    {
      id: '3',
      studentId: 'STU003',
      name: 'Michael Brown',
      className: 'Grade 12-A',
      subject: 'Mathematics',
      overallGrade: 'C',
      averageScore: 68.7,
      attendance: 85,
      assignmentsSubmitted: 6,
      assignmentsTotal: 10,
      testsTaken: 4,
      testsTotal: 6,
      lastTestScore: 65,
      lastTestDate: '2024-12-10',
      improvement: -2.3,
      status: 'declining',
      weakTopics: ['Calculus', 'Trigonometry'],
      strongTopics: ['Basic Algebra']
    },
    {
      id: '4',
      studentId: 'STU004',
      name: 'Emma Wilson',
      className: 'Grade 12-A',
      subject: 'Mathematics',
      overallGrade: 'A-',
      averageScore: 86.2,
      attendance: 96,
      assignmentsSubmitted: 9,
      assignmentsTotal: 10,
      testsTaken: 6,
      testsTotal: 6,
      lastTestScore: 88,
      lastTestDate: '2024-12-10',
      improvement: 8.1,
      status: 'improving',
      weakTopics: ['Probability'],
      strongTopics: ['Geometry', 'Algebra']
    },
    {
      id: '5',
      studentId: 'STU005',
      name: 'David Lee',
      className: 'Grade 12-A',
      subject: 'Mathematics',
      overallGrade: 'B',
      averageScore: 75.4,
      attendance: 92,
      assignmentsSubmitted: 8,
      assignmentsTotal: 10,
      testsTaken: 5,
      testsTotal: 6,
      lastTestScore: 78,
      lastTestDate: '2024-12-10',
      improvement: 0,
      status: 'stable',
      weakTopics: ['Complex Numbers'],
      strongTopics: ['Statistics', 'Geometry']
    }
  ]);

  const [classPerformance, setClassPerformance] = useState<ClassPerformance>({
    className: 'Grade 12-A',
    subject: 'Mathematics',
    averageScore: 80.2,
    totalStudents: 31,
    attendanceRate: 93,
    assignmentsCompletion: 85,
    testsCompletion: 88,
    topStudents: ['John Smith', 'Emma Wilson', 'Sarah Johnson'],
    bottomStudents: ['Michael Brown', 'James Wilson', 'Sophia Garcia']
  });

  const [filteredStudents, setFilteredStudents] = useState<StudentPerformance[]>(studentPerformances);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  useEffect(() => {
    let filtered = studentPerformances;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(student => student.status === filterStatus);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'averageScore':
          return b.averageScore - a.averageScore;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'attendance':
          return b.attendance - a.attendance;
        case 'improvement':
          return b.improvement - a.improvement;
        default:
          return 0;
      }
    });

    setFilteredStudents(filtered);
  }, [searchTerm, filterStatus, sortBy, studentPerformances]);

  const handleSelectStudent = (studentId: string) => {
    if (selectedStudents.includes(studentId)) {
      setSelectedStudents(selectedStudents.filter(id => id !== studentId));
    } else {
      setSelectedStudents([...selectedStudents, studentId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedStudents.length === filteredStudents.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(filteredStudents.map(s => s.id));
    }
  };

  const handleGenerateReport = async (type: 'pdf' | 'excel' | 'print') => {
    setIsGeneratingReport(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const studentsToExport = selectedStudents.length > 0 
      ? studentPerformances.filter(s => selectedStudents.includes(s.id))
      : studentPerformances;
    
    const reportData = {
      class: selectedClass.name,
      subject: selectedClass.subject,
      date: new Date().toISOString(),
      students: studentsToExport,
      classPerformance,
      teacher: 'John Doe'
    };
    
    console.log(`Generating ${type} report:`, reportData);
    
    alert(`${type.toUpperCase()} report generated successfully!`);
    setIsGeneratingReport(false);
    
    if (type === 'print') {
      window.print();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'improving': return 'text-green-600 bg-green-50';
      case 'declining': return 'text-red-600 bg-red-50';
      case 'stable': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': case 'A+': case 'A-': return 'text-green-600 bg-green-50';
      case 'B': case 'B+': case 'B-': return 'text-blue-600 bg-blue-50';
      case 'C': case 'C+': case 'C-': return 'text-yellow-600 bg-yellow-50';
      case 'D': case 'D+': case 'D-': return 'text-orange-600 bg-orange-50';
      case 'F': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short'
    });
  };

  const calculateAssignmentCompletion = (student: StudentPerformance) => {
    return (student.assignmentsSubmitted / student.assignmentsTotal) * 100;
  };

  const calculateTestCompletion = (student: StudentPerformance) => {
    return (student.testsTaken / student.testsTotal) * 100;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 md:p-6" suppressHydrationWarning>
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-3xl font-bold text-gray-900">Student Performance Reports</h1>
            <p className="text-gray-600 mt-1 text-sm md:text-base">View and analyze student performance in your subject</p>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
              <RefreshCw className="h-4 w-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Class Selection & Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Select Class & Subject</h2>
            <div className="flex flex-wrap gap-2">
              {teacherClasses.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => setSelectedClass(cls)}
                  className={`px-4 py-2 rounded-lg border transition-colors text-sm ${
                    selectedClass.id === cls.id
                      ? 'bg-blue-500 text-white border-blue-500'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {cls.name} - {cls.subject}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleGenerateReport('print')}
              disabled={isGeneratingReport}
              className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
            >
              <Printer className="h-4 w-4" />
              <span className="hidden sm:inline">Print</span>
            </button>
            
            <button
              onClick={() => handleGenerateReport('excel')}
              disabled={isGeneratingReport}
              className="flex items-center gap-2 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export Excel</span>
              <span className="sm:hidden">Excel</span>
            </button>
            
            <button
              onClick={() => handleGenerateReport('pdf')}
              disabled={isGeneratingReport}
              className="flex items-center gap-2 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>

        {/* Class Performance Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs sm:text-sm text-blue-600">Class Average</div>
                <div className="text-lg sm:text-xl font-bold text-blue-800">{classPerformance.averageScore.toFixed(1)}%</div>
              </div>
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-green-50 p-3 rounded-lg border border-green-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs sm:text-sm text-green-600">Attendance Rate</div>
                <div className="text-lg sm:text-xl font-bold text-green-800">{classPerformance.attendanceRate}%</div>
              </div>
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-green-400" />
            </div>
          </div>

          <div className="bg-purple-50 p-3 rounded-lg border border-purple-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs sm:text-sm text-purple-600">Assignments Done</div>
                <div className="text-lg sm:text-xl font-bold text-purple-800">{classPerformance.assignmentsCompletion}%</div>
              </div>
              <FileText className="h-6 w-6 sm:h-8 sm:w-8 text-purple-400" />
            </div>
          </div>

          <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs sm:text-sm text-yellow-600">Tests Completed</div>
                <div className="text-lg sm:text-xl font-bold text-yellow-800">{classPerformance.testsCompletion}%</div>
              </div>
              <Award className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-400" />
            </div>
          </div>
        </div>

        {/* Class Insights */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-3 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2 text-sm md:text-base">Top Performers</h3>
            <div className="space-y-2">
              {classPerformance.topStudents.map((student, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">{student}</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Top</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2 text-sm md:text-base">Need Attention</h3>
            <div className="space-y-2">
              {classPerformance.bottomStudents.map((student, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">{student}</span>
                  <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Needs Help</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Student List Controls */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search students by name or ID..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <select
                className="pl-3 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="improving">Improving</option>
                <option value="declining">Declining</option>
                <option value="stable">Stable</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                className="pl-3 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="averageScore">Sort by Score</option>
                <option value="name">Sort by Name</option>
                <option value="attendance">Sort by Attendance</option>
                <option value="improvement">Sort by Improvement</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>

            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 text-sm ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}
              >
                List
              </button>
              <button
                onClick={() => setViewMode('detailed')}
                className={`px-3 py-2 text-sm ${viewMode === 'detailed' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}
              >
                Detailed
              </button>
            </div>
          </div>
        </div>

        {/* Selection Controls */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="h-4 w-4 text-blue-600 rounded"
                checked={selectedStudents.length === filteredStudents.length && filteredStudents.length > 0}
                onChange={handleSelectAll}
              />
              <span className="text-sm text-gray-700">Select All</span>
            </label>
            
            {selectedStudents.length > 0 && (
              <span className="text-sm text-blue-600">
                {selectedStudents.length} student(s) selected
              </span>
            )}
          </div>
          
          <div className="text-sm text-gray-600">
            Showing {filteredStudents.length} of {studentPerformances.length} students
          </div>
        </div>
      </div>

      {/* Student Performance List */}
      <div className="space-y-3">
        {filteredStudents.map((student) => (
          <div key={student.id} className="bg-white rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
            <div className="p-4">
              {/* Student Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                <div className="flex items-start gap-3 flex-1">
                  {/* Checkbox */}
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 text-blue-600 rounded"
                    checked={selectedStudents.includes(student.id)}
                    onChange={() => handleSelectStudent(student.id)}
                  />
                  
                  {/* Student Info */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 text-base">{student.name}</h3>
                      <span className="text-sm text-gray-500">({student.studentId})</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getGradeColor(student.overallGrade)}`}>
                        Grade: {student.overallGrade}
                      </span>
                    </div>
                    
                    {/* Quick Stats */}
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <BarChart3 className="h-3 w-3" />
                        <span>Avg: <strong>{student.averageScore.toFixed(1)}%</strong></span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>Attendance: <strong>{student.attendance}%</strong></span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        <span>Assignments: <strong>{student.assignmentsSubmitted}/{student.assignmentsTotal}</strong></span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Award className="h-3 w-3" />
                        <span>Tests: <strong>{student.testsTaken}/{student.testsTotal}</strong></span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Status & Actions */}
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(student.status)} flex items-center gap-1`}>
                    {student.improvement >= 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {student.improvement >= 0 ? '+' : ''}{student.improvement.toFixed(1)}%
                  </span>
                  
                  <button className="p-1.5 text-gray-400 hover:text-gray-600">
                    <Eye className="h-4 w-4" />
                  </button>
                  
                  <button className="p-1.5 text-gray-400 hover:text-gray-600">
                    <Mail className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                <div>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Assignment Completion</span>
                    <span>{calculateAssignmentCompletion(student).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-blue-500 h-1.5 rounded-full"
                      style={{ width: `${calculateAssignmentCompletion(student)}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Test Completion</span>
                    <span>{calculateTestCompletion(student).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-green-500 h-1.5 rounded-full"
                      style={{ width: `${calculateTestCompletion(student)}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Last Test Score</span>
                    <span>{student.lastTestScore ? `${student.lastTestScore}%` : 'N/A'}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-purple-500 h-1.5 rounded-full"
                      style={{ width: `${student.lastTestScore || 0}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Attendance</span>
                    <span>{student.attendance}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-yellow-500 h-1.5 rounded-full"
                      style={{ width: `${student.attendance}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Topics & Details (Expanded on detailed view) */}
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <div className="text-xs font-medium text-gray-500 mb-1">Strong Topics</div>
                        <div className="flex flex-wrap gap-1">
                          {student.strongTopics.map((topic, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded">
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-xs font-medium text-gray-500 mb-1">Needs Improvement</div>
                        <div className="flex flex-wrap gap-1">
                          {student.weakTopics.map((topic, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded">
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button className="text-xs px-3 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                      View Full Report
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-gray-600">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Loading State */}
      {isGeneratingReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent"></div>
              <span className="text-gray-700">Generating report...</span>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      {filteredStudents.length > 0 && (
        <div className="mt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Showing {filteredStudents.length} students in {selectedClass.name} - {selectedClass.subject}
            </div>
            
            <div className="flex items-center gap-1">
              <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 flex items-center gap-1">
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Previous</span>
              </button>
              
              <div className="flex items-center gap-1">
                <button className="px-3 py-1.5 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 min-w-[2rem]">
                  1
                </button>
                <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 min-w-[2rem]">
                  2
                </button>
                <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 min-w-[2rem]">
                  3
                </button>
              </div>
              
              <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 flex items-center gap-1">
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}