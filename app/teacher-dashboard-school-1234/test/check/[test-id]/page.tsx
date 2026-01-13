"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  Users, 
  Clock, 
  Calendar,
  BookOpen,
  Award,
  Download,
  Printer,
  Edit2,
  Save,
  Search,
  Filter,
  Eye,
  BarChart3
} from 'lucide-react';

// Generate fake test data
const generateTestDetails = (testId: string) => {
  const testTypes = ['online', 'offline'];
  const type = testTypes[Math.floor(Math.random() * 2)];
  const totalStudents = Math.floor(Math.random() * 30) + 20;
  
  return {
    id: testId,
    title: `Mathematics ${['Midterm', 'Final', 'Quiz', 'Lab Test'][Math.floor(Math.random() * 4)]}`,
    description: 'This test covers all major topics from the syllabus with both theoretical and practical questions.',
    type: type,
    date: '2024-01-15',
    totalMarks: type === 'online' ? 50 : 100,
    duration: 120,
    totalStudents: totalStudents,
    checked: type === 'online' ? totalStudents : Math.floor(Math.random() * totalStudents),
    remaining: 0,
    class: 'Class 10B',
    subject: 'Mathematics',
    teacher: 'Dr. Sarah Johnson',
  };
};

// Generate fake students
const generateStudents = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Student ${i + 1}`,
    rollNumber: `STU${1000 + i}`,
    score: Math.floor(Math.random() * 100),
    status: Math.random() > 0.3 ? 'checked' : 'pending',
    answers: Math.random() > 0.5 ? 'available' : 'none',
  }));
};

export default function TestCheckingPage() {
  const params = useParams();
  const router = useRouter();
  const testId = params.testId as string;
  
  const [test, setTest] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingScores, setEditingScores] = useState<Record<string, number>>({});

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const testDetails = generateTestDetails(testId);
      const studentData = generateStudents(testDetails.totalStudents);
      setTest(testDetails);
      setStudents(studentData);
    }, 500);
  }, [testId]);

  const handleScoreChange = (studentId: number, score: string) => {
    const numericScore = parseInt(score) || 0;
    const finalScore = Math.min(Math.max(numericScore, 0), test?.totalMarks || 100);
    
    setEditingScores(prev => ({
      ...prev,
      [studentId]: finalScore,
    }));
  };

  const saveScores = () => {
    // Save logic here
    console.log('Saving scores:', editingScores);
    setEditingScores({});
  };

  if (!test) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading test details...</p>
        </div>
      </div>
    );
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header with Back Button */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Tests
          </button>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">{test.title}</h1>
              <p className="text-gray-600 mt-2">{test.description}</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
              <button className="px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 flex items-center gap-2">
                <Printer className="w-4 h-4" />
                Print
              </button>
            </div>
          </div>
        </div>

        {/* Test Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="text-blue-600 w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Students</p>
                <p className="text-xl font-bold">{test.totalStudents}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="text-green-600 w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Checked</p>
                <p className="text-xl font-bold">{test.checked}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="text-yellow-600 w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Remaining</p>
                <p className="text-xl font-bold">{test.totalStudents - test.checked}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Award className="text-purple-600 w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Marks</p>
                <p className="text-xl font-bold">{test.totalMarks}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Test Info */}
        <div className="bg-white rounded-xl shadow p-4 sm:p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <Calendar className="text-gray-400 w-5 h-5" />
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-medium">{new Date(test.date).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="text-gray-400 w-5 h-5" />
              <div>
                <p className="text-sm text-gray-600">Duration</p>
                <p className="font-medium">{test.duration} minutes</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <BookOpen className="text-gray-400 w-5 h-5" />
              <div>
                <p className="text-sm text-gray-600">Class</p>
                <p className="font-medium">{test.class}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-gray-400 w-5 h-5" />
              <div>
                <p className="text-sm text-gray-600">Type</p>
                <p className={`font-medium ${test.type === 'online' ? 'text-green-600' : 'text-blue-600'}`}>
                  {test.type.charAt(0).toUpperCase() + test.type.slice(1)} Test
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Student List Header */}
        <div className="bg-white rounded-xl shadow p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:w-auto sm:flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            {test.type === 'offline' && (
              <button
                onClick={saveScores}
                disabled={Object.keys(editingScores).length === 0}
                className={`w-full sm:w-auto px-6 py-2.5 rounded-lg flex items-center gap-2 ${Object.keys(editingScores).length > 0
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            )}
          </div>
        </div>

        {/* Student Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-left text-sm font-medium text-gray-700">Student</th>
                  <th className="p-4 text-left text-sm font-medium text-gray-700">Roll No.</th>
                  <th className="p-4 text-left text-sm font-medium text-gray-700">Score</th>
                  <th className="p-4 text-left text-sm font-medium text-gray-700">Status</th>
                  {test.type === 'online' && (
                    <th className="p-4 text-left text-sm font-medium text-gray-700">Answers</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStudents.map((student) => {
                  const editedScore = editingScores[student.id];
                  const displayScore = editedScore !== undefined ? editedScore : student.score;
                  
                  return (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                          <div>
                            <p className="font-medium text-gray-800">{student.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-medium">{student.rollNumber}</td>
                      <td className="p-4">
                        {test.type === 'online' ? (
                          <span className="font-medium">{student.score}/{test.totalMarks}</span>
                        ) : (
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min="0"
                              max={test.totalMarks}
                              value={displayScore}
                              onChange={(e) => handleScoreChange(student.id, e.target.value)}
                              className="w-24 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                            <span className="text-gray-500">/ {test.totalMarks}</span>
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${student.status === 'checked'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                          }`}>
                          {student.status === 'checked' ? 'Checked' : 'Pending'}
                        </span>
                      </td>
                      {test.type === 'online' && (
                        <td className="p-4">
                          {student.answers === 'available' && (
                            <button className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile View Tips */}
        <div className="lg:hidden bg-yellow-50 border border-yellow-200 rounded-xl p-4 mt-6">
          <p className="text-sm text-yellow-800">
            <span className="font-semibold">Note:</span> Swipe horizontally to view all columns on mobile
          </p>
        </div>
      </div>
    </div>
  );
}