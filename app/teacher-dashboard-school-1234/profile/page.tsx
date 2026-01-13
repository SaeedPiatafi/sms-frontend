// app/teacher-dashboard/profile/page.tsx
'use client';

import {
  User,
  Calendar,
  Phone,
  Mail,
  Home,
  Briefcase,
  GraduationCap,
  MapPin,
  Shield,
  Award,
  BookOpen,
  Clock,
} from 'lucide-react';

export default function TeacherProfilePage() {
  // Teacher profile data
  const profileData = {
    personalInfo: {
      fullName: 'Dr. Sarah Williams',
      dateOfBirth: 'March 22, 1985',
      gender: 'Female',
      employeeId: 'TEA-2023-045',
    },
    contactInfo: {
      email: 'sarah.williams@ibaschool.edu',
      phone: '+91 98765 43210',
      emergencyContact: '+91 98765 43212',
    },
    addressInfo: {
      address: '456 Knowledge Lane',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
    },
    professionalInfo: {
      department: 'Science Department',
      designation: 'Senior Teacher',
      joiningDate: 'August 15, 2015',
      qualification: 'M.Sc., B.Ed., Ph.D. in Physics',
    },
    teachingInfo: {
      subjects: ['Physics', 'Mathematics'],
      classes: ['10A', '10B', '11A', '12A'],
      totalExperience: '15 years',
      currentWorkload: '28 hours/week',
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-10 w-10 rounded-lg bg-[#2563EB] flex items-center justify-center">
            <User className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Teacher Profile</h1>
            <p className="text-gray-600 mt-1">View your professional information</p>
          </div>
        </div>
        <div className="mt-2 text-sm text-gray-600">
          Employee ID: {profileData.personalInfo.employeeId} • {profileData.professionalInfo.designation}
        </div>
      </div>

      {/* Profile Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="rounded-xl bg-white border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <User className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Full Name</div>
                  <div className="text-gray-900 font-medium">{profileData.personalInfo.fullName}</div>
                </div>
                <User className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Date of Birth</div>
                  <div className="text-gray-900 font-medium">{profileData.personalInfo.dateOfBirth}</div>
                </div>
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Gender</div>
                  <div className="text-gray-900 font-medium">{profileData.personalInfo.gender}</div>
                </div>
                <User className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Employee ID</div>
                  <div className="text-gray-900 font-medium">{profileData.personalInfo.employeeId}</div>
                </div>
                <Award className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="rounded-xl bg-white border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Phone className="h-5 w-5 text-green-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Contact Information</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Email Address</div>
                  <div className="text-gray-900 font-medium">{profileData.contactInfo.email}</div>
                </div>
                <Mail className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Phone Number</div>
                  <div className="text-gray-900 font-medium">{profileData.contactInfo.phone}</div>
                </div>
                <Phone className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Emergency Contact</div>
                  <div className="text-gray-900 font-medium">{profileData.contactInfo.emergencyContact}</div>
                </div>
                <Shield className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Address Information */}
        <div className="rounded-xl bg-white border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Home className="h-5 w-5 text-amber-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Address Information</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Address</div>
                  <div className="text-gray-900 font-medium">{profileData.addressInfo.address}</div>
                </div>
                <MapPin className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">City</div>
                  <div className="text-gray-900 font-medium">{profileData.addressInfo.city}</div>
                </div>
                <Home className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">State & Pincode</div>
                  <div className="text-gray-900 font-medium">
                    {profileData.addressInfo.state} - {profileData.addressInfo.pincode}
                  </div>
                </div>
                <MapPin className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Professional Information */}
        <div className="rounded-xl bg-white border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-purple-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Professional Information</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Department</div>
                  <div className="text-gray-900 font-medium">{profileData.professionalInfo.department}</div>
                </div>
                <GraduationCap className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Designation</div>
                  <div className="text-gray-900 font-medium">{profileData.professionalInfo.designation}</div>
                </div>
                <Briefcase className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Joining Date</div>
                  <div className="text-gray-900 font-medium">{profileData.professionalInfo.joiningDate}</div>
                </div>
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Qualification</div>
                  <div className="text-gray-900 font-medium">{profileData.professionalInfo.qualification}</div>
                </div>
                <Award className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Teaching Information */}
        <div className="rounded-xl bg-white border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-indigo-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Teaching Information</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Subjects</div>
                  <div className="text-gray-900 font-medium">
                    {profileData.teachingInfo.subjects.join(', ')}
                  </div>
                </div>
                <BookOpen className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Classes/Grades</div>
                  <div className="text-gray-900 font-medium">
                    {profileData.teachingInfo.classes.join(', ')}
                  </div>
                </div>
                <GraduationCap className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Total Experience</div>
                  <div className="text-gray-900 font-medium">{profileData.teachingInfo.totalExperience}</div>
                </div>
                <Clock className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Current Workload</div>
                  <div className="text-gray-900 font-medium">{profileData.teachingInfo.currentWorkload}</div>
                </div>
                <Briefcase className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Note Section */}
      <div className="mt-6 rounded-xl bg-blue-50 border border-blue-200 p-6">
        <div className="flex items-start gap-3">
          <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
            <div className="h-3 w-3 rounded-full bg-blue-600"></div>
          </div>
          <div className="flex-1">
            <div className="text-sm text-blue-800">
              For any updates to your professional information, please contact the Human Resources department.
              Teaching assignments and schedules are managed by the Academic Coordinator.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}