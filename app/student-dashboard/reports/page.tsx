// app/(dashboard)/student-dashboard/reports/page.tsx
'use client';

import { useState } from 'react';
import { 
  FileText, 
  Download, 
  Printer, 
  Calendar,
  BarChart,
  TrendingUp,
  Users,
  BookOpen,
  Award,
  Clock,
  CheckCircle,
  Filter,
  Search,
  Eye,
  Share2,
  Mail,
  // FilePdf,
  FileSpreadsheet,
  File,
  ChevronRight,
  MoreVertical,
  Archive,
  Shield,
  Zap,
  GraduationCap,
  Brain,
  Target
} from 'lucide-react';

interface Report {
  id: number;
  title: string;
  type: 'attendance' | 'performance' | 'grades' | 'transcript' | 'certificate' | 'progress';
  date: string;
  period: string;
  size: string;
  format: 'pdf' | 'excel' | 'csv' | 'doc';
  status: 'available' | 'generating' | 'pending';
  description: string;
  downloadCount: number;
  lastDownloaded?: string;
  previewUrl?: string;
}

interface ReportCategory {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  count: number;
}

export default function ReportsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReports, setSelectedReports] = useState<number[]>([]);
  const [dateRange, setDateRange] = useState('semester');

  // Sample reports data
  const reports: Report[] = [
    {
      id: 1,
      title: 'Attendance Report - Semester 1',
      type: 'attendance',
      date: '2024-12-15',
      period: 'Aug 2024 - Dec 2024',
      size: '1.2 MB',
      format: 'pdf',
      status: 'available',
      description: 'Detailed attendance record with percentage calculations',
      downloadCount: 3,
      lastDownloaded: '2024-12-10',
      previewUrl: '/reports/attendance-sem1.pdf'
    },
    {
      id: 2,
      title: 'Academic Performance Report',
      type: 'performance',
      date: '2024-12-10',
      period: 'Term 2, 2024',
      size: '2.5 MB',
      format: 'pdf',
      status: 'available',
      description: 'Comprehensive performance analysis with graphs',
      downloadCount: 2,
      lastDownloaded: '2024-12-05',
      previewUrl: '/reports/performance-term2.pdf'
    },
    {
      id: 3,
      title: 'Subject-wise Grades',
      type: 'grades',
      date: '2024-12-05',
      period: 'November 2024',
      size: '850 KB',
      format: 'excel',
      status: 'available',
      description: 'Detailed marks and grades for all subjects',
      downloadCount: 5,
      lastDownloaded: '2024-12-01',
      previewUrl: '/reports/grades-nov.xlsx'
    },
    {
      id: 4,
      title: 'Official Transcript',
      type: 'transcript',
      date: '2024-11-30',
      period: '2023-2024 Academic Year',
      size: '3.1 MB',
      format: 'pdf',
      status: 'available',
      description: 'Official academic transcript with GPA',
      downloadCount: 1,
      lastDownloaded: '2024-11-30',
      previewUrl: '/reports/transcript-2024.pdf'
    },
    {
      id: 5,
      title: 'Monthly Progress Report',
      type: 'progress',
      date: '2024-11-25',
      period: 'October 2024',
      size: '1.5 MB',
      format: 'pdf',
      status: 'available',
      description: 'Monthly progress tracking and improvements',
      downloadCount: 2,
      previewUrl: '/reports/progress-oct.pdf'
    },
    {
      id: 6,
      title: 'Attendance Certificate',
      type: 'certificate',
      date: '2024-11-20',
      period: '90%+ Attendance',
      size: '980 KB',
      format: 'pdf',
      status: 'available',
      description: 'Certificate for excellent attendance record',
      downloadCount: 1,
      previewUrl: '/reports/attendance-cert.pdf'
    },
    {
      id: 7,
      title: 'Exam Performance Analysis',
      type: 'performance',
      date: '2024-11-15',
      period: 'Mid-Term Exams',
      size: '2.2 MB',
      format: 'excel',
      status: 'available',
      description: 'Detailed exam performance with comparisons',
      downloadCount: 3,
      previewUrl: '/reports/exam-analysis.xlsx'
    },
    {
      id: 8,
      title: 'Study Hours Report',
      type: 'progress',
      date: '2024-11-10',
      period: 'Weekly Analysis',
      size: '750 KB',
      format: 'csv',
      status: 'available',
      description: 'Study hours tracking and productivity analysis',
      downloadCount: 2,
      previewUrl: '/reports/study-hours.csv'
    },
    {
      id: 9,
      title: 'Quarterly Report - Generating',
      type: 'performance',
      date: '2024-12-20',
      period: 'Q4 2024',
      size: 'Pending',
      format: 'pdf',
      status: 'generating',
      description: 'Quarterly academic performance report',
      downloadCount: 0
    },
    {
      id: 10,
      title: 'Annual Summary Report',
      type: 'transcript',
      date: '2024-12-25',
      period: 'Complete 2024',
      size: 'Pending',
      format: 'pdf',
      status: 'pending',
      description: 'Annual academic summary and achievements',
      downloadCount: 0
    }
  ];

  // Report categories
  const categories: ReportCategory[] = [
    { 
      id: 'all', 
      name: 'All Reports', 
      icon: Archive, 
      color: 'text-[#6B7280]', 
      bgColor: 'bg-gray-100',
      count: reports.length
    },
    { 
      id: 'attendance', 
      name: 'Attendance', 
      icon: Calendar, 
      color: 'text-[#0D9488]', 
      bgColor: 'bg-teal-50',
      count: reports.filter(r => r.type === 'attendance').length
    },
    { 
      id: 'performance', 
      name: 'Performance', 
      icon: TrendingUp, 
      color: 'text-[#2563EB]', 
      bgColor: 'bg-blue-50',
      count: reports.filter(r => r.type === 'performance').length
    },
    { 
      id: 'grades', 
      name: 'Grades', 
      icon: Award, 
      color: 'text-[#8B5CF6]', 
      bgColor: 'bg-purple-50',
      count: reports.filter(r => r.type === 'grades').length
    },
    { 
      id: 'transcript', 
      name: 'Transcripts', 
      icon: GraduationCap, 
      color: 'text-[#F97316]', 
      bgColor: 'bg-orange-50',
      count: reports.filter(r => r.type === 'transcript').length
    },
    { 
      id: 'progress', 
      name: 'Progress', 
      icon: BarChart, 
      color: 'text-[#16A34A]', 
      bgColor: 'bg-green-50',
      count: reports.filter(r => r.type === 'progress').length
    },
    { 
      id: 'certificate', 
      name: 'Certificates', 
      icon: Shield, 
      color: 'text-[#EC4899]', 
      bgColor: 'bg-pink-50',
      count: reports.filter(r => r.type === 'certificate').length
    }
  ];

  // Date ranges
  const dateRanges = [
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'quarter', label: 'This Quarter' },
    { id: 'semester', label: 'This Semester' },
    { id: 'year', label: 'This Year' },
    { id: 'all', label: 'All Time' },
  ];

  // Filter reports
  const filteredReports = reports.filter(report => {
    if (activeCategory !== 'all' && report.type !== activeCategory) return false;
    
    if (searchQuery) {
      return report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
             report.description.toLowerCase().includes(searchQuery.toLowerCase());
    }
    
    return true;
  });

  // Sort by date (newest first)
  const sortedReports = [...filteredReports].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Format file icon
  const getFormatIcon = (format: string) => {
    switch (format) {
      // case 'pdf': return FilePdf;
      case 'excel': return FileSpreadsheet;
      case 'csv': return FileSpreadsheet;
      case 'doc': return File;
      default: return FileText;
    }
  };

  // Format color
  const getFormatColor = (format: string) => {
    switch (format) {
      case 'pdf': return 'text-red-600';
      case 'excel': return 'text-green-600';
      case 'csv': return 'text-green-500';
      case 'doc': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  // Status style
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'generating': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Handle report selection
  const toggleReportSelection = (id: number) => {
    if (selectedReports.includes(id)) {
      setSelectedReports(selectedReports.filter(reportId => reportId !== id));
    } else {
      setSelectedReports([...selectedReports, id]);
    }
  };

  // Select all reports
  const selectAllReports = () => {
    if (selectedReports.length === sortedReports.length) {
      setSelectedReports([]);
    } else {
      setSelectedReports(sortedReports.map(r => r.id));
    }
  };

  // Download selected reports
  const downloadSelectedReports = () => {
    if (selectedReports.length === 0) {
      alert('Please select reports to download');
      return;
    }
    
    const selectedCount = selectedReports.length;
    alert(`Downloading ${selectedCount} report${selectedCount > 1 ? 's' : ''}...`);
    // In real app, this would trigger actual downloads
  };

  // Generate new report
  const generateNewReport = (type: string) => {
    alert(`Generating new ${type} report... This may take a few moments.`);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937] flex items-center gap-2">
              <FileText className="h-6 w-6 text-[#2563EB]" />
              Reports & Documents
            </h1>
            <p className="text-[#6B7280]">Download your academic reports, certificates, and transcripts</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
              <Printer className="h-4 w-4" />
              Print All
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <FileText className="h-8 w-8 text-[#2563EB]" />
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">{reports.length}</h3>
            <p className="text-sm text-[#6B7280]">Total Reports</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Download className="h-8 w-8 text-[#0D9488]" />
              <Zap className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">
              {reports.reduce((acc, r) => acc + r.downloadCount, 0)}
            </h3>
            <p className="text-sm text-[#6B7280]">Total Downloads</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="h-8 w-8 text-[#8B5CF6]" />
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">
              {reports.filter(r => r.status === 'available').length}
            </h3>
            <p className="text-sm text-[#6B7280]">Ready to Download</p>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            <div className="flex items-center justify-between mb-4">
              <Award className="h-8 w-8 text-[#F59E0B]" />
              <Shield className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-[#1F2937] mb-2">5</h3>
            <p className="text-sm text-[#6B7280]">Certificates</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column - Filters & Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
                <input
                  type="text"
                  placeholder="Search reports..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <Filter className="h-4 w-4 text-[#2563EB]" />
                Report Categories
              </h3>
              <div className="space-y-2">
                {categories.map(category => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        activeCategory === category.id
                          ? 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white'
                          : 'text-[#6B7280] hover:bg-[#F9FAFB]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className={`h-4 w-4 ${activeCategory === category.id ? 'text-white' : category.color}`} />
                        <span>{category.name}</span>
                      </div>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        activeCategory === category.id ? 'bg-white/20' : 'bg-[#F3F4F6] text-[#6B7280]'
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date Range */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#0D9488]" />
                Date Range
              </h3>
              <div className="space-y-2">
                {dateRanges.map(range => (
                  <button
                    key={range.id}
                    onClick={() => setDateRange(range.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      dateRange === range.id
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white'
                        : 'text-[#6B7280] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <span>{range.label}</span>
                    {dateRange === range.id && (
                      <CheckCircle className="h-4 w-4 text-white" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-[#2563EB] to-[#0D9488] rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => generateNewReport('attendance')}
                  className="w-full flex items-center gap-3 bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors text-left"
                >
                  <Calendar className="h-5 w-5" />
                  <div>
                    <div className="font-medium">Generate Attendance Report</div>
                    <div className="text-xs opacity-90">Last 30 days</div>
                  </div>
                </button>
                
                <button 
                  onClick={() => generateNewReport('performance')}
                  className="w-full flex items-center gap-3 bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors text-left"
                >
                  <BarChart className="h-5 w-5" />
                  <div>
                    <div className="font-medium">Create Performance Report</div>
                    <div className="text-xs opacity-90">Custom date range</div>
                  </div>
                </button>
                
                <button 
                  onClick={() => alert('Requesting official transcript...')}
                  className="w-full flex items-center gap-3 bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors text-left"
                >
                  <GraduationCap className="h-5 w-5" />
                  <div>
                    <div className="font-medium">Request Transcript</div>
                    <div className="text-xs opacity-90">Official copy</div>
                  </div>
                </button>
              </div>
              
              <button className="w-full mt-6 bg-white text-[#2563EB] font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors">
                View Report History
              </button>
            </div>
          </div>

          {/* Right Column - Reports List */}
          <div className="lg:col-span-3">
            {/* Action Bar */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedReports.length === sortedReports.length && sortedReports.length > 0}
                      onChange={selectAllReports}
                      className="h-4 w-4 text-[#2563EB] rounded"
                    />
                    <span className="text-sm text-[#6B7280]">
                      {selectedReports.length} of {sortedReports.length} selected
                    </span>
                  </div>
                  
                  {selectedReports.length > 0 && (
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={downloadSelectedReports}
                        className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-3 py-1.5 rounded-lg text-sm hover:shadow-md transition-shadow"
                      >
                        <Download className="h-3 w-3" />
                        Download Selected
                      </button>
                      <button className="flex items-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-3 py-1.5 rounded-lg text-sm hover:border-[#2563EB] transition-colors">
                        <Share2 className="h-3 w-3" />
                        Share
                      </button>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-3 py-1.5 rounded-lg text-sm hover:border-[#2563EB] transition-colors">
                    <Filter className="h-3 w-3" />
                    Sort by: Newest
                  </button>
                </div>
              </div>
            </div>

            {/* Reports Grid */}
            {sortedReports.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#1F2937] mb-2">No reports found</h3>
                <p className="text-[#6B7280]">Try changing your filters or search terms</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sortedReports.map(report => {
                  const FormatIcon = getFormatIcon(report.format);
                  const isSelected = selectedReports.includes(report.id);
                  
                  return (
                    <div 
                      key={report.id} 
                      className={`bg-white rounded-xl border ${isSelected ? 'border-[#2563EB] ring-2 ring-blue-100' : 'border-[#E5E7EB]'} p-6 hover:shadow-lg transition-all`}
                      onClick={() => toggleReportSelection(report.id)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={(e) => {
                              e.stopPropagation();
                              toggleReportSelection(report.id);
                            }}
                            className="mt-1 h-4 w-4 text-[#2563EB] rounded"
                          />
                          
                          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                            report.type === 'attendance' ? 'bg-gradient-to-br from-[#0D9488] to-[#16A34A]' :
                            report.type === 'performance' ? 'bg-gradient-to-br from-[#2563EB] to-[#0D9488]' :
                            report.type === 'grades' ? 'bg-gradient-to-br from-[#8B5CF6] to-[#EC4899]' :
                            report.type === 'transcript' ? 'bg-gradient-to-br from-[#F97316] to-[#F59E0B]' :
                            report.type === 'certificate' ? 'bg-gradient-to-br from-[#EC4899] to-[#8B5CF6]' :
                            'bg-gradient-to-br from-[#16A34A] to-[#0D9488]'
                          }`}>
                            <FormatIcon className={`h-6 w-6 ${getFormatColor(report.format)}`} />
                          </div>
                          
                          <div>
                            <h3 className="font-bold text-[#1F2937] line-clamp-1">{report.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusStyle(report.status)}`}>
                                {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                              </span>
                              <span className="text-xs text-[#6B7280]">{report.period}</span>
                            </div>
                          </div>
                        </div>
                        
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            alert(`Opening more options for ${report.title}`);
                          }}
                          className="p-1 text-[#6B7280] hover:text-[#2563EB]"
                        >
                          <MoreVertical className="h-5 w-5" />
                        </button>
                      </div>
                      
                      <p className="text-[#6B7280] text-sm mb-4 line-clamp-2">
                        {report.description}
                      </p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-[#6B7280]" />
                            <span className="text-[#6B7280]">{new Date(report.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FileText className="h-3 w-3 text-[#6B7280]" />
                            <span className="text-[#6B7280]">{report.size}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Download className="h-3 w-3 text-[#6B7280]" />
                            <span className="text-[#6B7280]">{report.downloadCount} downloads</span>
                          </div>
                        </div>
                        
                        <div className={`flex items-center gap-1 ${getFormatColor(report.format)}`}>
                          <FormatIcon className="h-4 w-4" />
                          <span className="text-sm font-medium uppercase">{report.format}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        {report.status === 'available' ? (
                          <>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                alert(`Downloading ${report.title}...`);
                              }}
                              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-4 py-2.5 rounded-lg hover:shadow-md transition-shadow"
                            >
                              <Download className="h-4 w-4" />
                              Download
                            </button>
                            {report.previewUrl && (
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  alert(`Previewing ${report.title}...`);
                                }}
                                className="flex items-center justify-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-4 py-2.5 rounded-lg hover:border-[#2563EB] transition-colors"
                              >
                                <Eye className="h-4 w-4" />
                                Preview
                              </button>
                            )}
                          </>
                        ) : report.status === 'generating' ? (
                          <button 
                            disabled
                            className="flex-1 flex items-center justify-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-2.5 rounded-lg border border-yellow-200 cursor-not-allowed"
                          >
                            <Clock className="h-4 w-4 animate-pulse" />
                            Generating...
                          </button>
                        ) : (
                          <button 
                            disabled
                            className="flex-1 flex items-center justify-center gap-2 bg-gray-50 text-gray-700 px-4 py-2.5 rounded-lg border border-gray-200 cursor-not-allowed"
                          >
                            <Clock className="h-4 w-4" />
                            Pending Approval
                          </button>
                        )}
                      </div>
                      
                      {report.lastDownloaded && (
                        <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                          <div className="flex items-center gap-1 text-xs text-[#6B7280]">
                            <Download className="h-3 w-3" />
                            <span>Last downloaded: {report.lastDownloaded}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Report Generation Options */}
            <div className="mt-8 bg-white rounded-xl border border-[#E5E7EB] p-6">
              <h2 className="text-xl font-bold text-[#1F2937] mb-6 flex items-center gap-2">
                <Zap className="h-5 w-5 text-[#F97316]" />
                Generate Custom Reports
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#8B5CF6]">
                      <Calendar className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1F2937]">Attendance Report</h3>
                      <p className="text-sm text-[#6B7280]">Daily/Weekly/Monthly</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <button 
                      onClick={() => generateNewReport('daily attendance')}
                      className="w-full text-left px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg hover:border-[#2563EB] transition-colors"
                    >
                      Last 7 days
                    </button>
                    <button 
                      onClick={() => generateNewReport('monthly attendance')}
                      className="w-full text-left px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg hover:border-[#2563EB] transition-colors"
                    >
                      This month
                    </button>
                    <button 
                      onClick={() => generateNewReport('semester attendance')}
                      className="w-full text-left px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg hover:border-[#2563EB] transition-colors"
                    >
                      Custom range
                    </button>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#0D9488] to-[#16A34A]">
                      <BarChart className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1F2937]">Performance Report</h3>
                      <p className="text-sm text-[#6B7280]">Subject-wise analysis</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <button 
                      onClick={() => generateNewReport('subject performance')}
                      className="w-full text-left px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg hover:border-[#2563EB] transition-colors"
                    >
                      By subject
                    </button>
                    <button 
                      onClick={() => generateNewReport('comparison report')}
                      className="w-full text-left px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg hover:border-[#2563EB] transition-colors"
                    >
                      Class comparison
                    </button>
                    <button 
                      onClick={() => generateNewReport('improvement report')}
                      className="w-full text-left px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg hover:border-[#2563EB] transition-colors"
                    >
                      Progress over time
                    </button>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-orange-50 to-pink-50 p-6 rounded-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#F97316] to-[#EC4899]">
                      <Award className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1F2937]">Certificates</h3>
                      <p className="text-sm text-[#6B7280]">Achievement records</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <button 
                      onClick={() => alert('Generating attendance certificate...')}
                      className="w-full text-left px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg hover:border-[#2563EB] transition-colors"
                    >
                      Attendance Certificate
                    </button>
                    <button 
                      onClick={() => alert('Generating performance certificate...')}
                      className="w-full text-left px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg hover:border-[#2563EB] transition-colors"
                    >
                      Performance Award
                    </button>
                    <button 
                      onClick={() => alert('Requesting course completion certificate...')}
                      className="w-full text-left px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg hover:border-[#2563EB] transition-colors"
                    >
                      Course Completion
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 p-6 bg-white rounded-xl border border-[#E5E7EB]">
              <div>
                <h3 className="font-bold text-[#1F2937] mb-2">Need Official Documents?</h3>
                <p className="text-sm text-[#6B7280]">
                  Request official transcripts, certificates, or verification letters
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow">
                  <Mail className="h-4 w-4" />
                  Request Documents
                </button>
                <button className="flex items-center gap-2 bg-white border border-[#E5E7EB] text-[#6B7280] px-6 py-3 rounded-lg hover:border-[#2563EB] transition-colors">
                  <Brain className="h-4 w-4" />
                  Help & Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}