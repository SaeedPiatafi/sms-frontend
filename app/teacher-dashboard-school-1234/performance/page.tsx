'use client';

import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Users,
  BookOpen,
  Award,
  Target,
  Clock,
  CheckCircle,
  BarChart3,
  PieChart,
  LineChart,
  Calendar,
  Download,
  Filter,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  RefreshCw,
  MoreVertical,
  Info,
  Star,
  Trophy,
  Activity,
  GraduationCap,
  FileText,
  BarChart as BarChartIcon
} from 'lucide-react';

// Recharts components
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Line,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ComposedChart,
  Scatter,
  ReferenceLine
} from 'recharts';

const TeacherAnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [loading, setLoading] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState('overall');
  const [expandedSections, setExpandedSections] = useState({
    overview: true,
    performance: true,
    students: true,
    courses: true,
    engagement: true,
    comparisons: true,
    insights: true
  });
  const [viewMode, setViewMode] = useState('detailed');
  const [selectedClass, setSelectedClass] = useState('all');
  const [lastUpdated, setLastUpdated] = useState('');

  // Initialize last updated time on client side only
  useEffect(() => {
    setLastUpdated(new Date().toLocaleString());
  }, []);

  // Toggle section expansion
  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Overview Metrics Data
  const overviewMetrics = [
    {
      id: 1,
      title: 'Overall Performance Score',
      value: '8.7/10',
      change: '+2.3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      description: 'Based on student outcomes, engagement, and assessments',
      details: 'Up from 8.5 last month'
    },
    {
      id: 2,
      title: 'Student Satisfaction',
      value: '92%',
      change: '+5%',
      trend: 'up',
      icon: Users,
      color: 'bg-gradient-to-br from-green-500 to-green-600',
      description: 'Based on student feedback surveys',
      details: 'Excellent rating from students'
    },
    {
      id: 3,
      title: 'Course Completion Rate',
      value: '87%',
      change: '+3.2%',
      trend: 'up',
      icon: BookOpen,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
      description: 'Percentage of course objectives completed',
      details: 'Ahead of schedule by 2 weeks'
    },
    {
      id: 4,
      title: 'Assessment Performance',
      value: '89%',
      change: '+1.8%',
      trend: 'up',
      icon: Award,
      color: 'bg-gradient-to-br from-orange-500 to-orange-600',
      description: 'Average score across all assessments',
      details: 'Above department average of 85%'
    },
    {
      id: 5,
      title: 'Attendance Rate',
      value: '96%',
      change: '+0.5%',
      trend: 'up',
      icon: Clock,
      color: 'bg-gradient-to-br from-teal-500 to-teal-600',
      description: 'Student attendance in your classes',
      details: 'Consistently high attendance'
    },
    {
      id: 6,
      title: 'Learning Outcomes',
      value: '94%',
      change: '+4.1%',
      trend: 'up',
      icon: Target,
      color: 'bg-gradient-to-br from-pink-500 to-pink-600',
      description: 'Achievement of defined learning objectives',
      details: 'Exceeds target of 90%'
    }
  ];

  // Performance Trends Data (static data to avoid hydration issues)
  const performanceTrendData = [
    { month: 'Jan', performance: 8.2, satisfaction: 85, completion: 80, engagement: 78 },
    { month: 'Feb', performance: 8.4, satisfaction: 87, completion: 82, engagement: 81 },
    { month: 'Mar', performance: 8.5, satisfaction: 88, completion: 83, engagement: 83 },
    { month: 'Apr', performance: 8.6, satisfaction: 90, completion: 84, engagement: 85 },
    { month: 'May', performance: 8.7, satisfaction: 91, completion: 85, engagement: 87 },
    { month: 'Jun', performance: 8.8, satisfaction: 92, completion: 86, engagement: 89 },
    { month: 'Jul', performance: 8.9, satisfaction: 93, completion: 87, engagement: 90 },
    { month: 'Aug', performance: 9.0, satisfaction: 94, completion: 88, engagement: 92 },
    { month: 'Sep', performance: 8.9, satisfaction: 93, completion: 87, engagement: 91 },
    { month: 'Oct', performance: 9.1, satisfaction: 95, completion: 89, engagement: 93 },
    { month: 'Nov', performance: 9.2, satisfaction: 96, completion: 90, engagement: 94 },
    { month: 'Dec', performance: 9.3, satisfaction: 97, completion: 91, engagement: 95 }
  ];

  // Class-wise Performance Data
  const classPerformanceData = [
    { class: 'Math 10A', students: 28, avgScore: 89, improvement: '+12%', engagement: 94, satisfaction: 93 },
    { class: 'Science 9B', students: 32, avgScore: 85, improvement: '+8%', engagement: 89, satisfaction: 88 },
    { class: 'English 11C', students: 25, avgScore: 91, improvement: '+15%', engagement: 96, satisfaction: 95 },
    { class: 'History 12A', students: 30, avgScore: 83, improvement: '+5%', engagement: 85, satisfaction: 84 },
    { class: 'Physics 11B', students: 22, avgScore: 87, improvement: '+10%', engagement: 90, satisfaction: 89 },
    { class: 'Chemistry 10C', students: 35, avgScore: 84, improvement: '+7%', engagement: 87, satisfaction: 86 }
  ];

  // Assessment Type Performance
  const assessmentPerformanceData = [
    { type: 'Quizzes', count: 24, avgScore: 88, weight: 20 },
    { type: 'Assignments', count: 18, avgScore: 85, weight: 25 },
    { type: 'Projects', count: 8, avgScore: 92, weight: 30 },
    { type: 'Exams', count: 4, avgScore: 86, weight: 15 },
    { type: 'Presentations', count: 6, avgScore: 90, weight: 10 }
  ];

  // Student Progress Distribution
  const studentProgressData = [
    { category: 'Excellent (>90%)', students: 45, value: 45, color: '#10B981' },
    { category: 'Good (80-90%)', students: 68, value: 68, color: '#3B82F6' },
    { category: 'Average (70-80%)', students: 42, value: 42, color: '#F59E0B' },
    { category: 'Needs Improvement (<70%)', students: 15, value: 15, color: '#EF4444' }
  ];

  // Engagement Metrics
  const engagementData = [
    { week: 'Week 1', participation: 85, attendance: 92, homework: 88, quizzes: 90 },
    { week: 'Week 2', participation: 88, attendance: 94, homework: 90, quizzes: 92 },
    { week: 'Week 3', participation: 90, attendance: 95, homework: 92, quizzes: 94 },
    { week: 'Week 4', participation: 92, attendance: 96, homework: 94, quizzes: 95 },
    { week: 'Week 5', participation: 94, attendance: 97, homework: 95, quizzes: 96 },
    { week: 'Week 6', participation: 95, attendance: 98, homework: 96, quizzes: 97 }
  ];

  // Skill Assessment Radar Data
  const skillRadarData = [
    { skill: 'Content Knowledge', score: 95, fullMark: 100 },
    { skill: 'Communication', score: 88, fullMark: 100 },
    { skill: 'Classroom Management', score: 92, fullMark: 100 },
    { skill: 'Assessment Design', score: 90, fullMark: 100 },
    { skill: 'Student Engagement', score: 94, fullMark: 100 },
    { skill: 'Technology Use', score: 85, fullMark: 100 },
    { skill: 'Feedback Quality', score: 91, fullMark: 100 }
  ];

  // Time Allocation Data
  const timeAllocationData = [
    { activity: 'Teaching Hours', hours: 25, color: '#3B82F6' },
    { activity: 'Lesson Planning', hours: 15, color: '#10B981' },
    { activity: 'Assessment Grading', hours: 18, color: '#F59E0B' },
    { activity: 'Student Support', hours: 12, color: '#8B5CF6' },
    { activity: 'Professional Development', hours: 8, color: '#EC4899' },
    { activity: 'Administrative Tasks', hours: 10, color: '#6366F1' }
  ];

  // Comparative Performance Data
  const comparativeData = [
    { metric: 'Student Satisfaction', you: 92, department: 85, school: 88 },
    { metric: 'Assessment Scores', you: 89, department: 82, school: 84 },
    { metric: 'Course Completion', you: 87, department: 80, school: 83 },
    { metric: 'Attendance Rate', you: 96, department: 90, school: 92 },
    { metric: 'Student Progress', you: 94, department: 87, school: 90 }
  ];

  // Year-over-Year Growth Data
  const yearlyGrowthData = [
    { year: '2020', performance: 8.1, students: 120, satisfaction: 84 },
    { year: '2021', performance: 8.3, students: 135, satisfaction: 86 },
    { year: '2022', performance: 8.6, students: 145, satisfaction: 89 },
    { year: '2023', performance: 8.9, students: 155, satisfaction: 92 },
    { year: '2024', performance: 9.2, students: 165, satisfaction: 95 }
  ];

  // Top Performing Students
  const topStudents = [
    { id: 1, name: 'Sarah Johnson', class: 'Math 10A', score: 98, improvement: '+15%', attendance: 100 },
    { id: 2, name: 'Michael Chen', class: 'Science 9B', score: 96, improvement: '+12%', attendance: 98 },
    { id: 3, name: 'Emma Wilson', class: 'English 11C', score: 97, improvement: '+18%', attendance: 100 },
    { id: 4, name: 'James Rodriguez', class: 'Physics 11B', score: 95, improvement: '+10%', attendance: 96 },
    { id: 5, name: 'Olivia Brown', class: 'Chemistry 10C', score: 94, improvement: '+14%', attendance: 99 }
  ];

  // Areas for Improvement
  const improvementAreas = [
    { area: 'Technology Integration', priority: 'High', progress: 65, target: 90 },
    { area: 'Differentiated Instruction', priority: 'Medium', progress: 75, target: 85 },
    { area: 'Assessment Variety', priority: 'High', progress: 70, target: 95 },
    { area: 'Parent Communication', priority: 'Low', progress: 85, target: 90 },
    { area: 'Student Feedback Implementation', priority: 'Medium', progress: 80, target: 95 }
  ];

  // Key Achievements
  const achievements = [
    { title: 'Top Performer Award', date: 'Dec 2023', description: 'Highest student satisfaction in department' },
    { title: 'Perfect Attendance', date: 'Nov 2023', description: '100% attendance for 6 consecutive months' },
    { title: 'Innovation Grant', date: 'Oct 2023', description: 'Received grant for teaching technology integration' },
    { title: 'Student Choice Award', date: 'Sep 2023', description: 'Voted favorite teacher by students' },
    { title: 'Professional Development Excellence', date: 'Aug 2023', description: 'Completed advanced teaching certification' }
  ];

  // Predictive Analytics Data
  const predictiveData = [
    { month: 'Jan', predicted: 8.5, actual: 8.4 },
    { month: 'Feb', predicted: 8.6, actual: 8.5 },
    { month: 'Mar', predicted: 8.7, actual: 8.6 },
    { month: 'Apr', predicted: 8.8, actual: 8.7 },
    { month: 'May', predicted: 8.9, actual: 8.8 },
    { month: 'Jun', predicted: 9.0, actual: 9.0 },
    { month: 'Jul', predicted: 9.1, actual: null },
    { month: 'Aug', predicted: 9.2, actual: null },
    { month: 'Sep', predicted: 9.3, actual: null },
    { month: 'Oct', predicted: 9.4, actual: null }
  ];

  // Custom Tooltip Components
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 shadow-lg rounded-lg">
          <p className="font-bold text-gray-900">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {entry.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const RadarTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg">
          <p className="font-bold text-gray-900">{payload[0].payload.skill}</p>
          <p className="text-blue-600">Score: {payload[0].value}/100</p>
        </div>
      );
    }
    return null;
  };

  // Calculate statistics
  const calculateStats = () => {
    const totalStudents = classPerformanceData.reduce((sum, cls) => sum + cls.students, 0);
    const avgClassScore = classPerformanceData.reduce((sum, cls) => sum + cls.avgScore, 0) / classPerformanceData.length;
    const totalAssessments = assessmentPerformanceData.reduce((sum, a) => sum + a.count, 0);
    
    return {
      totalStudents,
      avgClassScore: avgClassScore.toFixed(1),
      totalAssessments,
      improvementRate: '+9.5%',
      engagementScore: '93%'
    };
  };

  const stats = calculateStats();

  // Export data function
  const exportData = () => {
    setLoading(true);
    setTimeout(() => {
      const dataStr = JSON.stringify({
        overviewMetrics,
        performanceTrendData,
        classPerformanceData,
        stats
      }, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = window.URL.createObjectURL(dataBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `teacher-analytics-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      setLoading(false);
    }, 1000);
  };

  // Refresh data function
  const refreshData = () => {
    setLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date().toLocaleString());
      setLoading(false);
    }, 1500);
  };

  // Custom Info icon component to avoid missing import
  const InfoIcon = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">📊 Teacher Performance Analytics</h1>
              <p className="text-gray-600 mt-2">Comprehensive analytics dashboard for tracking and improving teaching performance</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={refreshData}
                disabled={loading}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              
              <button
                onClick={exportData}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                Export Data
              </button>
              
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
              >
                <option value="week">Last Week</option>
                <option value="month">Last Month</option>
                <option value="quarter">Last Quarter</option>
                <option value="year">Last Year</option>
                <option value="all">All Time</option>
              </select>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-gray-900">{stats.totalStudents}</div>
              <div className="text-gray-500 text-sm">Total Students</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-gray-900">{stats.avgClassScore}%</div>
              <div className="text-gray-500 text-sm">Avg Class Score</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-gray-900">{stats.totalAssessments}</div>
              <div className="text-gray-500 text-sm">Total Assessments</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-green-600">{stats.improvementRate}</div>
              <div className="text-gray-500 text-sm">Improvement Rate</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-blue-600">{stats.engagementScore}</div>
              <div className="text-gray-500 text-sm">Engagement Score</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-purple-600">#{classPerformanceData.length}</div>
              <div className="text-gray-500 text-sm">Classes Teaching</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Section 1: Overview Metrics */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div 
              className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50"
              onClick={() => toggleSection('overview')}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Performance Overview</h2>
              </div>
              {expandedSections.overview ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
            
            {expandedSections.overview && (
              <div className="p-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {overviewMetrics.map(metric => (
                    <div key={metric.id} className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-lg ${metric.color}`}>
                          <metric.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${
                          metric.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {metric.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                          {metric.change}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{metric.value}</h3>
                      <p className="text-gray-900 font-medium mb-1">{metric.title}</p>
                      <p className="text-gray-600 text-sm mb-2">{metric.description}</p>
                      <p className="text-gray-500 text-xs">{metric.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Performance Trends */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div 
              className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50"
              onClick={() => toggleSection('performance')}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <LineChart className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Performance Trends & Analytics</h2>
              </div>
              {expandedSections.performance ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
            
            {expandedSections.performance && (
              <div className="p-6 border-t border-gray-200">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Performance Trend Chart */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Performance Trends</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={performanceTrendData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Bar dataKey="satisfaction" name="Satisfaction %" fill="#10B981" barSize={20} />
                          <Line type="monotone" dataKey="performance" name="Performance Score" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4 }} />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Skill Radar Chart */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Teaching Skills Assessment</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={skillRadarData}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="skill" />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} />
                          <Radar name="Skill Level" dataKey="score" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                          <Tooltip content={<RadarTooltip />} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Year-over-Year Growth */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Year-over-Year Growth</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={yearlyGrowthData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip />
                          <Area type="monotone" dataKey="performance" name="Performance" stackId="1" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} />
                          <Area type="monotone" dataKey="satisfaction" name="Satisfaction" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                          <Legend />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Predictive Analytics */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Predictive Performance Analytics</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={predictiveData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip />
                          <Line type="monotone" dataKey="predicted" name="Predicted" stroke="#F59E0B" strokeWidth={2} strokeDasharray="5 5" />
                          <Line type="monotone" dataKey="actual" name="Actual" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4 }} />
                          <ReferenceLine x="Jun" stroke="#EF4444" strokeDasharray="3 3" label={{ value: 'Current', position: 'insideTopRight' }} />
                          <Legend />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Student Analytics */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div 
              className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50"
              onClick={() => toggleSection('students')}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Student Analytics & Progress</h2>
              </div>
              {expandedSections.students ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
            
            {expandedSections.students && (
              <div className="p-6 border-t border-gray-200">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Student Progress Distribution */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Performance Distribution</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <RechartsPieChart>
                          <Pie
                            data={studentProgressData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ category, percent }) => `${category}: ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {studentProgressData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Class-wise Performance */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Class-wise Performance Analysis</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={classPerformanceData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="class" angle={-45} textAnchor="end" height={60} />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="avgScore" name="Average Score %" fill="#3B82F6" />
                          <Bar dataKey="engagement" name="Engagement %" fill="#10B981" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Top Performing Students Table */}
                  <div className="lg:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Students</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-gray-50">
                            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Student</th>
                            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Class</th>
                            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Score</th>
                            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Improvement</th>
                            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Attendance</th>
                            <th className="py-3 px-4 text-left text-sm font-medium text-gray-700">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {topStudents.map(student => (
                            <tr key={student.id} className="hover:bg-gray-50">
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                    <span className="font-bold text-blue-600">{student.name.charAt(0)}</span>
                                  </div>
                                  <span className="font-medium">{student.name}</span>
                                </div>
                              </td>
                              <td className="py-3 px-4">{student.class}</td>
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-2">
                                  <div className="font-bold text-gray-900">{student.score}%</div>
                                  <Award className="w-4 h-4 text-yellow-500" />
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  student.improvement.startsWith('+') 
                                    ? 'bg-green-100 text-green-700' 
                                    : 'bg-red-100 text-red-700'
                                }`}>
                                  {student.improvement}
                                </div>
                              </td>
                              <td className="py-3 px-4">{student.attendance}%</td>
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-2">
                                  <div className={`w-2 h-2 rounded-full ${
                                    student.score >= 95 ? 'bg-green-500' : 'bg-blue-500'
                                  }`}></div>
                                  <span>{student.score >= 95 ? 'Excellent' : 'Good'}</span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 4: Course Analytics */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div 
              className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50"
              onClick={() => toggleSection('courses')}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <BookOpen className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Course Analytics & Assessment</h2>
              </div>
              {expandedSections.courses ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
            
            {expandedSections.courses && (
              <div className="p-6 border-t border-gray-200">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Assessment Type Performance */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Assessment Type Analysis</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={assessmentPerformanceData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="type" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="count" name="Number of Assessments" fill="#8B5CF6" barSize={30} />
                          <Line type="monotone" dataKey="avgScore" name="Average Score %" stroke="#10B981" strokeWidth={2} />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Time Allocation */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Time Allocation</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <RechartsPieChart>
                          <Pie
                            data={timeAllocationData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ activity, percent }) => `${activity}: ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="hours"
                          >
                            {timeAllocationData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 5: Engagement Analytics */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div 
              className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50"
              onClick={() => toggleSection('engagement')}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-pink-100 rounded-lg">
                  <Activity className="w-6 h-6 text-pink-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Engagement & Participation Analytics</h2>
              </div>
              {expandedSections.engagement ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
            
            {expandedSections.engagement && (
              <div className="p-6 border-t border-gray-200">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Weekly Engagement Trends */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Engagement Metrics</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={engagementData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="week" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="participation" name="Participation %" stroke="#3B82F6" strokeWidth={2} />
                          <Line type="monotone" dataKey="attendance" name="Attendance %" stroke="#10B981" strokeWidth={2} />
                          <Line type="monotone" dataKey="homework" name="Homework %" stroke="#F59E0B" strokeWidth={2} />
                          <Line type="monotone" dataKey="quizzes" name="Quizzes %" stroke="#8B5CF6" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Comparative Performance */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Comparative Performance Analysis</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={comparativeData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="metric" angle={-45} textAnchor="end" height={80} />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="you" name="Your Score" fill="#3B82F6" />
                          <Bar dataKey="department" name="Department Avg" fill="#94A3B8" />
                          <Bar dataKey="school" name="School Avg" fill="#CBD5E1" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 6: Insights & Recommendations */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div 
              className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50"
              onClick={() => toggleSection('insights')}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-teal-100 rounded-lg">
                  <Target className="w-6 h-6 text-teal-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Insights & Recommendations</h2>
              </div>
              {expandedSections.insights ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
            
            {expandedSections.insights && (
              <div className="p-6 border-t border-gray-200">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Areas for Improvement */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Areas for Improvement</h3>
                    <div className="space-y-4">
                      {improvementAreas.map((area, index) => (
                        <div key={index} className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-full ${
                                area.priority === 'High' ? 'bg-red-500' :
                                area.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                              }`}></div>
                              <span className="font-medium text-gray-900">{area.area}</span>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              area.priority === 'High' ? 'bg-red-100 text-red-700' :
                              area.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                            }`}>
                              {area.priority} Priority
                            </span>
                          </div>
                          <div className="mb-2">
                            <div className="flex justify-between text-sm text-gray-600 mb-1">
                              <span>Progress</span>
                              <span>{area.progress}% / {area.target}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  area.progress >= 80 ? 'bg-green-500' :
                                  area.progress >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${area.progress}%` }}
                              ></div>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">
                            {area.progress >= 80 
                              ? 'Good progress, continue current efforts'
                              : 'Consider additional training or resources'
                            }
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievements & Recognition */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Achievements & Recognition</h3>
                    <div className="space-y-4">
                      {achievements.map((achievement, index) => (
                        <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-white rounded-lg">
                              <Trophy className="w-5 h-5 text-yellow-500" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-bold text-gray-900">{achievement.title}</span>
                                <span className="text-sm text-gray-500">• {achievement.date}</span>
                              </div>
                              <p className="text-gray-600 text-sm">{achievement.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Actionable Recommendations</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-lg border border-purple-100">
                      <div className="font-medium text-gray-900 mb-2">1. Implement Peer Review</div>
                      <p className="text-sm text-gray-600">Introduce peer review sessions to improve assessment quality.</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-purple-100">
                      <div className="font-medium text-gray-900 mb-2">2. Increase Tech Usage</div>
                      <p className="text-sm text-gray-600">Use educational technology tools 3 times per week minimum.</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-purple-100">
                      <div className="font-medium text-gray-900 mb-2">3. Professional Development</div>
                      <p className="text-sm text-gray-600">Attend 2 teaching workshops this quarter for skill enhancement.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Summary */}
        <div className="mt-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold mb-2">Performance Summary</h3>
              <p className="text-gray-300">Overall excellent performance with consistent improvement trends</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">A+</div>
                <div className="text-gray-300 text-sm">Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">95%</div>
                <div className="text-gray-300 text-sm">Of Targets Met</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">↑ 12%</div>
                <div className="text-gray-300 text-sm">Year Growth</div>
              </div>
            </div>
          </div>
        </div>

        {/* Last Updated - Only shown when client-side hydrated */}
        {lastUpdated && (
          <div className="mt-4 text-center text-gray-500 text-sm">
            <p>Analytics last updated: {lastUpdated} • Data refreshed automatically every 24 hours</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherAnalyticsDashboard;