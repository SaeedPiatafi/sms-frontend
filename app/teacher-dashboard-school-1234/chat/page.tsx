'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Send,
  Paperclip,
  MoreVertical,
  Users,
  Filter,
  ChevronLeft,
  BookOpen,
  User,
  MessageSquare,
  Settings,
  Forward,
  Check,
  Users as UsersIcon,
  GraduationCap,
  School,
  Book,
  BookMarked,
  UserPlus,
  ArrowLeft,
  Menu,
  Bell,
  MessageSquareMore,
  SendHorizontal,
  ChevronRight,
  MessageCircle,
  Calendar,
  X,
  Maximize2,
  Minimize2,
  Grid,
  Layout,
  MessageCircleHeart,
  Mail
} from 'lucide-react';

const TeacherChatPage = () => {
  // State management
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedChatType, setSelectedChatType] = useState('student');
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      senderId: 1,
      senderName: 'Sarah Johnson',
      senderAvatar: 'SJ',
      content: 'Good morning sir, I have a question about yesterday\'s calculus problem',
      timestamp: '2024-01-15T09:30:00',
      isTeacher: false,
      read: true,
      type: 'text',
      chatType: 'student'
    },
    {
      id: 2,
      senderId: 0,
      senderName: 'You',
      senderAvatar: 'TJ',
      content: 'Good morning Sarah! Which problem are you referring to?',
      timestamp: '2024-01-15T09:32:00',
      isTeacher: true,
      read: true,
      type: 'text',
      chatType: 'student'
    },
    {
      id: 3,
      senderId: 1,
      senderName: 'Sarah Johnson',
      senderAvatar: 'SJ',
      content: 'Problem 3 from page 245 - the one about derivatives',
      timestamp: '2024-01-15T09:33:00',
      isTeacher: false,
      read: true,
      type: 'text',
      chatType: 'student'
    },
    {
      id: 4,
      senderId: 0,
      senderName: 'You',
      senderAvatar: 'TJ',
      content: 'Class reminder: Assignment on Chapter 5 due tomorrow at 9 AM. Please submit through the portal.',
      timestamp: '2024-01-15T10:00:00',
      isTeacher: true,
      read: true,
      type: 'text',
      chatType: 'group',
      groupId: 1
    },
    {
      id: 5,
      senderId: 2,
      senderName: 'Michael Chen',
      senderAvatar: 'MC',
      content: 'Understood, working on it now. Will submit by tonight.',
      timestamp: '2024-01-15T10:05:00',
      isTeacher: false,
      read: true,
      type: 'text',
      chatType: 'group',
      groupId: 1
    },
    {
      id: 6,
      senderId: 3,
      senderName: 'Emma Wilson',
      senderAvatar: 'EW',
      content: 'Sir, I have uploaded my assignment. Please check when you have time.',
      timestamp: '2024-01-15T10:10:00',
      isTeacher: false,
      read: true,
      type: 'text',
      chatType: 'group',
      groupId: 1
    }
  ]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showForwardModal, setShowForwardModal] = useState(false);
  const [forwardTarget, setForwardTarget] = useState('student');
  const [selectedForwardStudent, setSelectedForwardStudent] = useState(null);
  const [selectedForwardGroup, setSelectedForwardGroup] = useState(null);
  const [forwardMessageText, setForwardMessageText] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  const [showClassesPanel, setShowClassesPanel] = useState(true);
  const [showChatPanel, setShowChatPanel] = useState(false);
  const [isPanelCollapsed, setIsPanelCollapsed] = useState(false);
  
  const chatContainerRef = useRef(null);

  // Check screen size and set responsive behavior
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 768;
      const tablet = window.innerWidth >= 768 && window.innerWidth < 1024;
      setIsMobile(mobile);
      
      if (mobile) {
        // Mobile: Only show one panel at a time
        setShowClassesPanel(true);
        setShowChatPanel(false);
        setIsPanelCollapsed(false);
      } else if (tablet) {
        // Tablet: Show both panels but can collapse one
        setShowClassesPanel(true);
        setShowChatPanel(true);
        setIsPanelCollapsed(false);
      } else {
        // Desktop: Always show both panels
        setShowClassesPanel(true);
        setShowChatPanel(true);
        setIsPanelCollapsed(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // Sample classes data
  const classes = [
    {
      id: 1,
      name: 'Mathematics 10A',
      subject: 'Mathematics',
      grade: 'Grade 10',
      section: 'A',
      teacher: 'Mr. Johnson',
      studentCount: 28,
      activeStudents: 25,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      iconColor: 'text-blue-500',
      lastActivity: '2 hours ago',
      unreadCount: 3,
      assignments: 5,
      students: 28
    },
    {
      id: 2,
      name: 'Physics 11B',
      subject: 'Physics',
      grade: 'Grade 11',
      section: 'B',
      teacher: 'Ms. Rodriguez',
      studentCount: 32,
      activeStudents: 30,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
      iconColor: 'text-purple-500',
      lastActivity: '1 day ago',
      unreadCount: 5,
      assignments: 3,
      students: 32
    },
    {
      id: 3,
      name: 'English 9C',
      subject: 'English Literature',
      grade: 'Grade 9',
      section: 'C',
      teacher: 'Mrs. Wilson',
      studentCount: 25,
      activeStudents: 24,
      color: 'bg-gradient-to-br from-green-500 to-green-600',
      iconColor: 'text-green-500',
      lastActivity: 'Just now',
      unreadCount: 2,
      assignments: 4,
      students: 25
    },
    {
      id: 4,
      name: 'History 12A',
      subject: 'World History',
      grade: 'Grade 12',
      section: 'A',
      teacher: 'Mr. Davis',
      studentCount: 30,
      activeStudents: 28,
      color: 'bg-gradient-to-br from-orange-500 to-orange-600',
      iconColor: 'text-orange-500',
      lastActivity: '3 hours ago',
      unreadCount: 0,
      assignments: 2,
      students: 30
    }
  ];

  // Sample students data
  const students = [
    {
      id: 1,
      name: 'Sarah Johnson',
      studentId: 'STU-2024-001',
      email: 'sarah.johnson@school.edu',
      classId: 1,
      className: 'Mathematics 10A',
      avatar: 'SJ',
      avatarColor: 'bg-gradient-to-br from-blue-100 to-blue-200',
      textColor: 'text-blue-700',
      status: 'online',
      lastSeen: 'Just now',
      unreadMessages: 3,
      attendance: '98%',
      grade: 'A+',
      assignmentsCompleted: 11,
      totalAssignments: 12
    },
    {
      id: 2,
      name: 'Michael Chen',
      studentId: 'STU-2024-002',
      email: 'michael.chen@school.edu',
      classId: 1,
      className: 'Mathematics 10A',
      avatar: 'MC',
      avatarColor: 'bg-gradient-to-br from-green-100 to-green-200',
      textColor: 'text-green-700',
      status: 'offline',
      lastSeen: '2 hours ago',
      unreadMessages: 0,
      attendance: '95%',
      grade: 'A',
      assignmentsCompleted: 10,
      totalAssignments: 12
    },
    {
      id: 3,
      name: 'Emma Wilson',
      studentId: 'STU-2024-003',
      email: 'emma.wilson@school.edu',
      classId: 1,
      className: 'Mathematics 10A',
      avatar: 'EW',
      avatarColor: 'bg-gradient-to-br from-purple-100 to-purple-200',
      textColor: 'text-purple-700',
      status: 'online',
      lastSeen: 'Just now',
      unreadMessages: 1,
      attendance: '100%',
      grade: 'A+',
      assignmentsCompleted: 12,
      totalAssignments: 12
    },
    {
      id: 4,
      name: 'James Rodriguez',
      studentId: 'STU-2024-004',
      email: 'james.rodriguez@school.edu',
      classId: 1,
      className: 'Mathematics 10A',
      avatar: 'JR',
      avatarColor: 'bg-gradient-to-br from-orange-100 to-orange-200',
      textColor: 'text-orange-700',
      status: 'away',
      lastSeen: '30 minutes ago',
      unreadMessages: 0,
      attendance: '92%',
      grade: 'B+',
      assignmentsCompleted: 9,
      totalAssignments: 12
    },
    {
      id: 5,
      name: 'Olivia Brown',
      studentId: 'STU-2024-005',
      email: 'olivia.brown@school.edu',
      classId: 1,
      className: 'Mathematics 10A',
      avatar: 'OB',
      avatarColor: 'bg-gradient-to-br from-pink-100 to-pink-200',
      textColor: 'text-pink-700',
      status: 'online',
      lastSeen: '15 minutes ago',
      unreadMessages: 2,
      attendance: '96%',
      grade: 'A',
      assignmentsCompleted: 11,
      totalAssignments: 12
    }
  ];

  // Sample groups data
  const groups = [
    {
      id: 1,
      name: 'Mathematics 10A - All Students',
      description: 'Official class group for announcements and discussions',
      classId: 1,
      memberCount: 28,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      iconColor: 'text-blue-500',
      lastActivity: '5 minutes ago',
      unreadCount: 2,
      isClassGroup: true,
      isActive: true
    },
    {
      id: 2,
      name: 'Advanced Math Study Group',
      description: 'For students working on advanced topics',
      classId: 1,
      memberCount: 8,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
      iconColor: 'text-purple-500',
      lastActivity: '1 hour ago',
      unreadCount: 0,
      isClassGroup: false,
      isActive: true
    },
    {
      id: 3,
      name: 'Homework Help Desk',
      description: 'Get help with assignments and homework',
      classId: 1,
      memberCount: 15,
      color: 'bg-gradient-to-br from-green-500 to-green-600',
      iconColor: 'text-green-500',
      lastActivity: 'Yesterday',
      unreadCount: 5,
      isClassGroup: false,
      isActive: true
    }
  ];

  // Handle class selection
  const handleClassSelect = (classItem) => {
    setSelectedClass(classItem);
    setSelectedStudent(null);
    setSelectedChatType('student');
    
    if (isMobile) {
      setShowClassesPanel(false);
      setShowChatPanel(true);
    }
  };

  // Handle student selection
  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
    setSelectedChatType('student');
    
    if (isMobile) {
      setShowClassesPanel(false);
      setShowChatPanel(true);
    }
  };

  // Handle group selection
  const handleGroupSelect = (group) => {
    setSelectedStudent(null);
    setSelectedChatType('group');
    
    if (isMobile) {
      setShowClassesPanel(false);
      setShowChatPanel(true);
    }
  };

  // Handle back to classes/students view on mobile
  const handleBack = () => {
    if (isMobile && showChatPanel) {
      setShowChatPanel(false);
      setShowClassesPanel(true);
      setSelectedStudent(null);
    }
  };

  // Handle sending message
  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    const newMessage = {
      id: messages.length + 1,
      senderId: 0,
      senderName: 'You',
      senderAvatar: 'TJ',
      content: message,
      timestamp: new Date().toISOString(),
      isTeacher: true,
      read: true,
      type: 'text',
      chatType: selectedChatType,
      ...(selectedChatType === 'student' && selectedStudent && { receiverId: selectedStudent.id }),
      ...(selectedChatType === 'group' && { groupId: 1 })
    };
    
    setMessages(prev => [...prev, newMessage]);
    setMessage('');
  };

  // Handle forward message
  const handleForwardMessage = (message) => {
    setSelectedMessage(message);
    setForwardMessageText(message.content);
    setShowForwardModal(true);
  };

  // Execute forward
  const executeForward = () => {
    if (!forwardMessageText.trim()) return;
    
    const target = forwardTarget === 'student' ? selectedForwardStudent : selectedForwardGroup;
    if (!target) return;
    
    const newMessage = {
      id: messages.length + 1,
      senderId: 0,
      senderName: 'You',
      senderAvatar: 'TJ',
      content: `Forwarded: ${forwardMessageText}`,
      timestamp: new Date().toISOString(),
      isTeacher: true,
      read: true,
      type: 'text',
      isForwarded: true,
      originalSender: selectedMessage?.senderName,
      chatType: forwardTarget,
      ...(forwardTarget === 'student' && { receiverId: target.id }),
      ...(forwardTarget === 'group' && { groupId: target.id })
    };
    
    setMessages(prev => [...prev, newMessage]);
    setShowForwardModal(false);
    setForwardMessageText('');
    setSelectedMessage(null);
    setSelectedForwardStudent(null);
    setSelectedForwardGroup(null);
  };

  // Filter messages based on current chat
  const filteredMessages = selectedChatType === 'student' && selectedStudent
    ? messages.filter(msg => 
        (msg.chatType === 'student' && 
         ((msg.senderId === selectedStudent.id && msg.receiverId === 0) || 
          (msg.senderId === 0 && msg.receiverId === selectedStudent.id)))
      )
    : selectedChatType === 'group'
    ? messages.filter(msg => msg.chatType === 'group' && msg.groupId === 1)
    : [];

  // Format timestamp
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get filtered students for selected class
  const filteredStudents = selectedClass 
    ? students.filter(student => student.classId === selectedClass.id)
    : [];

  // Get filtered groups for selected class
  const filteredGroups = selectedClass
    ? groups.filter(group => group.classId === selectedClass.id)
    : [];

  // Toggle panel visibility for tablet
  const togglePanelVisibility = (panel) => {
    if (isMobile) return;
    
    if (panel === 'classes') {
      setShowClassesPanel(!showClassesPanel);
    } else if (panel === 'chat') {
      setShowChatPanel(!showChatPanel);
    }
  };

  // Handle key press for sending message
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Main Container - Works for ALL screen sizes */}
      <div className="h-screen flex flex-col md:flex-row overflow-hidden">
        
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              {showChatPanel ? (
                <button
                  onClick={handleBack}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-700" />
                </button>
              ) : (
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
              )}
              
              <div>
                <h1 className="font-bold text-gray-900">
                  {showClassesPanel ? 'My Classes' : 
                   selectedChatType === 'student' && selectedStudent ? selectedStudent.name :
                   selectedChatType === 'group' ? 'Group Chat' : 'Chat'}
                </h1>
                <p className="text-xs text-gray-600">
                  {showClassesPanel ? 'Select a class to start chatting' : 
                   selectedChatType === 'student' && selectedStudent ? 'Student Chat' : 'Group Chat'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Search className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Left Panel - Classes & Students (Visible on all sizes with responsive behavior) */}
        {(showClassesPanel || !isMobile) && (
          <div className={`
            ${isMobile ? 'w-full' : 'md:w-2/5 lg:w-1/3 xl:w-1/4'}
            ${!showClassesPanel && !isMobile ? 'hidden md:block' : ''}
            ${isPanelCollapsed ? 'md:w-16' : ''}
            bg-white border-r border-gray-200 flex flex-col transition-all duration-300
          `}>
            
            {/* Desktop/Tablet Header */}
            <div className="hidden md:block p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                {!isPanelCollapsed && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h1 className="text-lg font-bold text-gray-900">Teacher Chat</h1>
                      <p className="text-sm text-gray-600">Manage conversations</p>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-1">
                  {!isMobile && (
                    <button
                      onClick={() => togglePanelVisibility('classes')}
                      className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      {showClassesPanel ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                    </button>
                  )}
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Settings className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
              
              {!isPanelCollapsed && (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search classes or students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                  />
                </div>
              )}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto">
              {!selectedClass ? (
                // Classes List View
                <div className="p-4">
                  {!isPanelCollapsed && (
                    <h2 className="text-lg font-bold text-gray-900 mb-4">My Classes</h2>
                  )}
                  
                  <div className="space-y-3">
                    {classes.map(classItem => (
                      <div
                        key={classItem.id}
                        onClick={() => handleClassSelect(classItem)}
                        className={`
                          p-3 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow
                          ${selectedClass?.id === classItem.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                          }
                          ${isPanelCollapsed ? 'flex justify-center p-2' : ''}
                        `}
                      >
                        {isPanelCollapsed ? (
                          <div className={`w-10 h-10 ${classItem.color} rounded-lg flex items-center justify-center`}>
                            <Book className="w-5 h-5 text-white" />
                          </div>
                        ) : (
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 ${classItem.color} rounded-lg flex items-center justify-center`}>
                              <Book className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-bold text-gray-900">{classItem.name}</h3>
                              <p className="text-sm text-gray-600">{classItem.subject}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded-full">
                                  {classItem.studentCount} students
                                </span>
                                {classItem.unreadCount > 0 && (
                                  <span className="text-xs font-medium text-red-700 bg-red-100 px-2 py-1 rounded-full">
                                    {classItem.unreadCount}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                // Students/Groups View for Selected Class
                <div className="h-full flex flex-col">
                  {!isPanelCollapsed && (
                    <>
                      {/* Class Header */}
                      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setSelectedClass(null)}
                              className="p-2 hover:bg-white rounded-lg transition-colors"
                            >
                              <ArrowLeft className="w-5 h-5 text-gray-600" />
                            </button>
                            <div>
                              <h2 className="font-bold text-gray-900">{selectedClass.name}</h2>
                              <p className="text-sm text-gray-600">{selectedClass.studentCount} students</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Chat Type Selector */}
                        <div className="flex bg-white rounded-lg p-1">
                          <button
                            onClick={() => setSelectedChatType('student')}
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                              selectedChatType === 'student'
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                          >
                            <div className="flex items-center justify-center gap-2">
                              <User className="w-4 h-4" />
                              <span className="hidden sm:inline">Students</span>
                            </div>
                          </button>
                          <button
                            onClick={() => setSelectedChatType('group')}
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                              selectedChatType === 'group'
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                          >
                            <div className="flex items-center justify-center gap-2">
                              <UsersIcon className="w-4 h-4" />
                              <span className="hidden sm:inline">Groups</span>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Search Bar */}
                      <div className="p-4 border-b border-gray-200">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <input
                            type="text"
                            placeholder={`Search ${selectedChatType === 'student' ? 'students' : 'groups'}...`}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Students/Groups List */}
                  <div className="flex-1 overflow-y-auto p-4">
                    {selectedChatType === 'student' ? (
                      filteredStudents.length > 0 ? (
                        <div className="space-y-2">
                          {filteredStudents.map(student => (
                            <div
                              key={student.id}
                              onClick={() => handleStudentSelect(student)}
                              className={`
                                p-3 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-sm
                                ${selectedStudent?.id === student.id
                                  ? 'border-blue-500 bg-blue-50'
                                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                                }
                                ${isPanelCollapsed ? 'flex justify-center p-2' : ''}
                              `}
                            >
                              {isPanelCollapsed ? (
                                <div className={`w-10 h-10 ${student.avatarColor} rounded-lg flex items-center justify-center ${student.textColor} font-bold`}>
                                  {student.avatar}
                                </div>
                              ) : (
                                <div className="flex items-center gap-3">
                                  <div className="relative">
                                    <div className={`w-10 h-10 ${student.avatarColor} rounded-lg flex items-center justify-center ${student.textColor} font-bold`}>
                                      {student.avatar}
                                    </div>
                                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                                      student.status === 'online' ? 'bg-green-500' : 
                                      student.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                                    }`} />
                                  </div>
                                  <div className="flex-1">
                                    <h4 className="font-bold text-gray-900">{student.name}</h4>
                                    <p className="text-sm text-gray-600">ID: {student.studentId}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                      {student.unreadMessages > 0 && (
                                        <span className="text-xs font-medium text-white bg-red-500 px-2 py-1 rounded-full">
                                          {student.unreadMessages}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  {selectedStudent?.id === student.id && (
                                    <MessageCircle className="w-4 h-4 text-blue-500" />
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center">
                          <div className="text-center p-4">
                            <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-600">No students found</p>
                          </div>
                        </div>
                      )
                    ) : filteredGroups.length > 0 ? (
                      <div className="space-y-3">
                        {filteredGroups.map(group => (
                          <div
                            key={group.id}
                            onClick={() => handleGroupSelect(group)}
                            className={`
                              p-3 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-sm
                              ${selectedChatType === 'group'
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                              }
                              ${isPanelCollapsed ? 'flex justify-center p-2' : ''}
                            `}
                          >
                            {isPanelCollapsed ? (
                              <div className={`w-10 h-10 ${group.color} rounded-lg flex items-center justify-center`}>
                                <UsersIcon className="w-5 h-5 text-white" />
                              </div>
                            ) : (
                              <div className="flex items-start gap-3">
                                <div className={`w-10 h-10 ${group.color} rounded-lg flex items-center justify-center`}>
                                  <UsersIcon className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-bold text-gray-900">{group.name}</h4>
                                  <p className="text-sm text-gray-600">{group.memberCount} members</p>
                                  {group.unreadCount > 0 && (
                                    <span className="inline-block mt-1 text-xs font-medium text-blue-700 bg-blue-100 px-2 py-1 rounded-full">
                                      {group.unreadCount} new
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center">
                        <div className="text-center p-4">
                          <UsersIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                          <p className="text-gray-600">No groups found</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Bottom Status */}
                  {!isPanelCollapsed && (
                    <div className="p-3 border-t border-gray-200 bg-gray-50">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">
                          {selectedChatType === 'student'
                            ? `${filteredStudents.length} students`
                            : `${filteredGroups.length} groups`}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Empty State When No Class Selected */}
            {!selectedClass && !isPanelCollapsed && (
              <div className="p-4 border-t border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="text-center">
                  <MessageSquareMore className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-700 font-medium">Select a class to view students</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Right Panel - Chat Interface (Visible on all sizes with responsive behavior) */}
        {(showChatPanel || !isMobile) && (
          <div className={`
            ${isMobile ? 'w-full' : 'md:flex-1'}
            ${!showChatPanel && !isMobile ? 'hidden md:block' : ''}
            bg-white flex flex-col
          `}>
            
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {!isMobile && (
                    <button
                      onClick={() => togglePanelVisibility('chat')}
                      className="p-2 rounded-lg hover:bg-gray-100 transition-colors md:hidden"
                    >
                      {showChatPanel ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                    </button>
                  )}
                  
                  {(selectedChatType === 'student' && selectedStudent) || selectedChatType === 'group' ? (
                    <>
                      {selectedChatType === 'student' ? (
                        <div className="relative">
                          <div className={`w-10 h-10 ${selectedStudent.avatarColor} rounded-lg flex items-center justify-center ${selectedStudent.textColor} font-bold`}>
                            {selectedStudent.avatar}
                          </div>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                            selectedStudent.status === 'online' ? 'bg-green-500' : 
                            selectedStudent.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                          }`} />
                        </div>
                      ) : (
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                          <UsersIcon className="w-5 h-5 text-white" />
                        </div>
                      )}
                      
                      <div>
                        <h2 className="font-bold text-gray-900">
                          {selectedChatType === 'student' ? selectedStudent.name : `${selectedClass?.name} - Group Chat`}
                        </h2>
                        <p className="text-sm text-gray-600">
                          {selectedChatType === 'student' 
                            ? `Student ID: ${selectedStudent.studentId}` 
                            : `${selectedClass?.studentCount} participants`}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                        <MessageSquare className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <h2 className="font-bold text-gray-900">Select a Conversation</h2>
                        <p className="text-sm text-gray-600">Choose from the left panel</p>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-1">
                  {selectedStudent && (
                    <button
                      onClick={() => handleForwardMessage(messages[0] || { content: 'Sample message' })}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
                      title="Forward"
                    >
                      <Forward className="w-5 h-5" />
                    </button>
                  )}
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div 
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto bg-gray-50"
            >
              {(selectedChatType === 'student' && selectedStudent) || selectedChatType === 'group' ? (
                filteredMessages.length > 0 ? (
                  <div className="p-4 space-y-4">
                    {filteredMessages.map(message => (
                      <div
                        key={message.id}
                        className={`flex ${message.isTeacher ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[85%] sm:max-w-[75%] md:max-w-[70%] ${message.isTeacher ? 'order-2' : 'order-1'}`}>
                          {!message.isTeacher && selectedChatType === 'group' && (
                            <div className="text-xs text-gray-600 mb-1 ml-2">{message.senderName}</div>
                          )}
                          <div
                            className={`rounded-2xl px-4 py-3 relative group ${
                              message.isTeacher
                                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-lg'
                                : 'bg-white text-gray-900 rounded-bl-lg border border-gray-200'
                            }`}
                          >
                            {message.isForwarded && (
                              <div className="text-xs opacity-75 mb-1 flex items-center gap-2">
                                <Forward className="w-3 h-3" />
                                <span>Forwarded from {message.originalSender}</span>
                              </div>
                            )}
                            <p className="whitespace-pre-wrap break-words">{message.content}</p>
                            <div className={`text-xs mt-2 flex items-center justify-between ${
                              message.isTeacher ? 'text-blue-200' : 'text-gray-500'
                            }`}>
                              <span>{formatTime(message.timestamp)}</span>
                              {!message.isTeacher && (
                                <button
                                  onClick={() => handleForwardMessage(message)}
                                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/20 rounded"
                                  title="Forward"
                                >
                                  <Forward className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <MessageSquare className="w-16 h-16 text-gray-300 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {selectedChatType === 'student' ? 'Start a conversation' : 'Welcome to Group Chat'}
                    </h3>
                    <p className="text-gray-600 max-w-md">
                      {selectedChatType === 'student'
                        ? `Send your first message to ${selectedStudent?.name}. Discuss assignments, provide feedback, or answer questions.`
                        : 'Send announcements, share resources, or discuss topics with all students in this class.'}
                    </p>
                  </div>
                )
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-8">
                  <MessageSquareMore className="w-20 h-20 text-gray-300 mb-6" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">No Conversation Selected</h3>
                  <p className="text-gray-600 max-w-md mb-8">
                    Select a student or group from the left panel to start chatting.
                    You can forward messages between conversations.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-sm">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-center">
                      <User className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-blue-700">Individual Chat</p>
                      <p className="text-xs text-gray-600 mt-1">One-on-one with student</p>
                    </div>
                    <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-center">
                      <UsersIcon className="w-8 h-8 text-green-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-green-700">Group Chat</p>
                      <p className="text-xs text-gray-600 mt-1">Class-wide discussions</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Message Input */}
            {(selectedChatType === 'student' && selectedStudent) || selectedChatType === 'group' ? (
              <div className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <button className="p-3 rounded-xl hover:bg-gray-100 transition-colors">
                    <Paperclip className="w-5 h-5 text-gray-600" />
                  </button>
                  <div className="flex-1 bg-gray-50 border border-gray-300 rounded-xl focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyDown={handleKeyPress}
                      placeholder={
                        selectedChatType === 'group'
                          ? 'Message all students in this group...'
                          : 'Type your message here...'
                      }
                      className="w-full bg-transparent border-none focus:ring-0 resize-none py-3 px-4"
                      rows="1"
                    />
                  </div>
                  <button
                    onClick={handleSendMessage}
                    disabled={!message.trim()}
                    className={`p-3 rounded-xl transition-all ${
                      message.trim()
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-sm'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <SendHorizontal className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-2 text-xs text-gray-500 text-center">
                  Press Enter to send, Shift+Enter for new line
                </div>
              </div>
            ) : (
              <div className="p-4 border-t border-gray-200 bg-gray-50">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Select a conversation to start messaging</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Panel Toggle for Tablet */}
        {!isMobile && (
          <div className="hidden md:flex flex-col items-center justify-center gap-2 px-2 border-l border-gray-200 bg-white">
            <button
              onClick={() => setIsPanelCollapsed(!isPanelCollapsed)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title={isPanelCollapsed ? "Expand Panel" : "Collapse Panel"}
            >
              {isPanelCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <button
              onClick={() => togglePanelVisibility('classes')}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title={showClassesPanel ? "Hide Classes" : "Show Classes"}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => togglePanelVisibility('chat')}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title={showChatPanel ? "Hide Chat" : "Show Chat"}
            >
              <MessageSquare className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Forward Message Modal */}
      {showForwardModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">Forward Message</h3>
              <p className="text-gray-600 mt-1">Select where to forward this message</p>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <div className="text-sm font-medium text-gray-700 mb-2">Forward to:</div>
                <div className="flex border border-gray-200 rounded-lg p-1">
                  <button
                    onClick={() => setForwardTarget('student')}
                    className={`flex-1 py-3 text-sm font-medium rounded-md transition-all ${
                      forwardTarget === 'student'
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Student
                  </button>
                  <button
                    onClick={() => setForwardTarget('group')}
                    className={`flex-1 py-3 text-sm font-medium rounded-md transition-all ${
                      forwardTarget === 'group'
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Group
                  </button>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="text-sm font-medium text-gray-700 mb-2">Message:</div>
                <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                  <p className="text-gray-800">{forwardMessageText}</p>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="text-sm font-medium text-gray-700 mb-2">
                  Select {forwardTarget === 'student' ? 'Student' : 'Group'}:
                </div>
                <div className="border border-gray-300 rounded-lg max-h-48 overflow-y-auto">
                  {forwardTarget === 'student' ? (
                    filteredStudents.map(student => (
                      <div
                        key={student.id}
                        onClick={() => setSelectedForwardStudent(student)}
                        className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 ${
                          selectedForwardStudent?.id === student.id ? 'bg-blue-50' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 ${student.avatarColor} rounded-lg flex items-center justify-center ${student.textColor} font-bold text-sm`}>
                            {student.avatar}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{student.name}</h4>
                            <p className="text-sm text-gray-600">{student.studentId}</p>
                          </div>
                          {selectedForwardStudent?.id === student.id && (
                            <Check className="w-5 h-5 text-blue-600 ml-auto" />
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    filteredGroups.map(group => (
                      <div
                        key={group.id}
                        onClick={() => setSelectedForwardGroup(group)}
                        className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 ${
                          selectedForwardGroup?.id === group.id ? 'bg-blue-50' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 ${group.color} rounded-lg flex items-center justify-center`}>
                            <UsersIcon className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{group.name}</h4>
                            <p className="text-sm text-gray-600">{group.memberCount} members</p>
                          </div>
                          {selectedForwardGroup?.id === group.id && (
                            <Check className="w-5 h-5 text-blue-600 ml-auto" />
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowForwardModal(false);
                    setForwardMessageText('');
                    setSelectedMessage(null);
                  }}
                  className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={executeForward}
                  disabled={
                    !forwardMessageText.trim() || 
                    (forwardTarget === 'student' && !selectedForwardStudent) ||
                    (forwardTarget === 'group' && !selectedForwardGroup)
                  }
                  className={`flex-1 py-3 rounded-lg text-white transition-colors ${
                    forwardMessageText.trim() && 
                    ((forwardTarget === 'student' && selectedForwardStudent) ||
                     (forwardTarget === 'group' && selectedForwardGroup))
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  Forward
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherChatPage;