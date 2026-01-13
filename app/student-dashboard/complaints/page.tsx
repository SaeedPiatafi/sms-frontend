// app/(dashboard)/student-dashboard/complaints/page.tsx
'use client';

import { useState } from 'react';
import { 
  AlertTriangle, 
  Send, 
  FileText, 
  Clock,
  CheckCircle,
  XCircle,
  Filter,
  Search,
  Download,
  Eye,
  MoreVertical,
  User,
  Mail,
  Phone,
  Home,
  BookOpen,
  Calendar,
  ChevronRight,
  RefreshCw,
  Printer,
  History,
  Info,
  PenLine,
  MessageSquare,
  Shield,
  Star,
  ThumbsUp,
  ThumbsDown,
  Image,
  Paperclip,
  Tag,
  AlertCircle,
  Bell,
  BarChart
} from 'lucide-react';

interface Complaint {
  id: number;
  type: 'academic' | 'facility' | 'teacher' | 'student' | 'administration' | 'other';
  title: string;
  description: string;
  status: 'submitted' | 'in_review' | 'resolved' | 'rejected';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  submittedDate: string;
  lastUpdated: string;
  assignedTo?: string;
  resolutionDate?: string;
  resolutionDetails?: string;
  attachments?: string[];
  feedback?: {
    rating: number;
    comment: string;
    date: string;
  };
  anonymous: boolean;
  location?: string;
  relatedTo?: string;
}

interface ComplaintType {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  responseTime: string;
}

