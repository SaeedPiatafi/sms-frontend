// app/teacher-dashboard-school-1234/performance/self/page.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Users,
  Calendar,
  Award,
  Target,
  Clock,
  Star,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  Filter,
  CalendarDays,
  BookOpen,
  CheckCircle,
  XCircle,
  AlertCircle,
  Trophy,
  Percent,
  Hash,
  MessageSquare,
  UserCheck,
  GraduationCap,
  Bell,
  FileText,
  Shield,
  Heart
} from 'lucide-react';

interface TeacherPerformance {
  attendance: {
    percentage: number;
    present: number;
    total: number;
    trend: number;
  };
  classes: {
    total: number;
    active: number;
    students: number;
    subjects: string[];
  };
  academic: {
    classAverageScores: {
      className: string;
      subject: string;
      averageScore: number;
      improvement: number;
    }[];
    assignmentCompletion: number;
    testCompletion: number;
    averageGrade: string;
  };
  studentEngagement: {
    participationRate: number;
    assignmentSubmission: number;
    feedbackResponse: number;
    studentSatisfaction: number;
  };
  professional: {
    punctuality: number;
    meetingAttendance: number;
    trainingCompleted: number;
    contributions: number;
  };
  milestones: {
    title: string;
    description: string;
    date: string;
    type: 'achievement' | 'improvement' | 'recognition';
  }[];
  areasOfImprovement: {
    area: string;
    current: number;
    target: number;
    suggestions: string[];
  }[];
  recentActivity: {
    type: 'assignment' | 'test' | 'feedback' | 'meeting';
    title: string;
    description: string;
    date: string;
    status: 'completed' | 'pending' | 'overdue';
  }[];
}

