// app/student-dashboard/attendance/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Target,
  Users,
  ChevronLeft,
  ChevronRight,
  CalendarClock,
} from "lucide-react";

interface DayAttendance {
  date: string;
  day: string;
  status: string;
  subjects: string[];
  note?: string;
}

export default function AttendancePage() {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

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

  // Attendance data by month
  const monthlyData = {
    overall: 95,
    present: 42,
    absent: 3,
    late: 2,
    leave: 1,
  };

  // Daily attendance for current month
  const dailyAttendance: DayAttendance[] = [
    {
      date: "2024-12-01",
      day: "Mon",
      status: "present",
      subjects: ["Math", "Science", "English"],
    },
    {
      date: "2024-12-02",
      day: "Tue",
      status: "present",
      subjects: ["Computer", "Physics", "Social"],
    },
    {
      date: "2024-12-03",
      day: "Wed",
      status: "absent",
      subjects: [],
      note: "Medical Leave",
    },
    {
      date: "2024-12-04",
      day: "Thu",
      status: "present",
      subjects: ["Math", "Science", "English"],
    },
    {
      date: "2024-12-05",
      day: "Fri",
      status: "late",
      subjects: ["Computer", "Physics"],
      note: "Late by 15 mins",
    },
    {
      date: "2024-12-06",
      day: "Sat",
      status: "present",
      subjects: ["Social", "Math"],
    },
    { date: "2024-12-07", day: "Sun", status: "weekend", subjects: [] },
    {
      date: "2024-12-08",
      day: "Mon",
      status: "present",
      subjects: ["Math", "Science", "English"],
    },
    {
      date: "2024-12-09",
      day: "Tue",
      status: "present",
      subjects: ["Computer", "Physics", "Social"],
    },
    {
      date: "2024-12-10",
      day: "Wed",
      status: "present",
      subjects: ["Math", "Science", "English"],
    },
    {
      date: "2024-12-11",
      day: "Thu",
      status: "present",
      subjects: ["Computer", "Physics", "Social"],
    },
    {
      date: "2024-12-12",
      day: "Fri",
      status: "leave",
      subjects: [],
      note: "Family Function",
    },
    {
      date: "2024-12-13",
      day: "Sat",
      status: "present",
      subjects: ["Social", "Math"],
    },
    { date: "2024-12-14", day: "Sun", status: "weekend", subjects: [] },
    {
      date: "2024-12-15",
      day: "Mon",
      status: "present",
      subjects: ["Math", "Science", "English"],
    },
    {
      date: "2024-12-16",
      day: "Tue",
      status: "present",
      subjects: ["Computer", "Physics", "Social"],
    },
    {
      date: "2024-12-17",
      day: "Wed",
      status: "absent",
      subjects: [],
      note: "Medical Leave",
    },
    {
      date: "2024-12-18",
      day: "Thu",
      status: "present",
      subjects: ["Math", "Science", "English"],
    },
    {
      date: "2024-12-19",
      day: "Fri",
      status: "late",
      subjects: ["Computer", "Physics"],
      note: "Late by 10 mins",
    },
    {
      date: "2024-12-20",
      day: "Sat",
      status: "present",
      subjects: ["Social", "Math"],
    },
  ];

  // Stats cards
  const statsCards = [
    {
      title: "Overall Attendance",
      value: `${monthlyData.overall}%`,
      icon: Target,
      color: "text-[#10B981]",
      bgColor: "bg-[#D1FAE5]",
      change: "+2%",
      trend: "up",
    },
    {
      title: "Present Days",
      value: monthlyData.present,
      icon: CheckCircle,
      color: "text-[#2563EB]",
      bgColor: "bg-[#DBEAFE]",
      change: "42 out of 48",
      trend: "stable",
    },
    {
      title: "Absent Days",
      value: monthlyData.absent,
      icon: XCircle,
      color: "text-[#EF4444]",
      bgColor: "bg-[#FEE2E2]",
      change: "3 days",
      trend: "down",
    },
    {
      title: "Late Arrivals",
      value: monthlyData.late,
      icon: Clock,
      color: "text-[#F59E0B]",
      bgColor: "bg-[#FEF3C7]",
      change: "2 instances",
      trend: "stable",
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
        return <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4" />;
      case "absent":
        return <XCircle className="h-3 w-3 sm:h-4 sm:w-4" />;
      case "late":
        return <Clock className="h-3 w-3 sm:h-4 sm:w-4" />;
      case "leave":
        return <CalendarClock className="h-3 w-3 sm:h-4 sm:w-4" />;
      default:
        return null;
    }
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getDate()} ${months[date.getMonth()].slice(0, 3)}`;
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
            <div className="h-10 w-10 rounded-lg bg-[#2563EB] flex items-center justify-center">
              <Calendar className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#1F2937]">Attendance</h1>
              <p className="text-[#6B7280]">
                Track your attendance records and analytics
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm">
            <span className="text-[#6B7280]">
              Roll #24 • Class 10 • Section A
            </span>
            <span className="h-1 w-1 rounded-full bg-[#6B7280]"></span>
            <span className="text-[#10B981] flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-[#10B981]"></div>
              Active Student
            </span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="rounded-xl bg-white p-5 border border-[#E5E7EB]"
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
            </div>
          );
        })}
      </div>

      {/* Attendance Calendar - Full Width */}
      <div className="w-full space-y-6">
        {/* Calendar Section */}
        <div className="rounded-2xl bg-white p-4 sm:p-6 border border-[#E5E7EB]">
          {/* Responsive Month/Year Navigation */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 gap-4">
            <div className="w-full">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-[#1F2937]">
                  Attendance Calendar
                </h2>
              </div>
              
              {/* Month/Year Selector - Fully Responsive */}
              <div className="w-full">
                <div className="flex items-center justify-center gap-2 w-full">
                  {/* Previous Button */}
                  <button
                    onClick={handlePreviousMonth}
                    className="flex-shrink-0 h-10 w-10 rounded-lg hover:bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-center"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="h-5 w-5 text-[#6B7280]" />
                  </button>
                  
                  {/* Month and Year Selectors */}
                  <div className="flex-1 flex flex-col sm:flex-row items-center gap-2 min-w-0">
                    <select
                      value={selectedMonth}
                      onChange={(e) => setSelectedMonth(Number(e.target.value))}
                      className="w-full sm:w-auto flex-1 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm font-medium text-[#1F2937]"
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
                      className="w-full sm:w-auto flex-1 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm font-medium text-[#1F2937]"
                    >
                      {years.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  {/* Next Button */}
                  <button
                    onClick={handleNextMonth}
                    className="flex-shrink-0 h-10 w-10 rounded-lg hover:bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-center"
                    aria-label="Next month"
                  >
                    <ChevronRight className="h-5 w-5 text-[#6B7280]" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Responsive Daily Attendance Table */}
          <div className="overflow-x-auto">
            <div className="min-w-full">
              {/* Desktop Table */}
              <table className="w-full hidden sm:table">
                <thead>
                  <tr className="border-b border-[#E5E7EB]">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#6B7280] w-1/3">
                      Date
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#6B7280] w-1/3">
                      Day
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#6B7280] w-1/3">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F9FAFB]">
                  {currentPageData.map((day, index) => (
                    <tr key={index} className="hover:bg-[#F9FAFB]">
                      <td className="py-4 px-4">
                        <div className="text-sm font-medium text-[#1F2937]">
                          {formatDate(day.date)}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-sm text-[#6B7280]">{day.day}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${getStatusColor(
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

              {/* Mobile Cards */}
              <div className="sm:hidden space-y-3">
                {currentPageData.map((day, index) => (
                  <div
                    key={index}
                    className="bg-white border border-[#E5E7EB] rounded-lg p-4 hover:bg-[#F9FAFB]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-sm font-medium text-[#1F2937]">
                            {formatDate(day.date)}
                          </div>
                          <div className="text-xs text-[#6B7280]">
                            {day.day}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${getStatusColor(
                          day.status
                        )}`}
                      >
                        {getStatusIcon(day.status)}
                        {day.status.charAt(0).toUpperCase() +
                          day.status.slice(1)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pagination Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between mt-6 pt-6 border-t border-[#E5E7EB] gap-4">
            <div className="text-sm text-[#6B7280]">
              Showing {startIndex + 1} to {endIndex} of{" "}
              {dailyAttendance.length} entries
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              {/* Items per page selector */}
              <div className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-auto order-2 sm:order-1">
                <span className="text-sm text-[#6B7280]">Show:</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                  }}
                  className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm font-medium text-[#1F2937] flex-1 sm:w-20"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={15}>15</option>
                  <option value={20}>20</option>
                  <option value={30}>30</option>
                </select>
                <span className="text-sm text-[#6B7280] hidden sm:inline">
                  per page
                </span>
              </div>
              
              {/* Page Navigation */}
              <div className="flex items-center justify-center gap-1 w-full sm:w-auto order-1 sm:order-2">
                <button
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                  className={`flex items-center justify-center h-9 w-9 rounded-lg border ${
                    currentPage === 1
                      ? "border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed"
                      : "border-[#D1D5DB] text-[#4B5563] hover:bg-[#F9FAFB] hover:border-[#9CA3AF]"
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                
                {/* Page Numbers */}
                <div className="flex items-center gap-1 overflow-x-auto max-w-[200px] sm:max-w-none">
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`h-9 w-9 flex-shrink-0 rounded-lg text-sm font-medium ${
                          currentPage === page
                            ? "bg-[#2563EB] text-white border border-[#2563EB]"
                            : "border border-[#D1D5DB] text-[#4B5563] hover:bg-[#F9FAFB] hover:border-[#9CA3AF]"
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                </div>
                
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className={`flex items-center justify-center h-9 w-9 rounded-lg border ${
                    currentPage === totalPages
                      ? "border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed"
                      : "border-[#D1D5DB] text-[#4B5563] hover:bg-[#F9FAFB] hover:border-[#9CA3AF]"
                  }`}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
            <div className="text-sm font-medium text-[#6B7280] mb-3">Legend</div>
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-1.5 px-2 py-1 bg-[#F9FAFB] rounded">
                <div className="h-2.5 w-2.5 rounded-full bg-[#10B981]"></div>
                <span className="text-xs text-[#6B7280]">Present</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-[#F9FAFB] rounded">
                <div className="h-2.5 w-2.5 rounded-full bg-[#EF4444]"></div>
                <span className="text-xs text-[#6B7280]">Absent</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-[#F9FAFB] rounded">
                <div className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]"></div>
                <span className="text-xs text-[#6B7280]">Late</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-[#F9FAFB] rounded">
                <div className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]"></div>
                <span className="text-xs text-[#6B7280]">Leave</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-[#F9FAFB] rounded">
                <div className="h-2.5 w-2.5 rounded-full bg-[#6B7280]"></div>
                <span className="text-xs text-[#6B7280]">Weekend</span>
              </div>
            </div>
          </div>
        </div>

        {/* Class Comparison Section - Full Width */}
        <div className="rounded-2xl bg-white p-4 sm:p-6 border border-[#E5E7EB]">
          <div className="flex items-center gap-3 mb-6">
            <Users className="h-5 w-5 text-[#0D9488]" />
            <h3 className="text-lg font-semibold text-[#1F2937]">
              Class Comparison
            </h3>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6B7280]">Your Attendance</span>
                <span className="text-sm font-bold text-[#1F2937]">95%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-[#F3F4F6]">
                <div className="h-full w-[95%] rounded-full bg-[#10B981]"></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6B7280]">Class Average</span>
                <span className="text-sm font-bold text-[#1F2937]">88%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-[#F3F4F6]">
                <div className="h-full w-[88%] rounded-full bg-[#3B82F6]"></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6B7280]">Topper</span>
                <span className="text-sm font-bold text-[#1F2937]">98%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-[#F3F4F6]">
                <div className="h-full w-[98%] rounded-full bg-[#8B5CF6]"></div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
            <div className="text-center">
              <div className="text-sm text-[#6B7280]">Your Rank in Class</div>
              <div className="text-2xl font-bold text-[#1F2937] mt-1">#4</div>
              <div className="text-xs text-[#10B981] mt-1">Top 10% of the class</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}