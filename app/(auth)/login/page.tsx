// app/login/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  School,
  ArrowRight,
  Key,
  Shield,
  Smartphone,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [formData, setFormData] = useState({
    user_id: '',
    email: '',
    password: ''
  });

  const userTypes = [
    { id: 'student', label: 'Student', description: 'Access your academic portal' },
    { id: 'parent', label: 'Parent', description: 'Track your child\'s progress' },
    { id: 'teacher', label: 'Teacher', description: 'Access teaching dashboard' },
    { id: 'admin', label: 'Administrator', description: 'School management system' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError('');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simple validation
    if (!formData.user_id || !formData.email || !formData.password) {
      setLoginError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    // For demo purposes, redirect to appropriate dashboard
    setIsLoading(false);
    router.push('/student-dashboard');
  };

  const handleForgotPassword = () => {
    // Add forgot password logic here
    alert('Password reset link will be sent to your registered email');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        {/* Logo & Header */}
        <div className="w-full max-w-md text-center mb-8">
          <div className="mb-6 flex justify-center">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg">
                <School className="h-7 w-7 text-white" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">IBA School</div>
                <div className="text-sm text-blue-600">Management System</div>
              </div>
            </Link>
          </div>
          
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2">
            <Shield className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Secure Login Portal</span>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="mt-2 text-gray-600">Sign in to access your school portal</p>
        </div>

        {/* Login Card */}
        <div className="w-full max-w-md">
          <div className="rounded-2xl bg-white p-8 shadow-2xl">
            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* User ID Field */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-900">
                  <User className="h-4 w-4 text-gray-500" />
                  User ID / Enrollment Number
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.user_id}
                    onChange={(e) => setFormData({...formData, user_id: e.target.value})}
                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 pl-11 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    placeholder="Enter your user ID"
                    required
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <Key className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Format: STU-2024-001 or ENR-2024-001
                </p>
              </div>

              {/* Email Field */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-900">
                  <Mail className="h-4 w-4 text-gray-500" />
                  Registered Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 pl-11 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    placeholder="student@ibaschool.edu"
                    required
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Use your school-provided email address
                </p>
              </div>

              {/* Password Field */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-900">
                    <Lock className="h-4 w-4 text-gray-500" />
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 pl-11 pr-11 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    placeholder="Enter your password"
                    required
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500"></div>
                    Minimum 8 characters with uppercase, lowercase & number
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {loginError && (
                <div className="rounded-xl bg-red-50 p-4">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                    <span className="text-sm text-red-700">{loginError}</span>
                  </div>
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-3.5 font-semibold text-white shadow-lg transition-all hover:from-blue-700 hover:to-blue-800 hover:shadow-xl disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    <ArrowRight className="h-5 w-5" />
                    Sign In to Portal
                  </>
                )}
              </button>
            </form>

            {/* Security Info */}
            <div className="mt-8 rounded-xl bg-blue-50 p-4">
              <div className="mb-3 flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <h4 className="font-medium text-gray-900">Security Tips</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Never share your login credentials with anyone
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Always logout after completing your session
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Access from secure devices only
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}