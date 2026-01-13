'use client';

import React, { useState, useEffect } from 'react';
import {
  Bell,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Calendar,
  User,
  MessageSquare,
  FileText,
  Download,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  Search,
  MoreVertical,
  Mail,
  Users,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Award,
  Check,
  X,
  RefreshCw,
  Archive,
  Trash2,
  Settings,
  BellOff,
  Star,
  Pin,
  ExternalLink,
  Paperclip,
  CalendarDays,
  Clock4,
  School,
  Bookmark,
  Share2,
  Reply,
  Forward,
  Copy,
  Edit,
  Flag,
  ThumbsUp,
  ThumbsDown,
  Volume2,
  VolumeX,
  DownloadCloud,
  UploadCloud,
  Link,
  QrCode,
  BarChart3,
  PieChart,
  LineChart,
  Target
} from 'lucide-react';

const TeacherNotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState('detailed');
  const [unreadCount, setUnreadCount] = useState(15);
  const [showFilters, setShowFilters] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    push: true,
    sound: false,
    preview: true,
    autoArchive: false
  });
  const [currentTime, setCurrentTime] = useState('');

  // Initialize current time on client side only
  useEffect(() => {
    setCurrentTime(new Date().toLocaleTimeString());
    
    // Update time every minute
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 60000);
    
    return () => clearInterval(interval);
  }, []);

  // Notification categories
  const categories = [
    { id: 'all', label: 'All Notifications', count: 45, color: 'bg-blue-100 text-blue-700' },
    { id: 'leave', label: 'Leave Requests', count: 12, color: 'bg-red-100 text-red-700' },
    { id: 'approval', label: 'Approvals', count: 8, color: 'bg-green-100 text-green-700' },
    { id: 'announcement', label: 'Announcements', count: 15, color: 'bg-purple-100 text-purple-700' },
    { id: 'assignment', label: 'Assignments', count: 7, color: 'bg-orange-100 text-orange-700' },
    { id: 'system', label: 'System', count: 3, color: 'bg-gray-100 text-gray-700' }
  ];

  // Initialize notifications data
  useEffect(() => {
    const initialNotifications = [
      // Student Leave Requests
      {
        id: 1,
        title: 'Leave Request - Sarah Johnson',
        type: 'leave',
        subtype: 'student_leave',
        priority: 'high',
        status: 'pending',
        timestamp: '2024-01-15T09:30:00',
        read: false,
        important: true,
        studentName: 'Sarah Johnson',
        studentClass: 'Mathematics 10A',
        studentId: 'STU-2024-001',
        leaveType: 'Medical Leave',
        startDate: '2024-01-20',
        endDate: '2024-01-22',
        duration: '3 days',
        reason: 'Doctor appointment and recovery',
        attachment: 'medical_certificate.pdf',
        parentContact: 'parent@email.com',
        emergencyContact: '+1 (555) 123-4567',
        previousLeaves: 2,
        academicImpact: 'Low',
        teacherNotes: 'Sarah is a consistent performer, can catch up easily',
        actionRequired: true,
        actions: ['approve', 'reject', 'request_info']
      },
      {
        id: 2,
        title: 'Leave Request - Michael Chen',
        type: 'leave',
        subtype: 'student_leave',
        priority: 'medium',
        status: 'pending',
        timestamp: '2024-01-15T14:45:00',
        read: false,
        important: false,
        studentName: 'Michael Chen',
        studentClass: 'Science 9B',
        studentId: 'STU-2024-002',
        leaveType: 'Family Event',
        startDate: '2024-01-25',
        endDate: '2024-01-26',
        duration: '2 days',
        reason: 'Family wedding out of town',
        attachment: null,
        parentContact: 'parent_chen@email.com',
        emergencyContact: '+1 (555) 987-6543',
        previousLeaves: 1,
        academicImpact: 'Medium',
        teacherNotes: 'Important test on Jan 26, needs to prepare in advance',
        actionRequired: true,
        actions: ['approve', 'reject', 'request_info']
      },
      {
        id: 3,
        title: 'Leave Request - Emma Wilson',
        type: 'leave',
        subtype: 'student_leave',
        priority: 'low',
        status: 'approved',
        timestamp: '2024-01-14T11:20:00',
        read: true,
        important: false,
        studentName: 'Emma Wilson',
        studentClass: 'English 11C',
        studentId: 'STU-2024-003',
        leaveType: 'Personal Leave',
        startDate: '2024-01-18',
        endDate: '2024-01-18',
        duration: '1 day',
        reason: 'College visit and interview',
        attachment: 'college_invitation.pdf',
        parentContact: 'wilson_family@email.com',
        emergencyContact: '+1 (555) 456-7890',
        previousLeaves: 0,
        academicImpact: 'Low',
        teacherNotes: 'Approved for college visit, important for future',
        actionRequired: false,
        actions: ['view', 'archive']
      },
      
      // Teacher Leave Approvals
      {
        id: 4,
        title: 'Your Leave Request Approved',
        type: 'approval',
        subtype: 'teacher_leave',
        priority: 'high',
        status: 'approved',
        timestamp: '2024-01-15T10:15:00',
        read: false,
        important: true,
        leaveType: 'Professional Development',
        startDate: '2024-01-22',
        endDate: '2024-01-24',
        duration: '3 days',
        approver: 'Principal Johnson',
        approverRole: 'School Principal',
        approvalDate: '2024-01-15',
        notes: 'Approved for teaching conference attendance',
        substituteTeacher: 'Mr. Anderson',
        substituteContact: 'anderson@school.edu',
        classCoverage: 'Arranged',
        attachments: ['conference_invitation.pdf', 'travel_itinerary.pdf'],
        actionRequired: false,
        actions: ['download', 'share', 'calendar']
      },
      {
        id: 5,
        title: 'Leave Request Pending Approval',
        type: 'approval',
        subtype: 'teacher_leave',
        priority: 'medium',
        status: 'pending',
        timestamp: '2024-01-14T16:30:00',
        read: true,
        important: false,
        leaveType: 'Sick Leave',
        startDate: '2024-01-19',
        endDate: '2024-01-19',
        duration: '1 day',
        approver: 'Vice Principal Smith',
        approverRole: 'Vice Principal',
        approvalDate: null,
        notes: 'Awaiting medical certificate',
        substituteTeacher: 'To be assigned',
        substituteContact: null,
        classCoverage: 'Pending',
        attachments: ['sick_note.pdf'],
        actionRequired: true,
        actions: ['upload', 'cancel', 'modify']
      },
      
      // Announcements
      {
        id: 6,
        title: 'Staff Meeting Rescheduled',
        type: 'announcement',
        subtype: 'meeting',
        priority: 'high',
        status: 'new',
        timestamp: '2024-01-15T08:00:00',
        read: false,
        important: true,
        sender: 'School Administration',
        senderRole: 'Administration Office',
        announcementType: 'Meeting Update',
        date: '2024-01-18',
        time: '3:00 PM',
        location: 'Conference Room A',
        description: 'Monthly staff meeting rescheduled due to conflicting events',
        agenda: ['Curriculum updates', 'Exam schedule', 'Professional development'],
        attendees: 'All teaching staff',
        attachments: ['meeting_agenda.pdf', 'previous_minutes.pdf'],
        actionRequired: false,
        actions: ['rsvp', 'download', 'calendar']
      },
      {
        id: 7,
        title: 'New Teaching Resources Available',
        type: 'announcement',
        subtype: 'resource',
        priority: 'medium',
        status: 'new',
        timestamp: '2024-01-14T14:20:00',
        read: true,
        important: false,
        sender: 'Curriculum Department',
        senderRole: 'Curriculum Head',
        announcementType: 'Resource Update',
        resourceType: 'Digital Resources',
        description: 'New interactive teaching materials uploaded to portal',
        resources: [
          { name: 'Interactive Math Modules', type: 'Digital', size: '45MB' },
          { name: 'Science Lab Simulations', type: 'Software', size: '120MB' },
          { name: 'Literature Database', type: 'Database', size: '85MB' }
        ],
        accessLink: 'https://resources.school.edu',
        validUntil: '2024-12-31',
        actionRequired: false,
        actions: ['access', 'download', 'bookmark']
      },
      
      // Assignment Notifications
      {
        id: 8,
        title: 'Assignment Submission Reminder',
        type: 'assignment',
        subtype: 'submission',
        priority: 'high',
        status: 'pending',
        timestamp: '2024-01-15T12:00:00',
        read: false,
        important: true,
        assignmentTitle: 'Mathematics Project - Statistics',
        class: 'Mathematics 10A',
        dueDate: '2024-01-20',
        dueTime: '11:59 PM',
        totalStudents: 28,
        submitted: 15,
        pending: 13,
        lateSubmissions: 2,
        averageScore: null,
        actionRequired: true,
        actions: ['grade', 'remind', 'extend']
      },
      {
        id: 9,
        title: 'Assignment Graded',
        type: 'assignment',
        subtype: 'graded',
        priority: 'medium',
        status: 'completed',
        timestamp: '2024-01-14T18:45:00',
        read: true,
        important: false,
        assignmentTitle: 'Science Lab Report',
        class: 'Science 9B',
        gradedBy: 'Auto-grader',
        averageScore: '87%',
        highestScore: '98%',
        lowestScore: '72%',
        gradedDate: '2024-01-14',
        studentPerformance: 'Good overall, needs improvement in methodology',
        actionRequired: false,
        actions: ['review', 'distribute', 'analyze']
      },
      
      // System Notifications
      {
        id: 10,
        title: 'System Maintenance Scheduled',
        type: 'system',
        subtype: 'maintenance',
        priority: 'medium',
        status: 'info',
        timestamp: '2024-01-13T09:00:00',
        read: true,
        important: false,
        system: 'Grade Management System',
        scheduledDate: '2024-01-20',
        startTime: '10:00 PM',
        endTime: '2:00 AM',
        duration: '4 hours',
        impact: 'System will be unavailable during maintenance',
        backupAvailable: true,
        contactSupport: 'support@school.edu',
        actionRequired: false,
        actions: ['acknowledge', 'remind']
      },
      {
        id: 11,
        title: 'Password Expiry Reminder',
        type: 'system',
        subtype: 'security',
        priority: 'high',
        status: 'warning',
        timestamp: '2024-01-15T10:00:00',
        read: false,
        important: true,
        daysUntilExpiry: 3,
        expiryDate: '2024-01-18',
        accountType: 'Teacher Account',
        securityLevel: 'High',
        actionRequired: true,
        actions: ['change_password', 'dismiss', 'remind_later']
      },
      
      // Additional Notifications
      {
        id: 12,
        title: 'Parent-Teacher Meeting Request',
        type: 'meeting',
        subtype: 'parent_request',
        priority: 'medium',
        status: 'pending',
        timestamp: '2024-01-15T13:30:00',
        read: false,
        important: true,
        parentName: 'Mr. & Mrs. Rodriguez',
        studentName: 'James Rodriguez',
        studentClass: 'Physics 11B',
        requestedDate: '2024-01-22',
        requestedTime: '4:00 PM',
        meetingType: 'Virtual',
        platform: 'Zoom',
        agenda: 'Discuss academic progress and improvement areas',
        duration: '30 minutes',
        actionRequired: true,
        actions: ['accept', 'decline', 'reschedule']
      },
      {
        id: 13,
        title: 'Professional Development Opportunity',
        type: 'training',
        subtype: 'workshop',
        priority: 'medium',
        status: 'new',
        timestamp: '2024-01-14T11:00:00',
        read: true,
        important: false,
        workshopTitle: 'Advanced Teaching Methodologies',
        organizer: 'Education Development Center',
        date: '2024-02-05',
        time: '9:00 AM - 4:00 PM',
        location: 'Virtual / Conference Center',
        credits: '6 Professional Development Hours',
        seatsAvailable: 15,
        registrationDeadline: '2024-01-25',
        cost: 'Free for staff',
        actionRequired: true,
        actions: ['register', 'more_info', 'share']
      },
      {
        id: 14,
        title: 'Student Performance Alert',
        type: 'alert',
        subtype: 'performance',
        priority: 'high',
        status: 'warning',
        timestamp: '2024-01-15T15:45:00',
        read: false,
        important: true,
        studentName: 'Alex Thompson',
        studentClass: 'Chemistry 10C',
        alertType: 'Grade Drop',
        previousAverage: '82%',
        currentAverage: '68%',
        dropPercentage: '14%',
        affectedSubjects: ['Chemistry', 'Mathematics'],
        suggestedActions: ['Meeting with student', 'Extra help sessions', 'Parent contact'],
        actionRequired: true,
        actions: ['acknowledge', 'schedule_meeting', 'contact_parent']
      },
      {
        id: 15,
        title: 'Resource Booking Confirmation',
        type: 'booking',
        subtype: 'confirmation',
        priority: 'low',
        status: 'confirmed',
        timestamp: '2024-01-13T16:20:00',
        read: true,
        important: false,
        resource: 'Science Lab 3',
        bookingDate: '2024-01-25',
        timeSlot: '10:00 AM - 12:00 PM',
        purpose: 'Chemistry Experiment Demonstration',
        bookedBy: 'You',
        confirmationNumber: 'BK-2024-00125',
        accessInstructions: 'Key available at admin office',
        actionRequired: false,
        actions: ['download', 'modify', 'cancel']
      }
    ];
    
    setNotifications(initialNotifications);
    calculateUnreadCount(initialNotifications);
  }, []);

  // Calculate unread count
  const calculateUnreadCount = (notificationsList) => {
    const unread = notificationsList.filter(n => !n.read).length;
    setUnreadCount(unread);
  };

  // Filter notifications based on selected filter and search
  const filteredNotifications = notifications.filter(notification => {
    if (filter !== 'all' && notification.type !== filter) return false;
    
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      return (
        notification.title.toLowerCase().includes(searchLower) ||
        (notification.studentName && notification.studentName.toLowerCase().includes(searchLower)) ||
        (notification.class && notification.class.toLowerCase().includes(searchLower)) ||
        (notification.description && notification.description.toLowerCase().includes(searchLower))
      );
    }
    
    return true;
  });

  // Group notifications by date
  const groupedNotifications = filteredNotifications.reduce((groups, notification) => {
    const date = new Date(notification.timestamp).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    if (!groups[date]) {
      groups[date] = [];
    }
    
    groups[date].push(notification);
    return groups;
  }, {});

  // Mark as read
  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
    setUnreadCount(prev => prev - 1);
  };

  // Mark as unread
  const markAsUnread = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: false } : n
    ));
    setUnreadCount(prev => prev + 1);
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  // Archive notification
  const archiveNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Delete notification
  const deleteNotification = (id) => {
    const notification = notifications.find(n => n.id === id);
    if (notification && !notification.read) {
      setUnreadCount(prev => prev - 1);
    }
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Toggle selection
  const toggleSelect = (id) => {
    setSelectedNotifications(prev => 
      prev.includes(id) 
        ? prev.filter(selectedId => selectedId !== id)
        : [...prev, id]
    );
  };

  // Select all
  const selectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([]);
    } else {
      setSelectedNotifications(filteredNotifications.map(n => n.id));
    }
  };

  // Handle notification action
  const handleAction = (notificationId, action) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      switch (action) {
        case 'approve':
          setNotifications(prev => prev.map(n => 
            n.id === notificationId 
              ? { ...n, status: 'approved', actionRequired: false }
              : n
          ));
          alert('Leave request approved successfully!');
          break;
          
        case 'reject':
          setNotifications(prev => prev.map(n => 
            n.id === notificationId 
              ? { ...n, status: 'rejected', actionRequired: false }
              : n
          ));
          alert('Leave request rejected.');
          break;
          
        case 'archive':
          archiveNotification(notificationId);
          break;
          
        case 'dismiss':
          setNotifications(prev => prev.map(n => 
            n.id === notificationId 
              ? { ...n, read: true, important: false }
              : n
          ));
          break;
          
        default:
          console.log(`Action ${action} triggered for notification ${notificationId}`);
      }
      
      setLoading(false);
    }, 500);
  };

  // Get priority icon
  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'medium':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'low':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      default:
        return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  // Get status badge
  const getStatusBadge = (status) => {
    const config = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: <Clock className="w-3 h-3" /> },
      approved: { color: 'bg-green-100 text-green-800', icon: <CheckCircle className="w-3 h-3" /> },
      rejected: { color: 'bg-red-100 text-red-800', icon: <XCircle className="w-3 h-3" /> },
      new: { color: 'bg-blue-100 text-blue-800', icon: <Bell className="w-3 h-3" /> },
      completed: { color: 'bg-gray-100 text-gray-800', icon: <Check className="w-3 h-3" /> },
      warning: { color: 'bg-orange-100 text-orange-800', icon: <AlertCircle className="w-3 h-3" /> },
      info: { color: 'bg-indigo-100 text-indigo-800', icon: <div className="w-3 h-3 flex items-center justify-center">i</div> },
      confirmed: { color: 'bg-teal-100 text-teal-800', icon: <CheckCircle className="w-3 h-3" /> }
    };
    
    const configItem = config[status] || config.info;
    
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${configItem.color}`}>
        {configItem.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  // Get notification icon
  const getNotificationIcon = (type, subtype) => {
    const iconClass = "w-5 h-5";
    
    switch (type) {
      case 'leave':
        return <CalendarDays className={`${iconClass} text-red-500`} />;
      case 'approval':
        return <User className={`${iconClass} text-green-500`} />;
      case 'announcement':
        return <MessageSquare className={`${iconClass} text-purple-500`} />;
      case 'assignment':
        return <FileText className={`${iconClass} text-orange-500`} />;
      case 'system':
        return <Settings className={`${iconClass} text-gray-500`} />;
      case 'meeting':
        return <Users className={`${iconClass} text-blue-500`} />;
      case 'training':
        return <GraduationCap className={`${iconClass} text-indigo-500`} />;
      case 'alert':
        return <AlertCircle className={`${iconClass} text-red-500`} />;
      case 'booking':
        return <Calendar className={`${iconClass} text-teal-500`} />;
      default:
        return <Bell className={`${iconClass} text-gray-500`} />;
    }
  };

  // Format timestamp - FIXED: Use static calculation without Date.now()
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Notification statistics
  const stats = {
    total: notifications.length,
    unread: unreadCount,
    pending: notifications.filter(n => n.status === 'pending').length,
    highPriority: notifications.filter(n => n.priority === 'high').length,
    today: notifications.filter(n => {
      const today = new Date().toDateString();
      return new Date(n.timestamp).toDateString() === today;
    }).length
  };

  // Toggle notification settings
  const toggleSetting = (setting) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  // Custom Megaphone icon component
  const MegaphoneIcon = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 6l3 2 3-2 3 2 3-2 3 2v8l-3-2-3 2-3-2-3 2-3-2-3 2V6z" />
      <path d="M9 12v4" />
      <path d="M15 12v4" />
      <path d="M12 18v2" />
    </svg>
  );

  // Render notification detail view
  const renderNotificationDetail = (notification) => {
    return (
      <div className="space-y-4">
        {notification.type === 'leave' && notification.subtype === 'student_leave' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-sm text-blue-600 mb-1">Student Information</div>
                <div className="font-medium">{notification.studentName}</div>
                <div className="text-sm text-gray-600">{notification.studentClass} • ID: {notification.studentId}</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-sm text-green-600 mb-1">Leave Details</div>
                <div className="font-medium">{notification.leaveType}</div>
                <div className="text-sm text-gray-600">{notification.duration} • {notification.startDate} to {notification.endDate}</div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-gray-700 mb-2">Reason for Leave</div>
              <p className="text-gray-900">{notification.reason}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="text-sm font-medium text-gray-700">Contact Information</div>
                <div className="text-sm">Parent: {notification.parentContact}</div>
                <div className="text-sm">Emergency: {notification.emergencyContact}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm font-medium text-gray-700">Academic Impact</div>
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                  notification.academicImpact === 'Low' ? 'bg-green-100 text-green-800' :
                  notification.academicImpact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {notification.academicImpact} Impact
                </div>
                <div className="text-sm">Previous Leaves: {notification.previousLeaves}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm font-medium text-gray-700">Attachment</div>
                {notification.attachment ? (
                  <button className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700">
                    <Paperclip className="w-3 h-3" />
                    {notification.attachment}
                  </button>
                ) : (
                  <span className="text-sm text-gray-500">No attachment</span>
                )}
              </div>
            </div>
            
            {notification.teacherNotes && (
              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="text-sm font-medium text-yellow-700 mb-1">Teacher Notes</div>
                <p className="text-sm text-gray-900">{notification.teacherNotes}</p>
              </div>
            )}
          </div>
        )}
        
        {notification.type === 'approval' && notification.subtype === 'teacher_leave' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-sm text-green-600 mb-1">Leave Approved By</div>
                <div className="font-medium">{notification.approver}</div>
                <div className="text-sm text-gray-600">{notification.approverRole}</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-sm text-blue-600 mb-1">Leave Details</div>
                <div className="font-medium">{notification.leaveType}</div>
                <div className="text-sm text-gray-600">{notification.duration} • {notification.startDate} to {notification.endDate}</div>
              </div>
            </div>
            
            {notification.substituteTeacher && (
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-sm font-medium text-purple-700 mb-2">Substitute Arrangement</div>
                <div className="font-medium">{notification.substituteTeacher}</div>
                <div className="text-sm text-gray-600">{notification.substituteContact}</div>
                <div className="text-sm mt-1">Class Coverage: {notification.classCoverage}</div>
              </div>
            )}
            
            {notification.notes && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-sm font-medium text-gray-700 mb-1">Approval Notes</div>
                <p className="text-gray-900">{notification.notes}</p>
              </div>
            )}
            
            {notification.attachments && notification.attachments.length > 0 && (
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Attachments</div>
                <div className="space-y-2">
                  {notification.attachments.map((file, index) => (
                    <button
                      key={index}
                      className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                    >
                      <Paperclip className="w-3 h-3" />
                      {file}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        
        {notification.type === 'announcement' && (
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-sm text-blue-600 mb-1">From</div>
              <div className="font-medium">{notification.sender}</div>
              <div className="text-sm text-gray-600">{notification.senderRole}</div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-gray-700 mb-1">Description</div>
              <p className="text-gray-900">{notification.description}</p>
            </div>
            
            {notification.agenda && (
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Agenda</div>
                <ul className="space-y-1">
                  {notification.agenda.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {notification.location && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-gray-700">Date & Time</div>
                  <div className="text-sm">{notification.date} at {notification.time}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-medium text-gray-700">Location</div>
                  <div className="text-sm">{notification.location}</div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Bell className="w-8 h-8 text-blue-600" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Notifications</h1>
                  <p className="text-gray-600 mt-1">Manage student leave requests, approvals, and important updates</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={markAllAsRead}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                Mark All Read
              </button>
              
              <button
                onClick={() => setSelectedNotifications([])}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Clear Selection
              </button>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-gray-500 text-sm">Total</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-red-600">{stats.unread}</div>
              <div className="text-gray-500 text-sm">Unread</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
              <div className="text-gray-500 text-sm">Pending</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-orange-600">{stats.highPriority}</div>
              <div className="text-gray-500 text-sm">High Priority</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-blue-600">{stats.today}</div>
              <div className="text-gray-500 text-sm">Today</div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search notifications by student, class, or keyword..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <select
                  value={viewMode}
                  onChange={(e) => setViewMode(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg bg-white"
                >
                  <option value="detailed">Detailed View</option>
                  <option value="compact">Compact View</option>
                  <option value="important">Important Only</option>
                </select>
              </div>
            </div>

            {/* Category Filters */}
            <div className={`mt-4 ${showFilters ? 'block' : 'hidden md:block'}`}>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setFilter(category.id)}
                    className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                      filter === category.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span>{category.label}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                      filter === category.id ? 'bg-white/30' : category.color
                    }`}>
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Notifications List */}
          <div className="lg:w-2/3">
            {selectedNotifications.length > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-blue-700">
                      {selectedNotifications.length} notification{selectedNotifications.length !== 1 ? 's' : ''} selected
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => selectedNotifications.forEach(id => markAsRead(id))}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                    >
                      Mark as Read
                    </button>
                    <button
                      onClick={() => selectedNotifications.forEach(id => deleteNotification(id))}
                      className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications */}
            {Object.keys(groupedNotifications).length > 0 ? (
              Object.entries(groupedNotifications).map(([date, dateNotifications]) => (
                <div key={date} className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{date}</h3>
                    <div className="text-sm text-gray-500">
                      {dateNotifications.length} notification{dateNotifications.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {dateNotifications.map(notification => (
                      <div
                        key={notification.id}
                        className={`bg-white rounded-xl border transition-all duration-300 ${
                          notification.read 
                            ? 'border-gray-200' 
                            : 'border-blue-200 bg-blue-50/50'
                        } ${selectedNotifications.includes(notification.id) ? 'ring-2 ring-blue-500' : ''}`}
                      >
                        <div className="p-5">
                          <div className="flex items-start gap-4">
                            {/* Checkbox */}
                            <div className="pt-1">
                              <input
                                type="checkbox"
                                checked={selectedNotifications.includes(notification.id)}
                                onChange={() => toggleSelect(notification.id)}
                                className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                              />
                            </div>
                            
                            {/* Notification Icon */}
                            <div className="flex-shrink-0">
                              <div className={`p-3 rounded-lg ${
                                notification.read ? 'bg-gray-100' : 'bg-blue-100'
                              }`}>
                                {getNotificationIcon(notification.type, notification.subtype)}
                              </div>
                            </div>
                            
                            {/* Notification Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-3">
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <h4 className={`font-semibold ${
                                      notification.read ? 'text-gray-700' : 'text-gray-900'
                                    }`}>
                                      {notification.title}
                                    </h4>
                                    {notification.important && (
                                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                    )}
                                  </div>
                                  <p className="text-sm text-gray-600">
                                    {notification.type === 'leave' && `Student: ${notification.studentName} • Class: ${notification.studentClass}`}
                                    {notification.type === 'approval' && `Leave Type: ${notification.leaveType} • ${notification.duration}`}
                                    {notification.type === 'announcement' && `From: ${notification.sender}`}
                                    {notification.type === 'assignment' && `Class: ${notification.class} • Due: ${notification.dueDate}`}
                                    {notification.type === 'system' && `System: ${notification.system || 'Security Alert'}`}
                                  </p>
                                </div>
                                
                                <div className="flex flex-col items-end gap-2">
                                  <div className="flex items-center gap-2">
                                    {getPriorityIcon(notification.priority)}
                                    {getStatusBadge(notification.status)}
                                    <span className="text-xs text-gray-500">
                                      {formatTimestamp(notification.timestamp)}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              
                              {/* Expanded Details */}
                              {viewMode === 'detailed' && (
                                <div className="mt-4 pt-4 border-t border-gray-200">
                                  {renderNotificationDetail(notification)}
                                </div>
                              )}
                              
                              {/* Action Buttons */}
                              <div className="mt-4 pt-4 border-t border-gray-200">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    {notification.actionRequired && (
                                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                                        <AlertCircle className="w-3 h-3" />
                                        Action Required
                                      </span>
                                    )}
                                    
                                    {!notification.read ? (
                                      <button
                                        onClick={() => markAsRead(notification.id)}
                                        className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                                      >
                                        <Eye className="w-3 h-3" />
                                        Mark as Read
                                      </button>
                                    ) : (
                                      <button
                                        onClick={() => markAsUnread(notification.id)}
                                        className="text-sm text-gray-600 hover:text-gray-700 flex items-center gap-1"
                                      >
                                        <EyeOff className="w-3 h-3" />
                                        Mark as Unread
                                      </button>
                                    )}
                                  </div>
                                  
                                  <div className="flex items-center gap-2">
                                    {notification.actions.map((action, index) => (
                                      <button
                                        key={index}
                                        onClick={() => handleAction(notification.id, action)}
                                        disabled={loading}
                                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                                          action === 'approve' 
                                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                            : action === 'reject'
                                            ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                            : action === 'download' || action === 'access'
                                            ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                      >
                                        {action === 'approve' && 'Approve'}
                                        {action === 'reject' && 'Reject'}
                                        {action === 'view' && 'View Details'}
                                        {action === 'archive' && 'Archive'}
                                        {action === 'download' && 'Download'}
                                        {action === 'rsvp' && 'RSVP'}
                                        {action === 'grade' && 'Grade'}
                                        {action === 'register' && 'Register'}
                                        {action === 'acknowledge' && 'Acknowledge'}
                                        {action === 'schedule_meeting' && 'Schedule Meeting'}
                                        {action === 'change_password' && 'Change Password'}
                                        {!['approve', 'reject', 'view', 'archive', 'download', 'rsvp', 'grade', 'register', 'acknowledge', 'schedule_meeting', 'change_password'].includes(action) && 
                                          action.replace('_', ' ')}
                                      </button>
                                    ))}
                                    
                                    <button
                                      onClick={() => deleteNotification(notification.id)}
                                      className="p-1.5 text-gray-400 hover:text-red-500"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No notifications found</h3>
                <p className="text-gray-600 mb-6">
                  {searchTerm 
                    ? `No notifications match "${searchTerm}"`
                    : 'You\'re all caught up! No notifications to show.'}
                </p>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            {/* Notification Settings */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Notification Settings
                </h3>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {Object.entries(notificationSettings).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900 capitalize">
                          {key.replace(/_/g, ' ')}
                        </div>
                        <div className="text-sm text-gray-500">
                          {key === 'email' && 'Receive email notifications'}
                          {key === 'push' && 'Push notifications on device'}
                          {key === 'sound' && 'Play sound for new notifications'}
                          {key === 'preview' && 'Show notification preview'}
                          {key === 'autoArchive' && 'Auto-archive after 30 days'}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleSetting(key)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          value ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          value ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
              </div>
              
              <div className="p-6">
                <div className="space-y-3">
                  <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    Export Notifications
                  </button>
                  <button className="w-full px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
                    <Archive className="w-4 h-4" />
                    Archive All Read
                  </button>
                  <button className="w-full px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
                    <BellOff className="w-4 h-4" />
                    Mute for 1 Hour
                  </button>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Notification Stats</h3>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {categories.map(category => (
                    <div key={category.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${
                          category.id === 'leave' ? 'bg-red-500' :
                          category.id === 'approval' ? 'bg-green-500' :
                          category.id === 'announcement' ? 'bg-purple-500' :
                          category.id === 'assignment' ? 'bg-orange-500' :
                          'bg-gray-500'
                        }`}></div>
                        <span className="text-gray-700">{category.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{category.count}</span>
                        <span className="text-sm text-gray-500">
                          ({Math.round((category.count / stats.total) * 100)}%)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      {Math.round((stats.unread / stats.total) * 100)}%
                    </div>
                    <div className="text-gray-600">Unread notifications</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Section */}
            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
              <h3 className="font-bold text-gray-900 mb-3">💡 Quick Tips</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Click on any notification to view full details and take action</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Use checkboxes to select multiple notifications for bulk actions</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>High priority notifications are marked with red indicators</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer - Only show time after client-side hydration */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>Notifications are updated in real-time {currentTime && `• Last updated: ${currentTime}`}</p>
        </div>
      </div>
    </div>
  );
};

export default TeacherNotificationsPage;