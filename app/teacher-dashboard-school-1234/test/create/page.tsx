// app/teacher-dashboard-school-1234/test/create/page.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Calendar,
  Clock,
  FileText,
  Users,
  BookOpen,
  CheckCircle,
  ChevronRight,
  AlertCircle,
  Download,
  Upload,
  Trash2,
  Eye,
  Edit,
  Save,
  X,
  Type,
  Hash,
  ListChecks,
  PenTool,
  ChevronLeft,
  FileQuestion,
  AlertTriangle,
  ArrowUp,
  ArrowDown,
  School,
  UserCheck
} from 'lucide-react';

export default function CreateTestPage() {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(1);
  const [testType, setTestType] = useState<'descriptive' | 'mcqs' | 'mixed'>('mcqs');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Fake timetable data for the teacher
  const teacherTimetable = [
    { day: 'Monday', classId: '10A', subject: 'Mathematics', startTime: '09:00', endTime: '10:30', room: 'Room 101' },
    { day: 'Monday', classId: '11B', subject: 'Mathematics', startTime: '10:45', endTime: '12:15', room: 'Lab 201' },
    { day: 'Tuesday', classId: '10A', subject: 'Mathematics', startTime: '08:30', endTime: '10:00', room: 'Room 101' },
    { day: 'Tuesday', classId: '12A', subject: 'Mathematics', startTime: '14:00', endTime: '15:30', room: 'Room 106' },
    { day: 'Wednesday', classId: '11B', subject: 'Mathematics', startTime: '09:00', endTime: '10:30', room: 'Room 104' },
    { day: 'Thursday', classId: '10A', subject: 'Mathematics', startTime: '08:00', endTime: '09:30', room: 'Lab 204' },
    { day: 'Friday', classId: '12A', subject: 'Mathematics', startTime: '11:00', endTime: '12:30', room: 'Room 108' }
  ];

  // Extract unique classes from timetable
  const teacherClasses = Array.from(new Set(teacherTimetable.map(item => item.classId)))
    .map(classId => {
      const classData = teacherTimetable.find(item => item.classId === classId);
      return {
        id: classId,
        name: `Grade ${classId}`,
        subject: classData?.subject || 'Mathematics'
      };
    });

  const [testDetails, setTestDetails] = useState({
    title: '',
    description: '',
    totalMarks: '',
    passingMarks: '',
    duration: '',
    testDate: '',
    subject: ''
  });

  const [selectedClass, setSelectedClass] = useState<string>('');

  // Scroll to top when step changes
  useEffect(() => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [step]);

  // Auto-select subject when class is selected
  useEffect(() => {
    if (selectedClass) {
      const selectedClassData = teacherClasses.find(cls => cls.id === selectedClass);
      if (selectedClassData) {
        handleInputChange('subject', selectedClassData.subject);
      }
    }
  }, [selectedClass]);

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!testDetails.title.trim()) {
      newErrors.title = 'Test title is required';
    }
    
    if (!selectedClass) {
      newErrors.selectedClass = 'Please select a class';
    }
    
    if (!testDetails.duration || parseInt(testDetails.duration) <= 0) {
      newErrors.duration = 'Valid duration is required';
    }
    
    if (!testDetails.totalMarks || parseInt(testDetails.totalMarks) <= 0) {
      newErrors.totalMarks = 'Total marks are required';
    }
    
    if (!testDetails.testDate) {
      newErrors.testDate = 'Test date is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: any) => {
    setTestDetails(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors[field]) {
      const newErrors = { ...errors };
      delete newErrors[field];
      setErrors(newErrors);
    }
  };

  const handleCreateTest = async () => {
    if (!validateStep1()) return false;

    const testData = {
      testDetails: {
        ...testDetails,
        type: testType,
        totalMarks: testDetails.totalMarks,
        class: selectedClass
      },
      selectedClass,
      createdAt: new Date().toISOString()
    };

    try {
      setIsSubmitting(true);
      
      // Send data to API
      const response = await fetch('http://localhost:3000/api/test/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testData)
      });

      if (!response.ok) {
        throw new Error('Failed to create test');
      }

      const result = await response.json();
      alert('Test created successfully!');
      router.push('/teacher-dashboard-school-1234/test');
      return true;
    } catch (error) {
      console.error('Error creating test:', error);
      alert('Failed to create test. Please try again.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    setErrors({});
    
    if (step === 1 && !validateStep1()) {
      return;
    }

    if (step < 2) {
      setStep(step + 1);
    } else {
      handleCreateTest();
    }
  };

  const prevStep = () => {
    setErrors({});
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // Error alert component
  const ErrorAlert = ({ message }: { message: string }) => (
    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
      <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
      <span className="text-red-700 text-sm">{message}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-3 md:p-6" suppressHydrationWarning>
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-3xl font-bold text-gray-900">Create New Test</h1>
            <p className="text-gray-600 mt-1 text-sm md:text-base">Setup test details and questions</p>
          </div>
          
          <div className="flex items-center gap-2 md:gap-3">
            <button className="flex items-center gap-2 px-3 md:px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm md:text-base">
              <Save className="h-4 w-4" />
              <span className="hidden sm:inline">Save Draft</span>
            </button>
            <button className="flex items-center gap-2 px-3 md:px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm md:text-base">
              <Eye className="h-4 w-4" />
              <span className="hidden sm:inline">Preview</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress Steps - Mobile Responsive */}
      <div className="mb-8">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {[1, 2].map((stepNum) => (
            <div key={stepNum} className={`flex items-center ${step >= stepNum ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                step >= stepNum ? 'bg-blue-100' : 'bg-gray-100'
              }`}>
                <span className="font-semibold text-sm">{stepNum}</span>
              </div>
              {stepNum < 2 && (
                <div className={`h-1 w-8 md:w-16 mx-2 ${step > stepNum ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
              )}
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <div className="font-medium text-gray-900 text-sm md:text-base">
            {step === 1 ? 'Details' : 'Finalize'}
          </div>
          <div className="text-xs md:text-sm text-gray-500">
            Step {step} of 2
          </div>
        </div>
      </div>

      {/* Error Display */}
      {Object.keys(errors).length > 0 && (
        <div className="mb-6">
          <ErrorAlert message="Please fix the errors below before proceeding" />
        </div>
      )}

      <div ref={formRef} className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          {/* Step 1: Details */}
          {step === 1 && (
            <div className="space-y-4 md:space-y-6">
              {/* Test Type Selection */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Test Type</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                  <button
                    onClick={() => setTestType('descriptive')}
                    className={`p-3 md:p-4 border rounded-lg flex flex-col items-center justify-center transition-all ${
                      testType === 'descriptive' 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <PenTool className={`h-6 w-6 md:h-8 md:w-8 mb-2 ${testType === 'descriptive' ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span className="font-medium text-sm md:text-base">Descriptive</span>
                    <span className="text-xs md:text-sm text-gray-500 mt-1 text-center">Written Answers</span>
                  </button>
                  
                  <button
                    onClick={() => setTestType('mcqs')}
                    className={`p-3 md:p-4 border rounded-lg flex flex-col items-center justify-center transition-all ${
                      testType === 'mcqs' 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <ListChecks className={`h-6 w-6 md:h-8 md:w-8 mb-2 ${testType === 'mcqs' ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span className="font-medium text-sm md:text-base">MCQs</span>
                    <span className="text-xs md:text-sm text-gray-500 mt-1 text-center">Multiple Choice</span>
                  </button>
                  
                  <button
                    onClick={() => setTestType('mixed')}
                    className={`p-3 md:p-4 border rounded-lg flex flex-col items-center justify-center transition-all ${
                      testType === 'mixed' 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Type className={`h-6 w-6 md:h-8 md:w-8 mb-2 ${testType === 'mixed' ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span className="font-medium text-sm md:text-base">Mixed</span>
                    <span className="text-xs md:text-sm text-gray-500 mt-1 text-center">MCQs + Descriptive</span>
                  </button>
                </div>
              </div>

              {/* Class Selection */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Class</h3>
                {errors.selectedClass && <p className="mb-3 text-sm text-red-600">{errors.selectedClass}</p>}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
                  {teacherClasses.map((cls) => (
                    <div
                      key={cls.id}
                      onClick={() => {
                        setSelectedClass(cls.id);
                        if (errors.selectedClass) {
                          const newErrors = { ...errors };
                          delete newErrors.selectedClass;
                          setErrors(newErrors);
                        }
                      }}
                      className={`p-3 md:p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedClass === cls.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className={`h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center ${
                            selectedClass === cls.id ? 'bg-blue-100' : 'bg-gray-100'
                          }`}>
                            <Users className={`h-5 w-5 md:h-6 md:w-6 ${selectedClass === cls.id ? 'text-blue-600' : 'text-gray-400'}`} />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 text-sm md:text-base">{cls.name}</div>
                            <div className="text-xs md:text-sm text-gray-500">{cls.subject}</div>
                          </div>
                        </div>
                        {selectedClass === cls.id && (
                          <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-blue-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-xs text-gray-500">
                  * You can only select one class at a time.
                </div>
              </div>

              {/* Test Details */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Test Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Test Title *
                    </label>
                    <input
                      type="text"
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base ${
                        errors.title ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="e.g., Mid-term Mathematics Test"
                      value={testDetails.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                    />
                    {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base ${
                        errors.subject ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Auto-detected from selected class"
                      value={testDetails.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      readOnly={!!selectedClass}
                    />
                    {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
                    <div className="mt-1 text-xs text-gray-500">
                      {selectedClass ? 'Auto-detected from selected class' : 'Select a class to auto-detect'}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Total Marks *
                    </label>
                    <input
                      type="number"
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base ${
                        errors.totalMarks ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="e.g., 100"
                      value={testDetails.totalMarks}
                      onChange={(e) => handleInputChange('totalMarks', e.target.value)}
                      min="1"
                    />
                    {errors.totalMarks && <p className="mt-1 text-xs text-red-600">{errors.totalMarks}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Passing Marks
                    </label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                      placeholder="e.g., 40"
                      value={testDetails.passingMarks}
                      onChange={(e) => handleInputChange('passingMarks', e.target.value)}
                      min="0"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration (minutes) *
                    </label>
                    <input
                      type="number"
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base ${
                        errors.duration ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="e.g., 90"
                      value={testDetails.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      min="1"
                    />
                    {errors.duration && <p className="mt-1 text-xs text-red-600">{errors.duration}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Test Date *
                    </label>
                    <input
                      type="date"
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base ${
                        errors.testDate ? 'border-red-300' : 'border-gray-300'
                      }`}
                      value={testDetails.testDate}
                      onChange={(e) => handleInputChange('testDate', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                    {errors.testDate && <p className="mt-1 text-xs text-red-600">{errors.testDate}</p>}
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
                    placeholder="Provide test instructions and guidelines..."
                    value={testDetails.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Finalize */}
          {step === 2 && (
            <div className="space-y-4 md:space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Test Overview</h3>
                
                <div className="space-y-6">
                  {/* Test Summary Card */}
                  <div className="border border-gray-200 rounded-lg p-4 md:p-6">
                    <h4 className="font-semibold text-gray-900 mb-4 text-lg">Test Summary</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div className="space-y-4">
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Test Title</div>
                          <div className="font-medium text-gray-900">{testDetails.title || 'Not set'}</div>
                        </div>
                        
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Test Type</div>
                          <div className="font-medium text-gray-900 capitalize">
                            {testType === 'mcqs' ? 'MCQs' : 
                             testType === 'descriptive' ? 'Descriptive' : 'Mixed'}
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Selected Class</div>
                          <div className="font-medium text-gray-900">
                            {selectedClass ? `Grade ${selectedClass}` : 'Not selected'}
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Subject</div>
                          <div className="font-medium text-gray-900">{testDetails.subject || 'Not set'}</div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Total Marks</div>
                          <div className="font-medium text-gray-900">{testDetails.totalMarks || 'Not set'}</div>
                        </div>
                        
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Passing Marks</div>
                          <div className="font-medium text-gray-900">{testDetails.passingMarks || 'Not set'}</div>
                        </div>
                        
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Duration</div>
                          <div className="font-medium text-gray-900">
                            {testDetails.duration ? `${testDetails.duration} minutes` : 'Not set'}
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Test Date</div>
                          <div className="font-medium text-gray-900">
                            {testDetails.testDate ? new Date(testDetails.testDate).toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            }) : 'Not set'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description Card */}
                  {testDetails.description && (
                    <div className="border border-gray-200 rounded-lg p-4 md:p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Description</h4>
                      <div className="text-gray-700 whitespace-pre-line">
                        {testDetails.description}
                      </div>
                    </div>
                  )}

                  {/* Next Steps Card */}
                  <div className="border border-gray-200 rounded-lg p-4 md:p-6 bg-blue-50">
                    <h4 className="font-semibold text-gray-900 mb-4">What happens next?</h4>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="font-semibold text-blue-600 text-sm">1</span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Test Created</div>
                          <div className="text-sm text-gray-600">Your test will be created in the system</div>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="font-semibold text-blue-600 text-sm">2</span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Add Questions</div>
                          <div className="text-sm text-gray-600">
                            {testType === 'mcqs' ? 'Add multiple choice questions from the test management page' :
                             testType === 'descriptive' ? 'Add descriptive questions from the test management page' :
                             'Add both MCQ and descriptive questions from the test management page'}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="font-semibold text-blue-600 text-sm">3</span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Schedule & Publish</div>
                          <div className="text-sm text-gray-600">Schedule the test and publish it for students</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Confirmation Message */}
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-green-800">Ready to create test</div>
                        <div className="text-sm text-green-700 mt-1">
                          Review all details above. Click "Create Test" to proceed.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="space-y-4 md:space-y-6">
            {/* Test Summary */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Summary</h3>
              
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm md:text-base">Type</span>
                  <span className="font-medium text-sm md:text-base capitalize">
                    {testType === 'mcqs' ? 'MCQs' : 
                     testType === 'descriptive' ? 'Descriptive' : 'Mixed'}
                  </span>
                </div>
                
                {selectedClass && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 text-sm md:text-base">Class</span>
                    <span className="font-medium text-sm md:text-base">Grade {selectedClass}</span>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm md:text-base">Subject</span>
                  <span className="font-medium text-sm md:text-base">{testDetails.subject || 'Not set'}</span>
                </div>
                
                {testDetails.totalMarks && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 text-sm md:text-base">Total Marks</span>
                    <span className="font-medium text-sm md:text-base">{testDetails.totalMarks}</span>
                  </div>
                )}
                
                {testDetails.duration && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 text-sm md:text-base">Duration</span>
                    <span className="font-medium text-sm md:text-base">{testDetails.duration} min</span>
                  </div>
                )}
                
                {testDetails.testDate && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-xs md:text-sm">Test Date</span>
                    <span className="font-medium text-xs md:text-sm">
                      {new Date(testDetails.testDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              
              <div className="space-y-2">
                <button
                  onClick={() => setStep(1)}
                  className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Edit className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-700">Edit Details</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </button>
                
                <button
                  onClick={() => router.push('/teacher-dashboard-school-1234/test')}
                  className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Eye className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-700">View All Tests</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Buttons - Mobile Responsive */}
      <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row justify-between gap-3">
          <div className="flex gap-2">
            {step > 1 && (
              <button
                onClick={prevStep}
                className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm md:text-base flex-1 sm:flex-none"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Back to Details</span>
              </button>
            )}
            <button
              onClick={() => router.back()}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm md:text-base flex-1 sm:flex-none"
            >
              Cancel
            </button>
          </div>
          
          <button
            onClick={nextStep}
            disabled={isSubmitting}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base flex-1 sm:flex-none ${
              isSubmitting 
                ? 'bg-blue-400 cursor-not-allowed' 
                : 'bg-blue-500 hover:bg-blue-600'
            } text-white`}
          >
            {isSubmitting ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                <span>Creating...</span>
              </>
            ) : step === 2 ? (
              <>
                <CheckCircle className="h-4 w-4" />
                <span>Create Test</span>
              </>
            ) : (
              <>
                <span>Review & Finalize</span>
                <ChevronRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}