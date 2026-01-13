// app/complaints/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { 
  AlertTriangle, 
  Send, 
  Clock, 
  CheckCircle, 
  XCircle, 
  MessageSquare, 
  User, 
  Building, 
  Filter, 
  Search, 
  Eye, 
  Reply,
  Trash2,
  Archive,
  Flag,
  Shield,
  AlertCircle,
  Bell,
  Paperclip,
  Image,
  FileText,
  ChevronDown,
  ChevronRight,
  Calendar,
  Tag,
  Lock,
  Unlock,
  Star,
  MoreVertical,
  Download,
  Printer,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Edit,
  CheckSquare,
  Square,
  Mail,
  Phone,
  MapPin,
  Users
} from "lucide-react";

interface Complaint {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  className: string;
  category: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "in-progress" | "resolved" | "rejected";
  title: string;
  description: string;
  date: string;
  time: string;
  lastUpdated: string;
  attachments: string[];
  responses: Response[];
  isAnonymous: boolean;
  assignedTo: string;
  resolvedBy?: string;
  resolutionDate?: string;
  resolutionDetails?: string;
  upvotes: number;
  downvotes: number;
  tags: string[];
}

interface Response {
  id: string;
  userId: string;
  userName: string;
  userRole: "student" | "teacher" | "principal" | "admin";
  avatar: string;
  message: string;
  date: string;
  time: string;
  attachments: string[];
  isOfficial: boolean;
  isRead: boolean;
}

interface UserProfile {
  id: string;
  name: string;
  role: "student" | "parent" | "teacher" | "principal" | "admin";
  avatar: string;
  className?: string;
}

interface ComplaintStats {
  total: number;
  pending: number;
  inProgress: number;
  resolved: number;
  rejected: number;
  highPriority: number;
  responseRate: number;
  avgResolutionTime: string;
}

