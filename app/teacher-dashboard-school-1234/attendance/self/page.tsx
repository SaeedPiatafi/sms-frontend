// app/teacher-dashboard-school-1234/attendance/self/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  Clock,
  CalendarDays,
  BarChart3,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
  AlertCircle,
  Target,
  Award,
  Users,
  BookOpen,
  Home,
  ChevronDown,
  CalendarClock,
  PieChart,
  LineChart,
  Shield,
  User,
  School,
  Book,
  FileText,
  UserCheck,
  Clock4,
  CalendarCheck,
  CalendarX,
  CalendarOff,
  CalendarRange
} from "lucide-react";

interface DayAttendance {
  date: string;
  day: string;
  status: string;
  classes: string[];
  subjects?: string[];
  note?: string;
  checkIn?: string;
  checkOut?: string;
}

export default function TeacherSelfAttendancePage() {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [viewType, setViewType] = useState<"monthly" | "daily" | "subject">(
    "monthly"
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [isLoading, setIsLoading] = useState(false);

  // Months for dropdown
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // Years for dropdown
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  // Teacher attendance data by month
  const monthlyData = {
    overall: 96,
    present: 46,
    absent: 1,
    late: 3,
    leave: 2,
    workingDays: 52,
    classesTaught: [
      { name: "Mathematics", classes: 48, percentage: 100 },
      { name: "Science", classes: 45, percentage: 94 },
      { name: "English", classes: 44, percentage: 92 },
      { name: "Computer Science", classes: 46, percentage: 96 },
      { name: "Social Studies", classes: 47, percentage: 98 },
      { name: "Physics", classes: 45, percentage: 94 },
    ],
  };

  // Daily attendance for current month (Teacher's attendance)
  const dailyAttendance: DayAttendance[] = [
    {
      date: "2024-12-01",
      day: "Mon",
      status: "present",
      classes: ["10A", "10B", "11A"],
      subjects: ["Math", "Science"],
      checkIn: "08:30 AM",
      checkOut: "03:45 PM"
    },
    {
      date: "2024-12-02",
      day: "Tue",
      status: "present",
      classes: ["9C", "11B", "12A"],
      subjects: ["Computer", "Physics"],
      checkIn: "08:45 AM",
      checkOut: "04:00 PM"
    },
    {
      date: "2024-12-03",
      day: "Wed",
      status: "absent",
      classes: [],
      subjects: [],
      note: "Professional Development Workshop",
      checkIn: "N/A",
      checkOut: "N/A"
    },
    {
      date: "2024-12-04",
      day: "Thu",
      status: "present",
      classes: ["10A", "10B", "11A"],
      subjects: ["Math", "Science", "English"],
      checkIn: "08:35 AM",
      checkOut: "03:50 PM"
    },
    {
      date: "2024-12-05",
      day: "Fri",
      status: "late",
      classes: ["11B", "12A"],
      subjects: ["Computer", "Physics"],
      note: "Late by 25 mins - Traffic",
      checkIn: "09:20 AM",
      checkOut: "04:15 PM"
    },
    {
      date: "2024-12-06",
      day: "Sat",
      status: "present",
      classes: ["9C", "10A"],
      subjects: ["Social", "Math"],
      checkIn: "08:40 AM",
      checkOut: "02:30 PM"
    },
    { 
      date: "2024-12-07", 
      day: "Sun", 
      status: "weekend", 
      classes: [],
      subjects: [],
      checkIn: "Holiday",
      checkOut: "Holiday"
    },
    {
      date: "2024-12-08",
      day: "Mon",
      status: "present",
      classes: ["10A", "10B", "11A"],
      subjects: ["Math", "Science", "English"],
      checkIn: "08:30 AM",
      checkOut: "03:45 PM"
    },
    {
      date: "2024-12-09",
      day: "Tue",
      status: "leave",
      classes: [],
      subjects: [],
      note: "Personal Leave",
      checkIn: "Leave",
      checkOut: "Leave"
    },
    {
      date: "2024-12-10",
      day: "Wed",
      status: "present",
      classes: ["10A", "10B", "11A"],
      subjects: ["Math", "Science", "English"],
      checkIn: "08:40 AM",
      checkOut: "03:55 PM"
    },
    {
      date: "2024-12-11",
      day: "Thu",
      status: "present",
      classes: ["9C", "11B", "12A"],
      subjects: ["Computer", "Physics", "Social"],
      checkIn: "08:35 AM",
      checkOut: "04:05 PM"
    },
    {
      date: "2024-12-12",
      day: "Fri",
      status: "leave",
      classes: [],
      subjects: [],
      note: "Conference Attendance",
      checkIn: "Leave",
      checkOut: "Leave"
    },
    {
      date: "2024-12-13",
      day: "Sat",
      status: "present",
      classes: ["10A", "11A"],
      subjects: ["Social", "Math"],
      checkIn: "08:45 AM",
      checkOut: "02:30 PM"
    },
    { 
      date: "2024-12-14", 
      day: "Sun", 
      status: "weekend", 
      classes: [],
      subjects: [],
      checkIn: "Holiday",
      checkOut: "Holiday"
    },
    {
      date: "2024-12-15",
      day: "Mon",
      status: "present",
      classes: ["10A", "10B", "11A"],
      subjects: ["Math", "Science", "English"],
      checkIn: "08:30 AM",
      checkOut: "03:45 PM"
    },
    {
      date: "2024-12-16",
      day: "Tue",
      status: "late",
      classes: ["9C", "11B", "12A"],
      subjects: ["Computer", "Physics", "Social"],
      note: "Late by 15 mins",
      checkIn: "09:00 AM",
      checkOut: "04:00 PM"
    },
    {
      date: "2024-12-17",
      day: "Wed",
      status: "present",
      classes: ["10A", "10B", "11A"],
      subjects: ["Math", "Science", "English"],
      checkIn: "08:35 AM",
      checkOut: "03:50 PM"
    },
    {
      date: "2024-12-18",
      day: "Thu",
      status: "present",
      classes: ["9C", "11B", "12A"],
      subjects: ["Computer", "Physics", "Social"],
      checkIn: "08:40 AM",
      checkOut: "04:10 PM"
    },
  ];

  // Monthly trend data for teacher
  const monthlyTrend = [
    { month: "Aug", percentage: 92, trend: "up" },
    { month: "Sep", percentage: 90, trend: "down" },
    { month: "Oct", percentage: 94, trend: "up" },
    { month: "Nov", percentage: 95, trend: "up" },
    { month: "Dec", percentage: 96, trend: "up" },
  ];

  // Stats cards for teacher
  const statsCards = [
    {
      title: "Overall Attendance",
      value: `${monthlyData.overall}%`,
      icon: Target,
      color: "text-[#10B981]",
      bgColor: "bg-[#D1FAE5]",
      change: "+1%",
      trend: "up",
      description: "Teaching Days"
    },
    {
      title: "Present Days",
      value: monthlyData.present,
      icon: CheckCircle,
      color: "text-[#2563EB]",
      bgColor: "bg-[#DBEAFE]",
      change: `${monthlyData.present} out of ${monthlyData.workingDays}`,
      trend: "stable",
      description: "Working Days"
    },
    {
      title: "Absent Days",
      value: monthlyData.absent,
      icon: XCircle,
      color: "text-[#EF4444]",
      bgColor: "bg-[#FEE2E2]",
      change: "1 day",
      trend: "down",
      description: "Total Absence"
    },
    {
      title: "Late Arrivals",
      value: monthlyData.late,
      icon: Clock,
      color: "text-[#F59E0B]",
      bgColor: "bg-[#FEF3C7]",
      change: "3 instances",
      trend: "stable",
      description: "Late Marks"
    },
  ];

  // Handle month change
  const handlePreviousMonth = () => {
    setSelectedMonth((prev) => {
      if (prev === 0) {
        setSelectedYear((prev) => prev - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const handleNextMonth = () => {
    setSelectedMonth((prev) => {
      if (prev === 11) {
        setSelectedYear((prev) => prev + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-[#10B981] text-white";
      case "absent":
        return "bg-[#EF4444] text-white";
      case "late":
        return "bg-[#F59E0B] text-white";
      case "leave":
        return "bg-[#8B5CF6] text-white";
      case "weekend":
        return "bg-[#6B7280] text-white";
      default:
        return "bg-[#E5E7EB] text-[#1F2937]";
    }
  };

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return <CheckCircle className="h-4 w-4" />;
      case "absent":
        return <XCircle className="h-4 w-4" />;
      case "late":
        return <Clock className="h-4 w-4" />;
      case "leave":
        return <CalendarClock className="h-4 w-4" />;
      default:
        return null;
    }
  };

  // Pagination calculations using useMemo
  const { totalPages, currentPageData, startIndex, endIndex } = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const totalPages = Math.ceil(dailyAttendance.length / itemsPerPage);
    const currentPageData = dailyAttendance.slice(startIndex, endIndex);
    
    return {
      totalPages,
      currentPageData,
      startIndex,
      endIndex: Math.min(endIndex, dailyAttendance.length)
    };
  }, [currentPage, itemsPerPage, dailyAttendance]);

  // Pagination handlers
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Reset to first page when items per page changes
  useEffect(() => {
    setCurrentPage(1);
  }, [itemsPerPage]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <UserCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#1F2937]">Self Attendance</h1>
              <p className="text-[#6B7280]">
                Track your teaching attendance and working hours
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm">
            <span className="text-[#6B7280] flex items-center gap-1">
              <User className="h-3 w-3" />
              Dr. Michael Johnson
            </span>
            <span className="h-1 w-1 rounded-full bg-[#6B7280]"></span>
            <span className="text-[#6B7280] flex items-center gap-1">
              <School className="h-3 w-3" />
              Mathematics Department
            </span>
            <span className="h-1 w-1 rounded-full bg-[#6B7280]"></span>
            <span className="text-[#10B981] flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-[#10B981]"></div>
              Active Teacher
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          
          <button className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-medium text-[#1F2937] hover:bg-[#F9FAFB]">
            <Download className="h-4 w-4" />
            Export Report
          </button>
          <Link
            href="/teacher-dashboard-school-1234/attendance/analytics"
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:from-blue-600 hover:to-blue-700"
          >
            <BarChart3 className="h-4 w-4" />
            View Analytics
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="rounded-xl bg-white p-5 border border-[#E5E7EB] shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    stat.trend === "up"
                      ? "bg-[#D1FAE5] text-[#065F46]"
                      : stat.trend === "down"
                      ? "bg-[#FEE2E2] text-[#991B1B]"
                      : "bg-[#E5E7EB] text-[#4B5563]"
                  }`}
                >
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold text-[#1F2937]">
                {stat.value}
              </div>
              <div className="text-sm text-[#6B7280]">{stat.title}</div>
              {stat.description && (
                <div className="text-xs text-[#9CA3AF] mt-1">{stat.description}</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Calendar & Daily View */}
        <div className="lg:col-span-2 space-y-6">
          {/* Month Selector */}
          <div className="rounded-2xl bg-white p-6 border border-[#E5E7EB] shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-4">
                <h2 className="text-lg font-semibold text-[#1F2937]">
                  Calendar
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePreviousMonth}
                    className="rounded-lg p-1.5 hover:bg-[#F9FAFB] border border-[#E5E7EB]"
                  >
                    <ChevronLeft className="h-5 w-5 text-[#6B7280]" />
                  </button>
                  <div className="flex items-center gap-2">
                    <select
                      value={selectedMonth}
                      onChange={(e) => setSelectedMonth(Number(e.target.value))}
                      className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-sm font-medium text-[#1F2937]"
                    >
                      {months.map((month, index) => (
                        <option key={index} value={index}>
                          {month}
                        </option>
                      ))}
                    </select>
                    <select
                      value={selectedYear}
                      onChange={(e) => setSelectedYear(Number(e.target.value))}
                      className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-sm font-medium text-[#1F2937]"
                    >
                      {years.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={handleNextMonth}
                    className="rounded-lg p-1.5 hover:bg-[#F9FAFB] border border-[#E5E7EB]"
                  >
                    <ChevronRight className="h-5 w-5 text-[#6B7280]" />
                  </button>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setViewType("monthly")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    viewType === "monthly"
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-sm"
                      : "bg-white text-[#4B5563] border border-[#D1D5DB] hover:bg-[#F9FAFB] hover:border-[#9CA3AF]"
                  }`}
                >
                  Find
                </button>
              </div>
            </div>

            {/* Daily Attendance Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E5E7EB]">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#6B7280]">
                      Date
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#6B7280]">
                      Day
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#6B7280]">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F9FAFB]">
                  {currentPageData.map((day, index) => (
                    <tr key={index} className="hover:bg-[#F9FAFB] transition-colors">
                      <td className="py-3 px-4">
                        <div className="text-sm font-medium text-[#1F2937]">
                          {new Date(day.date).getDate()}{" "}
                          {months[new Date(day.date).getMonth()].slice(0, 3)}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm text-[#6B7280]">{day.day}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(
                            day.status
                          )}`}
                        >
                          {getStatusIcon(day.status)}
                          {day.status.charAt(0).toUpperCase() +
                            day.status.slice(1)}
                        </div>
                      </td>
                     
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-6 px-2 gap-4">
              <div className="text-sm text-[#6B7280]">
                Showing {startIndex + 1} to {endIndex} of{" "}
                {dailyAttendance.length} entries
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                  className={`flex items-center justify-center h-8 w-8 rounded-lg border ${
                    currentPage === 1
                      ? "border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed"
                      : "border-[#D1D5DB] text-[#4B5563] hover:bg-[#F9FAFB] hover:border-[#9CA3AF]"
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                
                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`h-8 w-8 rounded-lg text-sm font-medium ${
                      currentPage === page
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white border border-[#2563EB]"
                        : "border border-[#D1D5DB] text-[#4B5563] hover:bg-[#F9FAFB] hover:border-[#9CA3AF]"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className={`flex items-center justify-center h-8 w-8 rounded-lg border ${
                    currentPage === totalPages
                      ? "border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed"
                      : "border-[#D1D5DB] text-[#4B5563] hover:bg-[#F9FAFB] hover:border-[#9CA3AF]"
                  }`}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                
                {/* Items per page selector */}
                <div className="ml-4 flex items-center gap-2">
                  <span className="text-sm text-[#6B7280]">Show:</span>
                  <select
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(Number(e.target.value));
                    }}
                    className="rounded-lg border border-[#E5E7EB] bg-white px-2 py-1 text-sm font-medium text-[#1F2937]"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                    <option value={20}>20</option>
                    <option value={30}>30</option>
                  </select>
                  <span className="text-sm text-[#6B7280]">per page</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Analytics & Details */}
        <div className="space-y-6">
          {/* Overall Attendance */}
          <div className="rounded-2xl bg-white p-6 border border-[#E5E7EB] shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <PieChart  className="h-5 w-5 text-[#10B981]" />
              <h2 className="text-lg font-semibold text-[#1F2937]">
                Overall Teaching Attendance
              </h2>
            </div>

            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center">
                <div className="relative">
                  <div className="h-40 w-40">
                    <svg className="h-full w-full" viewBox="0 0 36 36">
                      {/* Background */}
                      <path
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="3"
                      />
                      {/* Present */}
                      <path
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="3"
                        strokeDasharray="96, 100"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-[#1F2937]">
                          96%
                        </div>
                        <div className="text-sm text-[#6B7280]">
                          Teaching Rate
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#10B981]"></div>
                  <span className="text-sm text-[#6B7280]">Teaching Days</span>
                </div>
                <span className="text-sm font-semibold text-[#1F2937]">
                  46 days
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#EF4444]"></div>
                  <span className="text-sm text-[#6B7280]">No Teaching Days</span>
                </div>
                <span className="text-sm font-semibold text-[#1F2937]">
                  1 day
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#F59E0B]"></div>
                  <span className="text-sm text-[#6B7280]">Late Arrivals</span>
                </div>
                <span className="text-sm font-semibold text-[#1F2937]">
                  3 days
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#8B5CF6]"></div>
                  <span className="text-sm text-[#6B7280]">Approved Leave</span>
                </div>
                <span className="text-sm font-semibold text-[#1F2937]">
                  2 days
                </span>
              </div>
            </div>
          </div>

          {/* Class-wise Performance */}
          

          {/* Attendance Policy */}
          <div className="rounded-2xl bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE] p-6 border border-[#BAE6FD]">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-5 w-5 text-[#2563EB]" />
              <h2 className="text-lg font-semibold text-[#1F2937]">
                Teacher Attendance Policy
              </h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <div className="h-2 w-2 rounded-full bg-[#2563EB] mt-1.5"></div>
                <p className="text-sm text-[#6B7280]">
                  <span className="font-semibold text-[#1F2937]">
                    90% minimum
                  </span>{" "}
                  required for full salary
                </p>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-2 w-2 rounded-full bg-[#2563EB] mt-1.5"></div>
                <p className="text-sm text-[#6B7280]">
                  <span className="font-semibold text-[#1F2937]">
                    Leave applications
                  </span>{" "}
                  must be submitted 48 hours in advance
                </p>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-2 w-2 rounded-full bg-[#2563EB] mt-1.5"></div>
                <p className="text-sm text-[#6B7280]">
                  <span className="font-semibold text-[#1F2937]">
                    Medical leave
                  </span>{" "}
                  requires doctor's certificate
                </p>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-2 w-2 rounded-full bg-[#2563EB] mt-1.5"></div>
                <p className="text-sm text-[#6B7280]">
                  <span className="font-semibold text-[#1F2937]">
                    Late arrivals
                  </span>{" "}
                  after 30 minutes marked as half-day
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[#BAE6FD]">
              <div className="text-center">
                <div className="text-sm font-semibold text-[#1F2937]">
                  Current Compliance Status
                </div>
                <div className="mt-1 text-2xl font-bold text-[#10B981]">
                  Excellent
                </div>
                <div className="text-xs text-[#6B7280]">
                  6% above minimum requirement
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Department Comparison */}
        <div className="rounded-2xl bg-white p-6 border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Users className="h-5 w-5 text-[#0D9488]" />
            <h3 className="text-lg font-semibold text-[#1F2937]">
              Department Comparison
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-[#6B7280]">Your Attendance</span>
                <span className="text-sm font-bold text-[#1F2937]">96%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#F3F4F6]">
                <div className="h-full w-[96%] rounded-full bg-[#10B981]"></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-[#6B7280]">Department Average</span>
                <span className="text-sm font-bold text-[#1F2937]">92%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#F3F4F6]">
                <div className="h-full w-[92%] rounded-full bg-[#3B82F6]"></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-[#6B7280]">Top Performer</span>
                <span className="text-sm font-bold text-[#1F2937]">98%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#F3F4F6]">
                <div className="h-full w-[98%] rounded-full bg-[#8B5CF6]"></div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
            <div className="text-center">
              <div className="text-sm text-[#6B7280]">Your Rank in Department</div>
              <div className="text-2xl font-bold text-[#1F2937]">#2</div>
              <div className="text-xs text-[#10B981]">Top 10% of department</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}