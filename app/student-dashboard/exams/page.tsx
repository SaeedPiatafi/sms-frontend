// app/(dashboard)/student-dashboard/exams/page.tsx
'use client';

import { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Monitor, 
  BookOpen,
  AlertCircle,
  CheckCircle,
  XCircle,
  BarChart,
  TrendingUp,
  Bell,
  Download,
  Filter,
  Search,
  MapPin,
  Users,
  FileText,
  Printer,
  Video,
  Headphones,
  Shield,
  ChevronRight,
  MoreVertical,
  Globe,
  Building,
  Award,
  Target
} from 'lucide-react';

interface Exam {
  id: number;
  title: string;
  subject: string;
  subjectCode: string;
  type: 'midterm' | 'final' | 'quiz' | 'practical';
  mode: 'online' | 'offline';
  date: string;
  time: string;
  duration: string;
  venue?: string;
  onlineLink?: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  totalMarks: number;
  syllabus: string;
  instructions: string;
  materialsAllowed: string[];
  preparedPercentage: number;
  lastRevision?: string;
  room?: string;
  seatNumber?: string;
  invigilator?: string;
}

export default function ExamsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMode, setSelectedMode] = useState('all');

  // Sample exams data
  const exams: Exam[] = [
    {
      id: 1,
      title: 'Mid-Term Examination',
      subject: 'Mathematics',
      subjectCode: 'MATH101',
      type: 'midterm',
      mode: 'offline',
      date: '2024-12-28',
      time: '9:00 AM - 12:00 PM',
      duration: '3 hours',
      venue: 'Main Examination Hall',
      room: 'Hall A',
      seatNumber: 'A-25',
      invigilator: 'Dr. Sarah Johnson',
      status: 'upcoming',
      totalMarks: 100,
      syllabus: 'Chapters 1-10: Algebra, Calculus, Trigonometry',
      instructions: 'Scientific calculators allowed. Show all workings.',
      materialsAllowed: ['Calculator', 'Ruler', 'Mathematical Set'],
      preparedPercentage: 85,
    },
    {
      id: 2,
      title: 'Physics Final Exam',
      subject: 'Physics',
      subjectCode: 'PHY201',
      type: 'final',
      mode: 'online',
      date: '2025-01-05',
      time: '2:00 PM - 5:00 PM',
      duration: '3 hours',
      onlineLink: 'https://exams.ibaschool.edu/phy201',
      status: 'upcoming',
      totalMarks: 150,
      syllabus: 'Complete syllabus: Mechanics, Optics, Thermodynamics',
      instructions: 'Online proctored exam. Stable internet required.',
      materialsAllowed: ['Calculator', 'Formula Sheet (provided)'],
      preparedPercentage: 70,
      lastRevision: '2024-12-24',
    },
    {
      id: 3,
      title: 'Chemistry Practical Exam',
      subject: 'Chemistry',
      subjectCode: 'CHEM101',
      type: 'practical',
      mode: 'offline',
      date: '2024-12-22',
      time: '10:00 AM - 1:00 PM',
      duration: '3 hours',
      venue: 'Chemistry Lab - Building C',
      room: 'Lab 3',
      seatNumber: 'C-12',
      invigilator: 'Dr. Emily White',
      status: 'ongoing',
      totalMarks: 50,
      syllabus: 'Practical experiments 1-10',
      instructions: 'Lab coat mandatory. Safety goggles provided.',
      materialsAllowed: ['Periodic Table', 'Lab Manual'],
      preparedPercentage: 90,
    },
    {
      id: 4,
      title: 'Weekly Quiz',
      subject: 'Computer Science',
      subjectCode: 'CS301',
      type: 'quiz',
      mode: 'online',
      date: '2024-12-20',
      time: '4:00 PM - 5:00 PM',
      duration: '1 hour',
      onlineLink: 'https://exams.ibaschool.edu/cs301-quiz',
      status: 'upcoming',
      totalMarks: 30,
      syllabus: 'Data Structures: Arrays, Linked Lists, Stacks',
      instructions: 'Single attempt allowed. Auto-submit on time out.',
      materialsAllowed: ['None - Closed Book'],
      preparedPercentage: 95,
    },
    {
      id: 5,
      title: 'History Final Exam',
      subject: 'History',
      subjectCode: 'HIS101',
      type: 'final',
      mode: 'offline',
      date: '2025-01-08',
      time: '9:00 AM - 12:00 PM',
      duration: '3 hours',
      venue: 'Auditorium - Block B',
      room: 'Auditorium',
      seatNumber: 'B-45',
      invigilator: 'Dr. Robert King',
      status: 'upcoming',
      totalMarks: 100,
      syllabus: 'World History: Ancient to Modern',
      instructions: 'Blue/Black pen only. Answer all questions.',
      materialsAllowed: ['None - Closed Book'],
      preparedPercentage: 65,
    },
    {
      id: 6,
      title: 'English Literature Test',
      subject: 'English Literature',
      subjectCode: 'ENG202',
      type: 'midterm',
      mode: 'online',
      date: '2024-12-25',
      time: '11:00 AM - 1:00 PM',
      duration: '2 hours',
      onlineLink: 'https://exams.ibaschool.edu/eng202',
      status: 'upcoming',
      totalMarks: 80,
      syllabus: 'Poetry and Prose: Shakespeare to Modern Era',
      instructions: 'Essay-type answers. Plagiarism detection enabled.',
      materialsAllowed: ['Textbook (Digital)', 'Dictionary'],
      preparedPercentage: 78,
    },
    {
      id: 7,
      title: 'Biology Practical',
      subject: 'Biology',
      subjectCode: 'BIO101',
      type: 'practical',
      mode: 'offline',
      date: '2024-12-18',
      time: '9:00 AM - 12:00 PM',
      duration: '3 hours',
      venue: 'Biology Lab - Building D',
      room: 'Lab 2',
      seatNumber: 'D-08',
      invigilator: 'Prof. James Wilson',
      status: 'completed',
      totalMarks: 60,
      syllabus: 'Microscopy and Dissection',
      instructions: 'Practical skills assessment',
      materialsAllowed: ['Lab Manual', 'Microscope'],
      preparedPercentage: 100,
    },
  ];

  // Calculate statistics
  const stats = {
    total: exams.length,
    upcoming: exams.filter(e => e.status === 'upcoming').length,
    ongoing: exams.filter(e => e.status === 'ongoing').length,
    completed: exams.filter(e => e.status === 'completed').length,
    online: exams.filter(e => e.mode === 'online').length,
    offline: exams.filter(e => e.mode === 'offline').length,
    averagePrep: Math.round(exams.reduce((acc, exam) => acc + exam.preparedPercentage, 0) / exams.length),
  };

  const filters = [
    { id: 'all', label: 'All Exams', count: exams.length },
    { id: 'upcoming', label: 'Upcoming', count: exams.filter(e => e.status === 'upcoming').length },
    { id: 'ongoing', label: 'Ongoing', count: exams.filter(e => e.status === 'ongoing').length },
    { id: 'completed', label: 'Completed', count: exams.filter(e => e.status === 'completed').length },
  ];

  const modes = [
    { id: 'all', label: 'All Modes' },
    { id: 'online', label: 'Online Exams' },
    { id: 'offline', label: 'Offline Exams' },
  ];

  // Filter exams
  const filteredExams = exams.filter(exam => {
    // Filter by status
    if (activeFilter !== 'all' && exam.status !== activeFilter) return false;
    
    // Filter by mode
    if (selectedMode !== 'all' && exam.mode !== selectedMode) return false;
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        exam.title.toLowerCase().includes(query) ||
        exam.subject.toLowerCase().includes(query) ||
        exam.subjectCode.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  // Get status style
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'ongoing':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'completed':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'cancelled':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  // Get type style
  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'midterm':
        return 'bg-purple-50 text-purple-700';
      case 'final':
        return 'bg-red-50 text-red-700';
      case 'quiz':
        return 'bg-indigo-50 text-indigo-700';
      case 'practical':
        return 'bg-orange-50 text-orange-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  // Get mode style
  const getModeStyle = (mode: string) => {
    return mode === 'online' 
      ? 'bg-green-50 text-green-700 border-green-200'
      : 'bg-blue-50 text-blue-700 border-blue-200';
  };

  // Sort exams by date (upcoming first)
  const sortedExams = [...filteredExams].sort((a, b) => {
    if (a.status === 'ongoing') return -1;
    if (b.status === 'ongoing') return 1;
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  // Get upcoming exams countdown
  const getDaysUntil = (date: string) => {
    const today = new Date();
    const examDate = new Date(date);
    const diffTime = examDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937] flex items-center gap-2">
              <Calendar className="h-6 w-6 text-[#2563EB]" />
              Exams Schedule
            </h1>
            <p className="text-[#6B7280]">Track your upcoming exams - Online & Offline</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
              <Bell className="h-4 w-4" />
              Next Exam: {sortedExams[0]?.subject} ({getDaysUntil(sortedExams[0]?.date)} days)
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="h-8 w-8 text-[#2563EB]" />
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.total}</h3>
            <p className="text-sm text-[#6B7280]">Total Exams</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Clock className="h-8 w-8 text-[#F59E0B]" />
              <AlertCircle className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.upcoming}</h3>
            <p className="text-sm text-[#6B7280]">Upcoming</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Monitor className="h-8 w-8 text-[#0D9488]" />
              <Globe className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.online}</h3>
            <p className="text-sm text-[#6B7280]">Online Exams</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Target className="h-8 w-8 text-[#8B5CF6]" />
              <BarChart className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{stats.averagePrep}%</h3>
            <p className="text-sm text-[#6B7280]">Avg. Preparation</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column - Filters & Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
                <input
                  type="text"
                  placeholder="Search exams..."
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

            {/* Mode Filters */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <Monitor className="h-4 w-4 text-[#0D9488]" />
                Exam Mode
              </h3>
              <div className="space-y-2">
                {modes.map(mode => (
                  <button
                    key={mode.id}
                    onClick={() => setSelectedMode(mode.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      selectedMode === mode.id
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white'
                        : 'text-[#6B7280] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {mode.id === 'online' && <Globe className="h-4 w-4" />}
                      {mode.id === 'offline' && <Building className="h-4 w-4" />}
                      <span>{mode.label}</span>
                    </div>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      selectedMode === mode.id ? 'bg-white/20' : 'bg-[#F3F4F6] text-[#6B7280]'
                    }`}>
                      {mode.id === 'all' ? exams.length : 
                       mode.id === 'online' ? stats.online : stats.offline}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Exam Guidelines
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Arrive 30 minutes before offline exams</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Test internet connection for online exams</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Carry valid ID card and admit card</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Follow COVID guidelines if applicable</span>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-white text-[#2563EB] font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                Download Full Guidelines
              </button>
            </div>
          </div>

          {/* Right Column - Exams List */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#1F2937]">
                {selectedMode === 'all' ? 'All Exams' : 
                 selectedMode === 'online' ? 'Online Exams' : 'Offline Exams'}
              </h2>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-4 py-2 rounded-lg hover:border-[#2563EB] transition-colors">
                  <Printer className="h-4 w-4" />
                  Print Schedule
                </button>
                <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
                  <Download className="h-4 w-4" />
                  Download Admit Cards
                </button>
              </div>
            </div>

            {sortedExams.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#1F2937] mb-2">No exams found</h3>
                <p className="text-[#6B7280]">Try changing your filters or search terms</p>
              </div>
            ) : (
              <div className="space-y-6">
                {sortedExams.map(exam => {
                  const daysUntil = getDaysUntil(exam.date);
                  const isToday = daysUntil === 0;
                  const isTomorrow = daysUntil === 1;
                  
                  return (
                    <div key={exam.id} className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-lg transition-shadow">
                      <div className="flex flex-col lg:flex-row gap-6">
                        {/* Left side - Exam Info */}
                        <div className="lg:w-2/3">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-3">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                                  exam.subjectCode === 'MATH101' ? 'bg-gradient-to-br from-[#2563EB] to-[#0D9488]' :
                                  exam.subjectCode === 'PHY201' ? 'bg-gradient-to-br from-[#8B5CF6] to-[#EC4899]' :
                                  exam.subjectCode === 'CHEM101' ? 'bg-gradient-to-br from-[#F97316] to-[#F59E0B]' :
                                  exam.subjectCode === 'ENG202' ? 'bg-gradient-to-br from-[#0D9488] to-[#16A34A]' :
                                  exam.subjectCode === 'CS301' ? 'bg-gradient-to-br from-[#2563EB] to-[#8B5CF6]' :
                                  'bg-gradient-to-br from-[#F59E0B] to-[#EC4899]'
                                }`}>
                                  <BookOpen className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                  <h3 className="font-bold text-xl text-[#1F2937]">{exam.title}</h3>
                                  <p className="text-[#6B7280]">
                                    {exam.subject} • {exam.subjectCode}
                                  </p>
                                </div>
                              </div>
                              
                              <div className="flex flex-wrap gap-2 mb-4">
                                <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStatusStyle(exam.status)}`}>
                                  {exam.status.charAt(0).toUpperCase() + exam.status.slice(1)}
                                </span>
                                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTypeStyle(exam.type)}`}>
                                  {exam.type.charAt(0).toUpperCase() + exam.type.slice(1)}
                                </span>
                                <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getModeStyle(exam.mode)}`}>
                                  {exam.mode === 'online' ? (
                                    <>
                                      <Globe className="inline h-3 w-3 mr-1" />
                                      Online
                                    </>
                                  ) : (
                                    <>
                                      <Building className="inline h-3 w-3 mr-1" />
                                      Offline
                                    </>
                                  )}
                                </span>
                                <span className="px-3 py-1 text-sm font-medium rounded-full bg-gray-50 text-gray-700">
                                  {exam.totalMarks} marks
                                </span>
                              </div>
                              
                              {/* Date & Time */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div className="bg-gray-50 p-4 rounded-lg">
                                  <div className="flex items-center gap-2 mb-2">
                                    <Calendar className="h-4 w-4 text-[#2563EB]" />
                                    <span className="font-medium text-[#1F2937]">Date</span>
                                  </div>
                                  <div className="text-lg font-bold text-[#1F2937]">
                                    {new Date(exam.date).toLocaleDateString('en-US', { 
                                      weekday: 'long',
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric'
                                    })}
                                  </div>
                                  <div className={`text-sm mt-1 ${
                                    isToday ? 'text-red-600 font-bold' :
                                    isTomorrow ? 'text-orange-600' : 'text-[#6B7280]'
                                  }`}>
                                    {isToday ? 'TODAY!' : 
                                     isTomorrow ? 'Tomorrow' : 
                                     `${daysUntil} days to go`}
                                  </div>
                                </div>
                                
                                <div className="bg-gray-50 p-4 rounded-lg">
                                  <div className="flex items-center gap-2 mb-2">
                                    <Clock className="h-4 w-4 text-[#2563EB]" />
                                    <span className="font-medium text-[#1F2937]">Time & Duration</span>
                                  </div>
                                  <div className="text-lg font-bold text-[#1F2937]">{exam.time}</div>
                                  <div className="text-sm text-[#6B7280] mt-1">{exam.duration}</div>
                                </div>
                              </div>
                              
                              {/* Venue/Link */}
                              {exam.mode === 'offline' ? (
                                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                                  <div className="flex items-center gap-2 mb-2">
                                    <MapPin className="h-4 w-4 text-blue-600" />
                                    <span className="font-medium text-[#1F2937]">Venue Details</span>
                                  </div>
                                  <div className="font-medium text-[#1F2937]">{exam.venue}</div>
                                  <div className="grid grid-cols-2 gap-3 mt-3">
                                    <div>
                                      <span className="text-sm text-[#6B7280]">Room:</span>
                                      <div className="font-medium">{exam.room}</div>
                                    </div>
                                    <div>
                                      <span className="text-sm text-[#6B7280]">Seat No:</span>
                                      <div className="font-medium">{exam.seatNumber}</div>
                                    </div>
                                    {exam.invigilator && (
                                      <div className="col-span-2">
                                        <span className="text-sm text-[#6B7280]">Invigilator:</span>
                                        <div className="font-medium">{exam.invigilator}</div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ) : (
                                <div className="bg-green-50 p-4 rounded-lg mb-4">
                                  <div className="flex items-center gap-2 mb-2">
                                    <Monitor className="h-4 w-4 text-green-600" />
                                    <span className="font-medium text-[#1F2937]">Online Exam Link</span>
                                  </div>
                                  <a 
                                    href={exam.onlineLink}
                                    className="font-medium text-green-700 hover:text-green-800 break-all"
                                  >
                                    {exam.onlineLink}
                                  </a>
                                  <div className="flex items-center gap-3 mt-3">
                                    <div className="flex items-center gap-1 text-sm text-[#6B7280]">
                                      <Video className="h-4 w-4" />
                                      <span>Webcam required</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-sm text-[#6B7280]">
                                      <Headphones className="h-4 w-4" />
                                      <span>Microphone required</span>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Right side - Actions & Progress */}
                        <div className="lg:w-1/3">
                          {/* Preparation Progress */}
                          <div className="bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white mb-4">
                            <h4 className="font-bold mb-4">Preparation Status</h4>
                            <div className="mb-4">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm opacity-90">Ready for exam</span>
                                <span className="font-bold">{exam.preparedPercentage}%</span>
                              </div>
                              <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                                <div 
                                  className="h-full rounded-full bg-white"
                                  style={{ width: `${exam.preparedPercentage}%` }}
                                />
                              </div>
                            </div>
                            
                            {exam.lastRevision && (
                              <div className="text-sm opacity-90 mb-4">
                                <span className="font-medium">Last Revision:</span> {exam.lastRevision}
                              </div>
                            )}
                            
                            <div className="text-sm mb-4">
                              <span className="font-medium">Syllabus:</span>
                              <p className="opacity-90 mt-1 line-clamp-2">{exam.syllabus}</p>
                            </div>
                            
                            <button className="w-full bg-white text-[#2563EB] font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors">
                              Study Materials
                            </button>
                          </div>
                          
                          {/* Actions */}
                          <div className="space-y-3">
                            <button className="w-full flex items-center justify-center gap-2 bg-white border border-[#2563EB] text-[#2563EB] px-4 py-3 rounded-lg hover:bg-blue-50 transition-colors">
                              <FileText className="h-4 w-4" />
                              View Syllabus
                            </button>
                            
                            {exam.mode === 'offline' && (
                              <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-3 rounded-lg hover:shadow-lg transition-shadow">
                                <Download className="h-4 w-4" />
                                Download Admit Card
                              </button>
                            )}
                            
                            {exam.status === 'upcoming' && (
                              <button className="w-full flex items-center justify-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-4 py-3 rounded-lg hover:border-[#2563EB] transition-colors">
                                <Bell className="h-4 w-4" />
                                Set Reminder
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Materials & Instructions */}
                      <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-medium text-[#1F2937] mb-3 flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              Allowed Materials
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {exam.materialsAllowed.map((material, index) => (
                                <span key={index} className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm">
                                  {material}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-medium text-[#1F2937] mb-3 flex items-center gap-2">
                              <AlertCircle className="h-4 w-4 text-orange-600" />
                              Important Instructions
                            </h4>
                            <p className="text-sm text-[#6B7280]">{exam.instructions}</p>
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