export default function ComplaintsPage() {
  // State management
  const [complaints, setComplaints] = useState<Complaint[]>([
    {
      id: "CMP001",
      studentId: "STU2024001",
      studentName: "Sarah Johnson",
      studentAvatar: "SJ",
      className: "10A",
      category: "Facilities",
      priority: "high",
      status: "pending",
      title: "Broken chairs in classroom 10A",
      description: "Several chairs in our classroom are broken and pose a safety hazard. Need immediate repair.",
      date: "2024-12-15",
      time: "10:30 AM",
      lastUpdated: "2 hours ago",
      attachments: ["chair_damage.jpg"],
      responses: [
        {
          id: "R1",
          userId: "PRIN001",
          userName: "Dr. Robert Chen",
          userRole: "principal",
          avatar: "RC",
          message: "Thank you for reporting this. We have notified maintenance team. They will fix it by tomorrow.",
          date: "2024-12-15",
          time: "11:45 AM",
          attachments: [],
          isOfficial: true,
          isRead: true
        }
      ],
      isAnonymous: false,
      assignedTo: "Maintenance Dept",
      upvotes: 5,
      downvotes: 0,
      tags: ["Facilities", "Safety", "Urgent"]
    },
    {
      id: "CMP002",
      studentId: "STU2024003",
      studentName: "Emma Wilson",
      studentAvatar: "EW",
      className: "10A",
      category: "Academic",
      priority: "medium",
      status: "in-progress",
      title: "Request for extra math classes",
      description: "Many students are struggling with calculus chapter. Requesting extra classes on weekends.",
      date: "2024-12-14",
      time: "02:15 PM",
      lastUpdated: "1 day ago",
      attachments: ["math_syllabus.pdf"],
      responses: [
        {
          id: "R1",
          userId: "TCH001",
          userName: "Mr. David Lee",
          userRole: "teacher",
          avatar: "DL",
          message: "I will discuss this with the principal and schedule extra classes next week.",
          date: "2024-12-14",
          time: "04:20 PM",
          attachments: [],
          isOfficial: true,
          isRead: true
        }
      ],
      isAnonymous: false,
      assignedTo: "Mathematics Dept",
      upvotes: 12,
      downvotes: 2,
      tags: ["Academic", "Study", "Request"]
    },
    {
      id: "CMP003",
      studentId: "ANON001",
      studentName: "Anonymous",
      studentAvatar: "??",
      className: "11B",
      category: "Bullying",
      priority: "high",
      status: "in-progress",
      title: "Bullying issue in playground",
      description: "Need to address bullying incidents happening during lunch break.",
      date: "2024-12-13",
      time: "03:45 PM",
      lastUpdated: "2 days ago",
      attachments: [],
      responses: [],
      isAnonymous: true,
      assignedTo: "Counseling Dept",
      upvotes: 8,
      downvotes: 1,
      tags: ["Bullying", "Safety", "Confidential"]
    },
    {
      id: "CMP004",
      studentId: "STU2024005",
      studentName: "Olivia Brown",
      studentAvatar: "OB",
      className: "9C",
      category: "Transport",
      priority: "medium",
      status: "resolved",
      title: "Bus route timing issue",
      description: "School bus arrives 20 minutes late every day, causing attendance issues.",
      date: "2024-12-12",
      time: "09:00 AM",
      lastUpdated: "3 days ago",
      attachments: ["bus_schedule.png"],
      responses: [
        {
          id: "R1",
          userId: "ADM001",
          userName: "Mrs. Gupta",
          userRole: "admin",
          avatar: "MG",
          message: "We have rescheduled the bus timing. It will now arrive 10 minutes earlier.",
          date: "2024-12-12",
          time: "02:30 PM",
          attachments: ["new_schedule.pdf"],
          isOfficial: true,
          isRead: true
        },
        {
          id: "R2",
          userId: "STU2024005",
          userName: "Olivia Brown",
          userRole: "student",
          avatar: "OB",
          message: "Thank you! The new timing is working perfectly.",
          date: "2024-12-13",
          time: "09:15 AM",
          attachments: [],
          isOfficial: false,
          isRead: true
        }
      ],
      isAnonymous: false,
      assignedTo: "Transport Dept",
      resolvedBy: "Mrs. Gupta",
      resolutionDate: "2024-12-13",
      resolutionDetails: "Bus schedule adjusted and driver replaced",
      upvotes: 7,
      downvotes: 1,
      tags: ["Transport", "Schedule", "Fixed"]
    },
    {
      id: "CMP005",
      studentId: "STU2024002",
      studentName: "Michael Chen",
      studentAvatar: "MC",
      className: "11A",
      category: "Library",
      priority: "low",
      status: "rejected",
      title: "Request for extended library hours",
      description: "Please extend library hours during exam season for additional study time.",
      date: "2024-12-10",
      time: "04:00 PM",
      lastUpdated: "5 days ago",
      attachments: [],
      responses: [
        {
          id: "R1",
          userId: "PRIN001",
          userName: "Dr. Robert Chen",
          userRole: "principal",
          avatar: "RC",
          message: "Unfortunately, we cannot extend hours due to staffing constraints. However, we can arrange a study room.",
          date: "2024-12-11",
          time: "11:00 AM",
          attachments: [],
          isOfficial: true,
          isRead: true
        }
      ],
      isAnonymous: false,
      assignedTo: "Library Dept",
      upvotes: 15,
      downvotes: 3,
      tags: ["Library", "Request", "Rejected"]
    },
    {
      id: "CMP006",
      studentId: "STU2024008",
      studentName: "William Taylor",
      studentAvatar: "WT",
      className: "12A",
      category: "Food",
      priority: "medium",
      status: "pending",
      title: "Cafeteria food quality issue",
      description: "Food served in cafeteria is often cold and not fresh. Need improvement.",
      date: "2024-12-16",
      time: "12:30 PM",
      lastUpdated: "Just now",
      attachments: ["food_photo.jpg"],
      responses: [],
      isAnonymous: false,
      assignedTo: "Cafeteria Dept",
      upvotes: 23,
      downvotes: 4,
      tags: ["Food", "Quality", "Cafeteria"]
    }
  ]);

  const [userProfile, setUserProfile] = useState<UserProfile>({
    id: "PRIN001",
    name: "Dr. Robert Chen",
    role: "principal",
    avatar: "RC",
    className: "All"
  });

  const [stats, setStats] = useState<ComplaintStats>({
    total: 156,
    pending: 24,
    inProgress: 42,
    resolved: 85,
    rejected: 5,
    highPriority: 18,
    responseRate: 92,
    avgResolutionTime: "3.2 days"
  });

  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [newComplaint, setNewComplaint] = useState({
    category: "",
    title: "",
    description: "",
    priority: "medium" as "high" | "medium" | "low",
    isAnonymous: false,
    attachments: [] as File[]
  });
  const [newResponse, setNewResponse] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPriority, setSelectedPriority] = useState("all");
  const [showNewComplaintForm, setShowNewComplaintForm] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Categories for complaints
  const categories = [
    "Academic", "Facilities", "Transport", "Food", "Library",
    "Sports", "Events", "Bullying", "Safety", "Other"
  ];

  // Initialize with first complaint selected
  useEffect(() => {
    if (complaints.length > 0 && !selectedComplaint) {
      setSelectedComplaint(complaints[0]);
    }
  }, [complaints, selectedComplaint]);

  // Filter complaints based on search and filters
  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = 
      complaint.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      complaint.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      complaint.studentName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = selectedFilter === "all" || complaint.status === selectedFilter;
    const matchesCategory = selectedCategory === "all" || complaint.category === selectedCategory;
    const matchesPriority = selectedPriority === "all" || complaint.priority === selectedPriority;
    
    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });

  // Handle file attachment
  const handleFileAttach = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles = Array.from(files);
      setAttachments(prev => [...prev, ...newFiles]);
      setNewComplaint(prev => ({
        ...prev,
        attachments: [...prev.attachments, ...newFiles]
      }));
    }
  };

  // Submit new complaint
  const handleSubmitComplaint = () => {
    if (!newComplaint.title.trim() || !newComplaint.description.trim() || !newComplaint.category) {
      alert("Please fill in all required fields");
      return;
    }

    const newComplaintObj: Complaint = {
      id: `CMP${String(complaints.length + 1).padStart(3, '0')}`,
      studentId: userProfile.id,
      studentName: newComplaint.isAnonymous ? "Anonymous" : userProfile.name,
      studentAvatar: newComplaint.isAnonymous ? "??" : userProfile.avatar,
      className: userProfile.className || "N/A",
      category: newComplaint.category,
      priority: newComplaint.priority,
      status: "pending",
      title: newComplaint.title,
      description: newComplaint.description,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }),
      lastUpdated: "Just now",
      attachments: attachments.map(f => f.name),
      responses: [],
      isAnonymous: newComplaint.isAnonymous,
      assignedTo: "Pending Assignment",
      upvotes: 0,
      downvotes: 0,
      tags: [newComplaint.category]
    };

    setComplaints(prev => [newComplaintObj, ...prev]);
    setSelectedComplaint(newComplaintObj);
    
    // Update stats
    setStats(prev => ({
      ...prev,
      total: prev.total + 1,
      pending: prev.pending + 1
    }));

    // Reset form
    setNewComplaint({
      category: "",
      title: "",
      description: "",
      priority: "medium",
      isAnonymous: false,
      attachments: []
    });
    setAttachments([]);
    setShowNewComplaintForm(false);
    
    alert("Complaint submitted successfully!");
  };

  // Submit response to complaint
  const handleSubmitResponse = () => {
    if (!newResponse.trim() || !selectedComplaint) return;

    const newResponseObj: Response = {
      id: `RES${String(selectedComplaint.responses.length + 1).padStart(3, '0')}`,
      userId: userProfile.id,
      userName: userProfile.name,
      userRole: userProfile.role,
      avatar: userProfile.avatar,
      message: newResponse,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }),
      attachments: [],
      isOfficial: userProfile.role === "principal" || userProfile.role === "admin" || userProfile.role === "teacher",
      isRead: true
    };

    const updatedComplaint = {
      ...selectedComplaint,
      responses: [...selectedComplaint.responses, newResponseObj],
      lastUpdated: "Just now"
    };

    setComplaints(prev => prev.map(c => 
      c.id === selectedComplaint.id ? updatedComplaint : c
    ));
    setSelectedComplaint(updatedComplaint);
    setNewResponse("");
  };

  // Update complaint status
  const updateComplaintStatus = (complaintId: string, newStatus: Complaint["status"]) => {
    const updatedComplaints = complaints.map(c => {
      if (c.id === complaintId) {
        const updatedComplaint = {
          ...c,
          status: newStatus,
          lastUpdated: "Just now"
        };
        
        if (newStatus === "resolved") {
          updatedComplaint.resolvedBy = userProfile.name;
          updatedComplaint.resolutionDate = new Date().toISOString().split('T')[0];
        }
        
        return updatedComplaint;
      }
      return c;
    });

    setComplaints(updatedComplaints);
    
    if (selectedComplaint?.id === complaintId) {
      setSelectedComplaint(updatedComplaints.find(c => c.id === complaintId) || null);
    }
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "resolved":
        return "bg-green-100 text-green-800 border-green-200";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Get priority color
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Get priority icon
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return <AlertTriangle className="h-3 w-3" />;
      case "medium":
        return <AlertCircle className="h-3 w-3" />;
      case "low":
        return <Flag className="h-3 w-3" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Complaints & Suggestions</h1>
              <p className="text-gray-600">Report issues, give suggestions, and track resolutions</p>
            </div>
            <button
              onClick={() => setShowNewComplaintForm(true)}
              className="px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 flex items-center gap-2"
            >
              <AlertTriangle className="h-4 w-4" />
              New Complaint
            </button>
          </div>

          {/* User Info */}
          <div className="mt-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
              {userProfile.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-gray-900">{userProfile.name}</h3>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {userProfile.role.charAt(0).toUpperCase() + userProfile.role.slice(1)}
                </span>
              </div>
              <p className="text-sm text-gray-600">
                {userProfile.className === "All" 
                  ? "All Classes" 
                  : `Class ${userProfile.className}`}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-yellow-100">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="text-xs font-medium px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                Pending
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.pending}</div>
            <div className="text-sm text-gray-600">Awaiting Action</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-blue-100">
                <MessageSquare className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                In Progress
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.inProgress}</div>
            <div className="text-sm text-gray-600">Being Addressed</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-green-100">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-800">
                Resolved
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.resolved}</div>
            <div className="text-sm text-gray-600">Successfully Closed</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-red-100">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div className="text-xs font-medium px-2 py-1 rounded-full bg-red-100 text-red-800">
                High Priority
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.highPriority}</div>
            <div className="text-sm text-gray-600">Urgent Issues</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Complaints List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters and Search */}
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search complaints..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <Filter className="h-4 w-4 text-gray-600" />
                  </button>
                  <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <RefreshCw className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedFilter("all")}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                    selectedFilter === "all"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                  }`}
                >
                  All ({stats.total})
                </button>
                <button
                  onClick={() => setSelectedFilter("pending")}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                    selectedFilter === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                  }`}
                >
                  Pending ({stats.pending})
                </button>
                <button
                  onClick={() => setSelectedFilter("in-progress")}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                    selectedFilter === "in-progress"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                  }`}
                >
                  In Progress ({stats.inProgress})
                </button>
                <button
                  onClick={() => setSelectedFilter("resolved")}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                    selectedFilter === "resolved"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                  }`}
                >
                  Resolved ({stats.resolved})
                </button>

                {/* Category Filter */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 text-gray-800 hover:bg-gray-200 border-0"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>

                {/* Priority Filter */}
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 text-gray-800 hover:bg-gray-200 border-0"
                >
                  <option value="all">All Priority</option>
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>
            </div>

            {/* Complaints List */}
            <div className="space-y-3">
              {filteredComplaints.map(complaint => (
                <div
                  key={complaint.id}
                  onClick={() => setSelectedComplaint(complaint)}
                  className={`bg-white rounded-xl p-4 border ${
                    selectedComplaint?.id === complaint.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                  } transition-all cursor-pointer`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
                          {complaint.studentAvatar}
                        </div>
                        {complaint.isAnonymous && (
                          <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-gray-600 flex items-center justify-center">
                            <Lock className="h-2 w-2 text-white" />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{complaint.title}</h3>
                          <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(complaint.priority)}`}>
                            {getPriorityIcon(complaint.priority)}
                            {complaint.priority.toUpperCase()}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-1 mb-2">
                          {complaint.description}
                        </p>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {complaint.isAnonymous ? "Anonymous" : complaint.studentName}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Building className="h-3 w-3" />
                            {complaint.className}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {complaint.date}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium mb-2 ${getStatusColor(complaint.status)}`}>
                        {complaint.status.replace("-", " ").toUpperCase()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {complaint.responses.length} responses
                      </div>
                    </div>
                  </div>

                  {/* Tags and Interactions */}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {complaint.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="h-3 w-3 text-green-600" />
                        <span className="text-xs text-gray-600">{complaint.upvotes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <ThumbsDown className="h-3 w-3 text-red-600" />
                        <span className="text-xs text-gray-600">{complaint.downvotes}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Complaint Details */}
          <div className="space-y-6">
            {selectedComplaint ? (
              <>
                {/* Complaint Details */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 mb-2">
                        {selectedComplaint.title}
                      </h2>
                      <div className="flex items-center gap-2 mb-4">
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(selectedComplaint.priority)}`}>
                          {selectedComplaint.priority.toUpperCase()} PRIORITY
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedComplaint.status)}`}>
                          {selectedComplaint.status.replace("-", " ").toUpperCase()}
                        </div>
                        {selectedComplaint.isAnonymous && (
                          <div className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            ANONYMOUS
                          </div>
                        )}
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <MoreVertical className="h-4 w-4 text-gray-600" />
                    </button>
                  </div>

                  {/* Complaint Meta */}
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Submitted By</div>
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
                            {selectedComplaint.studentAvatar}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {selectedComplaint.studentName}
                            </div>
                            <div className="text-xs text-gray-600">
                              Class {selectedComplaint.className}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Assigned To</div>
                        <div className="font-medium text-gray-900">{selectedComplaint.assignedTo}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Submitted On</div>
                        <div className="font-medium text-gray-900">
                          {selectedComplaint.date} • {selectedComplaint.time}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Last Updated</div>
                        <div className="font-medium text-gray-900">{selectedComplaint.lastUpdated}</div>
                      </div>
                    </div>
                  </div>

                  {/* Complaint Description */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-700">{selectedComplaint.description}</p>
                    </div>
                  </div>

                  {/* Attachments */}
                  {selectedComplaint.attachments.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-semibold text-gray-900 mb-2">Attachments</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedComplaint.attachments.map((attachment, index) => (
                          <div
                            key={index}
                            className="px-3 py-2 bg-blue-50 text-blue-800 rounded-lg flex items-center gap-2"
                          >
                            <Paperclip className="h-3 w-3" />
                            <span className="text-sm">{attachment}</span>
                            <Eye className="h-3 w-3 ml-2 cursor-pointer" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Resolution Details (if resolved) */}
                  {selectedComplaint.status === "resolved" && selectedComplaint.resolutionDetails && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <h3 className="font-semibold text-green-900">Resolution Details</h3>
                      </div>
                      <p className="text-green-800 text-sm mb-2">{selectedComplaint.resolutionDetails}</p>
                      <div className="text-xs text-green-700">
                        Resolved by {selectedComplaint.resolvedBy} on {selectedComplaint.resolutionDate}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  {userProfile.role === "principal" || userProfile.role === "admin" ? (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedComplaint.status !== "resolved" && (
                        <button
                          onClick={() => updateComplaintStatus(selectedComplaint.id, "resolved")}
                          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2"
                        >
                          <CheckCircle className="h-4 w-4" />
                          Mark Resolved
                        </button>
                      )}
                      {selectedComplaint.status !== "in-progress" && (
                        <button
                          onClick={() => updateComplaintStatus(selectedComplaint.id, "in-progress")}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
                        >
                          <Clock className="h-4 w-4" />
                          Start Progress
                        </button>
                      )}
                      {selectedComplaint.status !== "rejected" && (
                        <button
                          onClick={() => updateComplaintStatus(selectedComplaint.id, "rejected")}
                          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2"
                        >
                          <XCircle className="h-4 w-4" />
                          Reject
                        </button>
                      )}
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                        <Archive className="h-4 w-4" />
                        Archive
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4 mb-6">
                      <button className="flex items-center gap-2 text-gray-600 hover:text-green-600">
                        <ThumbsUp className="h-5 w-5" />
                        <span>Support ({selectedComplaint.upvotes})</span>
                      </button>
                      <button className="flex items-center gap-2 text-gray-600 hover:text-red-600">
                        <ThumbsDown className="h-5 w-5" />
                        <span>Oppose ({selectedComplaint.downvotes})</span>
                      </button>
                    </div>
                  )}

                  {/* Responses Section */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4">
                      Responses ({selectedComplaint.responses.length})
                    </h3>
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
                      {selectedComplaint.responses.map(response => (
                        <div
                          key={response.id}
                          className={`p-4 rounded-lg ${
                            response.isOfficial
                              ? "bg-blue-50 border border-blue-200"
                              : "bg-gray-50 border border-gray-200"
                          }`}
                        >
                          <div className="flex items-start gap-3 mb-2">
                            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                              response.userRole === "principal"
                                ? "bg-gradient-to-br from-purple-500 to-purple-600"
                                : response.userRole === "teacher"
                                ? "bg-gradient-to-br from-green-500 to-green-600"
                                : "bg-gradient-to-br from-blue-500 to-blue-600"
                            }`}>
                              {response.avatar}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-gray-900">{response.userName}</span>
                                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                                    response.userRole === "principal"
                                      ? "bg-purple-100 text-purple-800"
                                      : response.userRole === "teacher"
                                      ? "bg-green-100 text-green-800"
                                      : "bg-blue-100 text-blue-800"
                                  }`}>
                                    {response.userRole.charAt(0).toUpperCase() + response.userRole.slice(1)}
                                  </span>
                                  {response.isOfficial && (
                                    <Shield className="h-3 w-3 text-blue-600" />
                                  )}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {response.date} • {response.time}
                                </div>
                              </div>
                              <p className="text-gray-700">{response.message}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add Response Form */}
                    <div className="border-t pt-4">
                      <textarea
                        value={newResponse}
                        onChange={(e) => setNewResponse(e.target.value)}
                        placeholder="Type your response..."
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-3"
                        rows={3}
                      />
                      <div className="flex items-center justify-between">
                        <button
                          onClick={handleSubmitResponse}
                          disabled={!newResponse.trim()}
                          className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                            newResponse.trim()
                              ? "bg-blue-500 text-white hover:bg-blue-600"
                              : "bg-gray-200 text-gray-500 cursor-not-allowed"
                          }`}
                        >
                          <Send className="h-4 w-4" />
                          Send Response
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                          <Paperclip className="h-4 w-4 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Select a Complaint
                </h3>
                <p className="text-gray-600">
                  Choose a complaint from the list to view details and respond
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* New Complaint Modal */}
      {showNewComplaintForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Submit New Complaint</h2>
                <p className="text-gray-600">Report an issue or make a suggestion</p>
              </div>
              <button
                onClick={() => setShowNewComplaintForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <XCircle className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  value={newComplaint.category}
                  onChange={(e) => setNewComplaint({...newComplaint, category: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={newComplaint.title}
                  onChange={(e) => setNewComplaint({...newComplaint, title: e.target.value})}
                  placeholder="Brief description of the issue"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={newComplaint.description}
                  onChange={(e) => setNewComplaint({...newComplaint, description: e.target.value})}
                  placeholder="Provide detailed information about the issue"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={4}
                />
              </div>

              {/* Priority and Anonymous */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority
                  </label>
                  <select
                    value={newComplaint.priority}
                    onChange={(e) => setNewComplaint({...newComplaint, priority: e.target.value as "high" | "medium" | "low"})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Submit As
                  </label>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setNewComplaint({...newComplaint, isAnonymous: false})}
                      className={`flex-1 p-3 border rounded-lg flex items-center justify-center gap-2 ${
                        !newComplaint.isAnonymous
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <User className="h-4 w-4" />
                      With My Name
                    </button>
                    <button
                      onClick={() => setNewComplaint({...newComplaint, isAnonymous: true})}
                      className={`flex-1 p-3 border rounded-lg flex items-center justify-center gap-2 ${
                        newComplaint.isAnonymous
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <Lock className="h-4 w-4" />
                      Anonymous
                    </button>
                  </div>
                </div>
              </div>

              {/* Attachments */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Attachments
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Paperclip className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 mb-2">Drag & drop files or click to upload</p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileAttach}
                    multiple
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200"
                  >
                    Choose Files
                  </button>
                  {attachments.length > 0 && (
                    <div className="mt-4">
                      <div className="text-sm font-medium text-gray-700 mb-2">
                        Attached Files ({attachments.length})
                      </div>
                      <div className="space-y-2">
                        {attachments.map((file, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-gray-500" />
                              <span className="text-sm">{file.name}</span>
                            </div>
                            <button
                              onClick={() => {
                                const newAttachments = attachments.filter((_, i) => i !== index);
                                setAttachments(newAttachments);
                                setNewComplaint({...newComplaint, attachments: newAttachments});
                              }}
                              className="p-1 hover:bg-red-100 rounded"
                            >
                              <Trash2 className="h-3 w-3 text-red-600" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button
                  onClick={() => setShowNewComplaintForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitComplaint}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  Submit Complaint
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}