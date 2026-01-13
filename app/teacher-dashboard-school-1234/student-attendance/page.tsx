// app/attendance/page.jsx
"use client";

import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, LogOut, Users, Calendar, Save, RefreshCw } from 'lucide-react';

export default function AttendancePage() {
  // Mock student data
  const initialStudents = [
    { id: 1, name: "John Smith", status: "present" },
    { id: 2, name: "Emma Johnson", status: "present" },
    { id: 3, name: "Michael Brown", status: "absent" },
    { id: 4, name: "Sophia Williams", status: "late" },
    { id: 5, name: "Daniel Miller", status: "leave" },
    { id: 6, name: "Olivia Davis", status: "present" },
    { id: 7, name: "James Wilson", status: "present" },
    { id: 8, name: "Ava Martinez", status: "absent" },
    { id: 9, name: "William Taylor", status: "present" },
    { id: 10, name: "Isabella Anderson", status: "late" },
    { id: 11, name: "Benjamin Thomas", status: "present" },
    { id: 12, name: "Mia Jackson", status: "present" },
    { id: 13, name: "Lucas White", status: "leave" },
    { id: 14, name: "Charlotte Harris", status: "present" },
    { id: 15, name: "Henry Martin", status: "absent" },
  ];

  // State management
  const [students, setStudents] = useState(initialStudents);
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    present: 0,
    absent: 0,
    late: 0,
    leave: 0
  });

  // Calculate stats when students or their status changes
  useEffect(() => {
    const total = students.length;
    const present = students.filter(s => s.status === "present").length;
    const absent = students.filter(s => s.status === "absent").length;
    const late = students.filter(s => s.status === "late").length;
    const leave = students.filter(s => s.status === "leave").length;
    
    setStats({ total, present, absent, late, leave });
  }, [students]);

  // Handle status change for a student
  const handleStatusChange = (studentId, newStatus) => {
    setStudents(prev => prev.map(student => 
      student.id === studentId ? { ...student, status: newStatus } : student
    ));
  };

  // Handle submit attendance
  const handleSubmitAttendance = () => {
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
      
      // Log attendance data (in real app, send to backend)
      console.log("Attendance submitted:", {
        date: attendanceDate,
        students: students.map(s => ({ id: s.id, name: s.name, status: s.status }))
      });
    }, 1000);
  };

  // Reset all to default
  const handleReset = () => {
    setStudents(initialStudents);
  };

  // Mark all as present
  const handleMarkAllPresent = () => {
    setStudents(prev => prev.map(student => ({ ...student, status: "present" })));
  };

  // Mark all as absent
  const handleMarkAllAbsent = () => {
    setStudents(prev => prev.map(student => ({ ...student, status: "absent" })));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Attendance Management System</h1>
          <p className="text-gray-600 mt-2">Mark and submit student attendance for today</p>
        </header>

        {/* Date Selection */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="text-indigo-600" size={24} />
              <span className="text-lg font-medium text-gray-700">Attendance Date:</span>
              <input 
                type="date" 
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <Users className="text-indigo-600" size={24} />
              <span className="text-lg font-medium text-gray-700">Class: <span className="font-bold">10A</span></span>
            </div>
          </div>
        </div>

        {/* Stats Section - Full Width */}
        <div className="w-full mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Attendance Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Total Students */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Students</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stats.total}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="text-blue-600" size={24} />
                </div>
              </div>
            </div>
            
            {/* Present */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Present</p>
                  <p className="text-3xl font-bold text-green-600 mt-1">{stats.present}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle className="text-green-600" size={24} />
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500">
                {stats.total > 0 ? `${Math.round((stats.present / stats.total) * 100)}%` : "0%"}
              </div>
            </div>
            
            {/* Absent */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Absent</p>
                  <p className="text-3xl font-bold text-red-600 mt-1">{stats.absent}</p>
                </div>
                <div className="p-3 bg-red-100 rounded-lg">
                  <XCircle className="text-red-600" size={24} />
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500">
                {stats.total > 0 ? `${Math.round((stats.absent / stats.total) * 100)}%` : "0%"}
              </div>
            </div>
            
            {/* Late */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Late</p>
                  <p className="text-3xl font-bold text-yellow-600 mt-1">{stats.late}</p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Clock className="text-yellow-600" size={24} />
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500">
                {stats.total > 0 ? `${Math.round((stats.late / stats.total) * 100)}%` : "0%"}
              </div>
            </div>
            
            {/* Leave */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Leave</p>
                  <p className="text-3xl font-bold text-blue-600 mt-1">{stats.leave}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <LogOut className="text-blue-600" size={24} />
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500">
                {stats.total > 0 ? `${Math.round((stats.leave / stats.total) * 100)}%` : "0%"}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="w-full mb-6">
          <div className="bg-white rounded-xl shadow-md p-5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Quick Actions</h3>
                <p className="text-gray-600 text-sm">Update attendance status for multiple students at once</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={handleMarkAllPresent}
                  className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium hover:bg-green-200 transition flex items-center gap-2"
                >
                  <CheckCircle size={18} />
                  Mark All Present
                </button>
                <button 
                  onClick={handleMarkAllAbsent}
                  className="px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition flex items-center gap-2"
                >
                  <XCircle size={18} />
                  Mark All Absent
                </button>
                <button 
                  onClick={handleReset}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition flex items-center gap-2"
                >
                  <RefreshCw size={18} />
                  Reset All
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="w-full">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Student Attendance</h2>
                <p className="text-gray-600 text-sm">Select attendance status for each student</p>
              </div>
              <div className="flex items-center gap-4">
                {showSuccess && (
                  <div className="p-2 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={18} />
                    <span className="text-green-700 text-sm font-medium">Attendance submitted!</span>
                  </div>
                )}
                <button 
                  onClick={handleSubmitAttendance}
                  disabled={isSubmitting}
                  className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition flex items-center gap-2 disabled:opacity-70"
                >
                  <Save size={18} />
                  {isSubmitting ? "Submitting..." : "Submit Attendance"}
                </button>
              </div>
            </div>
            
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-4 px-6 text-left text-sm font-semibold text-gray-900 uppercase tracking-wider">Student Name</th>
                    <th className="py-4 px-6 text-left text-sm font-semibold text-gray-900 uppercase tracking-wider w-64">Mark Attendance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {students.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center mr-4">
                            <span className="text-indigo-800 font-bold">
                              {student.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{student.name}</div>
                            <div className="text-sm text-gray-500">
                              {student.status === "present" && <span className="text-green-600">Present</span>}
                              {student.status === "absent" && <span className="text-red-600">Absent</span>}
                              {student.status === "late" && <span className="text-yellow-600">Late</span>}
                              {student.status === "leave" && <span className="text-blue-600">On Leave</span>}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="relative">
                          <select
                            value={student.status}
                            onChange={(e) => handleStatusChange(student.id, e.target.value)}
                            className="block w-full px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 appearance-none"
                          >
                            <option value="select" disabled>Select Status</option>
                            <option value="present">Present</option>
                            <option value="absent">Absent</option>
                            <option value="late">Late</option>
                            <option value="leave">Leave</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                            </svg>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Table Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t flex justify-between items-center">
              <div className="text-sm text-gray-600">
                Showing <span className="font-semibold">{students.length}</span> students
              </div>
              <div className="flex items-center gap-6">
                <div className="text-sm text-gray-600">
                  <span className="font-semibold">Summary:</span> 
                  <span className="text-green-600 ml-2">{stats.present} Present</span>, 
                  <span className="text-red-600 ml-2">{stats.absent} Absent</span>, 
                  <span className="text-yellow-600 ml-2">{stats.late} Late</span>, 
                  <span className="text-blue-600 ml-2">{stats.leave} Leave</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-8 p-5 bg-white rounded-xl shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Attendance Status Legend</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center p-3 bg-green-50 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-green-500 mr-3"></div>
              <div>
                <span className="font-medium text-gray-800">Present</span>
                <p className="text-sm text-gray-600">Student attended the class</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-red-50 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-red-500 mr-3"></div>
              <div>
                <span className="font-medium text-gray-800">Absent</span>
                <p className="text-sm text-gray-600">Student did not attend</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-yellow-500 mr-3"></div>
              <div>
                <span className="font-medium text-gray-800">Late</span>
                <p className="text-sm text-gray-600">Student arrived late</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-blue-50 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-blue-500 mr-3"></div>
              <div>
                <span className="font-medium text-gray-800">Leave</span>
                <p className="text-sm text-gray-600">Student on approved leave</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-8 p-4 bg-white rounded-xl shadow-sm border text-center">
          <p className="text-gray-600 text-sm">
            <span className="font-medium">Note:</span> Attendance records are final once submitted. Please verify all entries before submitting.
          </p>
        </div>
      </div>
    </div>
  );
}