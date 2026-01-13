// app/teacher-dashboard-school-1234/test/[id]/check/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle,
  Star,
  User,
  Hash,
  Percent,
  Award,
  BookOpen,
  Users,
  Target,
  Search,
  X,
  Edit3,
  Clock
} from 'lucide-react';

// Mock data for students in the class
const mockStudents = [
  { id: '1', studentId: 'STU001', name: 'John Smith', rollNumber: '25' },
  { id: '2', studentId: 'STU002', name: 'Sarah Johnson', rollNumber: '12' },
  { id: '3', studentId: 'STU003', name: 'Michael Brown', rollNumber: '08' },
  { id: '4', studentId: 'STU004', name: 'Emily Davis', rollNumber: '19' },
  { id: '5', studentId: 'STU005', name: 'David Wilson', rollNumber: '03' },
  { id: '6', studentId: 'STU006', name: 'Lisa Anderson', rollNumber: '21' },
  { id: '7', studentId: 'STU007', name: 'Robert Taylor', rollNumber: '15' },
  { id: '8', studentId: 'STU008', name: 'Jessica Martinez', rollNumber: '30' },
  { id: '9', studentId: 'STU009', name: 'William Thomas', rollNumber: '05' },
  { id: '10', studentId: 'STU010', name: 'Amanda Garcia', rollNumber: '17' },
  { id: '11', studentId: 'STU011', name: 'Daniel Lee', rollNumber: '14' },
  { id: '12', studentId: 'STU012', name: 'Sophia Clark', rollNumber: '22' },
  { id: '13', studentId: 'STU013', name: 'James White', rollNumber: '07' },
  { id: '14', studentId: 'STU014', name: 'Olivia Harris', rollNumber: '29' },
  { id: '15', studentId: 'STU015', name: 'Benjamin Scott', rollNumber: '11' },
];

// Test details
const testDetails = {
  id: '1',
  title: 'Mathematics Mid-term Assessment',
  subject: 'Mathematics',
  class: '10A',
  totalMarks: 100,
  passingMarks: 40,
  date: '2024-03-15',
  totalStudents: 30
};

