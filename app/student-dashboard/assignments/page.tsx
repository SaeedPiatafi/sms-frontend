// app/(dashboard)/student-dashboard/assignments/page.tsx
'use client';

import { useState } from 'react';
import { 
  FileText, 
  Calendar, 
  Filter, 
  Search, 
  Download, 
  Clock, 
  CheckCircle,
  XCircle,
  AlertCircle,
  BookOpen,
  ChevronRight,
  MoreVertical,
  Upload,
  Eye,
  BarChart,
  TrendingUp,
  Award,
  Bell,
  Bookmark,
  Users,
  MessageSquare
} from 'lucide-react';

interface Assignment {
  id: number;
  title: string;
  subject: string;
  subjectCode: string;
  dueDate: string;
  dueTime: string;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
  grade?: string;
  totalPoints: number;
  earnedPoints?: number;
  type: 'assignment' | 'quiz' | 'project' | 'exam';
  description: string;
  attachments: number;
  submittedOn?: string;
  feedback?: string;
}

export default function AssignmentsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  // Sample assignments data
  const assignments: Assignment[] = [
    {
      id: 1,
      title: 'Linear Algebra Problem Set',
      subject: 'Mathematics',
      subjectCode: 'MATH101',
      dueDate: '2024-12-20',
      dueTime: '11:59 PM',
      status: 'pending',
      totalPoints: 100,
      type: 'assignment',
      description: 'Solve linear equations and matrix operations problems from chapters 5-7.',
      attachments: 3,
    },
    {
      id: 2,
      title: 'Physics Lab Report - Optics',
      subject: 'Physics',
      subjectCode: 'PHY201',
      dueDate: '2024-12-18',
      dueTime: '2:00 PM',
      status: 'submitted',
      totalPoints: 50,
      type: 'project',
      description: 'Write a detailed report on the optics experiment conducted in lab session 4.',
      attachments: 5,
      submittedOn: '2024-12-15',
    },
    {
      id: 3,
      title: 'Chemistry Quiz - Organic Compounds',
      subject: 'Chemistry',
      subjectCode: 'CHEM101',
      dueDate: '2024-12-22',
      dueTime: '10:00 AM',
      status: 'graded',
      grade: 'A',
      totalPoints: 30,
      earnedPoints: 28,
      type: 'quiz',
      description: 'Multiple choice quiz covering organic chemistry nomenclature.',
      attachments: 1,
      feedback: 'Excellent work! Good understanding of functional groups.',
    },
    {
      id: 4,
      title: 'English Essay - Shakespeare',
      subject: 'English Literature',
      subjectCode: 'ENG202',
      dueDate: '2024-12-15',
      dueTime: '5:00 PM',
      status: 'overdue',
      totalPoints: 100,
      type: 'assignment',
      description: 'Write a 1500-word essay analyzing the themes in Macbeth.',
      attachments: 2,
    },
    {
      id: 5,
      title: 'Programming Project - Web App',
      subject: 'Computer Science',
      subjectCode: 'CS301',
      dueDate: '2024-12-25',
      dueTime: '11:59 PM',
      status: 'pending',
      totalPoints: 200,
      type: 'project',
      description: 'Build a full-stack web application using React and Node.js.',
      attachments: 4,
    },
    {
      id: 6,
      title: 'Mid-Term Examination',
      subject: 'History',
      subjectCode: 'HIS101',
      dueDate: '2024-12-28',
      dueTime: '9:00 AM',
      status: 'pending',
      totalPoints: 100,
      type: 'exam',
      description: 'Comprehensive exam covering chapters 1-10. Duration: 3 hours.',
      attachments: 1,
    },
    {
      id: 7,
      title: 'Data Structures Assignment',
      subject: 'Computer Science',
      subjectCode: 'CS301',
      dueDate: '2024-12-17',
      dueTime: '11:59 PM',
      status: 'graded',
      grade: 'A+',
      totalPoints: 100,
      earnedPoints: 98,
      type: 'assignment',
      description: 'Implement binary search tree operations and analyze time complexity.',
      attachments: 2,
      feedback: 'Perfect implementation! Great comments and documentation.',
    },
    {
      id: 8,
      title: 'Literature Review Paper',
      subject: 'English Literature',
      subjectCode: 'ENG202',
      dueDate: '2024-12-30',
      dueTime: '11:59 PM',
      status: 'submitted',
      totalPoints: 150,
      type: 'assignment',
      description: 'Write a literature review paper on modern poetry trends.',
      attachments: 6,
      submittedOn: '2024-12-28',
    },
  ];

  // Subjects for filtering
  const subjects = [
    { id: 'all', name: 'All Subjects' },
    { id: 'MATH101', name: 'Mathematics' },
    { id: 'PHY201', name: 'Physics' },
    { id: 'CHEM101', name: 'Chemistry' },
    { id: 'ENG202', name: 'English Literature' },
    { id: 'CS301', name: 'Computer Science' },
    { id: 'HIS101', name: 'History' },
  ];

  const filters = [
    { id: 'all', label: 'All Assignments', count: assignments.length },
    { id: 'pending', label: 'Pending', count: assignments.filter(a => a.status === 'pending').length },
    { id: 'submitted', label: 'Submitted', count: assignments.filter(a => a.status === 'submitted').length },
    { id: 'graded', label: 'Graded', count: assignments.filter(a => a.status === 'graded').length },
    { id: 'overdue', label: 'Overdue', count: assignments.filter(a => a.status === 'overdue').length },
  ];

  // Calculate statistics
  const stats = {
    total: assignments.length,
    pending: assignments.filter(a => a.status === 'pending').length,
    submitted: assignments.filter(a => a.status === 'submitted').length,
    graded: assignments.filter(a => a.status === 'graded').length,
    overdue: assignments.filter(a => a.status === 'overdue').length,
    averageScore: 85,
    submissionRate: 75,
  };

  // Filter assignments
  const filteredAssignments = assignments.filter(assignment => {
    // Filter by status
    if (activeFilter !== 'all' && assignment.status !== activeFilter) return false;
    
    // Filter by subject
    if (selectedSubject !== 'all' && assignment.subjectCode !== selectedSubject) return false;
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        assignment.title.toLowerCase().includes(query) ||
        assignment.subject.toLowerCase().includes(query) ||
        assignment.description.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  // Get status badge style
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'submitted':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'graded':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'overdue':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return Clock;
      case 'submitted':
        return Upload;
      case 'graded':
        return CheckCircle;
      case 'overdue':
        return AlertCircle;
      default:
        return FileText;
    }
  };

  // Get type badge style
  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'assignment':
        return 'bg-purple-50 text-purple-700';
      case 'quiz':
        return 'bg-indigo-50 text-indigo-700';
      case 'project':
        return 'bg-pink-50 text-pink-700';
      case 'exam':
        return 'bg-orange-50 text-orange-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937] flex items-center gap-2">
              <FileText className="h-6 w-6 text-[#2563EB]" />
              Assignments
            </h1>
            <p className="text-[#6B7280]">Track and manage your assignments across all subjects</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
              <Bell className="h-4 w-4" />
              Due Soon: {assignments.filter(a => a.status === 'pending').length}
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <FileText className="h-8 w-8 text-[#2563EB]" />
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.total}</h3>
            <p className="text-sm text-[#6B7280]">Total Assignments</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="h-8 w-8 text-[#16A34A]" />
              <BarChart className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.graded}</h3>
            <p className="text-sm text-[#6B7280]">Graded</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Clock className="h-8 w-8 text-[#F59E0B]" />
              <AlertCircle className="h-5 w-5 text-yellow-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.pending}</h3>
            <p className="text-sm text-[#6B7280]">Pending</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Award className="h-8 w-8 text-[#8B5CF6]" />
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.averageScore}%</h3>
            <p className="text-sm text-[#6B7280]">Average Score</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column - Filters */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
                <input
                  type="text"
                  placeholder="Search assignments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                />
              </div>
            </div>

            {/* Status Filters */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <Filter className="h-4 w-4 text-[#2563EB]" />
                Filter by Status
              </h3>
              <div className="space-y-2">
                {filters.map(filter => {
                  const Icon = getStatusIcon(filter.id);
                  return (
                    <button
                      key={filter.id}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        activeFilter === filter.id
                          ? 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white'
                          : 'text-[#6B7280] hover:bg-[#F9FAFB]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        <span>{filter.label}</span>
                      </div>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        activeFilter === filter.id ? 'bg-white/20' : 'bg-[#F3F4F6] text-[#6B7280]'
                      }`}>
                        {filter.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subject Filters */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#0D9488]" />
                Filter by Subject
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
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      selectedSubject === subject.id ? 'bg-white/20' : 'bg-[#F3F4F6] text-[#6B7280]'
                    }`}>
                      {assignments.filter(a => a.subjectCode === subject.id).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors">
                  <Upload className="h-5 w-5" />
                  <span>Submit Assignment</span>
                </button>
                <button className="w-full flex items-center gap-3 bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors">
                  <Calendar className="h-5 w-5" />
                  <span>View Calendar</span>
                </button>
                <button className="w-full flex items-center gap-3 bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors">
                  <Download className="h-5 w-5" />
                  <span>Download All Materials</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Assignments List */}
          <div className="lg:col-span-3">
            {/* Upcoming Deadlines */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-[#1F2937]">All Assignments</h2>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#6B7280]">
                    Showing {filteredAssignments.length} of {assignments.length} assignments
                  </span>
                </div>
              </div>

              {filteredAssignments.length === 0 ? (
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-[#1F2937] mb-2">No assignments found</h3>
                  <p className="text-[#6B7280]">Try changing your filters or search terms</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredAssignments.map(assignment => {
                    const StatusIcon = getStatusIcon(assignment.status);
                    const isOverdue = assignment.status === 'overdue';
                    
                    return (
                      <div key={assignment.id} className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-lg transition-shadow">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          {/* Left side */}
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <div className="flex items-center gap-3 mb-2">
                                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                                    assignment.subjectCode === 'MATH101' ? 'bg-gradient-to-br from-[#2563EB] to-[#0D9488]' :
                                    assignment.subjectCode === 'PHY201' ? 'bg-gradient-to-br from-[#8B5CF6] to-[#EC4899]' :
                                    assignment.subjectCode === 'CHEM101' ? 'bg-gradient-to-br from-[#F97316] to-[#F59E0B]' :
                                    assignment.subjectCode === 'ENG202' ? 'bg-gradient-to-br from-[#0D9488] to-[#16A34A]' :
                                    assignment.subjectCode === 'CS301' ? 'bg-gradient-to-br from-[#2563EB] to-[#8B5CF6]' :
                                    'bg-gradient-to-br from-[#F59E0B] to-[#EC4899]'
                                  }`}>
                                    <BookOpen className="h-5 w-5 text-white" />
                                  </div>
                                  <div>
                                    <h3 className="font-bold text-[#1F2937]">{assignment.title}</h3>
                                    <p className="text-sm text-[#6B7280]">
                                      {assignment.subject} • {assignment.subjectCode}
                                    </p>
                                  </div>
                                </div>
                                
                                <p className="text-[#6B7280] text-sm mb-4 line-clamp-2">
                                  {assignment.description}
                                </p>
                                
                                <div className="flex flex-wrap gap-2">
                                  <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusStyle(assignment.status)}`}>
                                    <StatusIcon className="inline h-3 w-3 mr-1" />
                                    {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                                  </span>
                                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${getTypeStyle(assignment.type)}`}>
                                    {assignment.type.charAt(0).toUpperCase() + assignment.type.slice(1)}
                                  </span>
                                  {assignment.grade && (
                                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-50 text-green-700">
                                      Grade: {assignment.grade}
                                    </span>
                                  )}
                                  {assignment.attachments > 0 && (
                                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-700">
                                      {assignment.attachments} attachment{assignment.attachments !== 1 ? 's' : ''}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Right side */}
                          <div className="md:w-48 flex flex-col gap-4">
                            {/* Due Date */}
                            <div className={`p-3 rounded-lg ${isOverdue ? 'bg-red-50 border border-red-200' : 'bg-gray-50'}`}>
                              <div className="flex items-center gap-2 mb-1">
                                <Calendar className={`h-4 w-4 ${isOverdue ? 'text-red-600' : 'text-[#6B7280]'}`} />
                                <span className={`text-sm font-medium ${isOverdue ? 'text-red-600' : 'text-[#6B7280]'}`}>
                                  Due Date
                                </span>
                              </div>
                              <div className={`font-bold ${isOverdue ? 'text-red-700' : 'text-[#1F2937]'}`}>
                                {new Date(assignment.dueDate).toLocaleDateString('en-US', { 
                                  month: 'short', 
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </div>
                              <div className="text-sm text-[#6B7280]">{assignment.dueTime}</div>
                            </div>

                            {/* Points & Actions */}
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-[#6B7280]">Points:</span>
                                <span className="font-bold text-[#1F2937]">{assignment.totalPoints}</span>
                              </div>
                              {assignment.earnedPoints && (
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm text-[#6B7280]">Score:</span>
                                  <span className="font-bold text-green-600">
                                    {assignment.earnedPoints}/{assignment.totalPoints}
                                  </span>
                                </div>
                              )}
                              
                              <div className="flex items-center gap-2">
                                <button className="flex-1 flex items-center justify-center gap-1 bg-[#2563EB] text-white px-3 py-2 rounded-lg hover:bg-[#1D4ED8] transition-colors text-sm">
                                  <Eye className="h-4 w-4" />
                                  View
                                </button>
                                {assignment.status === 'pending' && !isOverdue && (
                                  <button className="flex-1 flex items-center justify-center gap-1 bg-white border border-[#2563EB] text-[#2563EB] px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                                    <Upload className="h-4 w-4" />
                                    Submit
                                  </button>
                                )}
                                <button className="p-2 text-[#6B7280] hover:text-[#2563EB]">
                                  <MoreVertical className="h-5 w-5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Additional Info */}
                        {assignment.submittedOn && (
                          <div className="mt-4 pt-4 border-t border-[#E5E7EB] text-sm text-[#6B7280]">
                            <span className="font-medium">Submitted on:</span> {assignment.submittedOn}
                          </div>
                        )}
                        
                        {assignment.feedback && (
                          <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                            <div className="flex items-start gap-2">
                              <MessageSquare className="h-4 w-4 text-[#0D9488] mt-0.5" />
                              <div>
                                <span className="text-sm font-medium text-[#1F2937]">Feedback:</span>
                                <p className="text-sm text-[#6B7280] mt-1">{assignment.feedback}</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}