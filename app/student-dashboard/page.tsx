// app/student-dashboard/page.tsx
'use client';

import {
  TrendingUp,
  Award,
  Clock,
  Users,
  BookOpen,
  CheckCircle,
  Calendar,
  ChevronRight,
  Home,
  User,
  Bell,
  Download
} from 'lucide-react';

export default function StudentDashboard() {
  // Student data
  const studentData = {
    name: "Ali Ahmed",
    class: "10th Grade",
    section: "A",
    rollNumber: "24",
    school: "IBA School",
    avgScore: 90,
    attendance: 95,
    classRank: 4,
    schoolRank: 42,
    totalClassStudents: 35,
    totalSchoolStudents: 480,
    currentGPA: 3.8
  };

  // Today's timetable data - Simple format
  const timetableData = [
    { time: '08:00 - 08:45', subject: 'Mathematics', teacher: 'Mr. Robert Chen' },
    { time: '08:45 - 09:30', subject: 'Physics', teacher: 'Dr. Sarah Williams' },
    { time: '09:30 - 10:15', subject: 'Chemistry', teacher: 'Ms. Lisa Park' },
    { time: '10:15 - 10:45', subject: 'Break', teacher: '-' },
    { time: '10:45 - 11:30', subject: 'English Literature', teacher: 'Mr. James Wilson' },
    { time: '11:30 - 12:15', subject: 'Computer Science', teacher: 'Ms. Priya Sharma' },
    { time: '12:15 - 13:00', subject: 'Lunch Break', teacher: '-' },
    { time: '13:00 - 13:45', subject: 'Physical Education', teacher: 'Coach Davis' },
    { time: '13:45 - 14:30', subject: 'Art & Design', teacher: 'Ms. Elena Garcia' }
  ];

  // Stats data
  const statsData = [
    { 
      label: 'Attendance', 
      value: `${studentData.attendance}%`, 
      icon: CheckCircle, 
      color: 'text-[#16A34A]', 
      bg: 'bg-[#F0FDF4]',
      border: 'border-[#DCFCE7]',
      progress: studentData.attendance
    },
    { 
      label: 'Avg. Score', 
      value: `${studentData.avgScore}%`, 
      icon: TrendingUp, 
      color: 'text-[#2563EB]', 
      bg: 'bg-[#F0F9FF]',
      border: 'border-[#DBEAFE]',
      progress: studentData.avgScore
    },
    { 
      label: 'Rank in Class', 
      value: `#${studentData.classRank}`, 
      icon: Award, 
      color: 'text-[#F59E0B]', 
      bg: 'bg-[#FFFBEB]',
      border: 'border-[#FEF3C7]',
      detail: `Top ${Math.round((studentData.classRank / studentData.totalClassStudents) * 100)}%`
    },
    { 
      label: 'School Rank', 
      value: `#${studentData.schoolRank}`, 
      icon: Users, 
      color: 'text-[#8B5CF6]', 
      bg: 'bg-[#FAF5FF]',
      border: 'border-[#FAF5FF]',
      detail: `Top ${Math.round((studentData.schoolRank / studentData.totalSchoolStudents) * 100)}%`
    }
  ];

  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-4 md:p-6 space-y-6 md:space-y-8 pb-20 md:pb-6">
      {/* Welcome Section */}
      <div className="rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#3B82F6] p-4 md:p-6 text-white shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <div>
                <h1 className="text-xl md:text-2xl font-bold">Welcome back, {studentData.name}! 👋</h1>
                <p className="mt-2 text-blue-100 text-sm md:text-base">Here's your academic overview for {currentDate}</p>
              </div>
              <div className="mt-4 sm:mt-0 text-right">
                <div className="text-2xl md:text-3xl font-bold">{studentData.currentGPA}</div>
                <div className="text-blue-200 text-sm">Current GPA</div>
              </div>
            </div>
            
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-400"></div>
                <span className="text-xs sm:text-sm">Class: {studentData.class} • Section: {studentData.section}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-amber-400"></div>
                <span className="text-xs sm:text-sm">Roll #: {studentData.rollNumber} • {studentData.school}</span>
              </div>
            </div>

            
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="rounded-2xl bg-white p-4 md:p-6 border border-[#E5E7EB] shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="h-5 w-5 text-[#2563EB]" />
          <h2 className="text-lg md:text-xl font-bold text-[#1F2937]">Academic Statistics</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {statsData.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className={`rounded-xl ${stat.bg} p-3 md:p-5 border ${stat.border} hover:shadow-md transition-shadow`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-xs text-[#6B7280]">{stat.label}</div>
                    <div className="text-xl md:text-3xl font-bold text-[#1F2937] mt-1">{stat.value}</div>
                    {stat.detail && (
                      <div className="hidden md:flex items-center mt-2">
                        <div className={`w-2 h-2 rounded-full ${stat.color} mr-2`}></div>
                        <span className="text-xs text-[#6B7280]">{stat.detail}</span>
                      </div>
                    )}
                  </div>
                  <div className={`p-1 md:p-2 rounded-lg ${stat.bg}`}>
                    <Icon className={`h-4 w-4 md:h-6 md:w-6 ${stat.color}`} />
                  </div>
                </div>
                
                {/* Progress bar for attendance and score */}
                {stat.progress && (
                  <div className="mt-3 md:mt-4">
                    <div className="hidden md:flex justify-between text-xs text-[#6B7280] mb-1">
                      <span>Progress</span>
                      <span>{stat.progress}%</span>
                    </div>
                    <div className="h-1.5 md:h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          stat.label === 'Attendance' ? 'bg-gradient-to-r from-[#16A34A] to-[#0D9488]' :
                          'bg-gradient-to-r from-[#2563EB] to-[#3B82F6]'
                        }`}
                        style={{ width: `${stat.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Timetable Section - SIMPLE VERSION */}
      <div className="rounded-2xl bg-white p-4 md:p-6 border border-[#E5E7EB] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-[#2563EB]" />
            <div>
              <h2 className="text-lg md:text-xl font-bold text-[#1F2937]">Today's Timetable</h2>
              <p className="text-sm text-[#6B7280]">Monday, December 20, 2024</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg border border-[#E5E7EB] hover:bg-[#F9FAFB]">
              <Download className="h-5 w-5 text-[#6B7280]" />
            </button>
          </div>
        </div>

        {/* Mobile View - Simple List */}
        <div className="md:hidden">
          <div className="space-y-3">
            {timetableData.map((item, index) => (
              <div 
                key={index}
                className="rounded-lg border border-[#E5E7EB] p-4 hover:border-[#93C5FD] transition-colors"
              >
                <div className="flex flex-col">
                  {/* Time */}
                  <div className="text-sm font-medium text-[#2563EB] mb-1">
                    {item.time}
                  </div>
                  
                  {/* Subject */}
                  <div className="text-base font-semibold text-[#1F2937] mb-1">
                    {item.subject}
                  </div>
                  
                  {/* Teacher */}
                  <div className="text-sm text-[#6B7280]">
                    {item.teacher}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop View - Simple Table */}
        <div className="hidden md:block">
          <div className="overflow-hidden rounded-lg border border-[#E5E7EB]">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#E5E7EB]">
                <thead className="bg-[#F9FAFB]">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Subject
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Teacher
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-[#E5E7EB]">
                  {timetableData.map((item, index) => (
                    <tr 
                      key={index}
                      className="hover:bg-[#F9FAFB] transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-[#1F2937]">
                          {item.time}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-[#1F2937]">
                          {item.subject}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-[#6B7280]">
                          {item.teacher}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Current Time Indicator */}
        <div className="mt-6 p-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#2563EB]" />
              <span className="text-sm text-[#6B7280]">Current Time: 09:45 AM</span>
            </div>
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#6B7280]" />
              <span className="text-sm text-[#6B7280]">Next: English at 10:45 AM</span>
            </div>
          </div>
        </div>

        {/* View Options */}
        <div className="mt-6">
          <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] px-4 py-3 text-sm font-medium text-[#1F2937] hover:bg-[#F9FAFB]">
            View Full Weekly Timetable
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E7EB] p-3 z-50 md:hidden">
        <div className="flex justify-between items-center">
          <button className="text-center flex-1">
            <div className="w-10 h-10 bg-[#E0F2FE] rounded-lg flex items-center justify-center mx-auto">
              <Home className="w-5 h-5 text-[#2563EB]" />
            </div>
            <span className="text-xs mt-1 text-[#2563EB] font-medium">Home</span>
          </button>
          
          <button className="text-center flex-1">
            <div className="w-10 h-10 bg-[#F9FAFB] rounded-lg flex items-center justify-center mx-auto">
              <Calendar className="w-5 h-5 text-[#6B7280]" />
            </div>
            <span className="text-xs mt-1 text-[#6B7280]">Timetable</span>
          </button>
          
          <button className="text-center flex-1">
            <div className="w-10 h-10 bg-[#F9FAFB] rounded-lg flex items-center justify-center mx-auto">
              <BookOpen className="w-5 h-5 text-[#6B7280]" />
            </div>
            <span className="text-xs mt-1 text-[#6B7280]">Subjects</span>
          </button>
          
          <button className="text-center flex-1">
            <div className="w-10 h-10 bg-[#F9FAFB] rounded-lg flex items-center justify-center mx-auto">
              <User className="w-5 h-5 text-[#6B7280]" />
            </div>
            <span className="text-xs mt-1 text-[#6B7280]">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}