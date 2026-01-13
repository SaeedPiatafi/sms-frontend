// app/student-dashboard/timetable/page.tsx
'use client';

import { useState } from 'react';
import {
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
  Users,
  BookOpen,
} from 'lucide-react';

export default function TimetablePage() {
  const [selectedDay, setSelectedDay] = useState<number>(0); // 0 = Monday, 5 = Saturday

  // Days of the week
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const fullDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Subject data
  const subjects = [
    { id: 1, name: 'Mathematics', teacher: 'Mr. Sharma' },
    { id: 2, name: 'Science', teacher: 'Mrs. Gupta' },
    { id: 3, name: 'English', teacher: 'Ms. Johnson' },
    { id: 4, name: 'Computer Science', teacher: 'Mr. Ahmed' },
    { id: 5, name: 'Social Studies', teacher: 'Mrs. Khan' },
    { id: 6, name: 'Physics', teacher: 'Dr. Patel' },
    { id: 7, name: 'Physical Education', teacher: 'Coach Singh' },
    { id: 8, name: 'Art', teacher: 'Ms. Rodriguez' },
  ];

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

  // Daily timetable data for each day
  const dailyTimetables = [
    // Monday
    [
      { subjectId: 1, period: 'Period 1' },
      { subjectId: 1, period: 'Period 2' },
      { subjectId: 2, period: 'Period 3' },
      { subjectId: 2, period: 'Period 4' },
      { type: 'break' },
      { subjectId: 3, period: 'Period 5' },
      { subjectId: 4, period: 'Period 6' },
      { type: 'lunch' },
      { subjectId: 5, period: 'Period 8' },
      { subjectId: 6, period: 'Period 9' },
      null,
    ],
    // Tuesday
    [
      { subjectId: 2, period: 'Period 1' },
      { subjectId: 2, period: 'Period 2' },
      { subjectId: 5, period: 'Period 3' },
      { subjectId: 5, period: 'Period 4' },
      { type: 'break' },
      { subjectId: 1, period: 'Period 5' },
      { subjectId: 1, period: 'Period 6' },
      { type: 'lunch' },
      { subjectId: 6, period: 'Period 8' },
      { subjectId: 6, period: 'Period 9' },
      null,
    ],
    // Wednesday
    [
      { subjectId: 3, period: 'Period 1' },
      { subjectId: 3, period: 'Period 2' },
      { subjectId: 4, period: 'Period 3' },
      { subjectId: 4, period: 'Period 4' },
      { type: 'break' },
      { subjectId: 7, period: 'Period 5' },
      { subjectId: 7, period: 'Period 6' },
      { type: 'lunch' },
      { subjectId: 8, period: 'Period 8' },
      { subjectId: 8, period: 'Period 9' },
      null,
    ],
    // Thursday
    [
      { subjectId: 1, period: 'Period 1' },
      { subjectId: 1, period: 'Period 2' },
      { subjectId: 6, period: 'Period 3' },
      { subjectId: 6, period: 'Period 4' },
      { type: 'break' },
      { subjectId: 2, period: 'Period 5' },
      { subjectId: 2, period: 'Period 6' },
      { type: 'lunch' },
      { subjectId: 5, period: 'Period 8' },
      { subjectId: 5, period: 'Period 9' },
      null,
    ],
    // Friday
    [
      { subjectId: 4, period: 'Period 1' },
      { subjectId: 4, period: 'Period 2' },
      { subjectId: 3, period: 'Period 3' },
      { subjectId: 3, period: 'Period 4' },
      { type: 'break' },
      { subjectId: 1, period: 'Period 5' },
      { subjectId: 1, period: 'Period 6' },
      { type: 'lunch' },
      { subjectId: 7, period: 'Period 8' },
      { subjectId: 7, period: 'Period 9' },
      null,
    ],
    // Saturday
    [
      { subjectId: 2, period: 'Period 1' },
      { subjectId: 2, period: 'Period 2' },
      { subjectId: 5, period: 'Period 3' },
      { subjectId: 5, period: 'Period 4' },
      { type: 'break' },
      { subjectId: 6, period: 'Period 5' },
      { subjectId: 6, period: 'Period 6' },
      null,
      null,
      null,
      null,
    ],
  ];

  // Get subject by ID
  const getSubjectById = (id: number) => {
    return subjects.find(subject => subject.id === id);
  };

  // Get today's classes for selected day
  const getTodaysClasses = () => {
    return dailyTimetables[selectedDay] || [];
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
        {/* Day Navigation */}
        <div className="bg-white rounded-xl p-4 mb-6 border border-gray-200">
          {/* Main Navigation - Shows day name with arrows */}
          <div className="mb-4">
            <div className="flex items-center justify-between">
              <button
                onClick={handlePreviousDay}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Previous</span>
              </button>
              
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">{fullDays[selectedDay]}</div>
                <div className="text-sm text-gray-600">Daily Schedule</div>
              </div>
              
              <button
                onClick={handleNextDay}
                className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Day Selector Tabs - Hidden on mobile, shown on desktop */}
          <div className="hidden sm:flex justify-center mb-6">
            <div className="inline-flex bg-gray-100 rounded-lg p-1">
              {days.map((day, index) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(index)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedDay === index
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile View - Cards for each time slot */}
          <div className="sm:hidden space-y-3">
            {timeSlots.map((timeSlot, index) => {
              const classSlot = todaysClasses[index];
              
              if (!classSlot) {
                return (
                  <div key={timeSlot.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-gray-900">{timeSlot.period}</div>
                        <div className="text-sm text-gray-600">{timeSlot.range}</div>
                      </div>
                      <div className="text-gray-400 text-sm">No Class</div>
                    </div>
                  </div>
                );
              }

              if (classSlot.type === 'break' || classSlot.type === 'lunch') {
                return (
                  <div key={timeSlot.id} className={`border border-gray-200 rounded-lg p-4 ${
                    classSlot.type === 'break' ? 'bg-amber-50' : 'bg-green-50'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Clock className={`w-4 h-4 ${
                          classSlot.type === 'break' ? 'text-amber-600' : 'text-green-600'
                        }`} />
                        <div>
                          <div className="font-bold text-gray-900">{timeSlot.period}</div>
                          <div className="text-sm text-gray-600">{timeSlot.range}</div>
                        </div>
                      </div>
                      <div className={`text-sm font-medium ${
                        classSlot.type === 'break' ? 'text-amber-700' : 'text-green-700'
                      }`}>
                        {classSlot.type === 'break' ? 'Break' : 'Lunch'}
                      </div>
                    </div>
                  </div>
                );
              }

              const subject = getSubjectById(classSlot.subjectId!);
              
              return (
                <div key={timeSlot.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-gray-900">{timeSlot.period}</div>
                        <div className="text-sm text-gray-600">{timeSlot.range}</div>
                      </div>
                      <div className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                        Class
                      </div>
                    </div>
                    
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center">
                          <BookOpen className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">{subject?.name}</div>
                          <div className="text-sm text-gray-600 flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {subject?.teacher}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop View - Clean Table */}
          <div className="hidden sm:block overflow-x-auto">
            <div className="min-w-full">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 bg-gray-50">Time</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 bg-gray-50">Period</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 bg-gray-50">Subject</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 bg-gray-50">Teacher</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {timeSlots.map((timeSlot, index) => {
                    const classSlot = todaysClasses[index];
                    
                    if (!classSlot) {
                      return (
                        <tr key={timeSlot.id} className="hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="text-sm font-medium text-gray-900">{timeSlot.range}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm text-gray-600">{timeSlot.period}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm text-gray-500 italic">No Class</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm text-gray-500">-</div>
                          </td>
                        </tr>
                      );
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

                    const subject = getSubjectById(classSlot.subjectId!);
                    
                    return (
                      <tr key={timeSlot.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="text-sm font-medium text-gray-900">{timeSlot.range}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-sm text-gray-600">{timeSlot.period}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-900">{subject?.name}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-sm text-gray-600 flex items-center gap-2">
                            <Users className="h-3 w-3" />
                            {subject?.teacher}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Navigation Buttons at Bottom */}
          <div className="flex justify-center mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-4">
              <button
                onClick={handlePreviousDay}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Day
              </button>
              <div className="text-sm text-gray-600 hidden sm:block">
                {selectedDay + 1} of {days.length} days
              </div>
              <button
                onClick={handleNextDay}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"
              >
                Next Day
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}