export default function TestCheckingFormPage() {
  const router = useRouter();
  const params = useParams();
  const testId = params.id;

  const [searchQuery, setSearchQuery] = useState('');
  const [students, setStudents] = useState(mockStudents);
  const [marks, setMarks] = useState<Record<string, number>>({});

  // Initialize marks with empty values
  useEffect(() => {
    const initialMarks: Record<string, number> = {};
    mockStudents.forEach(student => {
      initialMarks[student.id] = 0;
    });
    setMarks(initialMarks);
  }, []);

  // Calculate percentage for a student
  const calculatePercentage = (obtainedMarks: number) => {
    return (obtainedMarks / testDetails.totalMarks) * 100;
  };

  // Determine status based on marks
  const getStatus = (obtainedMarks: number) => {
    if (obtainedMarks === 0) return 'pending';
    const percentage = calculatePercentage(obtainedMarks);
    if (percentage >= 85) return 'excellent';
    if (obtainedMarks >= testDetails.passingMarks) return 'pass';
    return 'fail';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'pass': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'fail': return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent': return <Star className="h-3.5 w-3.5" />;
      case 'pass': return <CheckCircle className="h-3.5 w-3.5" />;
      case 'fail': return <Award className="h-3.5 w-3.5" />;
      case 'pending': return <Clock className="h-3.5 w-3.5" />;
      default: return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'excellent': return 'Excellent';
      case 'pass': return 'Pass';
      case 'fail': return 'Fail';
      case 'pending': return 'Pending';
      default: return 'Pending';
    }
  };

  const handleMarkChange = (studentId: string, value: string) => {
    // Remove any non-digit characters
    const cleanValue = value.replace(/\D/g, '');
    
    // Parse as integer, or 0 if empty
    const numericValue = cleanValue ? parseInt(cleanValue) : 0;
    
    // Limit to max total marks
    const finalValue = Math.min(testDetails.totalMarks, Math.max(0, numericValue));
    
    setMarks(prev => ({
      ...prev,
      [studentId]: finalValue
    }));
  };

  const handleSubmitAll = () => {
    // Check if all students have marks
    const allMarked = mockStudents.every(student => marks[student.id] > 0);
    
    if (!allMarked) {
      alert('Please enter marks for all students before submitting.');
      return;
    }
    
    if (confirm('Are you sure you want to submit all marks? This action cannot be undone.')) {
      alert('All marks submitted successfully!');
      router.push(`/teacher-dashboard-school-1234/test/${testId}/results`);
    }
  };

  // Filter students based on search
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate summary stats
  const totalMarked = Object.values(marks).filter(mark => mark > 0).length;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Checking</span>
        </button>
        
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Enter Marks</h1>
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            {testDetails.title} • Grade {testDetails.class}
          </p>
        </div>
      </div>

      {/* Test Info */}
      <div className="bg-white rounded-xl p-4 md:p-5 mb-6 shadow-sm border border-gray-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <BookOpen className="h-4 w-4 text-gray-500" />
              <span className="text-xs text-gray-500">Subject</span>
            </div>
            <div className="text-sm font-medium text-gray-900">{testDetails.subject}</div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Target className="h-4 w-4 text-gray-500" />
              <span className="text-xs text-gray-500">Total Marks</span>
            </div>
            <div className="text-sm font-medium text-gray-900">{testDetails.totalMarks}</div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Award className="h-4 w-4 text-gray-500" />
              <span className="text-xs text-gray-500">Passing Marks</span>
            </div>
            <div className="text-sm font-medium text-gray-900">{testDetails.passingMarks}</div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Users className="h-4 w-4 text-gray-500" />
              <span className="text-xs text-gray-500">Students</span>
            </div>
            <div className="text-sm font-medium text-gray-900">{testDetails.totalStudents}</div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl p-4 md:p-5 mb-6 shadow-sm border border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search students by name or roll number..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
            >
              <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
      </div>

      {/* Progress Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 md:p-5 mb-6 shadow-sm border border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-blue-700 font-medium mb-1">Progress</div>
            <div className="text-2xl font-bold text-blue-800">
              {totalMarked}/{mockStudents.length} students marked
            </div>
          </div>
          <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
            <Edit3 className="h-5 w-5 text-blue-600" />
          </div>
        </div>
        <div className="mt-3 w-full bg-blue-100 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(totalMarked / mockStudents.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Students Marks Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Roll No.
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Marks
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Obtain Marks
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Percentage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredStudents.map((student) => {
                const obtainedMarks = marks[student.id] || 0;
                const percentage = calculatePercentage(obtainedMarks);
                const status = getStatus(obtainedMarks);
                
                return (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{student.rollNumber}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                          <User className="h-4 w-4 text-gray-500" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{student.name}</div>
                          <div className="text-xs text-gray-500">ID: {student.studentId}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{testDetails.totalMarks}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                          value={obtainedMarks === 0 ? '' : obtainedMarks}
                          onChange={(e) => handleMarkChange(student.id, e.target.value)}
                          placeholder="0"
                        />
                        <span className="text-sm text-gray-500">/ {testDetails.totalMarks}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm font-medium ${obtainedMarks > 0 ? 'text-gray-900' : 'text-gray-400'}`}>
                        {obtainedMarks > 0 ? `${percentage.toFixed(1)}%` : '--'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(status)}`}>
                        {getStatusIcon(status)}
                        {getStatusText(status)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards View */}
        <div className="md:hidden divide-y divide-gray-200">
          {filteredStudents.map((student) => {
            const obtainedMarks = marks[student.id] || 0;
            const percentage = calculatePercentage(obtainedMarks);
            const status = getStatus(obtainedMarks);
            
            return (
              <div key={student.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <User className="h-5 w-5 text-gray-500" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-500">Roll: {student.rollNumber}</div>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(status)}`}>
                    {getStatusIcon(status)}
                    {getStatusText(status)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Total Marks</div>
                    <div className="text-sm font-semibold">{testDetails.totalMarks}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">Percentage</div>
                    <div className={`text-sm font-semibold ${obtainedMarks > 0 ? 'text-gray-900' : 'text-gray-400'}`}>
                      {obtainedMarks > 0 ? `${percentage.toFixed(1)}%` : '--'}
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="text-xs text-gray-500 mb-2">Obtain Marks</div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                      value={obtainedMarks === 0 ? '' : obtainedMarks}
                      onChange={(e) => handleMarkChange(student.id, e.target.value)}
                      placeholder="0"
                    />
                    <span className="text-sm text-gray-500">/ {testDetails.totalMarks}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredStudents.length === 0 && (
          <div className="p-8 text-center">
            <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <Users className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No students found</h3>
            <p className="text-gray-600">Try adjusting your search</p>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mb-6 bg-white rounded-xl p-4 shadow-sm border border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Status Guide</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
              <Clock className="h-3.5 w-3.5" />
              Pending
            </span>
            <span className="text-xs text-gray-500">No marks entered</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Star className="h-3.5 w-3.5" />
              Excellent
            </span>
            <span className="text-xs text-gray-500">85% or above</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
              <CheckCircle className="h-3.5 w-3.5" />
              Pass
            </span>
            <span className="text-xs text-gray-500">{testDetails.passingMarks} marks or above</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
              <Award className="h-3.5 w-3.5" />
              Fail
            </span>
            <span className="text-xs text-gray-500">Below {testDetails.passingMarks} marks</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => router.back()}
          className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmitAll}
          disabled={totalMarked < mockStudents.length}
          className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
            totalMarked < mockStudents.length
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white hover:from-emerald-700 hover:to-emerald-600 shadow-sm hover:shadow-md'
          }`}
        >
          Submit All Marks
        </button>
      </div>
    </div>
  );
}