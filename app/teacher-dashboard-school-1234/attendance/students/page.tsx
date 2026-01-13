// app/attendance/qr-scanner/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import {
  Camera,
  QrCode,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  UserCheck,
  UserX,
  BarChart3,
  CameraOff,
  AlertCircle,
  Info
} from "lucide-react";

interface Student {
  id: string;
  name: string;
  studentId: string;
  class: string;
  section: string;
  status: "present" | "absent" | "late";
  scanTime?: string;
}

interface AttendanceStats {
  totalStudents: number;
  presentToday: number;
  absentToday: number;
  lateToday: number;
  overallAttendance: number;
}

export default function QRScannerPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [scanStatus, setScanStatus] = useState<"idle" | "scanning" | "success" | "error">("idle");
  const [scanMessage, setScanMessage] = useState("");
  const [selectedClass, setSelectedClass] = useState("10A");
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [selectedCameraId, setSelectedCameraId] = useState<string>("");
  const [cameraDevices, setCameraDevices] = useState<MediaDeviceInfo[]>([]);
  
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [students, setStudents] = useState<Student[]>([
    { id: "1", name: "Sarah Johnson", studentId: "STU2024001", class: "10", section: "A", status: "present", scanTime: "09:15 AM" },
    { id: "2", name: "Michael Chen", studentId: "STU2024002", class: "10", section: "A", status: "absent" },
    { id: "3", name: "Emma Wilson", studentId: "STU2024003", class: "10", section: "A", status: "present", scanTime: "09:10 AM" },
    { id: "4", name: "James Rodriguez", studentId: "STU2024004", class: "10", section: "A", status: "late", scanTime: "09:35 AM" },
    { id: "5", name: "Olivia Brown", studentId: "STU2024005", class: "10", section: "A", status: "absent" },
    { id: "6", name: "David Miller", studentId: "STU2024006", class: "10", section: "A", status: "present", scanTime: "09:05 AM" },
  ]);

  const [stats, setStats] = useState<AttendanceStats>({
    totalStudents: 32,
    presentToday: 24,
    absentToday: 6,
    lateToday: 2,
    overallAttendance: 89
  });

  // Request camera permission
  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      setHasCameraPermission(true);
      
      // Get available cameras
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter(device => device.kind === "videoinput");
      setCameraDevices(videoDevices);
      if (videoDevices.length > 0) {
        setSelectedCameraId(videoDevices[0].deviceId);
      }
      
      // Stop the stream after getting permission
      stream.getTracks().forEach(track => track.stop());
      
    } catch (error) {
      console.error("Camera permission denied:", error);
      setScanMessage("Camera access is required for QR scanning. Please allow camera access.");
      setHasCameraPermission(false);
    }
  };

  // Check camera permission on component mount
  useEffect(() => {
    requestCameraPermission();
    
    // Check if camera permission is already granted
    navigator.permissions?.query({ name: "camera" as PermissionName }).then(permissionStatus => {
      setHasCameraPermission(permissionStatus.state === "granted");
      permissionStatus.onchange = () => {
        setHasCameraPermission(permissionStatus.state === "granted");
      };
    });
  }, []);

  // Start QR Scanner
  const startScanner = async () => {
    if (!hasCameraPermission) {
      await requestCameraPermission();
      if (!hasCameraPermission) return;
    }

    try {
      setIsScanning(true);
      setScanStatus("scanning");
      setScanMessage("Initializing scanner...");

      scannerRef.current = new Html5QrcodeScanner(
        "qr-reader",
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.7777778,
        },
        false
      );

      const onScanSuccess = (decodedText: string) => {
        setScanResult(decodedText);
        setScanStatus("success");
        setScanMessage("QR Code detected!");
        
        if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play();
        }
        
        handleScan(decodedText);
        
        if (scannerRef.current) {
          scannerRef.current.pause();
        }
      };

      const onScanError = (error: string) => {
        console.error("Scan error:", error);
        setScanMessage("Scanning... Point camera at QR code");
      };

      if (selectedCameraId) {
        await scannerRef.current.start(
          { deviceId: { exact: selectedCameraId } },
          { fps: 10 },
          onScanSuccess,
          onScanError
        );
      } else {
        await scannerRef.current.start(
          { facingMode: "environment" },
          { fps: 10 },
          onScanSuccess,
          onScanError
        );
      }
      
      setScanMessage("Scanner ready. Point camera at student QR code");

    } catch (error) {
      console.error("Error starting scanner:", error);
      setScanStatus("error");
      setIsScanning(false);
      setScanMessage("Unable to start camera. Please check permissions.");
    }
  };

  // Stop QR Scanner
  const stopScanner = () => {
    if (scannerRef.current) {
      scannerRef.current.clear();
      scannerRef.current = null;
    }
    
    setIsScanning(false);
    setScanStatus("idle");
    setScanResult(null);
    setScanMessage("");
  };

  // Handle scanned QR code
  const handleScan = (decodedText: string) => {
    const studentId = decodedText.trim();
    setScanResult(studentId);

    const student = students.find(s => s.studentId === studentId);
    if (student) {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });

      setStudents(prev => prev.map(s => 
        s.studentId === studentId 
          ? {
              ...s,
              status: "present",
              scanTime: timeString
            }
          : s
      ));

      setStats(prev => ({
        ...prev,
        presentToday: prev.presentToday + 1,
        absentToday: prev.absentToday > 0 ? prev.absentToday - 1 : 0,
        overallAttendance: Math.round((prev.presentToday + 1) / prev.totalStudents * 100)
      }));

      setScanMessage(`Attendance marked for ${student.name}`);
      
      setTimeout(() => {
        if (scannerRef.current && isScanning) {
          scannerRef.current.resume();
          setScanStatus("scanning");
          setScanResult(null);
          setScanMessage("Ready for next scan");
        }
      }, 2000);
    } else {
      setScanStatus("error");
      setScanMessage(`Student ID ${studentId} not found`);
      
      setTimeout(() => {
        if (scannerRef.current && isScanning) {
          scannerRef.current.resume();
          setScanStatus("scanning");
          setScanResult(null);
          setScanMessage("Ready for next scan");
        }
      }, 3000);
    }
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-green-100 text-green-800 border-green-200";
      case "absent":
        return "bg-red-100 text-red-800 border-red-200";
      case "late":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return <CheckCircle className="h-4 w-4" />;
      case "absent":
        return <XCircle className="h-4 w-4" />;
      case "late":
        return <Clock className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Hidden audio for scan success sound */}
      <audio ref={audioRef} src="/scan-beep.mp3" preload="auto" />
      
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">QR Code Attendance Scanner</h1>
          <p className="text-gray-600">Scan student QR codes to mark attendance instantly</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-green-100">
                <UserCheck className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-xs font-medium text-gray-500">Present Today</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.presentToday}</div>
            <div className="text-sm text-gray-600">Students</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-red-100">
                <UserX className="h-5 w-5 text-red-600" />
              </div>
              <div className="text-xs font-medium text-gray-500">Absent Today</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.absentToday}</div>
            <div className="text-sm text-gray-600">Students</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-yellow-100">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="text-xs font-medium text-gray-500">Late Today</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.lateToday}</div>
            <div className="text-sm text-gray-600">Students</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-blue-100">
                <BarChart3 className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-xs font-medium text-gray-500">Overall Rate</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.overallAttendance}%</div>
            <div className="text-sm text-gray-600">Attendance</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* QR Scanner Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
                    <QrCode className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">QR Code Scanner</h2>
                    <p className="text-sm text-gray-600">Scan student QR codes for attendance</p>
                  </div>
                </div>
                
                <button
                  onClick={isScanning ? stopScanner : startScanner}
                  disabled={!hasCameraPermission && !isScanning}
                  className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                    isScanning
                      ? "bg-red-500 text-white hover:bg-red-600"
                      : hasCameraPermission
                      ? "bg-blue-500 text-white hover:bg-blue-600"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {isScanning ? (
                    <>
                      <CameraOff className="h-4 w-4" />
                      Stop Scanner
                    </>
                  ) : (
                    <>
                      <Camera className="h-4 w-4" />
                      {hasCameraPermission ? "Start Scanner" : "Need Camera Access"}
                    </>
                  )}
                </button>
              </div>

              {/* Camera Permission Alert */}
              {!hasCameraPermission && !isScanning && (
                <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                    <div>
                      <p className="text-sm text-yellow-800 font-medium">
                        Camera access is required for QR scanning
                      </p>
                      <p className="text-xs text-yellow-700 mt-1">
                        Click "Start Scanner" and allow camera access when prompted
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Camera Selection */}
              {cameraDevices.length > 1 && isScanning && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Camera
                  </label>
                  <select
                    value={selectedCameraId}
                    onChange={(e) => {
                      setSelectedCameraId(e.target.value);
                      stopScanner();
                      setTimeout(startScanner, 500);
                    }}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                    disabled={isScanning}
                  >
                    {cameraDevices.map((device, index) => (
                      <option key={device.deviceId} value={device.deviceId}>
                        {device.label || `Camera ${index + 1}`}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Scanner Preview */}
              <div className="space-y-4">
                <div className="relative">
                  <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden">
                    {/* QR Scanner will be rendered here */}
                    <div id="qr-reader" className="w-full h-full"></div>
                  </div>
                  
                  {/* Scan Status Overlay */}
                  {scanStatus !== "scanning" && isScanning && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 rounded-xl">
                      <div className="text-center p-6 bg-white rounded-lg shadow-lg max-w-sm">
                        {scanStatus === "success" ? (
                          <>
                            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                              <CheckCircle className="h-8 w-8 text-green-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Attendance Marked!</h3>
                            <p className="text-sm text-gray-600">
                              Student ID: <span className="font-mono font-bold">{scanResult}</span>
                            </p>
                          </>
                        ) : scanStatus === "error" ? (
                          <>
                            <div className="h-16 w-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                              <AlertCircle className="h-8 w-8 text-red-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Scan Failed</h3>
                            <p className="text-sm text-gray-600">{scanMessage}</p>
                          </>
                        ) : null}
                      </div>
                    </div>
                  )}

                  {/* Scanning Instructions */}
                  {isScanning && (
                    <div className="absolute bottom-4 left-0 right-0 text-center">
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-black bg-opacity-50 backdrop-blur-sm rounded-full">
                        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-white text-sm font-medium">
                          {scanMessage || "Point camera at QR code"}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Scanner Tips */}
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-blue-900">Scanning Tips:</p>
                      <ul className="text-xs text-blue-800 space-y-1">
                        <li>• Ensure good lighting for better scanning</li>
                        <li>• Hold camera steady at QR code</li>
                        <li>• Keep QR code within the scanning box</li>
                        <li>• Demo student IDs: STU2024001 to STU2024006</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Scans Sidebar */}
          <div>
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Scans</h3>
              
              <div className="space-y-3">
                {students
                  .filter(student => student.scanTime)
                  .slice(0, 5)
                  .map((student) => (
                    <div
                      key={student.id}
                      className="p-3 rounded-lg border border-gray-200 hover:bg-gray-50"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{student.name}</h4>
                          <p className="text-xs text-gray-600">{student.studentId}</p>
                        </div>
                        <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
                          {getStatusIcon(student.status)}
                          {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-gray-500">
                        Scanned at: {student.scanTime}
                      </div>
                    </div>
                  ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total Scanned Today:</span>
                  <span className="font-semibold text-gray-900">
                    {students.filter(s => s.scanTime).length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-gray-600">Remaining:</span>
                  <span className="font-semibold text-gray-900">
                    {stats.totalStudents - students.filter(s => s.scanTime).length}
                  </span>
                </div>
              </div>
            </div>

           
          </div>
        </div>
      </div>
    </div>
  );
}