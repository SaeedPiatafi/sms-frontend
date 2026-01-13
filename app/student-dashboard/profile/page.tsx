// app/student-dashboard/profile/page.tsx
'use client';

import {
  User,
  Calendar,
  Phone,
  Mail,
  Home,
  Users,
  BookOpen,
  MapPin,
  Shield,
} from 'lucide-react';

export default function ProfilePage() {
  // Profile data
  const profileData = {
    personalInfo: {
      fullName: 'Alex Johnson',
      dateOfBirth: 'June 14, 2005',
      gender: 'Male',
      bloodGroup: 'O+',
    },
    contactInfo: {
      email: 'alex.johnson@ibaschool.edu',
      phone: '+91 98765 43210',
      emergencyContact: '+91 98765 43212',
    },
    addressInfo: {
      address: '123 Education Street',
      city: 'Mumbai',
      state: 'Maharashtra',
    },
    guardianInfo: {
      name: 'Robert Johnson',
      phone: '+91 98765 43211',
      email: 'robert.johnson@email.com',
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
            <h1 className="text-2xl font-bold text-gray-900">Student Profile</h1>
            <p className="text-gray-600 mt-1">View your personal information</p>
          </div>
        </div>
        <div className="mt-2 text-sm text-gray-600">
          Roll #24 • Class 10 • Section A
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
                <Users className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Blood Group</div>
                  <div className="text-gray-900 font-medium">{profileData.personalInfo.bloodGroup}</div>
                </div>
                <BookOpen className="h-5 w-5 text-gray-400" />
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
                  <div className="text-sm text-gray-500">State</div>
                  <div className="text-gray-900 font-medium">{profileData.addressInfo.state}</div>
                </div>
                <MapPin className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Guardian Information */}
        <div className="rounded-xl bg-white border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Users className="h-5 w-5 text-purple-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Guardian Information</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Guardian Name</div>
                  <div className="text-gray-900 font-medium">{profileData.guardianInfo.name}</div>
                </div>
                <User className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Guardian Phone</div>
                  <div className="text-gray-900 font-medium">{profileData.guardianInfo.phone}</div>
                </div>
                <Phone className="h-5 w-5 text-gray-400" />
              </div>

              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm text-gray-500">Guardian Email</div>
                  <div className="text-gray-900 font-medium">{profileData.guardianInfo.email}</div>
                </div>
                <Mail className="h-5 w-5 text-gray-400" />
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
              For any updates to your personal information, please contact the school administration office.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}