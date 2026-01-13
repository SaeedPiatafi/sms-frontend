// app/(dashboard)/student-dashboard/performance/page.tsx
'use client';

import { useState } from 'react';
import { 
  TrendingUp, 
  BarChart, 
  Target, 
  Award,
  Brain,
  Clock,
  Calendar,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Star,
  Trophy,
  LineChart,
  PieChart,
  Activity,
  TrendingDown,
  ChevronUp,
  ChevronDown,
  Download,
  Printer,
  Share2,
  Filter,
  Eye,
  TargetIcon,
  Zap,
  BrainCircuit,
  GraduationCap,
  Medal,
  Crown,
  Sparkles
} from 'lucide-react';

interface PerformanceMetric {
  label: string;
  value: number;
  change: number;
  target: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

interface SubjectPerformance {
  name: string;
  score: number;
  attendance: number;
  assignments: number;
  tests: number;
  trend: 'up' | 'down' | 'stable';
  improvement: number;
  rank: number;
  topics: {
    name: string;
    score: number;
    mastery: 'excellent' | 'good' | 'average' | 'poor';
  }[];
}

interface StudyAnalytics {
  hours: {
    daily: number;
    weekly: number;
    monthly: number;
  };
  productivity: number;
  peakHours: string[];
  preferredSubjects: string[];
  streak: number;
}

interface PerformanceHistory {
  month: string;
  overallScore: number;
  attendance: number;
  assignments: number;
}

export default function PerformancePage() {
  const [timeRange, setTimeRange] = useState<'weekly' | 'monthly' | 'semester'>('monthly');
  const [selectedSubject, setSelectedSubject] = useState<string>('overall');

  // Performance metrics
  const metrics: PerformanceMetric[] = [
    {
      label: 'Overall Score',
      value: 82,
      change: 6,
      target: 85,
      icon: Trophy,
      color: 'text-[#2563EB]',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Attendance',
      value: 92,
      change: 2,
      target: 95,
      icon: CheckCircle,
      color: 'text-[#0D9488]',
      bgColor: 'bg-teal-50'
    },
    {
      label: 'Assignments',
      value: 88,
      change: -1,
      target: 90,
      icon: BookOpen,
      color: 'text-[#8B5CF6]',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Test Scores',
      value: 78,
      change: 8,
      target: 85,
      icon: Brain,
      color: 'text-[#F97316]',
      bgColor: 'bg-orange-50'
    }
  ];

  // Subject performance data
  const subjects: SubjectPerformance[] = [
    {
      name: 'Mathematics',
      score: 85,
      attendance: 95,
      assignments: 10,
      tests: 8,
      trend: 'up',
      improvement: 12,
      rank: 12,
      topics: [
        { name: 'Algebra', score: 90, mastery: 'excellent' },
        { name: 'Calculus', score: 82, mastery: 'good' },
        { name: 'Trigonometry', score: 78, mastery: 'average' },
        { name: 'Geometry', score: 88, mastery: 'good' },
      ]
    },
    {
      name: 'Physics',
      score: 78,
      attendance: 90,
      assignments: 8,
      tests: 6,
      trend: 'up',
      improvement: 5,
      rank: 18,
      topics: [
        { name: 'Mechanics', score: 85, mastery: 'good' },
        { name: 'Optics', score: 72, mastery: 'average' },
        { name: 'Thermodynamics', score: 65, mastery: 'poor' },
        { name: 'Electromagnetism', score: 80, mastery: 'good' },
      ]
    },
    {
      name: 'Chemistry',
      score: 82,
      attendance: 92,
      assignments: 9,
      tests: 7,
      trend: 'stable',
      improvement: 2,
      rank: 15,
      topics: [
        { name: 'Organic Chemistry', score: 88, mastery: 'good' },
        { name: 'Inorganic', score: 76, mastery: 'average' },
        { name: 'Physical Chemistry', score: 80, mastery: 'good' },
      ]
    },
    {
      name: 'Computer Science',
      score: 90,
      attendance: 96,
      assignments: 12,
      tests: 10,
      trend: 'up',
      improvement: 15,
      rank: 8,
      topics: [
        { name: 'Programming', score: 94, mastery: 'excellent' },
        { name: 'Data Structures', score: 88, mastery: 'good' },
        { name: 'Algorithms', score: 85, mastery: 'good' },
        { name: 'Database', score: 92, mastery: 'excellent' },
      ]
    },
    {
      name: 'English',
      score: 88,
      attendance: 94,
      assignments: 11,
      tests: 9,
      trend: 'up',
      improvement: 7,
      rank: 10,
      topics: [
        { name: 'Grammar', score: 92, mastery: 'excellent' },
        { name: 'Writing', score: 85, mastery: 'good' },
        { name: 'Comprehension', score: 90, mastery: 'excellent' },
      ]
    },
    {
      name: 'History',
      score: 76,
      attendance: 88,
      assignments: 7,
      tests: 6,
      trend: 'down',
      improvement: -3,
      rank: 22,
      topics: [
        { name: 'Ancient History', score: 80, mastery: 'good' },
        { name: 'Modern History', score: 70, mastery: 'average' },
        { name: 'World Wars', score: 75, mastery: 'average' },
      ]
    }
  ];

  // Study analytics
  const studyAnalytics: StudyAnalytics = {
    hours: {
      daily: 4.5,
      weekly: 28,
      monthly: 112
    },
    productivity: 78,
    peakHours: ['6 PM - 8 PM', '10 AM - 12 PM'],
    preferredSubjects: ['Computer Science', 'Mathematics', 'English'],
    streak: 21
  };

  // Performance history
  const performanceHistory: PerformanceHistory[] = [
    { month: 'Aug', overallScore: 75, attendance: 88, assignments: 82 },
    { month: 'Sep', overallScore: 77, attendance: 90, assignments: 85 },
    { month: 'Oct', overallScore: 79, attendance: 91, assignments: 86 },
    { month: 'Nov', overallScore: 81, attendance: 92, assignments: 87 },
    { month: 'Dec', overallScore: 82, attendance: 92, assignments: 88 },
  ];

  // Get selected subject data
  const selectedSubjectData = selectedSubject === 'overall' 
    ? null 
    : subjects.find(s => s.name === selectedSubject);

  // Get mastery color
  const getMasteryColor = (mastery: string) => {
    switch (mastery) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'average': return 'bg-yellow-100 text-yellow-800';
      case 'poor': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Get trend icon
  const getTrendIcon = (trend: string, improvement: number) => {
    if (trend === 'up' || improvement > 0) {
      return <ChevronUp className="h-4 w-4 text-green-600" />;
    } else if (trend === 'down' || improvement < 0) {
      return <ChevronDown className="h-4 w-4 text-red-600" />;
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937] flex items-center gap-2">
              <LineChart className="h-6 w-6 text-[#2563EB]" />
              My Performance Dashboard
            </h1>
            <p className="text-[#6B7280]">Detailed analytics of your academic performance and progress</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#6B7280]">Time Range:</span>
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="weekly">This Week</option>
                <option value="monthly">This Month</option>
                <option value="semester">This Semester</option>
              </select>
            </div>
            <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
              <Share2 className="h-4 w-4" />
              Share Report
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className={`${metric.bgColor} rounded-xl border border-[#E5E7EB] p-6`}>
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`h-8 w-8 ${metric.color}`} />
                  <div className="flex items-center gap-1">
                    {metric.change > 0 ? (
                      <ChevronUp className="h-4 w-4 text-green-600" />
                    ) : metric.change < 0 ? (
                      <ChevronDown className="h-4 w-4 text-red-600" />
                    ) : null}
                    <span className={`text-sm font-medium ${
                      metric.change > 0 ? 'text-green-600' :
                      metric.change < 0 ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {metric.change > 0 ? '+' : ''}{metric.change}%
                    </span>
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{metric.value}%</h3>
                <p className="text-sm text-[#6B7280] mb-2">{metric.label}</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      metric.value >= 90 ? 'bg-green-600' :
                      metric.value >= 80 ? 'bg-blue-600' :
                      metric.value >= 70 ? 'bg-yellow-600' : 'bg-red-600'
                    }`}
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-[#6B7280]">Target: {metric.target}%</span>
                  <span className="text-xs font-medium">
                    {((metric.value / metric.target) * 100).toFixed(0)}% of goal
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Overview & Study Analytics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Subject Performance */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
                  <BarChart className="h-5 w-5 text-[#2563EB]" />
                  Subject-wise Performance
                </h2>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-[#6B7280]" />
                  <select 
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    <option value="overall">All Subjects</option>
                    {subjects.map(subject => (
                      <option key={subject.name} value={subject.name}>{subject.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {selectedSubject === 'overall' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {subjects.map(subject => (
                    <div 
                      key={subject.name} 
                      className="bg-gray-50 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => setSelectedSubject(subject.name)}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-[#6B7280]" />
                          <span className="font-medium text-[#1F2937]">{subject.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {getTrendIcon(subject.trend, subject.improvement)}
                          <span className={`text-sm font-medium ${
                            subject.improvement > 0 ? 'text-green-600' :
                            subject.improvement < 0 ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {subject.improvement > 0 ? '+' : ''}{subject.improvement}%
                          </span>
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-[#6B7280]">Score</span>
                          <span className={`text-lg font-bold ${
                            subject.score >= 90 ? 'text-green-600' :
                            subject.score >= 80 ? 'text-blue-600' :
                            subject.score >= 70 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {subject.score}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              subject.score >= 90 ? 'bg-green-600' :
                              subject.score >= 80 ? 'bg-blue-600' :
                              subject.score >= 70 ? 'bg-yellow-600' : 'bg-red-600'
                            }`}
                            style={{ width: `${subject.score}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <div className="text-[#6B7280]">Attendance</div>
                          <div className="font-medium">{subject.attendance}%</div>
                        </div>
                        <div>
                          <div className="text-[#6B7280]">Class Rank</div>
                          <div className="font-medium">#{subject.rank}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : selectedSubjectData ? (
                <div>
                  <div className="flex items-center justify-between mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                    <div>
                      <h3 className="text-xl font-bold text-[#1F2937]">{selectedSubjectData.name}</h3>
                      <p className="text-[#6B7280]">Detailed performance analysis</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-[#2563EB]">{selectedSubjectData.score}%</div>
                        <div className="text-sm text-[#6B7280]">Overall Score</div>
                      </div>
                      <button 
                        onClick={() => setSelectedSubject('overall')}
                        className="text-[#6B7280] hover:text-[#2563EB]"
                      >
                        ← Back to all subjects
                      </button>
                    </div>
                  </div>

                  {/* Topic Mastery */}
                  <div className="mb-6">
                    <h4 className="font-bold text-[#1F2937] mb-4 flex items-center gap-2">
                      <BrainCircuit className="h-5 w-5 text-[#0D9488]" />
                      Topic Mastery
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedSubjectData.topics.map((topic, index) => (
                        <div key={index} className="bg-gray-50 p-4 rounded-xl">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-[#1F2937]">{topic.name}</span>
                            <span className={`px-2 py-1 text-xs rounded-full ${getMasteryColor(topic.mastery)}`}>
                              {topic.mastery.charAt(0).toUpperCase() + topic.mastery.slice(1)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  topic.score >= 90 ? 'bg-green-600' :
                                  topic.score >= 80 ? 'bg-blue-600' :
                                  topic.score >= 70 ? 'bg-yellow-600' : 'bg-red-600'
                                }`}
                                style={{ width: `${topic.score}%` }}
                              />
                            </div>
                            <span className="font-bold text-[#1F2937]">{topic.score}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-blue-50 p-4 rounded-xl text-center">
                      <div className="text-2xl font-bold text-[#2563EB]">{selectedSubjectData.attendance}%</div>
                      <div className="text-sm text-[#6B7280]">Attendance</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-xl text-center">
                      <div className="text-2xl font-bold text-green-600">{selectedSubjectData.assignments}</div>
                      <div className="text-sm text-[#6B7280]">Assignments</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-xl text-center">
                      <div className="text-2xl font-bold text-purple-600">{selectedSubjectData.tests}</div>
                      <div className="text-sm text-[#6B7280]">Tests</div>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-xl text-center">
                      <div className="text-2xl font-bold text-orange-600">#{selectedSubjectData.rank}</div>
                      <div className="text-sm text-[#6B7280]">Class Rank</div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Performance History */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h2 className="text-xl font-bold text-[#1F2937] mb-6 flex items-center gap-2">
                <Activity className="h-5 w-5 text-[#8B5CF6]" />
                Performance History
              </h2>
              
              <div className="flex items-end h-48 gap-2 mb-6">
                {performanceHistory.map((month, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div className="relative w-full">
                      {/* Overall Score */}
                      <div 
                        className="w-full bg-gradient-to-t from-[#2563EB] to-[#8B5CF6] rounded-t absolute bottom-0"
                        style={{ height: `${month.overallScore}%` }}
                      />
                      {/* Attendance */}
                      <div 
                        className="w-full bg-gradient-to-t from-[#0D9488] to-[#16A34A] rounded-t absolute bottom-0 opacity-75"
                        style={{ 
                          height: `${month.attendance}%`,
                          width: '70%',
                          left: '15%'
                        }}
                      />
                      {/* Assignments */}
                      <div 
                        className="w-full bg-gradient-to-t from-[#F97316] to-[#F59E0B] rounded-t absolute bottom-0 opacity-75"
                        style={{ 
                          height: `${month.assignments}%`,
                          width: '40%',
                          left: '30%'
                        }}
                      />
                    </div>
                    <div className="text-xs text-[#6B7280] mt-2">{month.month}</div>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-gradient-to-t from-[#2563EB] to-[#8B5CF6] rounded"></div>
                  <span className="text-sm text-[#6B7280]">Overall Score</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-gradient-to-t from-[#0D9488] to-[#16A34A] rounded"></div>
                  <span className="text-sm text-[#6B7280]">Attendance</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 bg-gradient-to-t from-[#F97316] to-[#F59E0B] rounded"></div>
                  <span className="text-sm text-[#6B7280]">Assignments</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Analytics & Insights */}
          <div className="space-y-6">
            {/* Study Analytics */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h2 className="text-xl font-bold text-[#1F2937] mb-6 flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#F97316]" />
                Study Analytics
              </h2>
              
              <div className="space-y-6">
                {/* Study Hours */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-[#1F2937]">Study Hours</span>
                    <span className="text-sm text-[#6B7280]">This {timeRange}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-blue-50 p-3 rounded-lg text-center">
                      <div className="text-xl font-bold text-[#2563EB]">{studyAnalytics.hours.daily}h</div>
                      <div className="text-xs text-[#6B7280]">Daily</div>
                    </div>
                    <div className="bg-teal-50 p-3 rounded-lg text-center">
                      <div className="text-xl font-bold text-[#0D9488]">{studyAnalytics.hours.weekly}h</div>
                      <div className="text-xs text-[#6B7280]">Weekly</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg text-center">
                      <div className="text-xl font-bold text-[#8B5CF6]">{studyAnalytics.hours.monthly}h</div>
                      <div className="text-xs text-[#6B7280]">Monthly</div>
                    </div>
                  </div>
                </div>
                
                {/* Productivity */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-[#1F2937]">Productivity</span>
                    <span className="text-sm font-bold text-green-600">{studyAnalytics.productivity}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="h-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-600"
                      style={{ width: `${studyAnalytics.productivity}%` }}
                    />
                  </div>
                </div>
                
                {/* Study Streak */}
                <div className="bg-gradient-to-r from-[#2563EB] to-[#0D9488] rounded-xl p-4 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm opacity-90">Study Streak</span>
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="text-2xl font-bold">{studyAnalytics.streak} days</div>
                  <div className="text-xs opacity-90 mt-1">Keep going! 🔥</div>
                </div>
                
                {/* Peak Hours */}
                <div>
                  <h4 className="font-medium text-[#1F2937] mb-3">Peak Study Hours</h4>
                  <div className="space-y-2">
                    {studyAnalytics.peakHours.map((hour, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-[#6B7280]" />
                        <span className="text-sm text-[#1F2937]">{hour}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Insights & Recommendations */}
            <div className="bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Performance Insights
              </h2>
              
              <div className="space-y-4">
                <div className="p-3 bg-white/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-yellow-300" />
                    <span className="font-medium">Top Strength</span>
                  </div>
                  <p className="text-sm opacity-90">
                    Excellent performance in Computer Science (90% score). Consider advanced courses.
                  </p>
                </div>
                
                <div className="p-3 bg-white/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-4 w-4 text-red-300" />
                    <span className="font-medium">Area for Improvement</span>
                  </div>
                  <p className="text-sm opacity-90">
                    History needs attention (76% score, rank 22). Focus on Modern History topics.
                  </p>
                </div>
                
                <div className="p-3 bg-white/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-300" />
                    <span className="font-medium">Great Progress</span>
                  </div>
                  <p className="text-sm opacity-90">
                    +12% improvement in Mathematics this month! Keep up the practice.
                  </p>
                </div>
                
                <div className="p-3 bg-white/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TargetIcon className="h-4 w-4 text-blue-300" />
                    <span className="font-medium">Goal for Next Month</span>
                  </div>
                  <p className="text-sm opacity-90">
                    Aim for 85% overall score. Focus on Physics (78%) and History (76%).
                  </p>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-white text-[#2563EB] font-medium py-3 rounded-lg hover:bg-gray-50 transition-colors">
                Create Study Plan
              </button>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h2 className="text-xl font-bold text-[#1F2937] mb-6 flex items-center gap-2">
                <Award className="h-5 w-5 text-[#F59E0B]" />
                Achievements
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500">
                    <Trophy className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-[#1F2937]">Top 30% of Class</div>
                    <div className="text-sm text-[#6B7280]">Rank #12 overall</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-500">
                    <Star className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-[#1F2937]">Perfect Attendance</div>
                    <div className="text-sm text-[#6B7280]">5 weeks in a row</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-400 to-purple-500">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-[#1F2937]">Fastest Learner</div>
                    <div className="text-sm text-[#6B7280]">+6% improvement this month</div>
                  </div>
                </div>
              </div>
              
              <button className="w-full mt-6 border border-[#E5E7EB] text-[#6B7280] font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors">
                View All Achievements
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-6 py-3 rounded-xl hover:border-[#2563EB] transition-colors">
            <Printer className="h-5 w-5" />
            Print Performance Report
          </button>
          <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-6 py-3 rounded-xl hover:shadow-lg transition-shadow">
            <Download className="h-5 w-5" />
            Download Detailed Analytics
          </button>
          <button className="flex items-center justify-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-6 py-3 rounded-xl hover:border-[#2563EB] transition-colors">
            <Eye className="h-5 w-5" />
            Compare with Previous Period
          </button>
        </div>
      </div>
    </div>
  );
}