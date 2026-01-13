'use client';

import { 
  Award,
  TrendingUp,
  Calendar,
  UserCheck,
  Target,
} from 'lucide-react';

export default function TeacherDashboardPage() {
  // Stats data with the exact values you specified
  const stats = [
    { 
      id: 1, 
      label: 'Attendance Rate', 
      value: '96.2%', 
      icon: UserCheck,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      detail: 'Top 10%',
    },
    { 
      id: 2, 
      label: 'Rank', 
      value: '#3', 
      icon: Award,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100',
      detail: 'Top 10%',
    },
    { 
      id: 3, 
      label: 'Engagement', 
      value: '88.5%', 
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      detail: '+3.4%',
    },
    { 
      id: 4, 
      label: 'Today Classes', 
      value: '4', 
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      detail: 'Scheduled',
    },
    { 
      id: 5, 
      label: 'Avg. Test Score', 
      value: '85.7%', 
      icon: Target,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      detail: '+2.1%',
    },
  ];

  // Current time
  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });
  
  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long',
    year: 'numeric',
    month: 'long', 
    day: 'numeric' 
  });

  // Timetable data for teachers (showing their classes)
  const timetableData = [
    { time: '08:00 - 08:45', class: 'Grade 10-A', subject: 'Mathematics' },
    { time: '08:45 - 09:30', class: 'Grade 10-B', subject: 'Mathematics' },
    { time: '09:30 - 10:15', class: 'Grade 11-A', subject: 'Advanced Math' },
    { time: '10:15 - 10:45', class: 'Break', subject: '-' },
    { time: '10:45 - 11:30', class: 'Grade 10-A', subject: 'Mathematics' },
    { time: '11:30 - 12:15', class: 'Grade 9-C', subject: 'Mathematics' },
    { time: '12:15 - 13:00', class: 'Lunch Break', subject: '-' },
    { time: '13:00 - 13:45', class: 'Grade 12-A', subject: 'Advanced Math' },
    { time: '13:45 - 14:30', class: 'Grade 11-B', subject: 'Physics' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Welcome back, Dr. Johnson! 👨‍🏫
            </h1>
            <p className="text-blue-100">
              You are Mathematics teacher. You have <span className="font-semibold">4 classes today</span>.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="text-right">
              <div className="text-3xl font-bold">{currentTime}</div>
              <div className="text-blue-100">{currentDate}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div 
              key={stat.id}
              className="bg-white p-4 rounded-xl border border-gray-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                  {stat.detail}
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Timetable Table */}
      <div className="rounded-2xl bg-white p-6 border border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
            <Calendar className="h-5 w-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Today's Timetable</h2>
            <p className="text-gray-600 text-sm">{currentDate}</p>
          </div>
        </div>

        {/* Mobile View - Simple List */}
        <div className="lg:hidden">
          <div className="space-y-3">
            {timetableData.map((item, index) => (
              <div 
                key={index}
                className="rounded-lg border border-gray-200 p-4 hover:border-blue-300 transition-colors"
              >
                <div className="flex flex-col">
                  {/* Time */}
                  <div className="text-sm font-medium text-blue-600 mb-1">
                    {item.time}
                  </div>
                  
                  {/* Class and Subject */}
                  <div className="text-base font-semibold text-gray-900 mb-1">
                    {item.subject}
                  </div>
                  
                  {/* Class */}
                  <div className="text-sm text-gray-600">
                    {item.class}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop View - Simple Table */}
        <div className="hidden lg:block">
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                      Class
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                      Subject
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {timetableData.map((item, index) => (
                    <tr 
                      key={index}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {item.time}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm font-medium text-gray-900">
                          {item.class}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-600">
                          {item.subject}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Current Time Indicator */}
        <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-blue-700">Current Time: {currentTime}</span>
            </div>
            <div className="text-right">
              <span className="text-sm text-blue-700">Next class in 45 mins</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}