export default function TeacherSelfPerformancePage() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [isLoading, setIsLoading] = useState(false);
  const [performance, setPerformance] = useState<TeacherPerformance>({
    attendance: {
      percentage: 95.7,
      present: 67,
      total: 70,
      trend: 2.3
    },
    classes: {
      total: 4,
      active: 4,
      students: 121,
      subjects: ['Mathematics', 'Advanced Mathematics', 'Statistics']
    },
    academic: {
      classAverageScores: [
        { className: 'Grade 12-A', subject: 'Mathematics', averageScore: 82.5, improvement: 5.2 },
        { className: 'Grade 11-B', subject: 'Mathematics', averageScore: 78.3, improvement: 3.8 },
        { className: 'Grade 10-A', subject: 'Mathematics', averageScore: 85.1, improvement: 7.1 },
        { className: 'Grade 12-A', subject: 'Statistics', averageScore: 79.8, improvement: 4.5 }
      ],
      assignmentCompletion: 88,
      testCompletion: 92,
      averageGrade: 'A-'
    },
    studentEngagement: {
      participationRate: 85,
      assignmentSubmission: 91,
      feedbackResponse: 76,
      studentSatisfaction: 89
    },
    professional: {
      punctuality: 98,
      meetingAttendance: 100,
      trainingCompleted: 3,
      contributions: 12
    },
    milestones: [
      { title: 'Highest Class Average', description: 'Grade 10-A achieved 85.1% average', date: '2024-12-10', type: 'achievement' },
      { title: 'Perfect Attendance', description: '30 consecutive working days', date: '2024-12-05', type: 'achievement' },
      { title: 'Student Satisfaction Improved', description: 'Increased from 82% to 89%', date: '2024-11-28', type: 'improvement' },
      { title: 'Professional Development', description: 'Completed Advanced Teaching Methods course', date: '2024-11-20', type: 'recognition' }
    ],
    areasOfImprovement: [
      { area: 'Feedback Response Time', current: 76, target: 90, suggestions: ['Set dedicated feedback hours', 'Use feedback templates', 'Prioritize assignments'] },
      { area: 'Student Participation', current: 85, target: 95, suggestions: ['Implement interactive activities', 'Use digital polling tools', 'Group discussions'] },
      { area: 'Assignment Diversity', current: 70, target: 85, suggestions: ['Add project-based assignments', 'Include real-world problems', 'Vary assignment types'] }
    ],
    recentActivity: [
      { type: 'test', title: 'Mid-term Mathematics Test', description: 'Graded 28/30 papers', date: '2024-12-11', status: 'completed' },
      { type: 'assignment', title: 'Algebra Assignment Review', description: 'Pending review for 5 students', date: '2024-12-10', status: 'pending' },
      { type: 'feedback', title: 'Parent-Teacher Meeting', description: 'Scheduled for next week', date: '2024-12-15', status: 'pending' },
      { type: 'meeting', title: 'Department Meeting', description: 'Discussed curriculum updates', date: '2024-12-08', status: 'completed' }
    ]
  });

  const getTrendColor = (trend: number) => {
    if (trend > 0) return 'text-green-600';
    if (trend < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const getTrendIcon = (trend: number) => {
    if (trend > 0) return <TrendingUp className="h-4 w-4" />;
    if (trend < 0) return <TrendingDown className="h-4 w-4" />;
    return null;
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': case 'A+': return 'text-green-600 bg-green-50';
      case 'A-': return 'text-green-500 bg-green-50';
      case 'B+': return 'text-blue-600 bg-blue-50';
      case 'B': return 'text-blue-500 bg-blue-50';
      case 'B-': return 'text-blue-400 bg-blue-50';
      case 'C+': return 'text-yellow-600 bg-yellow-50';
      case 'C': return 'text-yellow-500 bg-yellow-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getMilestoneColor = (type: string) => {
    switch (type) {
      case 'achievement': return 'bg-green-100 text-green-800';
      case 'improvement': return 'bg-blue-100 text-blue-800';
      case 'recognition': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50';
      case 'pending': return 'text-yellow-600 bg-yellow-50';
      case 'overdue': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short'
    });
  };

  const calculateOverallPerformance = () => {
    const scores = [
      performance.attendance.percentage,
      performance.academic.assignmentCompletion,
      performance.academic.testCompletion,
      performance.studentEngagement.participationRate,
      performance.studentEngagement.studentSatisfaction,
      performance.professional.punctuality,
      performance.professional.meetingAttendance
    ];
    return scores.reduce((a, b) => a + b, 0) / scores.length;
  };

  const overallPerformance = calculateOverallPerformance();

  const handleExportReport = async (format: 'pdf' | 'excel') => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    alert(`${format.toUpperCase()} report generated successfully!`);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 md:p-6" suppressHydrationWarning>
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-3xl font-bold text-gray-900">My Performance Dashboard</h1>
            <p className="text-gray-600 mt-1 text-sm md:text-base">Track your teaching performance and achievements</p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                className="pl-3 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
              >
                <option value="week">Last Week</option>
                <option value="month">Last Month</option>
                <option value="quarter">Last Quarter</option>
                <option value="year">Last Year</option>
              </select>
            </div>
            
            <button
              onClick={() => handleExportReport('pdf')}
              disabled={isLoading}
              className="flex items-center gap-2 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 text-sm"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overall Performance Score */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-4 md:p-6 mb-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-sm md:text-base opacity-90">Overall Performance Score</div>
            <div className="flex items-baseline gap-2">
              <div className="text-3xl md:text-5xl font-bold">{overallPerformance.toFixed(1)}%</div>
              <div className={`flex items-center gap-1 ${getTrendColor(2.5)}`}>
                {getTrendIcon(2.5)}
                <span className="text-sm">+2.5% from last month</span>
              </div>
            </div>
            <div className="text-sm md:text-base opacity-90 mt-2">
              Excellent performance! You're in the top 15% of teachers.
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold">4.8</div>
              <div className="text-sm opacity-90">Rating</div>
            </div>
            <div className="h-12 w-px bg-white opacity-30"></div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold">#{2}</div>
              <div className="text-sm opacity-90">Rank in Department</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Attendance */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
            <span className={`flex items-center gap-1 text-sm ${getTrendColor(performance.attendance.trend)}`}>
              {getTrendIcon(performance.attendance.trend)}
              {performance.attendance.trend > 0 ? '+' : ''}{performance.attendance.trend}%
            </span>
          </div>
          <div className="mb-2">
            <div className="text-sm text-gray-600">Attendance</div>
            <div className={`text-2xl font-bold ${getScoreColor(performance.attendance.percentage)}`}>
              {performance.attendance.percentage}%
            </div>
          </div>
          <div className="text-xs text-gray-500">
            {performance.attendance.present}/{performance.attendance.total} days
          </div>
        </div>

        {/* Classes */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <div className="mb-2">
            <div className="text-sm text-gray-600">Classes & Students</div>
            <div className="text-2xl font-bold text-gray-900">{performance.classes.total} Classes</div>
          </div>
          <div className="text-xs text-gray-500">
            {performance.classes.students} total students
          </div>
        </div>

        {/* Academic Performance */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Award className="h-5 w-5 text-purple-600" />
            </div>
            <span className={`px-2 py-0.5 rounded-full text-xs ${getGradeColor(performance.academic.averageGrade)}`}>
              {performance.academic.averageGrade}
            </span>
          </div>
          <div className="mb-2">
            <div className="text-sm text-gray-600">Academic Performance</div>
            <div className="text-2xl font-bold text-gray-900">
              {performance.academic.classAverageScores.reduce((acc, curr) => acc + curr.averageScore, 0) / performance.academic.classAverageScores.length.toFixed(1)}%
            </div>
          </div>
          <div className="text-xs text-gray-500">
            Avg. across all classes
          </div>
        </div>

        {/* Student Engagement */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <GraduationCap className="h-5 w-5 text-yellow-600" />
            </div>
          </div>
          <div className="mb-2">
            <div className="text-sm text-gray-600">Student Engagement</div>
            <div className="text-2xl font-bold text-gray-900">{performance.studentEngagement.studentSatisfaction}%</div>
          </div>
          <div className="text-xs text-gray-500">
            Student satisfaction rate
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Left Column - Academic Performance */}
        <div className="lg:col-span-2">
          {/* Class Performance Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Class Performance Details</h2>
            <div className="space-y-4">
              {performance.academic.classAverageScores.map((classData, index) => (
                <div key={index} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{classData.className}</div>
                      <div className="text-sm text-gray-600">{classData.subject}</div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className={`text-xl font-bold ${getScoreColor(classData.averageScore)}`}>
                          {classData.averageScore}%
                        </div>
                        <div className="text-xs text-gray-500">Average Score</div>
                      </div>
                      
                      <div className={`flex items-center gap-1 ${getTrendColor(classData.improvement)}`}>
                        {getTrendIcon(classData.improvement)}
                        <span className="text-sm">{classData.improvement > 0 ? '+' : ''}{classData.improvement}%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{classData.averageScore}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${classData.averageScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Engagement & Professional Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Student Engagement */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Student Engagement</h2>
              <div className="space-y-4">
                {Object.entries(performance.studentEngagement).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <span>{value}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Metrics */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Professional Metrics</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Punctuality</span>
                    <span>{performance.professional.punctuality}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${performance.professional.punctuality}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Meeting Attendance</span>
                    <span>{performance.professional.meetingAttendance}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-purple-500 h-2 rounded-full"
                      style={{ width: `${performance.professional.meetingAttendance}%` }}
                    />
                  </div>
                </div>
                
                <div className="pt-2 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Training Completed</span>
                    <span className="font-medium">{performance.professional.trainingCompleted} courses</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Contributions</span>
                    <span className="font-medium">{performance.professional.contributions} items</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Milestones & Areas for Improvement */}
        <div className="space-y-6">
          {/* Recent Milestones */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Milestones</h2>
            <div className="space-y-3">
              {performance.milestones.map((milestone, index) => (
                <div key={index} className="p-3 rounded-lg border border-gray-100">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full ${getMilestoneColor(milestone.type)}`}>
                      <Trophy className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">{milestone.title}</div>
                      <div className="text-xs text-gray-600 mt-1">{milestone.description}</div>
                      <div className="text-xs text-gray-500 mt-2">{formatDate(milestone.date)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Areas for Improvement */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Areas for Improvement</h2>
            <div className="space-y-4">
              {performance.areasOfImprovement.map((area, index) => (
                <div key={index} className="p-3 border border-gray-100 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900 text-sm">{area.area}</span>
                    <span className={`text-sm font-medium ${getScoreColor(area.current)}`}>
                      {area.current}%
                    </span>
                  </div>
                  
                  <div className="mb-2">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Current</span>
                      <span>Target: {area.target}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className="bg-blue-500 h-1.5 rounded-full"
                        style={{ width: `${area.current}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="text-xs text-gray-600">
                    <div className="font-medium mb-1">Suggestions:</div>
                    <ul className="list-disc list-inside space-y-1">
                      {area.suggestions.map((suggestion, idx) => (
                        <li key={idx}>{suggestion}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {performance.recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg hover:bg-gray-50">
              <div className={`p-2 rounded-full ${
                activity.type === 'test' ? 'bg-blue-100 text-blue-600' :
                activity.type === 'assignment' ? 'bg-green-100 text-green-600' :
                activity.type === 'feedback' ? 'bg-yellow-100 text-yellow-600' :
                'bg-purple-100 text-purple-600'
              }`}>
                {activity.type === 'test' ? <FileText className="h-4 w-4" /> :
                 activity.type === 'assignment' ? <BookOpen className="h-4 w-4" /> :
                 activity.type === 'feedback' ? <MessageSquare className="h-4 w-4" /> :
                 <Users className="h-4 w-4" />}
              </div>
              
              <div className="flex-1">
                <div className="font-medium text-gray-900 text-sm">{activity.title}</div>
                <div className="text-xs text-gray-600">{activity.description}</div>
              </div>
              
              <div className="flex flex-col items-end gap-2">
                <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(activity.status)}`}>
                  {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                </span>
                <span className="text-xs text-gray-500">{formatDate(activity.date)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Insights */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div className="flex items-center gap-3 mb-2">
              <Star className="h-5 w-5 text-blue-600" />
              <div className="font-medium text-blue-900">Strengths</div>
            </div>
            <ul className="text-sm text-blue-800 space-y-1">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3" />
                Excellent attendance record
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3" />
                High student satisfaction
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3 w-3" />
                Strong class average scores
              </li>
            </ul>
          </div>
          
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
            <div className="flex items-center gap-3 mb-2">
              <Target className="h-5 w-5 text-yellow-600" />
              <div className="font-medium text-yellow-900">Goals for Next Month</div>
            </div>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li className="flex items-center gap-2">
                <Target className="h-3 w-3" />
                Increase feedback response to 85%
              </li>
              <li className="flex items-center gap-2">
                <Target className="h-3 w-3" />
                Complete 2 professional trainings
              </li>
              <li className="flex items-center gap-2">
                <Target className="h-3 w-3" />
                Improve Grade 11-B average to 80%
              </li>
            </ul>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg border border-green-100">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <div className="font-medium text-green-900">Improvement Trend</div>
            </div>
            <div className="text-sm text-green-800">
              <div className="mb-2">Overall performance improving steadily:</div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Last Month:</span>
                  <span className="font-medium">84.5%</span>
                </div>
                <div className="flex justify-between">
                  <span>This Month:</span>
                  <span className="font-medium">87.2%</span>
                </div>
                <div className="flex justify-between">
                  <span>Improvement:</span>
                  <span className="font-medium text-green-600">+2.7%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent"></div>
              <span className="text-gray-700">Generating performance report...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}