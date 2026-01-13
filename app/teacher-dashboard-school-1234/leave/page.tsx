// app/page.tsx
'use client';

import { useState, useEffect, FormEvent } from 'react';
import { format, parseISO, differenceInDays, addDays } from 'date-fns';

// ==================== TYPES ====================
type LeaveStatus = 'pending' | 'approved' | 'rejected';
type LeaveType = 'sick' | 'casual' | 'emergency' | 'personal' | 'vacation';

interface LeaveRequest {
  id: string;
  teacherId: string;
  teacherName: string;
  teacherDepartment: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  duration: number;
  reason: string;
  status: LeaveStatus;
  submittedDate: string;
  principalComments?: string;
}

interface Teacher {
  id: string;
  name: string;
  department: string;
  email: string;
  avatar: string;
  leaveBalance: {
    sick: number;
    casual: number;
    emergency: number;
    personal: number;
    vacation: number;
  };
}

interface LeaveStats {
  pending: number;
  approved: number;
  rejected: number;
  total: number;
}

// ==================== UTILITY FUNCTIONS ====================
const formatDate = (dateString: string): string => {
  return format(parseISO(dateString), 'MMM dd, yyyy');
};

const calculateDuration = (startDate: string, endDate: string): number => {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  return differenceInDays(end, start) + 1;
};

const getToday = (): string => {
  return format(new Date(), 'yyyy-MM-dd');
};

const getTomorrow = (): string => {
  return format(addDays(new Date(), 1), 'yyyy-MM-dd');
};

const formatDateForInput = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};

// ==================== ICONS COMPONENT ====================
const Icons = {
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  ),
  Send: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"></line>
      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
  ),
  TrendingUp: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  ),
  CheckCircle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  ),
  XCircle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="15" y1="9" x2="9" y2="15"></line>
      <line x1="9" y1="9" x2="15" y2="15"></line>
    </svg>
  ),
  Calculator: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
      <line x1="8" y1="6" x2="16" y2="6"></line>
      <line x1="16" y1="14" x2="16" y2="18"></line>
      <line x1="16" y1="10" x2="16" y2="10"></line>
      <line x1="12" y1="10" x2="12" y2="10"></line>
      <line x1="8" y1="10" x2="8" y2="10"></line>
      <line x1="12" y1="14" x2="12" y2="18"></line>
      <line x1="8" y1="14" x2="8" y2="18"></line>
    </svg>
  ),
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  ),
  Filter: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
    </svg>
  ),
  Eye: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  ),
  Edit: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
  ),
  Download: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
  ),
  Bell: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  ),
  CalendarCheck: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
      <path d="M9 16l2 2 4-4"></path>
    </svg>
  ),
  History: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  ),
  Info: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
  )
};

