// app/teacher-dashboard-school-1234/reports/student-class/page.tsx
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
  Users,
  FileText,
  Calendar,
  Award,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ExternalLink,
  User,
  CheckCircle,
  XCircle,
  MoreVertical,
  BookOpen,
  Clock,
  Target,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

interface StudentReport {
  id: string;
  studentId: string;
  name: string;
  className: string;
  subject: string;
  attendance: number;
  assignments: {
    submitted: number;
    total: number;
    averageScore: number;
  };
  tests: {
    taken: number;
    total: number;
    averageScore: number;
    bestScore: number;
    worstScore: number;
  };
  overallGrade: string;
  overallScore: number;
  lastUpdated: string;
  status: 'excellent' | 'good' | 'average' | 'poor' | 'at-risk';
  weakAreas: string[];
  strengths: string[];
  teacherComments?: string;
}

interface ClassReport {
  className: string;
  subject: string;
  teacherName: string;
  academicYear: string;
  totalStudents: number;
  classAverage: number;
  attendanceRate: number;
  assignmentCompletion: number;
  testCompletion: number;
}

export default function StudentClassReportsPage() {
  // Teacher's current classes (from timetable)
  const teacherClasses = [
    { id: '12A', name: 'Grade 12-A', subject: 'Mathematics', students: 31 },
    { id: '11B', name: 'Grade 11-B', subject: 'Mathematics', students: 28 },
    { id: '10A', name: 'Grade 10-A', subject: 'Mathematics', students: 32 }
  ];

  const [selectedClass, setSelectedClass] = useState(teacherClasses[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'cards'>('list');
  
  const [studentReports, setStudentReports] = useState<StudentReport[]>([
    {
      id: '1',
      studentId: 'STU001',
      name: 'John Smith',
      className: 'Grade 12-A',
      subject: 'Mathematics',
      attendance: 94,
      assignments: {
        submitted: 8,
        total: 10,
        averageScore: 88
      },
      tests: {
        taken: 5,
        total: 6,
        averageScore: 85,
        bestScore: 92,
        worstScore: 78
      },
      overallGrade: 'A',
      overallScore: 88.5,
      lastUpdated: '2024-12-10',
      status: 'excellent',
      weakAreas: ['Trigonometry', 'Complex Numbers'],
      strengths: ['Algebra', 'Geometry', 'Calculus Basics'],
      teacherComments: 'Excellent performance. Shows strong analytical skills.'
    },
    {
      id: '2',
      studentId: 'STU002',
      name: 'Sarah Johnson',
      className: 'Grade 12-A',
      subject: 'Mathematics',
      attendance: 98,
      assignments: {
        submitted: 10,
        total: 10,
        averageScore: 82
      },
      tests: {
        taken: 6,
        total: 6,
        averageScore: 83,
        bestScore: 88,
        worstScore: 75
      },
      overallGrade: 'B+',
      overallScore: 82.3,
      lastUpdated: '2024-12-10',
      status: 'good',
      weakAreas: ['Statistics'],
      strengths: ['Calculus', 'Algebra'],
      teacherComments: 'Consistent performer. Needs improvement in statistics.'
    },
    {
      id: '3',
      studentId: 'STU003',
      name: 'Michael Brown',
      className: 'Grade 12-A',
      subject: 'Mathematics',
      attendance: 85,
      assignments: {
        submitted: 6,
        total: 10,
        averageScore: 65
      },
      tests: {
        taken: 4,
        total: 6,
        averageScore: 62,
        bestScore: 70,
        worstScore: 55
      },
      overallGrade: 'C',
      overallScore: 63.5,
      lastUpdated: '2024-12-10',
      status: 'at-risk',
      weakAreas: ['Calculus', 'Trigonometry', 'Complex Numbers'],
      strengths: ['Basic Algebra'],
      teacherComments: 'Needs extra help. Struggling with advanced topics.'
    },
    {
      id: '4',
      studentId: 'STU004',
      name: 'Emma Wilson',
      className: 'Grade 12-A',
      subject: 'Mathematics',
      attendance: 96,
      assignments: {
        submitted: 9,
        total: 10,
        averageScore: 84
      },
      tests: {
        taken: 6,
        total: 6,
        averageScore: 87,
        bestScore: 92,
        worstScore: 80
      },
      overallGrade: 'A-',
      overallScore: 86.2,
      lastUpdated: '2024-12-10',
      status: 'excellent',
      weakAreas: ['Probability'],
      strengths: ['Geometry', 'Algebra', 'Calculus'],
      teacherComments: 'Top performer. Excellent problem-solving skills.'
    },
    {
      id: '5',
      studentId: 'STU005',
      name: 'David Lee',
      className: 'Grade 12-A',
      subject: 'Mathematics',
      attendance: 92,
      assignments: {
        submitted: 8,
        total: 10,
        averageScore: 76
      },
      tests: {
        taken: 5,
        total: 6,
        averageScore: 74,
        bestScore: 82,
        worstScore: 68
      },
      overallGrade: 'B',
      overallScore: 75.4,
      lastUpdated: '2024-12-10',
      status: 'average',
      weakAreas: ['Complex Numbers'],
      strengths: ['Statistics', 'Geometry'],
      teacherComments: 'Good performance. Can improve with regular practice.'
    }
  ]);

  const [classReport, setClassReport] = useState<ClassReport>({
    className: 'Grade 12-A',
    subject: 'Mathematics',
    teacherName: 'John Doe',
    academicYear: '2024-25',
    totalStudents: 31,
    classAverage: 80.2,
    attendanceRate: 93,
    assignmentCompletion: 85,
    testCompletion: 88
  });

  const [filteredStudents, setFilteredStudents] = useState<StudentReport[]>(studentReports);

  useEffect(() => {
    let filtered = studentReports.filter(student => 
      student.className === selectedClass.name && 
      student.subject === selectedClass.subject
    );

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

    setFilteredStudents(filtered);
  }, [searchTerm, filterStatus, selectedClass, studentReports]);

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

  const handleDownloadReport = async (type: 'individual' | 'class', format: 'pdf' | 'excel') => {
    setIsGeneratingReport(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (type === 'individual' && selectedStudents.length === 0) {
      alert('Please select at least one student to download individual reports.');
      setIsGeneratingReport(false);
      return;
    }

    const reportData = {
      type,
      format,
      class: selectedClass,
      selectedStudents: selectedStudents.length > 0 ? 
        studentReports.filter(s => selectedStudents.includes(s.id)) : 
        undefined,
      classReport,
      generatedAt: new Date().toISOString(),
      teacher: 'John Doe'
    };

    console.log(`Downloading ${type} ${format} report:`, reportData);
    
    alert(`${type === 'individual' ? 'Individual Student' : 'Class'} ${format.toUpperCase()} report downloaded successfully!`);
    setIsGeneratingReport(false);
  };

  const handlePrintReport = () => {
    window.print();
  };

  const handleEmailReport = (studentId?: string) => {
    const student = studentReports.find(s => s.id === studentId);
    if (student) {
      alert(`Email report for ${student.name} would be sent to parents.`);
    } else {
      alert('Class report email would be sent to all parents.');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-600 bg-green-50';
      case 'good': return 'text-blue-600 bg-blue-50';
      case 'average': return 'text-yellow-600 bg-yellow-50';
      case 'poor': return 'text-orange-600 bg-orange-50';
      case 'at-risk': return 'text-red-600 bg-red-50';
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

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const calculateAssignmentCompletion = (student: StudentReport) => {
    return (student.assignments.submitted / student.assignments.total) * 100;
  };

  const calculateTestCompletion = (student: StudentReport) => {
    return (student.tests.taken / student.tests.total) * 100;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 md:p-6" suppressHydrationWarning>
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-3xl font-bold text-gray-900">Student Class Reports</h1>
            <p className="text-gray-600 mt-1 text-sm md:text-base">Download reports for students in your classes</p>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
              <RefreshCw className="h-4 w-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Class Selection & Report Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Select Your Class</h2>
            <div className="flex flex-wrap gap-2">
              {teacherClasses.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => {
                    setSelectedClass(cls);
                    setSelectedStudents([]);
                  }}
                  className={`px-4 py-2 rounded-lg border transition-colors text-sm ${
                    selectedClass.id === cls.id
                      ? 'bg-blue-500 text-white border-blue-500'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {cls.name} ({cls.subject})
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => handleDownloadReport('class', 'pdf')}
              disabled={isGeneratingReport}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 text-sm"
            >
              <Download className="h-4 w-4" />
              <span>Class PDF</span>
            </button>
            
            <button
              onClick={() => handleDownloadReport('class', 'excel')}
              disabled={isGeneratingReport}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 text-sm"
            >
              <Download className="h-4 w-4" />
              <span>Class Excel</span>
            </button>
            
            <button
              onClick={handlePrintReport}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm"
            >
              <Printer className="h-4 w-4" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Class Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs sm:text-sm text-blue-600">Class Average</div>
                <div className="text-lg sm:text-xl font-bold text-blue-800">{classReport.classAverage.toFixed(1)}%</div>
              </div>
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-green-50 p-3 rounded-lg border border-green-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs sm:text-sm text-green-600">Total Students</div>
                <div className="text-lg sm:text-xl font-bold text-green-800">{classReport.totalStudents}</div>
              </div>
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-green-400" />
            </div>
          </div>

          <div className="bg-purple-50 p-3 rounded-lg border border-purple-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs sm:text-sm text-purple-600">Attendance Rate</div>
                <div className="text-lg sm:text-xl font-bold text-purple-800">{classReport.attendanceRate}%</div>
              </div>
              <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-purple-400" />
            </div>
          </div>

          <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs sm:text-sm text-yellow-600">Assignments Done</div>
                <div className="text-lg sm:text-xl font-bold text-yellow-800">{classReport.assignmentCompletion}%</div>
              </div>
              <FileText className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="text-sm text-gray-600">
          Academic Year: {classReport.academicYear} • Teacher: {classReport.teacherName}
        </div>
      </div>

      {/* Student Reports Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Student Reports - {selectedClass.name}
          </h2>
          
          <div className="flex items-center gap-2">
            {selectedStudents.length > 0 && (
              <button
                onClick={() => handleDownloadReport('individual', 'pdf')}
                disabled={isGeneratingReport}
                className="flex items-center gap-2 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 text-sm"
              >
                <Download className="h-4 w-4" />
                <span>Download Selected ({selectedStudents.length})</span>
              </button>
            )}
            
            <button
              onClick={() => setViewMode(viewMode === 'list' ? 'cards' : 'list')}
              className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
            >
              {viewMode === 'list' ? 'Card View' : 'List View'}
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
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

          <div className="flex gap-2">
            <div className="relative">
              <select
                className="pl-3 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Students</option>
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="average">Average</option>
                <option value="poor">Poor</option>
                <option value="at-risk">At Risk</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Selection Controls */}
        <div className="flex items-center justify-between mb-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="h-4 w-4 text-blue-600 rounded"
              checked={selectedStudents.length === filteredStudents.length && filteredStudents.length > 0}
              onChange={handleSelectAll}
            />
            <span className="text-sm text-gray-700">Select All ({filteredStudents.length} students)</span>
          </label>
          
          {selectedStudents.length > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-blue-600">
                {selectedStudents.length} student(s) selected
              </span>
              <button
                onClick={() => setSelectedStudents([])}
                className="text-sm text-red-600 hover:text-red-800"
              >
                Clear Selection
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Student Reports List/Grid */}
      {viewMode === 'list' ? (
        // List View
        <div className="space-y-3">
          {filteredStudents.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <Users className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No students found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredStudents.map((student) => (
              <div key={student.id} className="bg-white rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
                <div className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    {/* Left Section */}
                    <div className="flex items-start gap-3 flex-1">
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 text-blue-600 rounded"
                        checked={selectedStudents.includes(student.id)}
                        onChange={() => handleSelectStudent(student.id)}
                      />
                      
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="font-semibold text-gray-900 text-base">{student.name}</h3>
                          <span className="text-sm text-gray-500">({student.studentId})</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
                            {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getGradeColor(student.overallGrade)}`}>
                            Grade: {student.overallGrade}
                          </span>
                        </div>
                        
                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                          <div>
                            <div className="text-xs text-gray-600 mb-1">Overall Score</div>
                            <div className={`font-bold ${getScoreColor(student.overallScore)}`}>
                              {student.overallScore.toFixed(1)}%
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-600 mb-1">Attendance</div>
                            <div className="font-bold">{student.attendance}%</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-600 mb-1">Assignments</div>
                            <div className="font-bold">
                              {student.assignments.submitted}/{student.assignments.total}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-600 mb-1">Tests</div>
                            <div className="font-bold">
                              {student.tests.taken}/{student.tests.total}
                            </div>
                          </div>
                        </div>
                        
                        {/* Progress Bars */}
                        <div className="space-y-2 mb-3">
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
                              <span>Test Average</span>
                              <span>{student.tests.averageScore}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div
                                className="bg-green-500 h-1.5 rounded-full"
                                style={{ width: `${student.tests.averageScore}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Right Section - Actions */}
                    <div className="flex flex-col gap-2">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDownloadReport('individual', 'pdf')}
                          disabled={isGeneratingReport}
                          className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 text-xs"
                        >
                          <Download className="h-3 w-3" />
                          PDF
                        </button>
                        
                        <button
                          onClick={() => handleEmailReport(student.id)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-xs"
                        >
                          <Mail className="h-3 w-3" />
                          Email
                        </button>
                        
                        <button className="p-1.5 text-gray-400 hover:text-gray-600">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <div className="text-xs text-gray-500">
                        Updated: {formatDate(student.lastUpdated)}
                      </div>
                    </div>
                  </div>
                  
                  {/* Weak Areas & Strengths */}
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <div className="text-xs font-medium text-gray-500 mb-1">Strengths</div>
                        <div className="flex flex-wrap gap-1">
                          {student.strengths.map((strength, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded">
                              {strength}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-xs font-medium text-gray-500 mb-1">Areas for Improvement</div>
                        <div className="flex flex-wrap gap-1">
                          {student.weakAreas.map((area, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded">
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {student.teacherComments && (
                      <div className="mt-2 text-xs text-gray-600">
                        <span className="font-medium">Teacher Comments:</span> {student.teacherComments}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        // Card View
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.map((student) => (
            <div key={student.id} className="bg-white rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
              <div className="p-4">
                {/* Student Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-blue-600 rounded"
                        checked={selectedStudents.includes(student.id)}
                        onChange={() => handleSelectStudent(student.id)}
                      />
                      <h3 className="font-semibold text-gray-900">{student.name}</h3>
                    </div>
                    <div className="text-sm text-gray-500 mb-2">{student.studentId}</div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
                        {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getGradeColor(student.overallGrade)}`}>
                        {student.overallGrade}
                      </span>
                    </div>
                  </div>
                  
                  <div className={`text-lg font-bold ${getScoreColor(student.overallScore)}`}>
                    {student.overallScore.toFixed(1)}%
                  </div>
                </div>
                
                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-600">Attendance</div>
                    <div className="font-bold">{student.attendance}%</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-600">Assignments</div>
                    <div className="font-bold">{student.assignments.submitted}/{student.assignments.total}</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-600">Test Avg</div>
                    <div className="font-bold">{student.tests.averageScore}%</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-600">Tests Taken</div>
                    <div className="font-bold">{student.tests.taken}/{student.tests.total}</div>
                  </div>
                </div>
                
                {/* Progress Bars */}
                <div className="space-y-2 mb-4">
                  <div>
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Assignments</span>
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
                      <span>Test Performance</span>
                      <span>{student.tests.averageScore}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className="bg-green-500 h-1.5 rounded-full"
                        style={{ width: `${student.tests.averageScore}%` }}
                      />
                    </div>
                  </div>
                </div>
                
                {/* Weak Areas */}
                <div className="mb-4">
                  <div className="text-xs font-medium text-gray-500 mb-1">Areas for Improvement</div>
                  <div className="flex flex-wrap gap-1">
                    {student.weakAreas.slice(0, 2).map((area, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded">
                        {area}
                      </span>
                    ))}
                    {student.weakAreas.length > 2 && (
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                        +{student.weakAreas.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDownloadReport('individual', 'pdf')}
                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-xs"
                  >
                    <Download className="h-3 w-3" />
                    Download
                  </button>
                  
                  <button
                    onClick={() => handleEmailReport(student.id)}
                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-xs"
                  >
                    <Mail className="h-3 w-3" />
                    Email
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Loading Overlay */}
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

      {/* Empty State */}
      {filteredStudents.length === 0 && viewMode === 'cards' && (
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <Users className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No students found</h3>
          <p className="text-gray-600">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}