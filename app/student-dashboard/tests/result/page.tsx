// app/student-dashboard/tests/result/[id]/page.tsx
'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  Trophy,
  Target,
  BarChart3,
  Users,
  BookOpen,
  Download,
  Printer,
  Calendar,
  Clock,
  User,
} from 'lucide-react';

interface TestResult {
  id: number;
  title: string;
  description: string;
  subject: string;
  totalMarks: number;
  scoredMarks: number;
  percentage: number;
  grade: string;
  date: string;
  time: string;
  duration: string;
  teacher: string;
  type: string;
  averageScore: number;
  topperScore: number;
  topperName: string;
}

export default function ResultPage() {
  const params = useParams();
  const testId = params.id;
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock data - in real app, fetch by testId
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockResult: TestResult = {
        id: 1,
        title: 'Algebra Chapter Test',
        description: 'Covering chapters 1-3 with focus on quadratic equations',
        subject: 'Mathematics',
        totalMarks: 50,
        scoredMarks: 45,
        percentage: 90,
        grade: 'A+',
        date: 'Dec 15, 2024',
        time: '9:00 AM',
        duration: '90 mins',
        teacher: 'Mr. Sharma',
        type: 'Mixed (MCQs + Descriptive)',
        averageScore: 75,
        topperScore: 98,
        topperName: 'Sarah Johnson',
      };
      setTestResult(mockResult);
      setLoading(false);
    }, 500);
  }, [testId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 flex items-center justify-center">
        <div className="text-gray-600">Loading result...</div>
      </div>
    );
  }

  if (!testResult) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-6">
        <div className="text-center py-12">
          <div className="text-gray-600">Test result not found</div>
          <Link
            href="/student-dashboard/tests"
            className="mt-4 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Tests
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                href="/student-dashboard/tests"
                className="h-10 w-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              >
                <ArrowLeft className="h-5 w-5 text-gray-700" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Test Result</h1>
                <p className="text-gray-600 mt-1">Detailed analysis of your performance</p>
              </div>
            </div>
            <div className="mt-2 text-sm text-gray-600">
              Roll #24 • Class 10 • Section A
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
              <Download className="h-4 w-4" />
              Download
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
              <Printer className="h-4 w-4" />
              Print
            </button>
          </div>
        </div>
      </div>

      {/* Test Introduction - Full Width */}
      <div className="rounded-2xl bg-white p-6 border border-gray-200 mb-6">
        <div className="space-y-6">
          {/* Test Title & Description */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{testResult.title}</h2>
            <p className="text-gray-600">{testResult.description}</p>
          </div>

          {/* Test Tags */}
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium">
              <BookOpen className="h-4 w-4" />
              {testResult.subject}
            </span>
            <span className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium">
              {testResult.type}
            </span>
            <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
              <Clock className="h-4 w-4" />
              {testResult.duration}
            </span>
          </div>

          {/* Test Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <div className="text-sm text-gray-600">Date & Time</div>
              </div>
              <div className="font-medium text-gray-900">{testResult.date}</div>
              <div className="text-sm text-gray-600">{testResult.time}</div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <User className="h-4 w-4 text-gray-400" />
                <div className="text-sm text-gray-600">Teacher</div>
              </div>
              <div className="font-medium text-gray-900">{testResult.teacher}</div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Award className="h-4 w-4 text-gray-400" />
                <div className="text-sm text-gray-600">Total Marks</div>
              </div>
              <div className="font-medium text-gray-900">{testResult.totalMarks}</div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="h-4 w-4 text-gray-400" />
                <div className="text-sm text-gray-600">Type</div>
              </div>
              <div className="font-medium text-gray-900">{testResult.type}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Your Score - Full Width */}
      <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 p-6 mb-6">
        <div className="text-center mb-6">
          <div className="text-sm text-blue-600 font-medium mb-2">Your Score</div>
          <div className="text-4xl font-bold text-gray-900">
            {testResult.scoredMarks}/{testResult.totalMarks}
          </div>
          <div className="text-2xl font-bold text-blue-600 mt-2">{testResult.percentage}%</div>
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mt-3">
            <Trophy className="h-4 w-4" />
            Grade: {testResult.grade}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Average Score */}
        <div className="rounded-xl bg-white p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Class Average</div>
              <div className="text-2xl font-bold text-gray-900">{testResult.averageScore}%</div>
            </div>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200">
            <div 
              className="h-full rounded-full bg-blue-500"
              style={{ width: `${testResult.averageScore}%` }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-2">
            Average performance of all students
          </div>
        </div>

        {/* Topper Score */}
        <div className="rounded-xl bg-white p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <Trophy className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Topper Score</div>
              <div className="text-2xl font-bold text-gray-900">{testResult.topperScore}%</div>
            </div>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200">
            <div 
              className="h-full rounded-full bg-amber-500"
              style={{ width: `${testResult.topperScore}%` }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-2">
            {testResult.topperName} • Highest in class
          </div>
        </div>

        {/* Your Performance */}
        <div className="rounded-xl bg-white p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
              <Target className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Your Performance</div>
              <div className="text-2xl font-bold text-gray-900">{testResult.percentage}%</div>
            </div>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200">
            <div 
              className="h-full rounded-full bg-green-500"
              style={{ width: `${testResult.percentage}%` }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-2">
            {testResult.percentage >= testResult.averageScore ? 'Above average' : 'Below average'}
          </div>
        </div>
      </div>

      {/* Score Comparison */}
      <div className="rounded-2xl bg-white p-6 border border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <Users className="h-5 w-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Score Comparison</h2>
        </div>

        <div className="space-y-6">
          {/* Your Score */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                  <div className="h-3 w-3 rounded-full bg-white"></div>
                </div>
                <div>
                  <div className="font-medium text-gray-900">Your Score</div>
                  <div className="text-sm text-gray-600">You</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">{testResult.percentage}%</div>
                <div className="text-sm text-gray-600">{testResult.scoredMarks}/{testResult.totalMarks}</div>
              </div>
            </div>
            <div className="h-3 w-full rounded-full bg-gray-200">
              <div 
                className="h-full rounded-full bg-blue-500"
                style={{ width: `${testResult.percentage}%` }}
              ></div>
            </div>
          </div>

          {/* Topper Score */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                  <Trophy className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">Topper</div>
                  <div className="text-sm text-gray-600">{testResult.topperName}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">{testResult.topperScore}%</div>
                <div className="text-sm text-gray-600">Highest Score</div>
              </div>
            </div>
            <div className="h-3 w-full rounded-full bg-gray-200">
              <div 
                className="h-full rounded-full bg-amber-500"
                style={{ width: `${testResult.topperScore}%` }}
              ></div>
            </div>
          </div>

          {/* Average Score */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">Class Average</div>
                  <div className="text-sm text-gray-600">All Students</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">{testResult.averageScore}%</div>
                <div className="text-sm text-gray-600">Average Performance</div>
              </div>
            </div>
            <div className="h-3 w-full rounded-full bg-gray-200">
              <div 
                className="h-full rounded-full bg-green-500"
                style={{ width: `${testResult.averageScore}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Note */}
      <div className="mt-6 rounded-xl bg-gray-50 border border-gray-200 p-6">
        <div className="flex items-start gap-3">
          <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
            <div className="h-3 w-3 rounded-full bg-blue-600"></div>
          </div>
          <div className="flex-1">
            <div className="text-sm text-gray-700">
              Your result has been officially recorded. If you have any questions about your marks, please contact your teacher within 3 days of result declaration.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}