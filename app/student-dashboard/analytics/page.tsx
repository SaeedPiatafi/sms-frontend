// app/(dashboard)/student-dashboard/analytics/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  LineChart,
  Activity,
  Target,
  Brain,
  Zap,
  Clock,
  Award,
  BookOpen,
  Users,
  Calendar,
  TrendingDown,
  ChevronUp,
  ChevronDown,
  Download,
  Filter,
  RefreshCw,
  Eye,
  Maximize2,
  Sparkles,
  TargetIcon,
  BrainCircuit,
  BarChart4,
  Network
} from 'lucide-react';

// Function to generate random data
const generateRandomData = () => {
  return {
    overallScore: Math.floor(Math.random() * 30) + 70, // 70-100
    attendance: Math.floor(Math.random() * 15) + 85, // 85-100
    studyHours: Math.floor(Math.random() * 10) + 25, // 25-35
    productivity: Math.floor(Math.random() * 30) + 65, // 65-95
    assignmentsCompleted: Math.floor(Math.random() * 10) + 40, // 40-50
    classRank: Math.floor(Math.random() * 15) + 5, // 5-20
    
    weeklyPerformance: Array.from({length: 7}, () => Math.floor(Math.random() * 30) + 60),
    monthlyPerformance: Array.from({length: 12}, () => Math.floor(Math.random() * 30) + 60),
    
    subjectPerformance: [
      { name: 'Math', score: Math.floor(Math.random() * 30) + 65, trend: Math.random() > 0.5 ? 'up' : 'down' },
      { name: 'Physics', score: Math.floor(Math.random() * 30) + 65, trend: Math.random() > 0.5 ? 'up' : 'down' },
      { name: 'Chemistry', score: Math.floor(Math.random() * 30) + 65, trend: Math.random() > 0.5 ? 'up' : 'down' },
      { name: 'CS', score: Math.floor(Math.random() * 30) + 65, trend: Math.random() > 0.5 ? 'up' : 'down' },
      { name: 'English', score: Math.floor(Math.random() * 30) + 65, trend: Math.random() > 0.5 ? 'up' : 'down' },
      { name: 'History', score: Math.floor(Math.random() * 30) + 65, trend: Math.random() > 0.5 ? 'up' : 'down' },
    ],
    
    studyPatterns: {
      morning: Math.floor(Math.random() * 20) + 30,
      afternoon: Math.floor(Math.random() * 20) + 40,
      evening: Math.floor(Math.random() * 20) + 50,
      night: Math.floor(Math.random() * 20) + 20,
    },
    
    improvementAreas: [
      { area: 'Problem Solving', improvement: Math.floor(Math.random() * 20) + 5 },
      { area: 'Time Management', improvement: Math.floor(Math.random() * 20) + 5 },
      { area: 'Concept Clarity', improvement: Math.floor(Math.random() * 20) + 5 },
      { area: 'Exam Strategy', improvement: Math.floor(Math.random() * 20) + 5 },
    ],
    
    predictedScores: {
      math: Math.floor(Math.random() * 20) + 75,
      physics: Math.floor(Math.random() * 20) + 75,
      chemistry: Math.floor(Math.random() * 20) + 75,
      english: Math.floor(Math.random() * 20) + 75,
    }
  };
};

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState(generateRandomData());
  const [timeRange, setTimeRange] = useState<'weekly' | 'monthly' | 'semester'>('monthly');
  const [activeView, setActiveView] = useState<'overview' | 'performance' | 'study'>('overview');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Refresh data every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setAnalyticsData(generateRandomData());
      setLastUpdated(new Date());
    }, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, []);

  // Manual refresh
  const refreshData = () => {
    setAnalyticsData(generateRandomData());
    setLastUpdated(new Date());
  };

  // Performance metrics
  const metrics = [
    {
      label: 'Overall Score',
      value: `${analyticsData.overallScore}%`,
      change: Math.floor(Math.random() * 20) - 5, // -5 to +15
      icon: TrendingUp,
      color: 'text-[#2563EB]',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Attendance',
      value: `${analyticsData.attendance}%`,
      change: Math.floor(Math.random() * 10) - 2, // -2 to +8
      icon: Calendar,
      color: 'text-[#0D9488]',
      bgColor: 'bg-teal-50'
    },
    {
      label: 'Study Hours',
      value: `${analyticsData.studyHours}h`,
      change: Math.floor(Math.random() * 15) - 5, // -5 to +10
      icon: Clock,
      color: 'text-[#8B5CF6]',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Productivity',
      value: `${analyticsData.productivity}%`,
      change: Math.floor(Math.random() * 15) - 5, // -5 to +10
      icon: Zap,
      color: 'text-[#F97316]',
      bgColor: 'bg-orange-50'
    },
  ];

  // Get trend icon
  const getTrendIcon = (change: number) => {
    if (change > 0) return <ChevronUp className="h-4 w-4 text-green-600" />;
    if (change < 0) return <ChevronDown className="h-4 w-4 text-red-600" />;
    return null;
  };

  // Get performance data based on time range
  const getPerformanceData = () => {
    return timeRange === 'weekly' 
      ? analyticsData.weeklyPerformance 
      : timeRange === 'monthly'
      ? analyticsData.monthlyPerformance
      : Array.from({length: 6}, (_, i) => Math.floor(Math.random() * 30) + 60); // Semester data
  };

  // Get time labels
  const getTimeLabels = () => {
    if (timeRange === 'weekly') {
      return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    } else if (timeRange === 'monthly') {
      return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    } else {
      return ['Term 1', 'Term 2', 'Mid', 'Term 3', 'Term 4', 'Final'];
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937] flex items-center gap-2">
              <Activity className="h-6 w-6 text-[#2563EB]" />
              Live Analytics Dashboard
            </h1>
            <p className="text-[#6B7280]">Real-time performance insights and predictions</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={refreshData}
              className="flex items-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-4 py-2 rounded-lg hover:border-[#2563EB] transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh Data
            </button>
            <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
              <Download className="h-4 w-4" />
              Export Analytics
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Last Updated & Stats */}
        <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-xl border border-[#E5E7EB]">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#6B7280]" />
            <span className="text-sm text-[#6B7280]">
              Last updated: {lastUpdated.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-sm font-medium text-[#1F2937]">{analyticsData.assignmentsCompleted}/50</div>
              <div className="text-xs text-[#6B7280]">Assignments</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-[#1F2937]">#{analyticsData.classRank}</div>
              <div className="text-xs text-[#6B7280]">Class Rank</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-[#1F2937]">Live</div>
              <div className="text-xs text-[#6B7280]">Analytics</div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className={`${metric.bgColor} rounded-xl border border-[#E5E7EB] p-6`}>
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`h-8 w-8 ${metric.color}`} />
                  <div className="flex items-center gap-1">
                    {getTrendIcon(metric.change)}
                    <span className={`text-sm font-medium ${
                      metric.change > 0 ? 'text-green-600' :
                      metric.change < 0 ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {metric.change > 0 ? '+' : ''}{metric.change}%
                    </span>
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{metric.value}</h3>
                <p className="text-sm text-[#6B7280]">{metric.label}</p>
                <div className="w-full bg-white/50 rounded-full h-2 mt-4">
                  <div 
                    className={`h-2 rounded-full ${
                      metric.label === 'Overall Score' ? 'bg-gradient-to-r from-[#2563EB] to-[#8B5CF6]' :
                      metric.label === 'Attendance' ? 'bg-gradient-to-r from-[#0D9488] to-[#16A34A]' :
                      metric.label === 'Study Hours' ? 'bg-gradient-to-r from-[#8B5CF6] to-[#EC4899]' :
                      'bg-gradient-to-r from-[#F97316] to-[#F59E0B]'
                    }`}
                    style={{ 
                      width: metric.label === 'Study Hours' 
                        ? `${(analyticsData.studyHours / 35) * 100}%`
                        : `${metric.value.replace('%', '').replace('h', '')}%` 
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Performance Chart */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
                    <LineChart className="h-5 w-5 text-[#2563EB]" />
                    Performance Trend
                  </h2>
                  <p className="text-sm text-[#6B7280]">Score progression over time</p>
                </div>
                <div className="flex items-center gap-2">
                  {['weekly', 'monthly', 'semester'].map(range => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range as any)}
                      className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                        timeRange === range
                          ? 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white'
                          : 'bg-gray-100 text-[#6B7280] hover:bg-gray-200'
                      }`}
                    >
                      {range.charAt(0).toUpperCase() + range.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Performance Chart */}
              <div className="h-64 flex items-end gap-1 mb-6">
                {getPerformanceData().map((value, index) => {
                  const maxValue = Math.max(...getPerformanceData());
                  const height = (value / maxValue) * 100;
                  
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div 
                        className="w-3/4 bg-gradient-to-t from-[#2563EB] to-[#8B5CF6] rounded-t-lg transition-all hover:w-full"
                        style={{ height: `${height}%` }}
                      />
                      <div className="text-xs text-[#6B7280] mt-2">{getTimeLabels()[index]}</div>
                      <div className="text-xs font-medium text-[#1F2937] mt-1">{value}%</div>
                    </div>
                  );
                })}
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-4 bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] rounded"></div>
                  <span className="text-[#6B7280]">Performance Score</span>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <span className="text-[#6B7280]">Current: </span>
                    <span className="font-bold text-[#1F2937]">
                      {getPerformanceData()[getPerformanceData().length - 1]}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[#6B7280]">Peak: </span>
                    <span className="font-bold text-green-600">{Math.max(...getPerformanceData())}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subject Performance */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <h2 className="text-xl font-bold text-[#1F2937] mb-6 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-[#0D9488]" />
              Subject Performance
            </h2>
            
            <div className="space-y-4">
              {analyticsData.subjectPerformance.map((subject, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-[#6B7280]" />
                      <span className="font-medium text-[#1F2937]">{subject.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {subject.trend === 'up' ? (
                        <ChevronUp className="h-4 w-4 text-green-600" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-red-600" />
                      )}
                      <span className={`font-bold ${
                        subject.score >= 90 ? 'text-green-600' :
                        subject.score >= 80 ? 'text-blue-600' :
                        subject.score >= 70 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {subject.score}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        subject.score >= 90 ? 'bg-gradient-to-r from-green-500 to-emerald-600' :
                        subject.score >= 80 ? 'bg-gradient-to-r from-blue-500 to-indigo-600' :
                        subject.score >= 70 ? 'bg-gradient-to-r from-yellow-500 to-orange-600' : 'bg-gradient-to-r from-red-500 to-pink-600'
                      }`}
                      style={{ width: `${subject.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-[#1F2937]">Strongest Subject</div>
                  <div className="text-lg font-bold text-[#2563EB]">
                    {analyticsData.subjectPerformance.reduce((prev, current) => 
                      (prev.score > current.score) ? prev : current
                    ).name}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-[#1F2937]">Needs Focus</div>
                  <div className="text-lg font-bold text-red-600">
                    {analyticsData.subjectPerformance.reduce((prev, current) => 
                      (prev.score < current.score) ? prev : current
                    ).name}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Study Patterns */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <h2 className="text-xl font-bold text-[#1F2937] mb-6 flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-[#8B5CF6]" />
              Study Patterns
            </h2>
            
            <div className="space-y-4">
              {Object.entries(analyticsData.studyPatterns).map(([time, hours]) => (
                <div key={time} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#1F2937] capitalize">{time}</span>
                    <span className="font-bold text-[#1F2937]">{hours}% active</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                      style={{ width: `${hours}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-4 w-4 text-purple-600" />
                <span className="font-medium text-[#1F2937]">Most Productive Time</span>
              </div>
              <div className="text-lg font-bold text-purple-700">
                {Object.entries(analyticsData.studyPatterns).reduce((a, b) => 
                  a[1] > b[1] ? a : b
                )[0].charAt(0).toUpperCase() + 
                Object.entries(analyticsData.studyPatterns).reduce((a, b) => 
                  a[1] > b[1] ? a : b
                )[0].slice(1)}
              </div>
            </div>
          </div>

          {/* Improvement Areas */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <h2 className="text-xl font-bold text-[#1F2937] mb-6 flex items-center gap-2">
              <Target className="h-5 w-5 text-[#F97316]" />
              Improvement Areas
            </h2>
            
            <div className="space-y-4">
              {analyticsData.improvementAreas.map((area, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#1F2937]">{area.area}</span>
                    <span className="font-bold text-green-600">+{area.improvement}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500"
                      style={{ width: `${area.improvement}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {analyticsData.improvementAreas.reduce((acc, area) => acc + area.improvement, 0) / analyticsData.improvementAreas.length}%
                </div>
                <div className="text-sm text-[#6B7280]">Average Improvement</div>
              </div>
            </div>
          </div>

          {/* Score Predictions */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <h2 className="text-xl font-bold text-[#1F2937] mb-6 flex items-center gap-2">
              <Brain className="h-5 w-5 text-[#16A34A]" />
              Score Predictions
            </h2>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              {Object.entries(analyticsData.predictedScores).map(([subject, score]) => (
                <div key={subject} className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className="text-sm font-medium text-[#1F2937] mb-1 capitalize">{subject}</div>
                  <div className={`text-2xl font-bold ${
                    score >= 90 ? 'text-green-600' :
                    score >= 80 ? 'text-blue-600' :
                    score >= 70 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {score}%
                  </div>
                  <div className="text-xs text-[#6B7280]">Predicted Score</div>
                </div>
              ))}
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-green-600" />
                <span className="font-medium text-[#1F2937]">AI Prediction Confidence</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-white/50 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600"
                    style={{ width: '87%' }}
                  />
                </div>
                <span className="font-bold text-green-700">87%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Data Visualization Views */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
              <Network className="h-5 w-5 text-[#2563EB]" />
              Data Visualizations
            </h2>
            <div className="flex items-center gap-2">
              {['overview', 'performance', 'study'].map(view => (
                <button
                  key={view}
                  onClick={() => setActiveView(view as any)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeView === view
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:border-[#2563EB]'
                  }`}
                >
                  {view.charAt(0).toUpperCase() + view.slice(1)} View
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-[#1F2937] flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-[#8B5CF6]" />
                  Performance Distribution
                </h3>
                <Eye className="h-4 w-4 text-[#6B7280]" />
              </div>
              
              <div className="flex items-center justify-center h-48">
                <div className="relative h-40 w-40">
                  {/* Pie chart segments */}
                  <div 
                    className="absolute inset-0 rounded-full border-[12px] border-[#2563EB]"
                    style={{ clipPath: 'inset(0 50% 0 0)' }}
                  />
                  <div 
                    className="absolute inset-0 rounded-full border-[12px] border-[#0D9488]"
                    style={{ clipPath: 'inset(0 0 0 50%)', transform: 'rotate(120deg)' }}
                  />
                  <div 
                    className="absolute inset-0 rounded-full border-[12px] border-[#8B5CF6]"
                    style={{ clipPath: 'inset(0 50% 0 0)', transform: 'rotate(240deg)' }}
                  />
                  <div 
                    className="absolute inset-0 rounded-full border-[12px] border-[#F97316]"
                    style={{ clipPath: 'inset(50% 0 0 0)' }}
                  />
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#1F2937]">{analyticsData.overallScore}%</div>
                      <div className="text-sm text-[#6B7280]">Overall</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-[#2563EB] rounded"></div>
                  <span className="text-sm text-[#6B7280]">Scores (40%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-[#0D9488] rounded"></div>
                  <span className="text-sm text-[#6B7280]">Attendance (25%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-[#8B5CF6] rounded"></div>
                  <span className="text-sm text-[#6B7280]">Assignments (20%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-[#F97316] rounded"></div>
                  <span className="text-sm text-[#6B7280]">Participation (15%)</span>
                </div>
              </div>
            </div>

            {/* Comparative Analysis */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-[#1F2937] flex items-center gap-2">
                  <BarChart4 className="h-5 w-5 text-[#0D9488]" />
                  Comparative Analysis
                </h3>
                <Maximize2 className="h-4 w-4 text-[#6B7280]" />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#0D9488] flex items-center justify-center">
                      <Users className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-[#1F2937]">Your Score</div>
                      <div className="text-xs text-[#6B7280]">This month</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-[#2563EB]">{analyticsData.overallScore}%</div>
                    <div className="text-xs text-green-600">+5.2% from last month</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-gray-200 flex items-center justify-center">
                      <Users className="h-4 w-4 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-medium text-[#1F2937]">Class Average</div>
                      <div className="text-xs text-[#6B7280]">This month</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-600">76%</div>
                    <div className="text-xs text-gray-500">+2.1% from last month</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-yellow-100 flex items-center justify-center">
                      <Award className="h-4 w-4 text-yellow-600" />
                    </div>
                    <div>
                      <div className="font-medium text-[#1F2937]">Top Performer</div>
                      <div className="text-xs text-[#6B7280]">Alex Johnson</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-yellow-600">94%</div>
                    <div className="text-xs text-green-600">+3.8% from last month</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-[#6B7280]">Performance Gap</div>
                  <div className="flex items-center gap-1">
                    {analyticsData.overallScore > 76 ? (
                      <>
                        <ChevronUp className="h-4 w-4 text-green-600" />
                        <span className="font-medium text-green-600">
                          +{analyticsData.overallScore - 76}% above average
                        </span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4 text-red-600" />
                        <span className="font-medium text-red-600">
                          {analyticsData.overallScore - 76}% below average
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Insights & Actions */}
        <div className="bg-gradient-to-r from-[#2563EB] to-[#0D9488] rounded-xl p-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Sparkles className="h-6 w-6" />
                AI-Powered Insights
              </h2>
              <p className="opacity-90 max-w-2xl">
                Based on your analytics, you're performing {analyticsData.overallScore >= 80 ? 'excellently' : 'well'}. 
                Your study patterns show highest productivity during evening hours. 
                Focus on {analyticsData.subjectPerformance.reduce((prev, current) => 
                  (prev.score < current.score) ? prev : current
                ).name} to improve your overall score.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="bg-white text-[#2563EB] px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Generate Study Plan
              </button>
              <button className="bg-white/20 border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/30 transition-colors">
                View Detailed Report
              </button>
            </div>
          </div>
          
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TargetIcon className="h-4 w-4" />
                <span className="font-medium">Next Week Goal</span>
              </div>
              <div className="text-lg font-bold">85% Overall Score</div>
            </div>
            <div className="bg-white/10 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4" />
                <span className="font-medium">Study Time Target</span>
              </div>
              <div className="text-lg font-bold">{analyticsData.studyHours + 5} hours/week</div>
            </div>
            <div className="bg-white/10 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4" />
                <span className="font-medium">Projected Improvement</span>
              </div>
              <div className="text-lg font-bold">+8% in 30 days</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}