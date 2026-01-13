// app/(dashboard)/student-dashboard/notifications/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { 
  Bell, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Clock,
  Send,
  MessageSquare,
  Calendar,
  FileText,
  Award,
  Users,
  BookOpen,
  TrendingUp,
  Eye,
  EyeOff,
  Trash2,
  Archive,
  Filter,
  MoreVertical,
  ChevronRight,
  ExternalLink,
  Mail,
  User,
  Shield,
  Star,
  Zap,
  ThumbsUp,
  Tag,
  Settings,
  RefreshCw
} from 'lucide-react';

interface Notification {
  id: number;
  type: 'complaint' | 'leave' | 'assignment' | 'exam' | 'announcement' | 'achievement' | 'message' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority: 'normal' | 'important' | 'urgent';
  sender?: string;
  relatedId?: number;
  actionUrl?: string;
  icon: React.ElementType;
  iconColor: string;
  metadata?: {
    status?: string;
    dueDate?: string;
    score?: number;
    deadline?: string;
  };
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [lastChecked, setLastChecked] = useState(new Date());

  // Generate random notifications on mount
  useEffect(() => {
    generateNotifications();
    const interval = setInterval(() => {
      generateNewNotification();
    }, 30000); // Add new notification every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  // Function to generate notifications
  const generateNotifications = () => {
    const sampleNotifications: Notification[] = [
      {
        id: 1,
        type: 'complaint',
        title: 'Complaint Resolved',
        message: 'Your complaint about broken lab equipment has been resolved. Equipment repaired and calibrated.',
        timestamp: '2 minutes ago',
        isRead: false,
        priority: 'important',
        sender: 'Facility Management',
        relatedId: 1002,
        actionUrl: '/student-dashboard/complaints',
        icon: CheckCircle,
        iconColor: 'text-green-600',
        metadata: { status: 'Resolved' }
      },
      {
        id: 2,
        type: 'leave',
        title: 'Leave Application Approved',
        message: 'Your sick leave for Dec 20-21 has been approved by Dr. Sarah Johnson.',
        timestamp: '15 minutes ago',
        isRead: false,
        priority: 'normal',
        sender: 'Administration',
        relatedId: 1001,
        actionUrl: '/student-dashboard/leave',
        icon: CheckCircle,
        iconColor: 'text-blue-600',
        metadata: { status: 'Approved' }
      },
      {
        id: 3,
        type: 'assignment',
        title: 'New Assignment Posted',
        message: 'Mathematics: Linear Algebra Problem Set due on Dec 20, 11:59 PM',
        timestamp: '1 hour ago',
        isRead: true,
        priority: 'important',
        sender: 'Dr. Sarah Johnson',
        relatedId: 101,
        actionUrl: '/student-dashboard/assignments',
        icon: FileText,
        iconColor: 'text-purple-600',
        metadata: { dueDate: '2024-12-20', deadline: '11:59 PM' }
      },
      {
        id: 4,
        type: 'exam',
        title: 'Exam Schedule Updated',
        message: 'Physics Final Exam rescheduled to Jan 5, 2:00 PM - 5:00 PM',
        timestamp: '2 hours ago',
        isRead: true,
        priority: 'important',
        sender: 'Examination Department',
        relatedId: 201,
        actionUrl: '/student-dashboard/exams',
        icon: Calendar,
        iconColor: 'text-orange-600',
        metadata: { dueDate: '2025-01-05' }
      },
      {
        id: 5,
        type: 'announcement',
        title: 'Holiday Announcement',
        message: 'College will remain closed on Dec 25 for Christmas holiday',
        timestamp: '3 hours ago',
        isRead: false,
        priority: 'normal',
        sender: 'Administration',
        actionUrl: '/announcements',
        icon: Bell,
        iconColor: 'text-yellow-600'
      },
      {
        id: 6,
        type: 'achievement',
        title: 'Congratulations! Top Performer',
        message: 'You are among top 10% performers in Mathematics this month',
        timestamp: '5 hours ago',
        isRead: true,
        priority: 'normal',
        sender: 'Academic Department',
        actionUrl: '/student-dashboard/performance',
        icon: Award,
        iconColor: 'text-pink-600',
        metadata: { score: 95 }
      },
      {
        id: 7,
        type: 'message',
        title: 'New Message from Teacher',
        message: 'Dr. Chen sent you feedback on your latest physics assignment',
        timestamp: 'Yesterday',
        isRead: false,
        priority: 'normal',
        sender: 'Dr. Michael Chen',
        actionUrl: '/messages',
        icon: MessageSquare,
        iconColor: 'text-teal-600'
      },
      {
        id: 8,
        type: 'system',
        title: 'System Maintenance',
        message: 'Student portal will be unavailable on Dec 22, 2:00 AM - 4:00 AM for maintenance',
        timestamp: 'Yesterday',
        isRead: true,
        priority: 'important',
        sender: 'IT Department',
        actionUrl: '/system-status',
        icon: Shield,
        iconColor: 'text-gray-600'
      },
      {
        id: 9,
        type: 'complaint',
        title: 'Complaint Under Review',
        message: 'Your complaint about unfair grading is being reviewed by the academic committee',
        timestamp: '2 days ago',
        isRead: true,
        priority: 'normal',
        sender: 'Academic Committee',
        relatedId: 1001,
        actionUrl: '/student-dashboard/complaints',
        icon: Clock,
        iconColor: 'text-yellow-600',
        metadata: { status: 'In Review' }
      },
      {
        id: 10,
        type: 'leave',
        title: 'Leave Application Rejected',
        message: 'Your leave for exam dates conflicts with important class test',
        timestamp: '3 days ago',
        isRead: true,
        priority: 'important',
        sender: 'Administration',
        relatedId: 1005,
        actionUrl: '/student-dashboard/leave',
        icon: XCircle,
        iconColor: 'text-red-600',
        metadata: { status: 'Rejected' }
      },
    ];
    setNotifications(sampleNotifications);
  };

  // Generate a new random notification
  const generateNewNotification = () => {
    const types: Notification['type'][] = ['assignment', 'announcement', 'message', 'system', 'achievement'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    const messages = {
      assignment: 'New assignment posted in Computer Science due next week',
      announcement: 'Important announcement regarding upcoming events',
      message: 'You have a new message from a teacher',
      system: 'System update completed successfully',
      achievement: 'Great progress in your studies this week!'
    };
    
    const newNotification: Notification = {
      id: notifications.length + 1,
      type,
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Update`,
      message: messages[type],
      timestamp: 'Just now',
      isRead: false,
      priority: 'normal',
      sender: type === 'assignment' ? 'Dr. Alex Kumar' : 
              type === 'announcement' ? 'Administration' :
              type === 'message' ? 'Teacher' : 'System',
      icon: type === 'assignment' ? FileText :
            type === 'announcement' ? Bell :
            type === 'message' ? MessageSquare :
            type === 'system' ? Shield : Award,
      iconColor: type === 'assignment' ? 'text-purple-600' :
                 type === 'announcement' ? 'text-yellow-600' :
                 type === 'message' ? 'text-teal-600' :
                 type === 'system' ? 'text-gray-600' : 'text-pink-600'
    };
    
    setNotifications(prev => [newNotification, ...prev]);
  };

  // Filter notifications
  const filteredNotifications = notifications.filter(notification => {
    if (activeFilter !== 'all' && notification.type !== activeFilter) return false;
    if (showUnreadOnly && notification.isRead) return false;
    return true;
  });

  // Mark as read
  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, isRead: true }))
    );
    setLastChecked(new Date());
  };

  // Delete notification
  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  // Clear all read notifications
  const clearReadNotifications = () => {
    setNotifications(prev => prev.filter(notif => !notif.isRead));
  };

  // Get notification icon
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'complaint': return AlertCircle;
      case 'leave': return Calendar;
      case 'assignment': return FileText;
      case 'exam': return BookOpen;
      case 'announcement': return Bell;
      case 'achievement': return Award;
      case 'message': return MessageSquare;
      case 'system': return Shield;
      default: return Bell;
    }
  };

  // Get priority badge style
  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200 animate-pulse';
      case 'important':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'normal':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Get type badge style
  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'complaint':
        return 'bg-blue-50 text-blue-700';
      case 'leave':
        return 'bg-green-50 text-green-700';
      case 'assignment':
        return 'bg-purple-50 text-purple-700';
      case 'exam':
        return 'bg-orange-50 text-orange-700';
      case 'announcement':
        return 'bg-yellow-50 text-yellow-700';
      case 'achievement':
        return 'bg-pink-50 text-pink-700';
      case 'message':
        return 'bg-teal-50 text-teal-700';
      case 'system':
        return 'bg-gray-50 text-gray-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  // Get unread count
  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Filter options
  const filters = [
    { id: 'all', label: 'All Notifications', count: notifications.length },
    { id: 'complaint', label: 'Complaints', count: notifications.filter(n => n.type === 'complaint').length },
    { id: 'leave', label: 'Leave', count: notifications.filter(n => n.type === 'leave').length },
    { id: 'assignment', label: 'Assignments', count: notifications.filter(n => n.type === 'assignment').length },
    { id: 'exam', label: 'Exams', count: notifications.filter(n => n.type === 'exam').length },
    { id: 'announcement', label: 'Announcements', count: notifications.filter(n => n.type === 'announcement').length },
    { id: 'achievement', label: 'Achievements', count: notifications.filter(n => n.type === 'achievement').length },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937] flex items-center gap-2">
              <Bell className="h-6 w-6 text-[#2563EB]" />
              Notifications
            </h1>
            <p className="text-[#6B7280]">Stay updated with important alerts and announcements</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Bell className="h-5 w-5 text-[#2563EB]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </div>
            <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
              <Settings className="h-4 w-4" />
              Notification Settings
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Stats & Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Bell className="h-8 w-8 text-[#2563EB]" />
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{notifications.length}</h3>
            <p className="text-sm text-[#6B7280]">Total Notifications</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <AlertCircle className="h-8 w-8 text-red-600" />
              <Zap className="h-5 w-5 text-red-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">
              {notifications.filter(n => n.priority === 'urgent').length}
            </h3>
            <p className="text-sm text-[#6B7280]">Urgent Alerts</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Eye className="h-8 w-8 text-green-600" />
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">
              {notifications.length - unreadCount}
            </h3>
            <p className="text-sm text-[#6B7280]">Read Notifications</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <EyeOff className="h-8 w-8 text-yellow-600" />
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{unreadCount}</h3>
            <p className="text-sm text-[#6B7280]">Unread Notifications</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column - Filters & Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h3 className="font-bold text-[#1F2937] mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-[#2563EB]" />
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                <button 
                  onClick={markAllAsRead}
                  className="w-full flex items-center gap-3 bg-blue-50 text-blue-700 p-3 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Mark All as Read</span>
                </button>
                
                <button 
                  onClick={clearReadNotifications}
                  className="w-full flex items-center gap-3 bg-gray-50 text-gray-700 p-3 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Clear Read Notifications</span>
                </button>
                
                <button 
                  onClick={generateNewNotification}
                  className="w-full flex items-center gap-3 bg-green-50 text-green-700 p-3 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh Notifications</span>
                </button>
                
                <div className="pt-3 border-t border-[#E5E7EB]">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showUnreadOnly}
                      onChange={(e) => setShowUnreadOnly(e.target.checked)}
                      className="h-4 w-4 text-[#2563EB] rounded"
                    />
                    <span className="text-sm text-[#1F2937]">Show unread only</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Filter Categories */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <Filter className="h-4 w-4 text-[#2563EB]" />
                Filter by Type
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

            {/* Notification Settings */}
            <div className="bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Notification Preferences
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span>Push Notifications</span>
                  <div className="relative inline-block w-10 h-5">
                    <input type="checkbox" className="sr-only" defaultChecked />
                    <div className="block bg-white/30 w-10 h-5 rounded-full"></div>
                    <div className="dot absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-transform"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span>Email Notifications</span>
                  <div className="relative inline-block w-10 h-5">
                    <input type="checkbox" className="sr-only" defaultChecked />
                    <div className="block bg-white/30 w-10 h-5 rounded-full"></div>
                    <div className="dot absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-transform"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span>SMS Alerts</span>
                  <div className="relative inline-block w-10 h-5">
                    <input type="checkbox" className="sr-only" />
                    <div className="block bg-white/30 w-10 h-5 rounded-full"></div>
                    <div className="dot absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-transform"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span>Urgent Alerts Only</span>
                  <div className="relative inline-block w-10 h-5">
                    <input type="checkbox" className="sr-only" />
                    <div className="block bg-white/30 w-10 h-5 rounded-full"></div>
                    <div className="dot absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-transform"></div>
                  </div>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-white text-[#2563EB] font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                Manage All Settings
              </button>
            </div>

            {/* Last Checked */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                <Clock className="h-4 w-4" />
                <span>Last checked: {lastChecked.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
              </div>
            </div>
          </div>

          {/* Right Column - Notifications List */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#1F2937]">
                {showUnreadOnly ? 'Unread Notifications' : 
                 activeFilter === 'all' ? 'All Notifications' : 
                 `${filters.find(f => f.id === activeFilter)?.label}`}
              </h2>
              <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                <span>{unreadCount} unread</span>
                <span className="mx-2">•</span>
                <span>{filteredNotifications.length} total</span>
              </div>
            </div>

            {/* Notifications List */}
            {filteredNotifications.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center">
                <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#1F2937] mb-2">No notifications found</h3>
                <p className="text-[#6B7280]">
                  {showUnreadOnly ? 'You have no unread notifications' : 'Try changing your filters'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredNotifications.map(notification => {
                  const Icon = notification.icon;
                  const isUrgent = notification.priority === 'urgent';
                  
                  return (
                    <div 
                      key={notification.id} 
                      className={`bg-white rounded-xl border ${notification.isRead ? 'border-[#E5E7EB]' : 'border-[#2563EB]'} p-6 hover:shadow-lg transition-shadow ${isUrgent ? 'animate-pulse' : ''}`}
                    >
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${notification.isRead ? 'bg-gray-100' : 'bg-blue-50'}`}>
                          <Icon className={`h-6 w-6 ${notification.iconColor}`} />
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className={`font-bold text-lg ${notification.isRead ? 'text-[#1F2937]' : 'text-[#2563EB]'}`}>
                                  {notification.title}
                                </h3>
                                <span className={`px-2 py-0.5 text-xs rounded-full ${getPriorityStyle(notification.priority)}`}>
                                  {notification.priority === 'urgent' ? '⚡ ' : ''}
                                  {notification.priority.charAt(0).toUpperCase() + notification.priority.slice(1)}
                                </span>
                                <span className={`px-2 py-0.5 text-xs rounded-full ${getTypeStyle(notification.type)}`}>
                                  {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
                                </span>
                                {!notification.isRead && (
                                  <span className="px-2 py-0.5 text-xs bg-blue-100 text-blue-800 rounded-full">
                                    New
                                  </span>
                                )}
                              </div>
                              
                              {notification.sender && (
                                <div className="flex items-center gap-1 text-sm text-[#6B7280] mt-1">
                                  <User className="h-3 w-3" />
                                  <span>From: {notification.sender}</span>
                                </div>
                              )}
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-[#6B7280] whitespace-nowrap">
                                {notification.timestamp}
                              </span>
                              <button 
                                onClick={() => deleteNotification(notification.id)}
                                className="p-1 text-[#6B7280] hover:text-red-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                          
                          <p className="text-[#6B7280] mb-4">{notification.message}</p>
                          
                          {/* Metadata */}
                          {notification.metadata && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {notification.metadata.status && (
                                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                  Status: {notification.metadata.status}
                                </span>
                              )}
                              {notification.metadata.dueDate && (
                                <span className="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-sm">
                                  Due: {new Date(notification.metadata.dueDate).toLocaleDateString()}
                                </span>
                              )}
                              {notification.metadata.score && (
                                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm">
                                  Score: {notification.metadata.score}%
                                </span>
                              )}
                              {notification.metadata.deadline && (
                                <span className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm">
                                  Deadline: {notification.metadata.deadline}
                                </span>
                              )}
                            </div>
                          )}
                          
                          {/* Actions */}
                          <div className="flex items-center gap-3">
                            {!notification.isRead && (
                              <button 
                                onClick={() => markAsRead(notification.id)}
                                className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
                              >
                                <CheckCircle className="h-4 w-4" />
                                Mark as Read
                              </button>
                            )}
                            
                            {notification.actionUrl && (
                              <button className="flex items-center gap-1 text-sm text-[#2563EB] hover:text-[#1D4ED8]">
                                <ExternalLink className="h-4 w-4" />
                                View Details
                              </button>
                            )}
                            
                            {notification.relatedId && (
                              <span className="text-sm text-[#6B7280]">
                                Reference ID: #{notification.relatedId}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Live Updates Section */}
            <div className="mt-8 bg-gradient-to-r from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Live Updates
                  </h3>
                  <p className="opacity-90">
                    Notifications update in real-time. New alerts appear automatically.
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{notifications.length}</div>
                    <div className="text-sm opacity-90">Total</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{unreadCount}</div>
                    <div className="text-sm opacity-90">Unread</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">Live</div>
                    <div className="text-sm opacity-90">Updates</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4" />
                    <span className="text-sm">Auto-refresh every 30 seconds</span>
                  </div>
                  <button 
                    onClick={generateNewNotification}
                    className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
                  >
                    Simulate New Notification
                  </button>
                </div>
              </div>
            </div>

            {/* Notification Types Legend */}
            <div className="mt-6 bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h3 className="font-bold text-[#1F2937] mb-4">Notification Types</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-[#6B7280]">Complaints</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-[#6B7280]">Leave Status</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-[#6B7280]">Assignments</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm text-[#6B7280]">Exams</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-[#6B7280]">Announcements</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-pink-500 rounded-full"></div>
                  <span className="text-sm text-[#6B7280]">Achievements</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-teal-500 rounded-full"></div>
                  <span className="text-sm text-[#6B7280]">Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-gray-500 rounded-full"></div>
                  <span className="text-sm text-[#6B7280]">System Alerts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}