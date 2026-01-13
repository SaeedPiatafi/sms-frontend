// app/teacher-analytics/page.tsx
'use client';

import { useState, useMemo } from 'react';
import {
  Calendar,
  Clock,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  Home,
  CalendarDays,
  BarChart3,
  PieChart as PieChartIcon,
  Users,
  Target,
  Award,
  Coffee,
  BookOpen,
  GraduationCap,
  Download,
  Filter,
  ChevronRight,
  MoreVertical,
  Eye,
  CalendarCheck,
  CalendarX,
  CalendarClock,
  AlertCircle
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  RadialBarChart,
  RadialBar,
  Legend
} from 'recharts';

// Types
interface TeachingDay {
  id: number;
  date: string;
  day: string;
  status: 'present' | 'late' | 'absent' | 'leave';
  teachingHours: number;
  subjects: string[];
  studentAttendance: number;
  notes?: string;
}

interface LeaveDay {
  id: number;
  date: string;
  type: 'casual' | 'medical' | 'emergency' | 'personal';
  reason: string;
  duration: string;
  approvedBy: string;
}

interface AnalyticsData {
  presentDays: TeachingDay[];
  leaveDays: LeaveDay[];
  monthlyStats: MonthlyStat[];
  attendanceRate: number;
  punctualityRate: number;
  totalTeachingDays: number;
  totalLeaveDays: number;
  averageDailyHours: number;
  currentStreak: number;
}

interface MonthlyStat {
  month: string;
  present: number;
  leave: number;
  late: number;
  absent: number;
}

export default function TeacherAttendanceAnalyticsPage() {
  const [selectedMonth, setSelectedMonth] = useState('current');
  const [isLoading, setIsLoading] = useState(false);

  // Generate fake data
  const analyticsData = useMemo(() => generateAnalyticsData(), []);

  // Calculate present days stats
  const presentDaysStats = useMemo(() => {
    const presentDays = analyticsData.presentDays.filter(day => day.status === 'present' || day.status === 'late');
    const totalHours = presentDays.reduce((acc, day) => acc + day.teachingHours, 0);
    const avgStudentAttendance = presentDays.length > 0 
      ? presentDays.reduce((acc, day) => acc + day.studentAttendance, 0) / presentDays.length
      : 0;
    
    return {
      count: presentDays.length,
      totalHours,
      averageHours: presentDays.length > 0 ? totalHours / presentDays.length : 0,
      avgStudentAttendance: Math.round(avgStudentAttendance),
      subjects: Array.from(new Set(presentDays.flatMap(day => day.subjects))).slice(0, 5)
    };
  }, [analyticsData]);

  // Calculate leave days stats
  const leaveDaysStats = useMemo(() => {
    const leaveDays = analyticsData.leaveDays;
    const byType = leaveDays.reduce((acc, day) => {
      acc[day.type] = (acc[day.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      count: leaveDays.length,
      byType,
      mostCommonReason: leaveDays.length > 0 
        ? leaveDays.reduce((acc, day) => {
            acc[day.reason] = (acc[day.reason] || 0) + 1;
            return acc;
          }, {} as Record<string, number>)
        : {},
      averageDuration: leaveDays.length > 0 
        ? leaveDays.reduce((acc, day) => acc + parseInt(day.duration), 0) / leaveDays.length
        : 0
    };
  }, [analyticsData]);

  // Analytics day data
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const todayData = useMemo(() => {
    return {
      date: todayStr,
      day: today.toLocaleDateString('en-US', { weekday: 'long' }),
      teachingHours: 6,
      scheduledClasses: 4,
      completedClasses: 3,
      upcomingClasses: 1,
      studentEngagement: 92,
      attendanceRate: 95
    };
  }, []);

  // Chart colors
  const CHART_COLORS = {
    present: '#10b981',
    late: '#f59e0b',
    absent: '#ef4444',
    leave: '#8b5cf6',
    casual: '#3b82f6',
    medical: '#ef4444',
    emergency: '#f59e0b',
    personal: '#8b5cf6'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">📊 Teacher Attendance Analytics</h1>
              <p className="text-gray-600 mt-2">Track your teaching days, leaves, and daily performance</p>
            </div>
            <div className="flex items-center space-x-3 mt-4 md:mt-0">
              <div className="flex items-center bg-white border border-gray-300 rounded-lg px-3 py-2">
                <Calendar className="w-4 h-4 text-gray-500 mr-2" />
                <select 
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="bg-transparent focus:outline-none"
                >
                  <option value="current">Current Month</option>
                  <option value="last">Last Month</option>
                  <option value="quarter">This Quarter</option>
                  <option value="year">This Year</option>
                </select>
              </div>
              <button className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </button>
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Section 1: Present Days Analytics */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg mr-4">
                <CalendarCheck className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Present Days Analytics</h2>
                <p className="text-gray-600">Analysis of your teaching days and classroom presence</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              {analyticsData.presentDays.length} teaching days analyzed
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Stats Cards */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Present Days</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">{presentDaysStats.count}</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-2" />
                    <span className="text-sm text-green-600">+2 days from last month</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Teaching Hours</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">{presentDaysStats.totalHours}h</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-600">
                    Average: {presentDaysStats.averageHours.toFixed(1)}h per day
                  </p>
                </div>
              </div>
            </div>

            {/* Student Attendance Chart */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">Student Attendance Rate</h3>
                <Users className="w-5 h-5 text-gray-400" />
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart 
                    innerRadius="20%" 
                    outerRadius="100%" 
                    data={[
                      { name: 'Attendance', value: presentDaysStats.avgStudentAttendance, fill: '#3b82f6' }
                    ]}
                    startAngle={180}
                    endAngle={-180}
                  >
                    <RadialBar 
                      background={{ fill: '#f3f4f6' }}
                      dataKey="value" 
                      cornerRadius={10}
                    />
                    <text 
                      x="50%" 
                      y="50%" 
                      textAnchor="middle" 
                      dominantBaseline="middle"
                      className="text-2xl font-bold fill-gray-900"
                    >
                      {presentDaysStats.avgStudentAttendance}%
                    </text>
                    <text 
                      x="50%" 
                      y="60%" 
                      textAnchor="middle" 
                      dominantBaseline="middle"
                      className="text-sm fill-gray-500"
                    >
                      Average
                    </text>
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center text-sm text-gray-600 mt-2">
                Average student attendance in your classes
              </div>
            </div>

            {/* Subjects Taught */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">Subjects Taught</h3>
                <BookOpen className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {presentDaysStats.subjects.map((subject, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full mr-3 ${
                        index === 0 ? 'bg-blue-500' :
                        index === 1 ? 'bg-green-500' :
                        index === 2 ? 'bg-purple-500' :
                        'bg-yellow-500'
                      }`} />
                      <span className="text-gray-700">{subject}</span>
                    </div>
                    <span className="text-gray-900 font-medium">
                      {Math.floor(Math.random() * 10) + 5} classes
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Total subjects covered</span>
                  <span className="font-medium">{presentDaysStats.subjects.length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Present Days Trend Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Monthly Teaching Days Trend</h3>
              <div className="text-sm text-gray-500">Last 6 months</div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticsData.monthlyStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <RechartsTooltip />
                  <Area type="monotone" dataKey="present" fill="url(#colorPresent)" stroke="#10b981" strokeWidth={2} />
                  <Line type="monotone" dataKey="present" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Section 2: Leave Days Analytics */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg mr-4">
                <CalendarX className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Leave Days Analytics</h2>
                <p className="text-gray-600">Analysis of your leave patterns and types</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              {analyticsData.leaveDays.length} leave days recorded
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Leave Statistics */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">Leave Distribution</h3>
                <PieChartIcon className="w-5 h-5 text-gray-400" />
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Casual', value: 3, color: CHART_COLORS.casual },
                        { name: 'Medical', value: 2, color: CHART_COLORS.medical },
                        { name: 'Emergency', value: 1, color: CHART_COLORS.emergency },
                        { name: 'Personal', value: 1, color: CHART_COLORS.personal },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {[
                        { color: CHART_COLORS.casual },
                        { color: CHART_COLORS.medical },
                        { color: CHART_COLORS.emergency },
                        { color: CHART_COLORS.personal },
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Leave Details */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Total Leave Days</span>
                  <span className="text-xl font-bold text-gray-900">{leaveDaysStats.count}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Average Duration</span>
                  <span className="text-lg font-medium text-gray-900">{leaveDaysStats.averageDuration.toFixed(1)} days</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700">Most Common</span>
                  <span className="text-lg font-medium text-gray-900">Casual Leave</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Leave Balance</span>
                  <span className="text-lg font-medium text-green-600">12 days</span>
                </div>
              </div>
            </div>

            {/* Recent Leaves */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">Recent Leaves</h3>
                <CalendarDays className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-3">
                {analyticsData.leaveDays.slice(0, 3).map((leave) => (
                  <div key={leave.id} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-gray-900 capitalize">{leave.type}</span>
                      <span className="text-sm text-gray-500">{leave.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{leave.reason}</p>
                    <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                      <span>{leave.duration}</span>
                      <span>Approved by: {leave.approvedBy}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leave Trend Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Monthly Leave Trend</h3>
              <div className="text-sm text-gray-500">Last 6 months</div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsData.monthlyStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <RechartsTooltip />
                  <Bar dataKey="leave" fill="#8b5cf6" name="Leave Days" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="absent" fill="#ef4444" name="Absent Days" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Section 3: Analytics Day */}
        

        {/* Summary Footer */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{analyticsData.attendanceRate}%</div>
              <div className="text-gray-600">Overall Attendance Rate</div>
              <div className="text-sm text-gray-500 mt-1">Target: 95%</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{analyticsData.totalTeachingDays}</div>
              <div className="text-gray-600">Total Teaching Days</div>
              <div className="text-sm text-gray-500 mt-1">This academic year</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{analyticsData.currentStreak}</div>
              <div className="text-gray-600">Current Streak</div>
              <div className="text-sm text-gray-500 mt-1">Days without absence</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Fake data generator
function generateAnalyticsData(): AnalyticsData {
  // Generate present days data
  const presentDays: TeachingDay[] = Array.from({ length: 20 }, (_, i) => {
    const date = new Date(Date.now() - (19 - i) * 24 * 60 * 60 * 1000);
    const day = date.toLocaleDateString('en-US', { weekday: 'short' });
    const dateStr = date.toISOString().split('T')[0];
    
    // Random status (mostly present, some late)
    const rand = Math.random();
    const status: 'present' | 'late' = rand < 0.8 ? 'present' : 'late';
    
    return {
      id: i + 1,
      date: dateStr,
      day,
      status,
      teachingHours: Math.floor(Math.random() * 4) + 4, // 4-8 hours
      subjects: ['Mathematics', 'Physics', 'Computer Science'].slice(0, Math.floor(Math.random() * 2) + 1),
      studentAttendance: Math.floor(Math.random() * 15) + 80, // 80-95%
      notes: status === 'late' ? 'Traffic delay' : undefined
    };
  });

  // Generate leave days data
  const leaveDays: LeaveDay[] = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(Date.now() - i * 10 * 24 * 60 * 60 * 1000);
    const types: ('casual' | 'medical' | 'emergency' | 'personal')[] = ['casual', 'medical', 'emergency', 'personal'];
    const reasons = [
      'Family function',
      'Medical appointment',
      'Personal emergency',
      'Health issues',
      'Wedding ceremony'
    ];
    const approvers = ['Principal', 'HOD', 'Admin', 'Coordinator'];
    
    return {
      id: i + 1,
      date: date.toISOString().split('T')[0],
      type: types[Math.floor(Math.random() * types.length)],
      reason: reasons[Math.floor(Math.random() * reasons.length)],
      duration: `${Math.floor(Math.random() * 3) + 1} day${Math.floor(Math.random() * 3) + 1 > 1 ? 's' : ''}`,
      approvedBy: approvers[Math.floor(Math.random() * approvers.length)]
    };
  });

  // Generate monthly stats
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const monthlyStats: MonthlyStat[] = months.map((month) => ({
    month,
    present: Math.floor(Math.random() * 15) + 15,
    leave: Math.floor(Math.random() * 3) + 1,
    late: Math.floor(Math.random() * 2) + 1,
    absent: Math.floor(Math.random() * 2)
  }));

  return {
    presentDays,
    leaveDays,
    monthlyStats,
    attendanceRate: 94.5,
    punctualityRate: 92.3,
    totalTeachingDays: presentDays.length,
    totalLeaveDays: leaveDays.length,
    averageDailyHours: 6.2,
    currentStreak: 12
  };
}