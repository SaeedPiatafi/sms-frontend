// app/(dashboard)/student-dashboard/leave/page.tsx
'use client';

import { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Send, 
  FileText, 
  AlertCircle,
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
  CalendarDays,
  ChevronRight,
  RefreshCw,
  Printer,
  History,
  Info,
  PenLine,
  Calculator,
  CalendarClock
} from 'lucide-react';

interface LeaveApplication {
  id: number;
  type: 'sick' | 'personal' | 'family' | 'medical' | 'other';
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  submittedDate: string;
  approvedBy?: string;
  approvedDate?: string;
  rejectionReason?: string;
  attachments?: string[];
  emergencyContact?: string;
  remarks?: string;
}

interface LeaveType {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  maxDays: number;
}

export default function LeavePage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showNewLeaveForm, setShowNewLeaveForm] = useState(false);
  const [leaveType, setLeaveType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [reasonLength, setReasonLength] = useState(0);
  const [emergencyContact, setEmergencyContact] = useState('');
  const [remarks, setRemarks] = useState('');

  // Leave types
  const leaveTypes: LeaveType[] = [
    {
      id: 'sick',
      name: 'Sick Leave',
      description: 'For illness or medical appointments',
      icon: Home,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      maxDays: 7
    },
    {
      id: 'personal',
      name: 'Personal Leave',
      description: 'Personal or family matters',
      icon: User,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      maxDays: 3
    },
    {
      id: 'family',
      name: 'Family Leave',
      description: 'Family events or emergencies',
      icon: User,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      maxDays: 5
    },
    {
      id: 'medical',
      name: 'Medical Leave',
      description: 'Medical treatment or surgery',
      icon: AlertCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      maxDays: 14
    },
    {
      id: 'other',
      name: 'Other Leave',
      description: 'Other specific reasons',
      icon: Info,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      maxDays: 2
    }
  ];

  // Sample leave applications
  const leaveApplications: LeaveApplication[] = [
    {
      id: 1,
      type: 'sick',
      startDate: '2024-12-20',
      endDate: '2024-12-21',
      totalDays: 2,
      reason: 'High fever and cold',
      status: 'approved',
      submittedDate: '2024-12-18',
      approvedBy: 'Dr. Sarah Johnson',
      approvedDate: '2024-12-19',
      emergencyContact: '+91 9876543210',
      attachments: ['medical_certificate.pdf']
    },
    {
      id: 2,
      type: 'personal',
      startDate: '2024-12-25',
      endDate: '2024-12-25',
      totalDays: 1,
      reason: 'Family function',
      status: 'pending',
      submittedDate: '2024-12-22',
      emergencyContact: '+91 9876543210'
    },
    {
      id: 3,
      type: 'medical',
      startDate: '2024-12-15',
      endDate: '2024-12-18',
      totalDays: 4,
      reason: 'Dental surgery',
      status: 'approved',
      submittedDate: '2024-12-10',
      approvedBy: 'Dr. Robert King',
      approvedDate: '2024-12-12',
      emergencyContact: '+91 9876543210',
      attachments: ['surgery_report.pdf', 'doctor_note.pdf']
    },
    {
      id: 4,
      type: 'family',
      startDate: '2024-12-10',
      endDate: '2024-12-12',
      totalDays: 3,
      reason: 'Brother wedding',
      status: 'approved',
      submittedDate: '2024-12-05',
      approvedBy: 'Dr. Emily White',
      approvedDate: '2024-12-07',
      emergencyContact: '+91 9876543210'
    },
    {
      id: 5,
      type: 'other',
      startDate: '2024-12-28',
      endDate: '2024-12-29',
      totalDays: 2,
      reason: 'College entrance exam',
      status: 'rejected',
      submittedDate: '2024-12-25',
      rejectionReason: 'Exam date conflicts with important class test',
      emergencyContact: '+91 9876543210'
    },
    {
      id: 6,
      type: 'sick',
      startDate: '2024-12-05',
      endDate: '2024-12-05',
      totalDays: 1,
      reason: 'Migraine headache',
      status: 'approved',
      submittedDate: '2024-12-04',
      approvedBy: 'Dr. Sarah Johnson',
      approvedDate: '2024-12-04',
      emergencyContact: '+91 9876543210'
    }
  ];

  // Calculate leave statistics
  const stats = {
    total: leaveApplications.length,
    approved: leaveApplications.filter(l => l.status === 'approved').length,
    pending: leaveApplications.filter(l => l.status === 'pending').length,
    rejected: leaveApplications.filter(l => l.status === 'rejected').length,
    usedDays: leaveApplications.filter(l => l.status === 'approved').reduce((acc, l) => acc + l.totalDays, 0),
    remainingDays: 20, // Assuming 20 leave days per semester
  };

  const filters = [
    { id: 'all', label: 'All Leave', count: leaveApplications.length },
    { id: 'pending', label: 'Pending', count: leaveApplications.filter(l => l.status === 'pending').length },
    { id: 'approved', label: 'Approved', count: leaveApplications.filter(l => l.status === 'approved').length },
    { id: 'rejected', label: 'Rejected', count: leaveApplications.filter(l => l.status === 'rejected').length },
  ];

  // Filter leave applications
  const filteredApplications = leaveApplications.filter(application => {
    if (activeFilter !== 'all' && application.status !== activeFilter) return false;
    return true;
  });

  // Get status style
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'approved':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'cancelled':
        return 'bg-gray-50 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return Clock;
      case 'approved':
        return CheckCircle;
      case 'rejected':
        return XCircle;
      default:
        return Clock;
    }
  };

  // Get type style
  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'sick':
        return 'bg-red-50 text-red-700';
      case 'personal':
        return 'bg-blue-50 text-blue-700';
      case 'family':
        return 'bg-purple-50 text-purple-700';
      case 'medical':
        return 'bg-green-50 text-green-700';
      case 'other':
        return 'bg-gray-50 text-gray-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  // Calculate total days
  const calculateTotalDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  // Handle reason change
  const handleReasonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= 100) {
      setReason(value);
      setReasonLength(value.length);
    }
  };

  // Submit leave application
  const submitLeaveApplication = () => {
    if (!leaveType || !startDate || !endDate || !reason.trim()) {
      alert('Please fill all required fields');
      return;
    }

    if (reason.trim().length < 10) {
      alert('Reason must be at least 10 characters');
      return;
    }

    if (reason.trim().length > 100) {
      alert('Reason must be less than 100 characters');
      return;
    }

    const totalDays = calculateTotalDays();
    const selectedLeaveType = leaveTypes.find(lt => lt.id === leaveType);
    
    if (selectedLeaveType && totalDays > selectedLeaveType.maxDays) {
      alert(`Maximum days allowed for ${selectedLeaveType.name} is ${selectedLeaveType.maxDays}`);
      return;
    }

    // In real app, this would be an API call
    alert(`Leave application submitted for ${totalDays} days. It will be reviewed shortly.`);
    
    // Reset form
    setShowNewLeaveForm(false);
    setLeaveType('');
    setStartDate('');
    setEndDate('');
    setReason('');
    setReasonLength(0);
    setEmergencyContact('');
    setRemarks('');
  };

  // Cancel leave application
  const cancelLeaveApplication = (id: number) => {
    if (confirm('Are you sure you want to cancel this leave application?')) {
      alert(`Leave application #${id} cancelled`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937] flex items-center gap-2">
              <Calendar className="h-6 w-6 text-[#2563EB]" />
              Leave Management
            </h1>
            <p className="text-[#6B7280]">Apply for leave and track your applications</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowNewLeaveForm(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow"
            >
              <Send className="h-4 w-4" />
              Apply for Leave
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Leave Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="h-8 w-8 text-[#2563EB]" />
              <BookOpen className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.total}</h3>
            <p className="text-sm text-[#6B7280]">Total Applications</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <CalendarDays className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.approved}</h3>
            <p className="text-sm text-[#6B7280]">Approved</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Clock className="h-8 w-8 text-yellow-600" />
              <AlertCircle className="h-5 w-5 text-yellow-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.pending}</h3>
            <p className="text-sm text-[#6B7280]">Pending</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Calculator className="h-8 w-8 text-purple-600" />
              <CalendarClock className="h-5 w-5 text-purple-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.remainingDays - stats.usedDays}</h3>
            <p className="text-sm text-[#6B7280]">Days Remaining</p>
          </div>
        </div>

        {/* New Leave Form Modal */}
        {showNewLeaveForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
                    <PenLine className="h-5 w-5 text-[#2563EB]" />
                    Apply for New Leave
                  </h2>
                  <button 
                    onClick={() => setShowNewLeaveForm(false)}
                    className="text-[#6B7280] hover:text-[#2563EB]"
                  >
                    <XCircle className="h-5 w-5" />
                  </button>
                </div>

                {/* Leave Type Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#1F2937] mb-3">
                    Leave Type <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {leaveTypes.map(type => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.id}
                          onClick={() => setLeaveType(type.id)}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            leaveType === type.id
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
                              <div className="text-xs text-[#6B7280]">Max: {type.maxDays} days</div>
                            </div>
                          </div>
                          <div className="text-xs text-[#6B7280]">{type.description}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Date Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">
                      Start Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#1F2937] mb-2">
                      End Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                      min={startDate || new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                </div>

                {/* Total Days Calculation */}
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-[#6B7280]">Total Leave Days</div>
                      <div className="text-xl font-bold text-[#2563EB]">
                        {calculateTotalDays()} day{calculateTotalDays() !== 1 ? 's' : ''}
                      </div>
                    </div>
                    {leaveType && (
                      <div className="text-sm text-[#6B7280]">
                        Max allowed: {leaveTypes.find(lt => lt.id === leaveType)?.maxDays} days
                      </div>
                    )}
                  </div>
                </div>

                {/* Reason for Leave */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#1F2937] mb-2">
                    Reason for Leave <span className="text-red-500">*</span>
                    <span className="text-xs text-[#6B7280] ml-2">(Max 100 characters)</span>
                  </label>
                  <div className="relative">
                    <textarea
                      value={reason}
                      onChange={handleReasonChange}
                      placeholder="Briefly describe the reason for your leave..."
                      className="w-full border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent h-32 resize-none"
                      maxLength={100}
                      required
                    />
                    <div className="absolute bottom-2 right-2 text-xs text-[#6B7280]">
                      {reasonLength}/100 characters
                    </div>
                  </div>
                  {reasonLength > 0 && reasonLength < 10 && (
                    <div className="text-sm text-red-600 mt-1">
                      Reason must be at least 10 characters
                    </div>
                  )}
                </div>

                {/* Emergency Contact */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#1F2937] mb-2">
                    Emergency Contact Number
                  </label>
                  <input
                    type="tel"
                    value={emergencyContact}
                    onChange={(e) => setEmergencyContact(e.target.value)}
                    placeholder="+91 9876543210"
                    className="w-full border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                  />
                </div>

                {/* Additional Remarks */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#1F2937] mb-2">
                    Additional Remarks (Optional)
                  </label>
                  <textarea
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Any additional information..."
                    className="w-full border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent h-24 resize-none"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pt-6 border-t border-[#E5E7EB]">
                  <button
                    onClick={() => setShowNewLeaveForm(false)}
                    className="px-6 py-3 border border-[#E5E7EB] text-[#6B7280] rounded-lg hover:border-[#2563EB] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitLeaveApplication}
                    className="px-6 py-3 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white rounded-lg hover:shadow-lg transition-shadow"
                  >
                    Submit Leave Application
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column - Filters & Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Leave Balance */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h3 className="font-bold text-[#1F2937] mb-4 flex items-center gap-2">
                <Calculator className="h-5 w-5 text-[#2563EB]" />
                Leave Balance
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#6B7280]">Total Leave Days</span>
                    <span className="font-bold text-[#1F2937]">{stats.remainingDays} days</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#6B7280]">Used Leave Days</span>
                    <span className="font-bold text-[#1F2937]">{stats.usedDays} days</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600"
                      style={{ width: `${(stats.usedDays / stats.remainingDays) * 100}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#6B7280]">Remaining Leave Days</span>
                    <span className="font-bold text-green-600">{stats.remainingDays - stats.usedDays} days</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-600"
                      style={{ width: `${((stats.remainingDays - stats.usedDays) / stats.remainingDays) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#2563EB]">{stats.remainingDays - stats.usedDays}</div>
                  <div className="text-sm text-[#6B7280]">Days Available</div>
                </div>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <Filter className="h-4 w-4 text-[#2563EB]" />
                Filter Applications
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

            {/* Important Notes */}
            <div className="bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Important Notes
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Submit leave applications at least 2 days in advance</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Medical leave requires supporting documents</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Leave during exams requires special permission</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Maximum 20 leave days per semester</span>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-white text-[#2563EB] font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                View Leave Policy
              </button>
            </div>
          </div>

          {/* Right Column - Leave Applications */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#1F2937]">
                Leave Applications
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

            {/* Leave Applications List */}
            {filteredApplications.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#1F2937] mb-2">No leave applications found</h3>
                <p className="text-[#6B7280] mb-6">Try changing your filters or apply for new leave</p>
                <button 
                  onClick={() => setShowNewLeaveForm(true)}
                  className="bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow"
                >
                  Apply for Leave
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredApplications.map(application => {
                  const StatusIcon = getStatusIcon(application.status);
                  const isPending = application.status === 'pending';
                  const isRejected = application.status === 'rejected';
                  
                  return (
                    <div key={application.id} className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-lg transition-shadow">
                      <div className="flex flex-col lg:flex-row gap-6">
                        {/* Left side - Application Info */}
                        <div className="lg:w-2/3">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-3">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                                  application.type === 'sick' ? 'bg-gradient-to-br from-red-500 to-red-600' :
                                  application.type === 'personal' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                                  application.type === 'family' ? 'bg-gradient-to-br from-purple-500 to-purple-600' :
                                  application.type === 'medical' ? 'bg-gradient-to-br from-green-500 to-green-600' :
                                  'bg-gradient-to-br from-gray-500 to-gray-600'
                                }`}>
                                  {application.type === 'sick' && <Home className="h-6 w-6 text-white" />}
                                  {application.type === 'personal' && <User className="h-6 w-6 text-white" />}
                                  {application.type === 'family' && <User className="h-6 w-6 text-white" />}
                                  {application.type === 'medical' && <AlertCircle className="h-6 w-6 text-white" />}
                                  {application.type === 'other' && <Info className="h-6 w-6 text-white" />}
                                </div>
                                <div>
                                  <h3 className="font-bold text-xl text-[#1F2937]">Leave Application #{application.id}</h3>
                                  <p className="text-[#6B7280]">
                                    {new Date(application.startDate).toLocaleDateString()} - {new Date(application.endDate).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              
                              <div className="flex flex-wrap gap-2 mb-4">
                                <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStatusStyle(application.status)}`}>
                                  <StatusIcon className="inline h-3 w-3 mr-1" />
                                  {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                                </span>
                                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTypeStyle(application.type)}`}>
                                  {application.type.charAt(0).toUpperCase() + application.type.slice(1)} Leave
                                </span>
                                <span className="px-3 py-1 text-sm font-medium rounded-full bg-blue-50 text-blue-700">
                                  {application.totalDays} day{application.totalDays !== 1 ? 's' : ''}
                                </span>
                              </div>
                              
                              {/* Reason */}
                              <div className="mb-4">
                                <h4 className="font-medium text-[#1F2937] mb-2">Reason for Leave</h4>
                                <p className="text-[#6B7280] bg-gray-50 p-3 rounded-lg">
                                  {application.reason}
                                </p>
                              </div>
                              
                              {/* Dates */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div className="bg-gray-50 p-4 rounded-lg">
                                  <div className="flex items-center gap-2 mb-2">
                                    <Calendar className="h-4 w-4 text-[#2563EB]" />
                                    <span className="font-medium text-[#1F2937]">Leave Dates</span>
                                  </div>
                                  <div className="text-lg font-bold text-[#1F2937]">
                                    {new Date(application.startDate).toLocaleDateString('en-US', { 
                                      month: 'short',
                                      day: 'numeric',
                                      year: 'numeric'
                                    })} - {new Date(application.endDate).toLocaleDateString('en-US', { 
                                      month: 'short',
                                      day: 'numeric'
                                    })}
                                  </div>
                                </div>
                                
                                <div className="bg-gray-50 p-4 rounded-lg">
                                  <div className="flex items-center gap-2 mb-2">
                                    <Clock className="h-4 w-4 text-[#2563EB]" />
                                    <span className="font-medium text-[#1F2937]">Submitted On</span>
                                  </div>
                                  <div className="text-lg font-bold text-[#1F2937]">
                                    {new Date(application.submittedDate).toLocaleDateString('en-US', { 
                                      month: 'short',
                                      day: 'numeric',
                                      year: 'numeric'
                                    })}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right side - Actions & Details */}
                        <div className="lg:w-1/3">
                          {/* Status Details */}
                          {application.status === 'approved' ? (
                            <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-4">
                              <h4 className="font-bold text-green-700 mb-4">Approved Details</h4>
                              <div className="space-y-3">
                                <div>
                                  <div className="text-sm text-green-600">Approved By</div>
                                  <div className="font-medium text-[#1F2937]">{application.approvedBy}</div>
                                </div>
                                <div>
                                  <div className="text-sm text-green-600">Approved Date</div>
                                  <div className="font-medium text-[#1F2937]">
                                    {new Date(application.approvedDate || '').toLocaleDateString()}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : application.status === 'rejected' ? (
                            <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-4">
                              <h4 className="font-bold text-red-700 mb-4">Rejection Reason</h4>
                              <p className="text-red-600">{application.rejectionReason}</p>
                            </div>
                          ) : (
                            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-4">
                              <h4 className="font-bold text-yellow-700 mb-4">Application Pending</h4>
                              <p className="text-yellow-600">Your leave application is under review</p>
                            </div>
                          )}
                          
                          {/* Attachments */}
                          {application.attachments && application.attachments.length > 0 && (
                            <div className="mb-4">
                              <h4 className="font-medium text-[#1F2937] mb-2">Attachments</h4>
                              <div className="space-y-2">
                                {application.attachments.map((attachment, index) => (
                                  <div key={index} className="flex items-center gap-2 text-sm text-[#6B7280]">
                                    <FileText className="h-4 w-4" />
                                    <span>{attachment}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {/* Emergency Contact */}
                          {application.emergencyContact && (
                            <div className="mb-4">
                              <h4 className="font-medium text-[#1F2937] mb-2">Emergency Contact</h4>
                              <div className="flex items-center gap-2 text-[#6B7280]">
                                <Phone className="h-4 w-4" />
                                <span>{application.emergencyContact}</span>
                              </div>
                            </div>
                          )}
                          
                          {/* Actions */}
                          <div className="space-y-3">
                            {isPending && (
                              <button 
                                onClick={() => cancelLeaveApplication(application.id)}
                                className="w-full flex items-center justify-center gap-2 bg-white border border-red-600 text-red-700 px-4 py-3 rounded-lg hover:bg-red-50 transition-colors"
                              >
                                <XCircle className="h-4 w-4" />
                                Cancel Application
                              </button>
                            )}
                            
                            <button className="w-full flex items-center justify-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-4 py-3 rounded-lg hover:border-[#2563EB] transition-colors">
                              <Eye className="h-4 w-4" />
                              View Details
                            </button>
                            
                            {application.status === 'approved' && (
                              <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-3 rounded-lg hover:shadow-lg transition-shadow">
                                <Download className="h-4 w-4" />
                                Download Approval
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