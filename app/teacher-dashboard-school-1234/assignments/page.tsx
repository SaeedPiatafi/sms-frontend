// app/teacher-dashboard-school-1234/assignments/page.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  Clock,
  FileText,
  Users,
  Calendar,
  ChevronDown,
  Upload,
  Edit,
  Trash2,
  Send,
  Star,
  MessageSquare
} from 'lucide-react';

interface Assignment {
  id: string;
  title: string;
  subject: string;
  class: string;
  dueDate: string;
  totalStudents: number;
  submitted: number;
  status: 'active' | 'completed' | 'draft';
  createdAt: string;
}

interface Submission {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  submittedAt: string;
  file: string;
  status: 'submitted' | 'graded' | 'late';
  grade?: string;
  feedback?: string;
  totalMarks: number;
  obtainedMarks?: number;
}

export default function AssignmentsPage() {
  const [activeTab, setActiveTab] = useState<'my-assignments' | 'submissions' | 'create'>('my-assignments');
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: '1',
      title: 'Linear Equations Practice',
      subject: 'Mathematics',
      class: 'Grade 10-A',
      dueDate: '2024-12-15',
      totalStudents: 32,
      submitted: 28,
      status: 'active',
      createdAt: '2024-12-01'
    },
    {
      id: '2',
      title: 'Chemical Reactions Lab Report',
      subject: 'Chemistry',
      class: 'Grade 11-B',
      dueDate: '2024-12-10',
      totalStudents: 28,
      submitted: 28,
      status: 'completed',
      createdAt: '2024-11-28'
    },
    {
      id: '3',
      title: 'Physics Motion Problems',
      subject: 'Physics',
      class: 'Grade 12-A',
      dueDate: '2024-12-20',
      totalStudents: 30,
      submitted: 15,
      status: 'active',
      createdAt: '2024-12-05'
    },
    {
      id: '4',
      title: 'Trigonometry Basics',
      subject: 'Mathematics',
      class: 'Grade 9-C',
      dueDate: '2024-12-05',
      totalStudents: 35,
      submitted: 35,
      status: 'completed',
      createdAt: '2024-11-25'
    }
  ]);

  const [submissions, setSubmissions] = useState<Submission[]>([
    {
      id: 's1',
      studentId: 'STU001',
      studentName: 'John Smith',
      className: 'Grade 10-A',
      submittedAt: '2024-12-08 14:30',
      file: 'linear_equations_john.pdf',
      status: 'graded',
      grade: 'A',
      feedback: 'Excellent work showing all steps clearly.',
      totalMarks: 100,
      obtainedMarks: 95
    },
    {
      id: 's2',
      studentId: 'STU002',
      studentName: 'Sarah Johnson',
      className: 'Grade 10-A',
      submittedAt: '2024-12-08 16:45',
      file: 'linear_equations_sarah.pdf',
      status: 'submitted',
      totalMarks: 100
    },
    {
      id: 's3',
      studentId: 'STU003',
      studentName: 'Michael Brown',
      className: 'Grade 11-B',
      submittedAt: '2024-12-07 10:15',
      file: 'lab_report_michael.docx',
      status: 'graded',
      grade: 'B+',
      feedback: 'Good analysis but needs more detailed observations.',
      totalMarks: 50,
      obtainedMarks: 42
    },
    {
      id: 's4',
      studentId: 'STU004',
      studentName: 'Emma Wilson',
      className: 'Grade 12-A',
      submittedAt: '2024-12-09 09:20',
      file: 'motion_problems_emma.pdf',
      status: 'late',
      totalMarks: 100
    }
  ]);

  const [newAssignment, setNewAssignment] = useState({
    title: '',
    subject: '',
    class: '',
    description: '',
    dueDate: '',
    totalMarks: '',
    attachment: null as File | null
  });

  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('all');

  // Classes data
  const classes = ['Grade 9-A', 'Grade 9-B', 'Grade 10-A', 'Grade 10-B', 'Grade 11-A', 'Grade 11-B', 'Grade 12-A', 'Grade 12-B'];

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = (assignments.length + 1).toString();
    const assignment: Assignment = {
      id: newId,
      title: newAssignment.title,
      subject: newAssignment.subject,
      class: newAssignment.class,
      dueDate: newAssignment.dueDate,
      totalStudents: 30, // Default value, would come from class data
      submitted: 0,
      status: 'draft',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setAssignments([assignment, ...assignments]);
    setNewAssignment({
      title: '',
      subject: '',
      class: '',
      description: '',
      dueDate: '',
      totalMarks: '',
      attachment: null
    });
    setActiveTab('my-assignments');
    alert('Assignment created successfully!');
  };

  const handleGradeSubmission = (submissionId: string, marks: string, feedback: string) => {
    setSubmissions(submissions.map(sub => {
      if (sub.id === submissionId) {
        const obtained = parseInt(marks);
        let grade = '';
        if (obtained >= 90) grade = 'A';
        else if (obtained >= 80) grade = 'B';
        else if (obtained >= 70) grade = 'C';
        else if (obtained >= 60) grade = 'D';
        else grade = 'F';
        
        return {
          ...sub,
          status: 'graded' as const,
          grade,
          obtainedMarks: obtained,
          feedback
        };
      }
      return sub;
    }));
  };

  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = filterClass === 'all' || assignment.class === filterClass;
    return matchesSearch && matchesClass;
  });

  const getSubmissionStats = (assignmentId: string) => {
    const assignment = assignments.find(a => a.id === assignmentId);
    if (!assignment) return { submitted: 0, total: 0 };
    return { submitted: assignment.submitted, total: assignment.totalStudents };
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6" suppressHydrationWarning>
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Assignment Management</h1>
            <p className="text-gray-600 mt-1">Create, manage, and grade assignments</p>
          </div>
          
          <button
            onClick={() => setActiveTab('create')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Create Assignment</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('my-assignments')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'my-assignments'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              My Assignments
            </button>
            <button
              onClick={() => setActiveTab('submissions')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'submissions'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Submissions ({submissions.filter(s => s.status === 'submitted' || s.status === 'late').length})
            </button>
            <button
              onClick={() => setActiveTab('create')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'create'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Create New
            </button>
          </nav>
        </div>
      </div>

      {/* My Assignments Tab */}
      {activeTab === 'my-assignments' && (
        <>
          {/* Filters and Search */}
          <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search assignments..."
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <select
                    className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
                    value={filterClass}
                    onChange={(e) => setFilterClass(e.target.value)}
                  >
                    <option value="all">All Classes</option>
                    {classes.map(cls => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Assignments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAssignments.map((assignment) => (
              <div
                key={assignment.id}
                className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        assignment.status === 'active' ? 'bg-green-100 text-green-800' :
                        assignment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {assignment.status === 'active' && <Clock className="h-3 w-3 mr-1" />}
                        {assignment.status === 'completed' && <CheckCircle className="h-3 w-3 mr-1" />}
                        {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900 mt-2">{assignment.title}</h3>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedAssignment(assignment);
                        setActiveTab('submissions');
                      }}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <FileText className="h-4 w-4 mr-2" />
                      <span>{assignment.subject}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      <span>{assignment.class}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-6">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Submissions</span>
                      <span>{assignment.submitted}/{assignment.totalStudents}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(assignment.submitted / assignment.totalStudents) * 100}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="mt-6 flex justify-between">
                    <button
                      onClick={() => {
                        setSelectedAssignment(assignment);
                        setActiveTab('submissions');
                      }}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      View Submissions
                    </button>
                    <div className="flex gap-2">
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Submissions Tab */}
      {activeTab === 'submissions' && (
        <>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {selectedAssignment ? selectedAssignment.title : 'All Submissions'}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedAssignment ? selectedAssignment.class : 'Review and grade student submissions'}
                  </p>
                </div>
                {selectedAssignment && (
                  <button
                    onClick={() => setSelectedAssignment(null)}
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    ← Back to all
                  </button>
                )}
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Class
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Submitted On
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      File
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Grade
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {submissions
                    .filter(sub => !selectedAssignment || sub.className === selectedAssignment.class)
                    .map((submission) => (
                      <tr key={submission.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-blue-600 font-medium">
                                {submission.studentName.charAt(0)}
                              </span>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {submission.studentName}
                              </div>
                              <div className="text-sm text-gray-500">
                                {submission.studentId}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {submission.className}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {submission.submittedAt}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <a
                            href="#"
                            className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm"
                          >
                            <FileText className="h-4 w-4 mr-1" />
                            {submission.file}
                          </a>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            submission.status === 'graded' ? 'bg-green-100 text-green-800' :
                            submission.status === 'late' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {submission.status === 'graded' && <CheckCircle className="h-3 w-3 mr-1" />}
                            {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {submission.grade ? (
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-400 mr-1" />
                              <span className="font-medium">{submission.grade}</span>
                              <span className="text-gray-600 ml-2">
                                ({submission.obtainedMarks}/{submission.totalMarks})
                              </span>
                            </div>
                          ) : (
                            <span className="text-gray-500">Not graded</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {submission.status !== 'graded' ? (
                            <button
                              onClick={() => {
                                const marks = prompt('Enter marks (out of 100):');
                                if (marks && !isNaN(parseInt(marks))) {
                                  const feedback = prompt('Enter feedback:');
                                  if (feedback) {
                                    handleGradeSubmission(submission.id, marks, feedback);
                                  }
                                }
                              }}
                              className="text-blue-600 hover:text-blue-900 mr-4"
                            >
                              Grade
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                alert(`Feedback: ${submission.feedback}\nMarks: ${submission.obtainedMarks}/${submission.totalMarks}`);
                              }}
                              className="text-gray-600 hover:text-gray-900 mr-4"
                            >
                              <MessageSquare className="h-4 w-4 inline mr-1" />
                              View
                            </button>
                          )}
                          <button className="text-gray-600 hover:text-gray-900">
                            <Download className="h-4 w-4 inline" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Create Assignment Tab */}
      {activeTab === 'create' && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Assignment</h2>
          
          <form onSubmit={handleCreateAssignment}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assignment Title *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Linear Equations Practice"
                  value={newAssignment.title}
                  onChange={(e) => setNewAssignment({...newAssignment, title: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Mathematics"
                  value={newAssignment.subject}
                  onChange={(e) => setNewAssignment({...newAssignment, subject: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class *
                </label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={newAssignment.class}
                  onChange={(e) => setNewAssignment({...newAssignment, class: e.target.value})}
                >
                  <option value="">Select a class</option>
                  {classes.map(cls => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date *
                </label>
                <input
                  type="date"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={newAssignment.dueDate}
                  onChange={(e) => setNewAssignment({...newAssignment, dueDate: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Marks
                </label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., 100"
                  value={newAssignment.totalMarks}
                  onChange={(e) => setNewAssignment({...newAssignment, totalMarks: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Attachment
                </label>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="h-8 w-8 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">PDF, DOC, PPT up to 10MB</p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => setNewAssignment({...newAssignment, attachment: e.target.files?.[0] || null})}
                    />
                  </label>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Provide detailed instructions for the assignment..."
                value={newAssignment.description}
                onChange={(e) => setNewAssignment({...newAssignment, description: e.target.value})}
              />
            </div>
            
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => setActiveTab('my-assignments')}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
              >
                <Send className="h-4 w-4" />
                Create Assignment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}