export default function ComplaintsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showNewComplaintForm, setShowNewComplaintForm] = useState(false);
  const [complaintType, setComplaintType] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [descriptionLength, setDescriptionLength] = useState(0);
  const [priority, setPriority] = useState('medium');
  const [location, setLocation] = useState('');
  const [relatedTo, setRelatedTo] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isAnonymous, setIsAnonymous] = useState(false);

  // Complaint types
  const complaintTypes: ComplaintType[] = [
    {
      id: 'academic',
      name: 'Academic Issues',
      description: 'Course content, exams, grading, syllabus',
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      responseTime: '24-48 hours'
    },
    {
      id: 'facility',
      name: 'Facility Problems',
      description: 'Classrooms, labs, equipment, infrastructure',
      icon: Home,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      responseTime: '48-72 hours'
    },
    {
      id: 'teacher',
      name: 'Teaching Staff',
      description: 'Teacher behavior, teaching methods',
      icon: User,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      responseTime: '24-48 hours'
    },
    {
      id: 'student',
      name: 'Student Issues',
      description: 'Bullying, harassment, misconduct',
      icon: User,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      responseTime: 'Immediate'
    },
    {
      id: 'administration',
      name: 'Administration',
      description: 'Admissions, fees, documents, procedures',
      icon: Shield,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      responseTime: '48-72 hours'
    },
    {
      id: 'other',
      name: 'Other Complaints',
      description: 'Any other concerns or suggestions',
      icon: Info,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      responseTime: '3-5 days'
    }
  ];

  // Priority levels
  const priorityLevels = [
    { id: 'low', label: 'Low Priority', color: 'text-green-600', bg: 'bg-green-100' },
    { id: 'medium', label: 'Medium Priority', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { id: 'high', label: 'High Priority', color: 'text-orange-600', bg: 'bg-orange-100' },
    { id: 'urgent', label: 'Urgent', color: 'text-red-600', bg: 'bg-red-100' }
  ];

  // Sample complaints data
  const complaints: Complaint[] = [
    {
      id: 1001,
      type: 'academic',
      title: 'Unfair Grading in Mathematics Exam',
      description: 'I believe my mathematics exam was graded unfairly. Several correct answers were marked wrong. Requesting re-evaluation.',
      status: 'in_review',
      priority: 'high',
      submittedDate: '2024-12-20',
      lastUpdated: '2024-12-21',
      assignedTo: 'Dr. Sarah Johnson',
      location: 'Room 205, Building A',
      relatedTo: 'Mathematics Exam, Term 2',
      attachments: ['exam_paper.pdf', 'grading_sheet.jpg']
    },
    {
      id: 1002,
      type: 'facility',
      title: 'Broken Lab Equipment - Chemistry Lab',
      description: 'Three microscopes in Chemistry Lab 3 are not working properly. Need urgent repair.',
      status: 'resolved',
      priority: 'medium',
      submittedDate: '2024-12-18',
      lastUpdated: '2024-12-20',
      assignedTo: 'Lab Technician',
      resolutionDate: '2024-12-20',
      resolutionDetails: 'Equipment repaired and calibrated. All microscopes are now functional.',
      location: 'Chemistry Lab 3, Building C',
      relatedTo: 'Lab Equipment',
      feedback: {
        rating: 5,
        comment: 'Very quick resolution. Thank you!',
        date: '2024-12-21'
      }
    },
    {
      id: 1003,
      type: 'teacher',
      title: 'Issues with Physics Teaching Method',
      description: 'Physics teacher not explaining concepts clearly. Too fast pace for beginners.',
      status: 'submitted',
      priority: 'medium',
      submittedDate: '2024-12-22',
      lastUpdated: '2024-12-22',
      anonymous: true,
      location: 'Room 301',
      relatedTo: 'Physics Class'
    },
    {
      id: 1004,
      type: 'administration',
      title: 'Fee Receipt Not Generated',
      description: 'Paid semester fees 5 days ago but receipt not generated in portal.',
      status: 'resolved',
      priority: 'high',
      submittedDate: '2024-12-15',
      lastUpdated: '2024-12-17',
      assignedTo: 'Accounts Department',
      resolutionDate: '2024-12-17',
      resolutionDetails: 'Fee receipt generated and updated in portal. Email confirmation sent.',
      relatedTo: 'Fee Payment',
      feedback: {
        rating: 4,
        comment: 'Resolved within 2 days. Good service.',
        date: '2024-12-18'
      }
    },
    {
      id: 1005,
      type: 'student',
      title: 'Bullying Incident in Library',
      description: 'Group of students bullying others in library. Creating disturbance.',
      status: 'in_review',
      priority: 'urgent',
      submittedDate: '2024-12-21',
      lastUpdated: '2024-12-21',
      assignedTo: 'Disciplinary Committee',
      anonymous: true,
      location: 'Main Library, 2nd Floor',
      relatedTo: 'Student Behavior'
    },
    {
      id: 1006,
      type: 'other',
      title: 'Suggestions for Canteen Improvement',
      description: 'Canteen food quality has decreased. Suggest regular quality checks.',
      status: 'submitted',
      priority: 'low',
      submittedDate: '2024-12-23',
      lastUpdated: '2024-12-23',
      relatedTo: 'Canteen Services'
    },
    {
      id: 1007,
      type: 'facility',
      title: 'AC Not Working in Classroom',
      description: 'Air conditioner in Room 104 not working properly. Room temperature very high.',
      status: 'resolved',
      priority: 'medium',
      submittedDate: '2024-12-10',
      lastUpdated: '2024-12-12',
      assignedTo: 'Maintenance Department',
      resolutionDate: '2024-12-12',
      resolutionDetails: 'AC repaired and serviced. Now functioning properly.',
      location: 'Room 104, Building B',
      relatedTo: 'Classroom Facilities',
      feedback: {
        rating: 3,
        comment: 'Took 2 days to fix. Could be faster.',
        date: '2024-12-13'
      }
    }
  ];

  // Calculate complaint statistics
  const stats = {
    total: complaints.length,
    submitted: complaints.filter(c => c.status === 'submitted').length,
    inReview: complaints.filter(c => c.status === 'in_review').length,
    resolved: complaints.filter(c => c.status === 'resolved').length,
    urgent: complaints.filter(c => c.priority === 'urgent').length,
    withFeedback: complaints.filter(c => c.feedback).length,
    avgResolutionTime: '2.5 days'
  };

  const filters = [
    { id: 'all', label: 'All Complaints', count: complaints.length },
    { id: 'submitted', label: 'Submitted', count: complaints.filter(c => c.status === 'submitted').length },
    { id: 'in_review', label: 'In Review', count: complaints.filter(c => c.status === 'in_review').length },
    { id: 'resolved', label: 'Resolved', count: complaints.filter(c => c.status === 'resolved').length },
    { id: 'urgent', label: 'Urgent', count: complaints.filter(c => c.priority === 'urgent').length },
  ];

  // Filter complaints
  const filteredComplaints = complaints.filter(complaint => {
    if (activeFilter !== 'all') {
      if (activeFilter === 'urgent') {
        return complaint.priority === 'urgent';
      }
      return complaint.status === activeFilter;
    }
    return true;
  });

  // Get status style
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'in_review':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'resolved':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  // Get status label
  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'submitted': return 'Submitted';
      case 'in_review': return 'In Review';
      case 'resolved': return 'Resolved';
      case 'rejected': return 'Rejected';
      default: return status;
    }
  };

  // Get priority style
  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'urgent':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Get type style
  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'academic':
        return 'bg-blue-50 text-blue-700';
      case 'facility':
        return 'bg-green-50 text-green-700';
      case 'teacher':
        return 'bg-purple-50 text-purple-700';
      case 'student':
        return 'bg-red-50 text-red-700';
      case 'administration':
        return 'bg-orange-50 text-orange-700';
      case 'other':
        return 'bg-gray-50 text-gray-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  // Handle description change
  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setDescription(value);
    setDescriptionLength(value.length);
  };

  // Handle file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files);
      if (attachments.length + newFiles.length <= 5) {
        setAttachments([...attachments, ...newFiles]);
      } else {
        alert('Maximum 5 attachments allowed');
      }
    }
  };

  // Remove attachment
  const removeAttachment = (index: number) => {
    const newAttachments = [...attachments];
    newAttachments.splice(index, 1);
    setAttachments(newAttachments);
  };

  // Submit complaint
  const submitComplaint = () => {
    if (!complaintType || !title.trim() || !description.trim()) {
      alert('Please fill all required fields');
      return;
    }

    if (title.trim().length < 10) {
      alert('Title must be at least 10 characters');
      return;
    }

    if (description.trim().length < 20) {
      alert('Description must be at least 20 characters');
      return;
    }

    if (description.trim().length > 1000) {
      alert('Description must be less than 1000 characters');
      return;
    }

    // In real app, this would be an API call
    alert(`Complaint submitted successfully! Reference ID: #${Math.floor(Math.random() * 9000) + 1000}`);
    
    // Reset form
    setShowNewComplaintForm(false);
    setComplaintType('');
    setTitle('');
    setDescription('');
    setDescriptionLength(0);
    setPriority('medium');
    setLocation('');
    setRelatedTo('');
    setAttachments([]);
    setIsAnonymous(false);
  };

  // Provide feedback
  const provideFeedback = (complaintId: number) => {
    const rating = prompt('Rate the resolution (1-5 stars):');
    const comment = prompt('Enter your feedback:');
    if (rating && comment) {
      alert(`Feedback submitted for complaint #${complaintId}. Thank you!`);
    }
  };

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted': return Send;
      case 'in_review': return Clock;
      case 'resolved': return CheckCircle;
      case 'rejected': return XCircle;
      default: return AlertTriangle;
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937] flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-[#2563EB]" />
              Complaints & Feedback
            </h1>
            <p className="text-[#6B7280]">Submit complaints and track their resolution</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowNewComplaintForm(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow"
            >
              <Send className="h-4 w-4" />
              Submit Complaint
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Complaint Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <FileText className="h-8 w-8 text-[#2563EB]" />
              <AlertCircle className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.total}</h3>
            <p className="text-sm text-[#6B7280]">Total Complaints</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Clock className="h-8 w-8 text-yellow-600" />
              <RefreshCw className="h-5 w-5 text-yellow-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.inReview}</h3>
            <p className="text-sm text-[#6B7280]">In Review</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <ThumbsUp className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.resolved}</h3>
            <p className="text-sm text-[#6B7280]">Resolved</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Bell className="h-8 w-8 text-red-600" />
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.urgent}</h3>
            <p className="text-sm text-[#6B7280]">Urgent Issues</p>
          </div>
        </div>

        {/* New Complaint Form Modal */}
        {showNewComplaintForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
                    <PenLine className="h-5 w-5 text-[#2563EB]" />
                    Submit New Complaint
                  </h2>
                  <button 
                    onClick={() => setShowNewComplaintForm(false)}
                    className="text-[#6B7280] hover:text-[#2563EB]"
                  >
                    <XCircle className="h-5 w-5" />
                  </button>
                </div>

                {/* Complaint Type Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#1F2937] mb-3">
                    Complaint Type <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {complaintTypes.map(type => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.id}
                          onClick={() => setComplaintType(type.id)}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            complaintType === type.id
                              ? `${type.bgColor} border-[#2563EB] ring-2 ring-blue-100`
                              : 'border-[#E5E7EB] hover:border-[#2563EB]'
                          }`}
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`p-2 rounded-lg ${type.bgColor}`}>
                              <Icon className={`h-4 w-4 ${type.color}`} />
                            </div>
                            <div>
                              <div className="font-medium text-[#1F2937]">{type.name}</div>
                              <div className="text-xs text-[#6B7280]">Response: {type.responseTime}</div>
                            </div>
                          </div>
                          <div className="text-xs text-[#6B7280]">{type.description}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Title */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#1F2937] mb-2">
                    Complaint Title <span className="text-red-500">*</span>
                    <span className="text-xs text-[#6B7280] ml-2">(Brief and specific)</span>
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Broken projector in Room 205"
                    className="w-full border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                    maxLength={100}
                    required
                  />
                  {title.length > 0 && title.length < 10 && (
                    <div className="text-sm text-red-600 mt-1">
                      Title must be at least 10 characters
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#1F2937] mb-2">
                    Detailed Description <span className="text-red-500">*</span>
                    <span className="text-xs text-[#6B7280] ml-2">(20-1000 characters)</span>
                  </label>
                  <div className="relative">
                    <textarea
                      value={description}
                      onChange={handleDescriptionChange}
                      placeholder="Please describe your complaint in detail. Include dates, times, locations, and people involved if applicable."
                      className="w-full border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent h-40 resize-none"
                      maxLength={1000}
                      required
                    />
                    <div className="absolute bottom-2 right-2 text-xs text-[#6B7280] bg-white px-2 py-1 rounded">
                      {descriptionLength}/1000 characters
                    </div>
                  </div>
                  {descriptionLength > 0 && descriptionLength < 20 && (
                    <div className="text-sm text-red-600 mt-1">
                      Description must be at least 20 characters
                    </div>
                  )}
                </div>

                {/* Priority & Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-3">
                      Priority Level <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {priorityLevels.map(level => (
                        <button
                          key={level.id}
                          type="button"
                          onClick={() => setPriority(level.id)}
                          className={`p-3 rounded-lg border text-center transition-all ${
                            priority === level.id
                              ? `${level.bg} border-[#2563EB] ring-2 ring-blue-100`
                              : 'border-[#E5E7EB] hover:border-[#2563EB]'
                          }`}
                        >
                          <div className={`font-medium ${level.color}`}>
                            {level.label}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">
                      Location (Optional)
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Room 205, Building A"
                      className="w-full border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Related To */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#1F2937] mb-2">
                    Related To (Optional)
                  </label>
                  <input
                    type="text"
                    value={relatedTo}
                    onChange={(e) => setRelatedTo(e.target.value)}
                    placeholder="e.g., Mathematics Exam, Lab Equipment, etc."
                    className="w-full border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                  />
                </div>

                {/* Attachments */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#1F2937] mb-3">
                    Attachments (Optional)
                    <span className="text-xs text-[#6B7280] ml-2">Max 5 files, 5MB each</span>
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      id="file-upload"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <Paperclip className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <div className="text-sm text-[#6B7280] mb-1">
                        Click to upload files or drag and drop
                      </div>
                      <div className="text-xs text-gray-500">
                        JPG, PNG, PDF, DOC up to 5MB each
                      </div>
                    </label>
                  </div>
                  
                  {attachments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <div className="text-sm font-medium text-[#1F2937]">Selected Files:</div>
                      {attachments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-gray-500" />
                            <span className="text-sm text-[#6B7280] truncate">{file.name}</span>
                            <span className="text-xs text-gray-500">
                              ({(file.size / 1024 / 1024).toFixed(2)} MB)
                            </span>
                          </div>
                          <button
                            onClick={() => removeAttachment(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      <div className="text-xs text-[#6B7280]">
                        {attachments.length}/5 files selected
                      </div>
                    </div>
                  )}
                </div>

                {/* Anonymous Submission */}
                <div className="mb-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="h-4 w-4 text-[#2563EB] rounded"
                    />
                    <span className="text-sm text-[#1F2937]">Submit anonymously</span>
                    <Info className="h-4 w-4 text-gray-400" title="Your identity will be hidden from the complaint handler" />
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pt-6 border-t border-[#E5E7EB]">
                  <button
                    onClick={() => setShowNewComplaintForm(false)}
                    className="px-6 py-3 border border-[#E5E7EB] text-[#6B7280] rounded-lg hover:border-[#2563EB] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitComplaint}
                    className="px-6 py-3 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white rounded-lg hover:shadow-lg transition-shadow"
                  >
                    Submit Complaint
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column - Filters & Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Complaint Statistics */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h3 className="font-bold text-[#1F2937] mb-4 flex items-center gap-2">
                <BarChart className="h-5 w-5 text-[#2563EB]" />
                Complaint Stats
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-[#6B7280]">Resolution Rate</span>
                    <span className="font-bold text-green-600">
                      {((stats.resolved / stats.total) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600"
                      style={{ width: `${(stats.resolved / stats.total) * 100}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-[#6B7280]">Avg. Resolution Time</span>
                    <span className="font-bold text-[#1F2937]">{stats.avgResolutionTime}</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-[#6B7280]">Feedback Received</span>
                    <span className="font-bold text-blue-600">{stats.withFeedback}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"
                      style={{ width: `${(stats.withFeedback / stats.total) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#2563EB]">{stats.total}</div>
                  <div className="text-sm text-[#6B7280]">Total Complaints This Year</div>
                </div>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <Filter className="h-4 w-4 text-[#2563EB]" />
                Filter Complaints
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
                      {filter.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Important Information */}
            <div className="bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Important Information
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Complaints are reviewed within 24-48 hours</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Provide clear details for faster resolution</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>You can submit anonymous complaints</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Track status updates in real-time</span>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-white text-[#2563EB] font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                View Complaint Policy
              </button>
            </div>
          </div>

          {/* Right Column - Complaints List */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#1F2937]">
                Your Complaints
              </h2>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-4 py-2 rounded-lg hover:border-[#2563EB] transition-colors">
                  <History className="h-4 w-4" />
                  History
                </button>
                <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
                  <Download className="h-4 w-4" />
                  Export Records
                </button>
              </div>
            </div>

            {/* Complaints List */}
            {filteredComplaints.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center">
                <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#1F2937] mb-2">No complaints found</h3>
                <p className="text-[#6B7280] mb-6">Try changing your filters or submit a new complaint</p>
                <button 
                  onClick={() => setShowNewComplaintForm(true)}
                  className="bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow"
                >
                  Submit New Complaint
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredComplaints.map(complaint => {
                  const StatusIcon = getStatusIcon(complaint.status);
                  const isResolved = complaint.status === 'resolved';
                  const isUrgent = complaint.priority === 'urgent';
                  
                  return (
                    <div key={complaint.id} className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-lg transition-shadow">
                      <div className="flex flex-col lg:flex-row gap-6">
                        {/* Left side - Complaint Info */}
                        <div className="lg:w-2/3">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-3">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                                  complaint.type === 'academic' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                                  complaint.type === 'facility' ? 'bg-gradient-to-br from-green-500 to-green-600' :
                                  complaint.type === 'teacher' ? 'bg-gradient-to-br from-purple-500 to-purple-600' :
                                  complaint.type === 'student' ? 'bg-gradient-to-br from-red-500 to-red-600' :
                                  complaint.type === 'administration' ? 'bg-gradient-to-br from-orange-500 to-orange-600' :
                                  'bg-gradient-to-br from-gray-500 to-gray-600'
                                }`}>
                                  {complaintTypes.find(t => t.id === complaint.type)?.icon && 
                                    (() => {
                                      const Icon = complaintTypes.find(t => t.id === complaint.type)!.icon;
                                      return <Icon className="h-6 w-6 text-white" />;
                                    })()
                                  }
                                </div>
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-bold text-xl text-[#1F2937]">{complaint.title}</h3>
                                    {complaint.anonymous && (
                                      <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded">
                                        Anonymous
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[#6B7280]">
                                    ID: #{complaint.id} • Submitted: {new Date(complaint.submittedDate).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              
                              <div className="flex flex-wrap gap-2 mb-4">
                                <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStatusStyle(complaint.status)}`}>
                                  <StatusIcon className="inline h-3 w-3 mr-1" />
                                  {getStatusLabel(complaint.status)}
                                </span>
                                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTypeStyle(complaint.type)}`}>
                                  {complaintTypes.find(t => t.id === complaint.type)?.name}
                                </span>
                                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getPriorityStyle(complaint.priority)}`}>
                                  {complaint.priority.charAt(0).toUpperCase() + complaint.priority.slice(1)} Priority
                                </span>
                                {isUrgent && (
                                  <span className="px-3 py-1 text-sm font-medium rounded-full bg-red-100 text-red-800 animate-pulse">
                                    ⚠ Urgent
                                  </span>
                                )}
                              </div>
                              
                              {/* Description */}
                              <div className="mb-4">
                                <h4 className="font-medium text-[#1F2937] mb-2">Description</h4>
                                <p className="text-[#6B7280] bg-gray-50 p-3 rounded-lg">
                                  {complaint.description}
                                </p>
                              </div>
                              
                              {/* Details */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                {complaint.location && (
                                  <div className="bg-gray-50 p-3 rounded-lg">
                                    <div className="flex items-center gap-2 mb-1">
                                      <Home className="h-4 w-4 text-[#6B7280]" />
                                      <span className="text-sm text-[#6B7280]">Location</span>
                                    </div>
                                    <div className="font-medium text-[#1F2937]">{complaint.location}</div>
                                  </div>
                                )}
                                
                                {complaint.relatedTo && (
                                  <div className="bg-gray-50 p-3 rounded-lg">
                                    <div className="flex items-center gap-2 mb-1">
                                      <Tag className="h-4 w-4 text-[#6B7280]" />
                                      <span className="text-sm text-[#6B7280]">Related To</span>
                                    </div>
                                    <div className="font-medium text-[#1F2937]">{complaint.relatedTo}</div>
                                  </div>
                                )}
                                
                                {complaint.assignedTo && (
                                  <div className="bg-gray-50 p-3 rounded-lg">
                                    <div className="flex items-center gap-2 mb-1">
                                      <User className="h-4 w-4 text-[#6B7280]" />
                                      <span className="text-sm text-[#6B7280]">Assigned To</span>
                                    </div>
                                    <div className="font-medium text-[#1F2937]">{complaint.assignedTo}</div>
                                  </div>
                                )}
                                
                                <div className="bg-gray-50 p-3 rounded-lg">
                                  <div className="flex items-center gap-2 mb-1">
                                    <Calendar className="h-4 w-4 text-[#6B7280]" />
                                    <span className="text-sm text-[#6B7280]">Last Updated</span>
                                  </div>
                                  <div className="font-medium text-[#1F2937]">
                                    {new Date(complaint.lastUpdated).toLocaleDateString()}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right side - Actions & Details */}
                        <div className="lg:w-1/3">
                          {/* Resolution Details */}
                          {isResolved && complaint.resolutionDetails ? (
                            <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-4">
                              <h4 className="font-bold text-green-700 mb-4 flex items-center gap-2">
                                <CheckCircle className="h-5 w-5" />
                                Resolution Details
                              </h4>
                              <div className="space-y-3">
                                <p className="text-green-600 text-sm">{complaint.resolutionDetails}</p>
                                {complaint.resolutionDate && (
                                  <div>
                                    <div className="text-sm text-green-600">Resolved On</div>
                                    <div className="font-medium text-[#1F2937]">
                                      {new Date(complaint.resolutionDate).toLocaleDateString()}
                                    </div>
                                  </div>
                                )}
                              </div>
                              
                              {!complaint.feedback && (
                                <button 
                                  onClick={() => provideFeedback(complaint.id)}
                                  className="w-full mt-4 bg-white border border-green-600 text-green-700 px-4 py-2 rounded-lg hover:bg-green-50 transition-colors text-sm"
                                >
                                  <ThumbsUp className="inline h-4 w-4 mr-1" />
                                  Provide Feedback
                                </button>
                              )}
                            </div>
                          ) : complaint.status === 'in_review' ? (
                            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-4">
                              <h4 className="font-bold text-yellow-700 mb-4 flex items-center gap-2">
                                <Clock className="h-5 w-5" />
                                Under Review
                              </h4>
                              <p className="text-yellow-600 text-sm">Your complaint is being reviewed by {complaint.assignedTo || 'the concerned department'}</p>
                            </div>
                          ) : (
                            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-4">
                              <h4 className="font-bold text-blue-700 mb-4 flex items-center gap-2">
                                <Send className="h-5 w-5" />
                                Submitted
                              </h4>
                              <p className="text-blue-600 text-sm">Your complaint has been submitted and will be reviewed soon</p>
                            </div>
                          )}
                          
                          {/* Feedback */}
                          {complaint.feedback && (
                            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-4">
                              <h4 className="font-bold text-purple-700 mb-2 flex items-center gap-2">
                                <Star className="h-4 w-4" />
                                Your Feedback
                              </h4>
                              <div className="flex items-center gap-1 mb-2">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`h-4 w-4 ${i < complaint.feedback!.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                                  />
                                ))}
                                <span className="text-sm font-medium ml-1">{complaint.feedback.rating}/5</span>
                              </div>
                              <p className="text-purple-600 text-sm italic">"{complaint.feedback.comment}"</p>
                              <div className="text-xs text-purple-500 mt-1">
                                {new Date(complaint.feedback.date).toLocaleDateString()}
                              </div>
                            </div>
                          )}
                          
                          {/* Attachments */}
                          {complaint.attachments && complaint.attachments.length > 0 && (
                            <div className="mb-4">
                              <h4 className="font-medium text-[#1F2937] mb-2">Attachments</h4>
                              <div className="space-y-2">
                                {complaint.attachments.map((attachment, index) => (
                                  <div key={index} className="flex items-center gap-2 text-sm text-[#6B7280]">
                                    <FileText className="h-4 w-4" />
                                    <span>{attachment}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {/* Actions */}
                          <div className="space-y-3">
                            <button className="w-full flex items-center justify-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-4 py-3 rounded-lg hover:border-[#2563EB] transition-colors">
                              <Eye className="h-4 w-4" />
                              View Details
                            </button>
                            
                            {complaint.status === 'submitted' && (
                              <button className="w-full flex items-center justify-center gap-2 bg-white border border-red-600 text-red-700 px-4 py-3 rounded-lg hover:bg-red-50 transition-colors">
                                <XCircle className="h-4 w-4" />
                                Cancel Complaint
                              </button>
                            )}
                            
                            {isResolved && !complaint.feedback && (
                              <button 
                                onClick={() => provideFeedback(complaint.id)}
                                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-3 rounded-lg hover:shadow-lg transition-shadow"
                              >
                                <ThumbsUp className="h-4 w-4" />
                                Rate Resolution
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}