'use client';

import { useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  BookOpen,
} from 'lucide-react';

export default function TeacherTimetablePage() {
  const [selectedDay, setSelectedDay] = useState<number>(0); // 0 = Monday, 5 = Saturday

  // Days of the week
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const fullDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Time slots with ranges
  const timeSlots = [
    { id: 1, range: '8:00 - 8:45', period: 'Period 1' },
    { id: 2, range: '8:45 - 9:30', period: 'Period 2' },
    { id: 3, range: '9:30 - 10:15', period: 'Period 3' },
    { id: 4, range: '10:15 - 11:00', period: 'Period 4' },
    { id: 5, range: '11:00 - 11:15', period: 'Break' },
    { id: 6, range: '11:15 - 12:00', period: 'Period 5' },
    { id: 7, range: '12:00 - 12:45', period: 'Period 6' },
    { id: 8, range: '12:45 - 1:30', period: 'Period 7' },
    { id: 9, range: '1:30 - 2:15', period: 'Lunch' },
    { id: 10, range: '2:15 - 3:00', period: 'Period 8' },
    { id: 11, range: '3:00 - 3:45', period: 'Period 9' },
  ];

  // Teacher's daily timetable data
  const teacherTimetables = [
    // Monday
    [
      { class: 'Grade 10-A', subject: 'Mathematics' },
      { class: 'Grade 10-B', subject: 'Mathematics' },
      { class: 'Grade 11-A', subject: 'Advanced Math' },
      { type: 'break' },
      { class: 'Grade 10-A', subject: 'Mathematics' },
      { class: 'Grade 9-C', subject: 'Mathematics' },
      { type: 'lunch' },
      { class: 'Grade 12-A', subject: 'Advanced Math' },
      { class: 'Grade 11-B', subject: 'Physics' },
      null,
      null,
    ],
    // Tuesday
    [
      { class: 'Grade 11-B', subject: 'Physics' },
      { class: 'Grade 11-B', subject: 'Physics' },
      { class: 'Grade 10-C', subject: 'Mathematics' },
      { class: 'Grade 10-C', subject: 'Mathematics' },
      { type: 'break' },
      { class: 'Grade 12-B', subject: 'Advanced Math' },
      { type: 'lunch' },
      { class: 'Grade 9-A', subject: 'Mathematics' },
      { class: 'Grade 9-A', subject: 'Mathematics' },
      null,
      null,
    ],
    // Wednesday
    [
      { class: 'Grade 10-A', subject: 'Mathematics' },
      { class: 'Grade 10-A', subject: 'Mathematics' },
      { class: 'Grade 11-A', subject: 'Advanced Math' },
      { class: 'Grade 11-A', subject: 'Advanced Math' },
      { type: 'break' },
      { class: 'Grade 9-B', subject: 'Mathematics' },
      { type: 'lunch' },
      { class: 'Grade 12-A', subject: 'Advanced Math' },
      { class: 'Grade 12-A', subject: 'Advanced Math' },
      null,
      null,
    ],
    // Thursday
    [
      { class: 'Grade 9-C', subject: 'Mathematics' },
      { class: 'Grade 9-C', subject: 'Mathematics' },
      { class: 'Grade 11-B', subject: 'Physics' },
      { class: 'Grade 11-B', subject: 'Physics' },
      { type: 'break' },
      { class: 'Grade 10-B', subject: 'Mathematics' },
      { type: 'lunch' },
      { class: 'Grade 12-B', subject: 'Advanced Math' },
      { class: 'Grade 12-B', subject: 'Advanced Math' },
      null,
      null,
    ],
    // Friday
    [
      { class: 'Grade 12-A', subject: 'Advanced Math' },
      { class: 'Grade 12-A', subject: 'Advanced Math' },
      { class: 'Grade 10-C', subject: 'Mathematics' },
      { class: 'Grade 10-C', subject: 'Mathematics' },
      { type: 'break' },
      { class: 'Grade 9-A', subject: 'Mathematics' },
      { type: 'lunch' },
      { class: 'Grade 11-A', subject: 'Advanced Math' },
      { class: 'Grade 11-A', subject: 'Advanced Math' },
      null,
      null,
    ],
    // Saturday
    [
      { class: 'Grade 10-B', subject: 'Mathematics' },
      { class: 'Grade 10-B', subject: 'Mathematics' },
      { class: 'Grade 9-B', subject: 'Mathematics' },
      { class: 'Grade 9-B', subject: 'Mathematics' },
      { type: 'break' },
      { class: 'Grade 11-B', subject: 'Physics' },
      { class: 'Grade 11-B', subject: 'Physics' },
      null,
      null,
      null,
      null,
    ],
  ];

  // Get today's classes for selected day
  const getTodaysClasses = () => {
    return teacherTimetables[selectedDay] || [];
  };

  const todaysClasses = getTodaysClasses();

  // Handle day navigation
  const handlePreviousDay = () => {
    setSelectedDay(prev => (prev === 0 ? 5 : prev - 1));
  };

  const handleNextDay = () => {
    setSelectedDay(prev => (prev === 5 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
       

        {/* Day Navigation - Mobile Optimized */}
        <div className="bg-white rounded-xl p-4 mb-6 border border-gray-200">
          {/* Main Day Navigation */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <button
                onClick={handlePreviousDay}
                className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 hover:bg-gray-200"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              
              <div className="text-center flex-1 px-4">
                <div className="text-lg font-bold text-gray-900">{fullDays[selectedDay]}</div>
                <div className="text-sm text-gray-600">Daily Schedule</div>
              </div>
              
              <button
                onClick={handleNextDay}
                className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-600 hover:bg-blue-700"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Day Tabs - Scrollable on Mobile */}
          <div className="mb-6">
            <div className="flex overflow-x-auto pb-2 -mx-1 px-1">
              {days.map((day, index) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(index)}
                  className={`flex-shrink-0 px-4 py-2 mx-1 rounded-lg text-sm font-medium transition-colors ${
                    selectedDay === index
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile View - Optimized Cards */}
          <div className="sm:hidden">
            <div className="space-y-3">
              {timeSlots.map((timeSlot, index) => {
                const classSlot = todaysClasses[index];
                
                if (!classSlot) {
                  return null; // Don't show empty slots
                }

                if (classSlot.type === 'break' || classSlot.type === 'lunch') {
                  return (
                    <div 
                      key={timeSlot.id} 
                      className={`flex items-center p-4 rounded-lg ${
                        classSlot.type === 'break' ? 'bg-amber-50 border border-amber-200' : 'bg-green-50 border border-green-200'
                      }`}
                    >
                      <div className="flex-shrink-0 mr-4">
                        <Clock className={`w-5 h-5 ${
                          classSlot.type === 'break' ? 'text-amber-600' : 'text-green-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{timeSlot.period}</div>
                        <div className="text-sm text-gray-600">{timeSlot.range}</div>
                      </div>
                      <div className={`text-sm font-medium ${
                        classSlot.type === 'break' ? 'text-amber-700' : 'text-green-700'
                      }`}>
                        {classSlot.type === 'break' ? 'Break' : 'Lunch'}
                      </div>
                    </div>
                  );
                }
                
                return (
                  <div key={timeSlot.id} className="bg-white rounded-lg p-4 border border-gray-200">
                    {/* Time and Period Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="w-2 h-8 bg-blue-600 rounded mr-3"></div>
                        <div>
                          <div className="font-bold text-gray-900">{timeSlot.period}</div>
                          <div className="text-sm text-gray-600">{timeSlot.range}</div>
                        </div>
                      </div>
                      <div className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded">
                        Class
                      </div>
                    </div>
                    
                    {/* Subject and Class Details */}
                    <div className="flex items-start pt-3 border-t border-gray-100">
                      <div className="flex-shrink-0 mr-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                          <BookOpen className="w-5 h-5 text-blue-600" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-gray-900 truncate">{classSlot.subject}</div>
                        <div className="text-sm text-gray-600 mt-1 truncate">{classSlot.class}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop View - Clean Table */}
          <div className="hidden sm:block overflow-x-auto">
            <div className="min-w-full">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 bg-gray-50">Time</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 bg-gray-50">Period</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 bg-gray-50">Class</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 bg-gray-50">Subject</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {timeSlots.map((timeSlot, index) => {
                    const classSlot = todaysClasses[index];
                    
                    if (!classSlot) {
                      return null; // Don't show empty slots
                    }

                    if (classSlot.type === 'break' || classSlot.type === 'lunch') {
                      return (
                        <tr key={timeSlot.id} className={`${
                          classSlot.type === 'break' ? 'bg-amber-50' : 'bg-green-50'
                        }`}>
                          <td className="py-3 px-4">
                            <div className="text-sm font-medium text-gray-900">{timeSlot.range}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm font-medium text-gray-900">{timeSlot.period}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm font-medium text-gray-900">
                              {classSlot.type === 'break' ? 'Break' : 'Lunch'}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm text-gray-600">-</div>
                          </td>
                        </tr>
                      );
                    }
                    
                    return (
                      <tr key={timeSlot.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="text-sm font-medium text-gray-900">{timeSlot.range}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-sm text-gray-600">{timeSlot.period}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-900">{classSlot.class}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-sm text-gray-600">{classSlot.subject}</div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}