// ==================== STATUS BADGE COMPONENT ====================
const StatusBadge = ({ status }: { status: LeaveStatus }) => {
  const statusConfig = {
    pending: {
      icon: <Icons.Clock />,
      color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      iconColor: 'text-yellow-500',
      label: 'Pending'
    },
    approved: {
      icon: <Icons.CheckCircle />,
      color: 'bg-green-100 text-green-800 border-green-200',
      iconColor: 'text-green-500',
      label: 'Approved'
    },
    rejected: {
      icon: <Icons.XCircle />,
      color: 'bg-red-100 text-red-800 border-red-200',
      iconColor: 'text-red-500',
      label: 'Rejected'
    }
  };

  const config = statusConfig[status];

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${config.color} text-sm font-medium`}>
      <span className={config.iconColor}>
        {config.icon}
      </span>
      {config.label}
    </span>
  );
};

// ==================== TOAST NOTIFICATION COMPONENT ====================
const Toast = ({ message, type, onClose }: { message: string; type: 'success' | 'error' | 'info'; onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const config = {
    success: { bg: 'bg-green-100 border-green-400', text: 'text-green-800', icon: '✓' },
    error: { bg: 'bg-red-100 border-red-400', text: 'text-red-800', icon: '✗' },
    info: { bg: 'bg-blue-100 border-blue-400', text: 'text-blue-800', icon: 'ℹ' }
  }[type];

  return (
    <div className={`fixed top-4 right-4 ${config.bg} border ${config.text} px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-slideIn`}>
      <span className="font-bold">{config.icon}</span>
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 text-xl">&times;</button>
    </div>
  );
};

// ==================== HEADER COMPONENT ====================
const Header = ({ teacher }: { teacher: Teacher }) => {
  return (
    <header className="bg-gradient-to-r from-gray-900 to-blue-900 text-white rounded-2xl shadow-xl p-6 mb-8">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <div className="p-3 bg-blue-600 rounded-xl">
            <Icons.CalendarCheck />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Teacher Leave Management</h1>
            <p className="text-blue-200 text-sm md:text-base">Submit and track your leave requests</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <button className="relative p-2 hover:bg-blue-800 rounded-full transition-colors">
            <Icons.Bell />
            <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button>
          
          <div className="flex items-center space-x-3 bg-white/10 px-4 py-2 rounded-full">
            <div className="relative">
              <img
                src={teacher.avatar}
                alt={teacher.name}
                className="w-10 h-10 rounded-full border-2 border-blue-400"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h3 className="font-semibold">{teacher.name}</h3>
              <p className="text-blue-200 text-sm">{teacher.department}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// ==================== LEAVE STATS COMPONENT ====================
const LeaveStats = ({ stats, teacherLeaveBalance }: { stats: LeaveStats; teacherLeaveBalance: Teacher['leaveBalance'] }) => {
  const statCards = [
    {
      title: 'Pending',
      value: stats.pending,
      icon: <Icons.Clock />,
      color: 'bg-yellow-50 border-yellow-200',
      textColor: 'text-yellow-700',
      iconColor: 'text-yellow-500'
    },
    {
      title: 'Approved',
      value: stats.approved,
      icon: <Icons.CheckCircle />,
      color: 'bg-green-50 border-green-200',
      textColor: 'text-green-700',
      iconColor: 'text-green-500'
    },
    {
      title: 'Rejected',
      value: stats.rejected,
      icon: <Icons.XCircle />,
      color: 'bg-red-50 border-red-200',
      textColor: 'text-red-700',
      iconColor: 'text-red-500'
    },
    {
      title: 'Total Requests',
      value: stats.total,
      icon: <Icons.TrendingUp />,
      color: 'bg-blue-50 border-blue-200',
      textColor: 'text-blue-700',
      iconColor: 'text-blue-500'
    }
  ];

  const leaveTypes = [
    { name: 'Sick Leave', used: teacherLeaveBalance.sick, total: 15, color: 'bg-emerald-500' },
    { name: 'Casual Leave', used: teacherLeaveBalance.casual, total: 12, color: 'bg-blue-500' },
    { name: 'Emergency Leave', used: teacherLeaveBalance.emergency, total: 10, color: 'bg-amber-500' },
    { name: 'Personal Leave', used: teacherLeaveBalance.personal, total: 8, color: 'bg-purple-500' },
    { name: 'Vacation Leave', used: teacherLeaveBalance.vacation, total: 20, color: 'bg-cyan-500' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Icons.TrendingUp />
        Leave Overview
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat) => (
          <div key={stat.title} className={`${stat.color} border rounded-xl p-4`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <p className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</p>
              </div>
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <span className={stat.iconColor}>
                  {stat.icon}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div>
        <h3 className="font-semibold text-gray-700 mb-4">Leave Balance</h3>
        <div className="space-y-4">
          {leaveTypes.map((type) => {
            const percentage = (type.used / type.total) * 100;
            return (
              <div key={type.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">{type.name}</span>
                  <span>{type.used} / {type.total} days</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${type.color} transition-all duration-500`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ==================== LEAVE FORM COMPONENT ====================
const LeaveForm = ({ 
  onSubmit, 
  teacherName, 
  teacherDepartment 
}: { 
  onSubmit: (formData: any) => void; 
  teacherName: string; 
  teacherDepartment: string; 
}) => {
  const [formData, setFormData] = useState({
    type: 'sick' as LeaveType,
    startDate: getTomorrow(),
    endDate: getTomorrow(),
    duration: 1,
    reason: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const leaveTypes: { value: LeaveType; label: string; icon: string }[] = [
    { value: 'sick', label: 'Sick Leave', icon: '🏥' },
    { value: 'casual', label: 'Casual Leave', icon: '😊' },
    { value: 'emergency', label: 'Emergency Leave', icon: '🚨' },
    { value: 'personal', label: 'Personal Leave', icon: '👨‍👩‍👧' },
    { value: 'vacation', label: 'Vacation Leave', icon: '✈️' }
  ];

  const handleDateChange = (field: 'startDate' | 'endDate', value: string) => {
    const newFormData = { ...formData, [field]: value };
    
    if (newFormData.startDate && newFormData.endDate) {
      const start = new Date(newFormData.startDate);
      const end = new Date(newFormData.endDate);
      
      if (start <= end) {
        const duration = calculateDuration(newFormData.startDate, newFormData.endDate);
        newFormData.duration = duration;
      }
    }
    
    setFormData(newFormData);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    
    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }
    
    if (new Date(formData.startDate) > new Date(formData.endDate)) {
      newErrors.endDate = 'End date must be after start date';
    }
    
    if (!formData.reason.trim()) {
      newErrors.reason = 'Reason is required';
    }
    
    if (formData.duration > 30) {
      newErrors.duration = 'Leave cannot exceed 30 days';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    onSubmit(formData);
    
    // Reset form
    setFormData({
      type: 'sick',
      startDate: getTomorrow(),
      endDate: getTomorrow(),
      duration: 1,
      reason: ''
    });
    
    setErrors({});
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Icons.Calendar />
        New Leave Request
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Leave Type
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {leaveTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, type: type.value })}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    formData.type === type.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{type.icon}</div>
                  <div className="text-xs font-medium">{type.label.split(' ')[0]}</div>
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration
            </label>
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icons.Clock />
                  <span className="font-semibold">{formData.duration} day(s)</span>
                </div>
                <Icons.Calculator />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                From {new Date(formData.startDate).toLocaleDateString()} to {new Date(formData.endDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Date
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => handleDateChange('startDate', e.target.value)}
              min={formatDateForInput(new Date())}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
            />
            {errors.startDate && (
              <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Date
            </label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => handleDateChange('endDate', e.target.value)}
              min={formData.startDate}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
            />
            {errors.endDate && (
              <p className="text-red-500 text-sm mt-1">{errors.endDate}</p>
            )}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Reason for Leave
          </label>
          <textarea
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            placeholder="Please provide details for your leave request..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 min-h-[120px] resize-none"
            rows={4}
          />
          {errors.reason && (
            <p className="text-red-500 text-sm mt-1">{errors.reason}</p>
          )}
        </div>
        
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="font-medium text-gray-700">Submit as:</p>
              <p className="text-sm text-gray-600">{teacherName} - {teacherDepartment}</p>
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium flex items-center justify-center gap-2"
            >
              <Icons.Send />
              Submit to Principal
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            This request will be sent directly to the Principal for approval. You can track the status in your leave history.
          </p>
        </div>
      </form>
    </div>
  );
};

// ==================== LEAVE HISTORY COMPONENT ====================
const LeaveHistory = ({ 
  leaves, 
  onViewDetails, 
  onEditLeave 
}: { 
  leaves: LeaveRequest[]; 
  onViewDetails: (leave: LeaveRequest) => void; 
  onEditLeave: (leave: LeaveRequest) => void; 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<LeaveStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'duration'>('date');

  const filteredLeaves = leaves
    .filter(leave => {
      const matchesSearch = 
        leave.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        leave.reason.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || leave.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.submittedDate).getTime() - new Date(a.submittedDate).getTime();
      } else {
        return b.duration - a.duration;
      }
    });

  const statusOptions: Array<{ value: LeaveStatus | 'all'; label: string }> = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' }
  ];

  const sortOptions = [
    { value: 'date', label: 'Newest First' },
    { value: 'duration', label: 'Duration (Longest)' }
  ];

  const getStatusCount = (status: LeaveStatus) => {
    return leaves.filter(leave => leave.status === status).length;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Icons.History />
            Leave History
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            {leaves.length} total requests • {getStatusCount('pending')} pending • {getStatusCount('approved')} approved
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <button className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium flex items-center gap-2">
            <Icons.Download />
            Export
          </button>
        </div>
      </div>
      
      <div className="mb-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <Icons.Search />
              </div>
              <input
                type="text"
                placeholder="Search by type or reason..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 pl-10"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <Icons.Filter />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as LeaveStatus | 'all')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 pl-10 appearance-none"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'duration')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Leave Details
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Duration
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Dates
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredLeaves.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                  <div className="mx-auto w-12 h-12 text-gray-400 mb-3">
                    <Icons.Calendar />
                  </div>
                  <p className="text-lg font-medium">No leave requests found</p>
                  <p className="text-sm mt-1">Try adjusting your search or filter criteria</p>
                </td>
              </tr>
            ) : (
              filteredLeaves.map((leave) => (
                <tr key={leave.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl">
                          {leave.type === 'sick' ? '🏥' :
                           leave.type === 'casual' ? '😊' :
                           leave.type === 'emergency' ? '🚨' :
                           leave.type === 'personal' ? '👨‍👩‍👧' : '✈️'}
                        </span>
                        <span className="font-medium text-gray-900">{leave.type} Leave</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1 truncate max-w-xs">
                        {leave.reason}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Submitted: {formatDate(leave.submittedDate)}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Icons.Clock />
                      <span className="font-medium">{leave.duration} day(s)</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="font-medium">{formatDate(leave.startDate)}</div>
                      <div className="text-gray-500">to</div>
                      <div className="font-medium">{formatDate(leave.endDate)}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={leave.status} />
                    {leave.principalComments && leave.status === 'rejected' && (
                      <p className="text-xs text-red-600 mt-1 max-w-xs">
                        {leave.principalComments}
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onViewDetails(leave)}
                        className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Icons.Eye />
                      </button>
                      {leave.status === 'pending' && (
                        <button
                          onClick={() => onEditLeave(leave)}
                          className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Edit Request"
                        >
                          <Icons.Edit />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        Showing {filteredLeaves.length} of {leaves.length} requests
      </div>
    </div>
  );
};

// ==================== MODAL COMPONENT ====================
const LeaveDetailsModal = ({ 
  leave, 
  isOpen, 
  onClose, 
  onEdit 
}: { 
  leave: LeaveRequest | null; 
  isOpen: boolean; 
  onClose: () => void; 
  onEdit: (leave: LeaveRequest) => void; 
}) => {
  if (!isOpen || !leave) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Leave Request Details</h2>
              <p className="text-gray-600">ID: {leave.id}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              &times;
            </button>
          </div>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600">Leave Type</p>
                <p className="font-medium text-lg">{leave.type} Leave</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600">Status</p>
                <div className="mt-1">
                  {leave.status === 'pending' && (
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                      Pending Approval
                    </span>
                  )}
                  {leave.status === 'approved' && (
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      Approved ✓
                    </span>
                  )}
                  {leave.status === 'rejected' && (
                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                      Rejected ✗
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600">Start Date</p>
                <p className="font-medium">
                  {new Date(leave.startDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600">End Date</p>
                <p className="font-medium">
                  {new Date(leave.endDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600">Duration</p>
                <p className="font-medium text-2xl">{leave.duration} day(s)</p>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-600 mb-2">Reason for Leave</p>
              <p className="text-gray-800 whitespace-pre-line">{leave.reason}</p>
            </div>
            
            {leave.principalComments && (
              <div className={`p-4 rounded-xl ${
                leave.status === 'approved' 
                  ? 'bg-green-50 border border-green-200' 
                  : 'bg-red-50 border border-red-200'
              }`}>
                <p className="font-medium mb-1">Principal's Comments</p>
                <p className="text-gray-700">{leave.principalComments}</p>
              </div>
            )}
            
            <div className="flex justify-between items-center pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Submitted on {new Date(leave.submittedDate).toLocaleDateString()}
              </p>
              <div className="flex gap-2">
                {leave.status === 'pending' && (
                  <button
                    onClick={() => {
                      onEdit(leave);
                      onClose();
                    }}
                    className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium"
                  >
                    Edit Request
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== MAIN PAGE COMPONENT ====================
export default function HomePage() {
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [selectedLeave, setSelectedLeave] = useState<LeaveRequest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Mock teacher data
  const mockTeacher: Teacher = {
    id: 'T001',
    name: 'Mr. John Anderson',
    department: 'Mathematics Department',
    email: 'john.anderson@school.edu',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    leaveBalance: {
      sick: 12,
      casual: 8,
      emergency: 5,
      personal: 6,
      vacation: 15
    }
  };

  // Initial leave requests
  const initialLeaves: LeaveRequest[] = [
    {
      id: 'LV001',
      teacherId: 'T001',
      teacherName: 'Mr. John Anderson',
      teacherDepartment: 'Mathematics Department',
      type: 'sick',
      startDate: '2024-10-05',
      endDate: '2024-10-06',
      duration: 2,
      reason: 'Fever and flu symptoms, doctor advised rest',
      status: 'approved',
      submittedDate: '2024-10-01',
      principalComments: 'Approved. Get well soon.'
    },
    {
      id: 'LV002',
      teacherId: 'T001',
      teacherName: 'Mr. John Anderson',
      teacherDepartment: 'Mathematics Department',
      type: 'casual',
      startDate: '2024-10-12',
      endDate: '2024-10-13',
      duration: 2,
      reason: 'Family wedding ceremony',
      status: 'approved',
      submittedDate: '2024-10-08'
    },
    {
      id: 'LV003',
      teacherId: 'T001',
      teacherName: 'Mr. John Anderson',
      teacherDepartment: 'Mathematics Department',
      type: 'personal',
      startDate: '2024-10-20',
      endDate: '2024-10-20',
      duration: 1,
      reason: 'Personal work at bank',
      status: 'pending',
      submittedDate: '2024-10-15'
    },
    {
      id: 'LV004',
      teacherId: 'T001',
      teacherName: 'Mr. John Anderson',
      teacherDepartment: 'Mathematics Department',
      type: 'emergency',
      startDate: '2024-10-25',
      endDate: '2024-10-25',
      duration: 1,
      reason: 'Medical emergency for family member',
      status: 'pending',
      submittedDate: '2024-10-22'
    },
    {
      id: 'LV005',
      teacherId: 'T001',
      teacherName: 'Mr. John Anderson',
      teacherDepartment: 'Mathematics Department',
      type: 'vacation',
      startDate: '2024-11-05',
      endDate: '2024-11-10',
      duration: 6,
      reason: 'Family vacation to beach resort',
      status: 'pending',
      submittedDate: '2024-10-28'
    },
    {
      id: 'LV006',
      teacherId: 'T001',
      teacherName: 'Mr. John Anderson',
      teacherDepartment: 'Mathematics Department',
      type: 'sick',
      startDate: '2024-09-15',
      endDate: '2024-09-16',
      duration: 2,
      reason: 'Severe migraine headache',
      status: 'approved',
      submittedDate: '2024-09-10'
    },
    {
      id: 'LV007',
      teacherId: 'T001',
      teacherName: 'Mr. John Anderson',
      teacherDepartment: 'Mathematics Department',
      type: 'casual',
      startDate: '2024-09-22',
      endDate: '2024-09-22',
      duration: 1,
      reason: 'House warming ceremony',
      status: 'rejected',
      submittedDate: '2024-09-18',
      principalComments: 'Rejected due to scheduled parent-teacher meeting.'
    }
  ];

  // Initialize leaves
  useEffect(() => {
    setLeaves(initialLeaves);
  }, []);

  // Calculate stats
  const stats: LeaveStats = {
    pending: leaves.filter(leave => leave.status === 'pending').length,
    approved: leaves.filter(leave => leave.status === 'approved').length,
    rejected: leaves.filter(leave => leave.status === 'rejected').length,
    total: leaves.length
  };

  const handleSubmitLeave = (formData: any) => {
    const newLeave: LeaveRequest = {
      id: `LV${String(leaves.length + 1).padStart(3, '0')}`,
      teacherId: mockTeacher.id,
      teacherName: mockTeacher.name,
      teacherDepartment: mockTeacher.department,
      type: formData.type,
      startDate: formData.startDate,
      endDate: formData.endDate,
      duration: formData.duration,
      reason: formData.reason,
      status: 'pending',
      submittedDate: getToday()
    };

    setLeaves([newLeave, ...leaves]);
    showToast('Leave request submitted successfully! Sent to Principal for approval.', 'success');
  };

  const handleViewDetails = (leave: LeaveRequest) => {
    setSelectedLeave(leave);
    setIsModalOpen(true);
  };

  const handleEditLeave = (leave: LeaveRequest) => {
    // Remove the leave from the list so it can be recreated
    setLeaves(leaves.filter(l => l.id !== leave.id));
    showToast('Leave request loaded for editing. You can now modify and resubmit.', 'info');
    
    // Scroll to form
    setTimeout(() => {
      document.getElementById('leave-form-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleDeleteLeave = (id: string) => {
    setLeaves(leaves.filter(leave => leave.id !== id));
    showToast('Leave request deleted successfully!', 'success');
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-6">
      <style jsx global>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease;
        }
        
        .animate-slideOut {
          animation: slideOut 0.3s ease;
        }
      `}</style>
      
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
      
      <div className="max-w-7xl mx-auto">
        <Header teacher={mockTeacher} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2" id="leave-form-section">
            <LeaveForm
              onSubmit={handleSubmitLeave}
              teacherName={mockTeacher.name}
              teacherDepartment={mockTeacher.department}
            />
          </div>
          
          <div>
            <LeaveStats
              stats={stats}
              teacherLeaveBalance={mockTeacher.leaveBalance}
            />
          </div>
        </div>
        
        <LeaveHistory
          leaves={leaves}
          onViewDetails={handleViewDetails}
          onEditLeave={handleEditLeave}
        />
        
        <LeaveDetailsModal
          leave={selectedLeave}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onEdit={handleEditLeave}
        />
        
        <footer className="mt-12 pt-6 border-t border-gray-200 text-center text-gray-600 text-sm">
          <p>© 2024 Teacher Leave Management System. All rights reserved.</p>
          <p className="mt-1">Submitted requests are sent directly to the Principal for approval.</p>
        </footer>
      </div>
    </div>
  );
}