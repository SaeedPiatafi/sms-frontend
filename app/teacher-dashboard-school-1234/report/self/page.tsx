'use client';

import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Calendar, 
  FileText, 
  BarChart3,
  Search,
  CheckCircle,
  Clock,
  Users,
  BookOpen,
  TrendingUp,
  Award,
  Book,
  GraduationCap,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const TeacherReportPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const reportsPerPage = 8;

  // Teacher-specific fake reports - essential reports only
  const [reports] = useState([
    {
      id: 1,
      title: 'Monthly Attendance Report',
      type: 'attendance',
      date: '2024-01-31',
      status: 'ready',
      format: 'PDF',
      size: '1.8 MB',
      description: 'Complete attendance record for January 2024',
      class: 'All Classes',
      downloadCount: 24,
      icon: 'calendar'
    },
    {
      id: 2,
      title: 'Course Completion Progress',
      type: 'progress',
      date: '2024-01-30',
      status: 'ready',
      format: 'Excel',
      size: '2.1 MB',
      description: 'Track your course completion percentage and topics covered',
      class: 'Mathematics 10A',
      downloadCount: 18,
      icon: 'trending-up'
    },
    {
      id: 3,
      title: 'Student Performance Analysis',
      type: 'performance',
      date: '2024-01-28',
      status: 'ready',
      format: 'PDF',
      size: '3.2 MB',
      description: 'Detailed analysis of student grades and performance metrics',
      class: 'All Classes',
      downloadCount: 15,
      icon: 'bar-chart'
    },
    {
      id: 4,
      title: 'Lesson Plans & Curriculum',
      type: 'curriculum',
      date: '2024-01-25',
      status: 'ready',
      format: 'PDF',
      size: '2.5 MB',
      description: 'Your lesson plans and curriculum coverage report',
      class: 'Mathematics 10A',
      downloadCount: 22,
      icon: 'book'
    },
    {
      id: 5,
      title: 'Class Participation Report',
      type: 'participation',
      date: '2024-01-20',
      status: 'ready',
      format: 'Excel',
      size: '1.2 MB',
      description: 'Student participation and engagement metrics',
      class: 'All Classes',
      downloadCount: 12,
      icon: 'users'
    },
    {
      id: 6,
      title: 'Assessment Results Summary',
      type: 'assessment',
      date: '2024-01-18',
      status: 'ready',
      format: 'PDF',
      size: '2.8 MB',
      description: 'Summary of all assessments and test results',
      class: 'Mathematics 10A',
      downloadCount: 20,
      icon: 'file-text'
    },
    {
      id: 7,
      title: 'Teaching Hours Log',
      type: 'hours',
      date: '2024-01-15',
      status: 'ready',
      format: 'Excel',
      size: '0.9 MB',
      description: 'Monthly teaching hours and schedule log',
      class: 'All Subjects',
      downloadCount: 16,
      icon: 'clock'
    },
    {
      id: 8,
      title: 'Professional Development Record',
      type: 'development',
      date: '2024-01-10',
      status: 'ready',
      format: 'PDF',
      size: '1.5 MB',
      description: 'Record of training sessions and professional development',
      class: 'Personal',
      downloadCount: 8,
      icon: 'graduation-cap'
    },
    {
      id: 9,
      title: 'Student Assignment Submissions',
      type: 'assignments',
      date: '2024-01-05',
      status: 'ready',
      format: 'Excel',
      size: '1.7 MB',
      description: 'Assignment submission rates and grading progress',
      class: 'Mathematics 10A',
      downloadCount: 19,
      icon: 'book-open'
    },
    {
      id: 10,
      title: 'Teaching Effectiveness Report',
      type: 'effectiveness',
      date: '2024-01-02',
      status: 'ready',
      format: 'PDF',
      size: '3.5 MB',
      description: 'Analysis of teaching methods and student outcomes',
      class: 'All Classes',
      downloadCount: 14,
      icon: 'award'
    },
    {
      id: 11,
      title: 'Parent-Teacher Meeting Notes',
      type: 'meeting',
      date: '2023-12-28',
      status: 'ready',
      format: 'PDF',
      size: '2.0 MB',
      description: 'Compiled notes from all parent-teacher meetings',
      class: 'Mathematics 10A',
      downloadCount: 11,
      icon: 'users'
    },
    {
      id: 12,
      title: 'Yearly Teaching Portfolio',
      type: 'portfolio',
      date: '2023-12-25',
      status: 'ready',
      format: 'PDF',
      size: '4.8 MB',
      description: 'Complete teaching portfolio for the academic year',
      class: 'All Subjects',
      downloadCount: 7,
      icon: 'file-text'
    },
    {
      id: 13,
      title: 'Extra Curricular Activities Report',
      type: 'activities',
      date: '2023-12-20',
      status: 'ready',
      format: 'Excel',
      size: '1.3 MB',
      description: 'Participation in school events and activities',
      class: 'School Events',
      downloadCount: 9,
      icon: 'calendar'
    },
    {
      id: 14,
      title: 'Teaching Resources Inventory',
      type: 'resources',
      date: '2023-12-15',
      status: 'ready',
      format: 'Excel',
      size: '1.1 MB',
      description: 'Inventory of teaching materials and resources used',
      class: 'Mathematics 10A',
      downloadCount: 13,
      icon: 'book'
    },
    {
      id: 15,
      title: 'Student Feedback Analysis',
      type: 'feedback',
      date: '2023-12-10',
      status: 'ready',
      format: 'PDF',
      size: '2.3 MB',
      description: 'Analysis of student feedback and suggestions',
      class: 'All Classes',
      downloadCount: 10,
      icon: 'trending-up'
    }
  ]);

  // Filter reports based on search
  const filteredReports = reports.filter(report =>
    report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.class.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredReports.length / reportsPerPage);
  const indexOfLastReport = currentPage * reportsPerPage;
  const indexOfFirstReport = indexOfLastReport - reportsPerPage;
  const currentReports = filteredReports.slice(indexOfFirstReport, indexOfLastReport);

  const handleDownload = async (report) => {
    if (report.status !== 'ready') return;
    
    setDownloadingId(report.id);
    setLoading(true);
    
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Create realistic file content based on report type
      const content = generateReportContent(report);
      const blob = new Blob([content], { 
        type: report.format === 'PDF' 
          ? 'application/pdf' 
          : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${report.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${report.format.toLowerCase()}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      // Show success message
      alert(`✅ Successfully downloaded: ${report.title}`);
      
    } catch (error) {
      alert(`❌ Error downloading report: ${error.message}`);
    } finally {
      setDownloadingId(null);
      setLoading(false);
    }
  };

  const generateReportContent = (report) => {
    const timestamp = new Date().toLocaleString();
    const content = `
TEACHER REPORT
========================================

Report Title: ${report.title}
Report Type: ${report.type}
Generated: ${report.date}
Class: ${report.class}
Format: ${report.format}
File Size: ${report.size}
Downloaded: ${timestamp}

========================================

REPORT DETAILS:
${report.description}

========================================

TEACHER INFORMATION:
- Teacher Name: John Doe
- Employee ID: TCH-2024-001
- Department: Mathematics
- School Year: 2023-2024
- Academic Term: Semester 1

========================================

SUMMARY:
This report contains important information about your teaching activities,
student performance, and professional development. Use this document for
your records, performance reviews, and planning.

========================================

NOTES:
1. This is an official school document
2. Keep for your personal records
3. Use for performance evaluations
4. Update regularly with new data

========================================

Generated by School Management System
© 2024 All rights reserved
    `;
    return content;
  };

  const getStatusIcon = (status) => {
    return status === 'ready' 
      ? <CheckCircle className="w-4 h-4 text-green-500" />
      : <Clock className="w-4 h-4 text-yellow-500" />;
  };

  const getTypeIcon = (type, iconName) => {
    const iconClass = "w-5 h-5";
    
    switch (iconName || type) {
      case 'calendar':
        return <Calendar className={`${iconClass} text-blue-600`} />;
      case 'trending-up':
        return <TrendingUp className={`${iconClass} text-green-600`} />;
      case 'bar-chart':
        return <BarChart3 className={`${iconClass} text-purple-600`} />;
      case 'book':
        return <Book className={`${iconClass} text-orange-600`} />;
      case 'users':
        return <Users className={`${iconClass} text-pink-600`} />;
      case 'file-text':
        return <FileText className={`${iconClass} text-red-600`} />;
      case 'clock':
        return <Clock className={`${iconClass} text-gray-600`} />;
      case 'graduation-cap':
        return <GraduationCap className={`${iconClass} text-indigo-600`} />;
      case 'book-open':
        return <BookOpen className={`${iconClass} text-teal-600`} />;
      case 'award':
        return <Award className={`${iconClass} text-yellow-600`} />;
      default:
        return <FileText className={`${iconClass} text-gray-600`} />;
    }
  };

  const getFormatIcon = (format) => {
    return format === 'PDF' 
      ? <FileText className="w-4 h-4 text-red-500" />
      : <FileSpreadsheet className="w-4 h-4 text-green-500" />;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Calculate statistics
  const stats = {
    totalReports: reports.length,
    totalDownloads: reports.reduce((sum, report) => sum + report.downloadCount, 0),
    pdfCount: reports.filter(r => r.format === 'PDF').length,
    excelCount: reports.filter(r => r.format === 'Excel').length
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">📄 Teacher Reports</h1>
              <p className="text-gray-600">Download your teaching reports and records</p>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:flex md:items-center gap-3 md:gap-6">
              <div className="text-center">
                <div className="font-bold text-blue-600 text-lg md:text-xl">{stats.totalReports}</div>
                <div className="text-gray-500 text-sm">Total Reports</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-green-600 text-lg md:text-xl">{stats.totalDownloads}</div>
                <div className="text-gray-500 text-sm">Downloads</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-red-600 text-lg md:text-xl">{stats.pdfCount}</div>
                <div className="text-gray-500 text-sm">PDF Files</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-green-600 text-lg md:text-xl">{stats.excelCount}</div>
                <div className="text-gray-500 text-sm">Excel Files</div>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search reports by title, description, or class..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              )}
            </div>
            {searchTerm && (
              <p className="text-center text-gray-600 mt-3">
                Found {filteredReports.length} report{filteredReports.length !== 1 ? 's' : ''} matching "{searchTerm}"
              </p>
            )}
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {currentReports.length > 0 ? (
            currentReports.map(report => (
              <div
                key={report.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden group"
              >
                <div className="p-5 md:p-6">
                  {/* Report Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-50 group-hover:bg-blue-100 transition-colors">
                        {getTypeIcon(report.type, report.icon)}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 line-clamp-1">{report.title}</h3>
                        <span className="text-sm text-blue-600 font-medium">{report.class}</span>
                      </div>
                    </div>
                    {getStatusIcon(report.status)}
                  </div>

                  {/* Report Description */}
                  <p className="text-gray-600 text-sm mb-5 line-clamp-2">{report.description}</p>

                  {/* Report Details */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-gray-500 text-xs">
                        <Calendar className="w-3 h-3" />
                        <span>Date</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">{formatDate(report.date)}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-gray-500 text-xs">
                        {getFormatIcon(report.format)}
                        <span>Format</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">{report.format} • {report.size}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-gray-500 text-xs">
                        <Download className="w-3 h-3" />
                        <span>Downloads</span>
                      </div>
                      <div className="text-sm font-medium text-blue-600">{report.downloadCount}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-gray-500 text-xs">Status</div>
                      <div className={`text-sm font-medium ${report.status === 'ready' ? 'text-green-600' : 'text-yellow-600'}`}>
                        {report.status === 'ready' ? 'Ready' : 'Processing'}
                      </div>
                    </div>
                  </div>

                  {/* Download Button */}
                  <button
                    onClick={() => handleDownload(report)}
                    disabled={report.status !== 'ready' || loading}
                    className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 transition-all ${
                      report.status === 'ready'
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    } ${downloadingId === report.id ? 'animate-pulse' : ''}`}
                  >
                    {downloadingId === report.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Downloading...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Download {report.format}
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-white rounded-xl shadow-sm border border-gray-200 p-8 md:p-12 text-center">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">No reports found</h3>
              <p className="text-gray-600 mb-6">
                No reports match "{searchTerm}". Try a different search term.
              </p>
              <button
                onClick={() => setSearchTerm('')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center">
            <nav className="flex items-center gap-1 md:gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNumber;
                if (totalPages <= 5) {
                  pageNumber = i + 1;
                } else if (currentPage <= 3) {
                  pageNumber = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNumber = totalPages - 4 + i;
                } else {
                  pageNumber = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNumber}
                    onClick={() => handlePageChange(pageNumber)}
                    className={`px-3 py-2 rounded-lg border ${
                      currentPage === pageNumber
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              })}
              
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
            <div className="ml-4 md:ml-6 text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </div>
          </div>
        )}

        {/* Quick Guide */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-5 md:p-6">
          <h3 className="font-bold text-gray-900 mb-3">📋 Quick Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/50 p-4 rounded-lg">
              <div className="font-medium text-gray-900 mb-1">1. Search Reports</div>
              <p className="text-sm text-gray-600">Use the search bar to find specific reports by title, description, or class.</p>
            </div>
            <div className="bg-white/50 p-4 rounded-lg">
              <div className="font-medium text-gray-900 mb-1">2. Click Download</div>
              <p className="text-sm text-gray-600">Click the download button on any report to save it to your device.</p>
            </div>
            <div className="bg-white/50 p-4 rounded-lg">
              <div className="font-medium text-gray-900 mb-1">3. View All Reports</div>
              <p className="text-sm text-gray-600">All your teaching reports are listed here. New reports are added regularly.</p>
            </div>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="mt-6 text-center text-gray-500 text-sm">
          <p>Showing {currentReports.length} of {filteredReports.length} reports • Last updated: Today</p>
        </div>
      </div>
    </div>
  );
};

export default TeacherReportPage;