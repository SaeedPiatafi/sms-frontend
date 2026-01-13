// app/contact/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle,
  Building,
  Users,
  MessageSquare,
  Calendar,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ArrowRight,
  Mail as MailIcon,
  MessageCircle,
  Globe,
  Copy
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    studentClass: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const departments = [
    {
      name: 'Admissions Office',
      email: 'admissions@ibaschool.edu',
      phone: '+91 12345 67891',
      hours: 'Mon-Fri: 9AM-4PM, Sat: 9AM-1PM',
      contactPerson: 'Mr. Rajesh Kumar'
    },
    {
      name: 'Principal Office',
      email: 'principal@ibaschool.edu',
      phone: '+91 12345 67892',
      hours: 'Mon-Fri: 10AM-12PM (By Appointment)',
      contactPerson: 'Dr. Sarah Johnson'
    },
    {
      name: 'Accounts & Fees',
      email: 'accounts@ibaschool.edu',
      phone: '+91 12345 67893',
      hours: 'Mon-Fri: 10AM-3PM',
      contactPerson: 'Mrs. Anjali Mehta'
    },
    {
      name: 'Transport Office',
      email: 'transport@ibaschool.edu',
      phone: '+91 12345 67894',
      hours: 'Mon-Fri: 8AM-5PM',
      contactPerson: 'Mr. Vijay Singh'
    }
  ];
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      studentClass: '',
      subject: '',
      message: ''
    });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Header - Centered */}
      <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 overflow-hidden">
        <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
              <MessageSquare className="h-4 w-4 text-white" />
              <span className="text-sm font-semibold text-white">Contact Us</span>
            </div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Get in Touch with IBA School
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
              We're here to help! Reach out to us for admissions, inquiries, or any assistance you need.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content - Centered Container */}
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 sm:py-12 lg:py-16">
        {/* Quick Contact Cards - Centered */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">How to Reach Us</h2>
            <p className="mt-2 text-gray-600">Multiple ways to connect with our school</p>
          </div>
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {/* Address Card */}
            <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200 text-center">
              <div className="mb-4 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Visit Our Campus</h3>
              <p className="text-gray-600 mb-4">
                IBA School, Knowledge City<br />
                123 Education Street,<br />
                City, State 12345, India
              </p>
              <Link
                href="https://maps.google.com"
                target="_blank"
                className="inline-flex items-center justify-center gap-1 text-sm text-blue-600 hover:text-blue-700 mx-auto"
              >
                <Globe className="h-4 w-4" />
                View on Google Maps
              </Link>
            </div>
            
            {/* Phone Card */}
            <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200 text-center">
              <div className="mb-4 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <Phone className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Call Us</h3>
              <p className="text-gray-600 mb-2">Main Office:</p>
              <div className="flex flex-col items-center gap-2">
                <a 
                  href="tel:+911234567890" 
                  className="text-xl font-bold text-gray-900 hover:text-blue-600"
                >
                  +91 12345 67890
                </a>
                <button 
                  onClick={() => handleCopy('+911234567890')}
                  className="rounded-lg bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
                  title="Copy number"
                >
                  Copy Number
                </button>
              </div>
              <p className="mt-2 text-sm text-gray-500">Emergency: +91 12345 91111</p>
            </div>
            
            {/* Email Card */}
            <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200 text-center">
              <div className="mb-4 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
                <Mail className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Email Us</h3>
              <p className="text-gray-600 mb-2">General Inquiries:</p>
              <div className="flex flex-col items-center gap-2 mb-4">
                <a 
                  href="mailto:info@ibaschool.edu" 
                  className="text-lg font-medium text-gray-900 hover:text-blue-600"
                >
                  info@ibaschool.edu
                </a>
                <button 
                  onClick={() => handleCopy('info@ibaschool.edu')}
                  className="rounded-lg bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
                  title="Copy email"
                >
                  Copy Email
                </button>
              </div>
              <a 
                href="mailto:admissions@ibaschool.edu"
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                admissions@ibaschool.edu →
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form - Centered */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="rounded-xl sm:rounded-2xl bg-white p-6 sm:p-8 shadow-lg border border-gray-200">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-gray-900">Send Us a Message</h2>
              <p className="mt-2 text-gray-600">We'll get back to you within 24 hours</p>
            </div>
            
            {isSubmitted ? (
              <div className="rounded-xl bg-green-50 p-6 text-center">
                <CheckCircle className="mx-auto mb-4 h-12 w-12 text-green-500" />
                <h3 className="mb-2 text-xl font-semibold text-gray-900">Message Sent Successfully!</h3>
                <p className="text-gray-600">
                  Thank you for contacting IBA School. We'll respond to your inquiry shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 rounded-lg bg-green-600 px-6 py-2 text-white hover:bg-green-700"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-900 text-center sm:text-left">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-900 text-center sm:text-left">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-900 text-center sm:text-left">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      placeholder="+91 12345 67890"
                    />
                  </div>
                  
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-900 text-center sm:text-left">
                      Student's Class (If applicable)
                    </label>
                    <select
                      value={formData.studentClass}
                      onChange={(e) => setFormData({...formData, studentClass: e.target.value})}
                      className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    >
                      <option value="">Select class</option>
                      <option value="Nursery">Nursery</option>
                      <option value="KG">KG</option>
                      <option value="1">Class 1</option>
                      <option value="2">Class 2</option>
                      <option value="3">Class 3</option>
                      <option value="4">Class 4</option>
                      <option value="5">Class 5</option>
                      <option value="6">Class 6</option>
                      <option value="7">Class 7</option>
                      <option value="8">Class 8</option>
                      <option value="9">Class 9</option>
                      <option value="10">Class 10</option>
                      <option value="11">Class 11</option>
                      <option value="12">Class 12</option>
                      <option value="alumni">Alumni</option>
                      <option value="prospective">Prospective Student</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900 text-center sm:text-left">
                    Subject *
                  </label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="">Select subject</option>
                    <option value="admission">Admission Inquiry</option>
                    <option value="fee">Fee Related</option>
                    <option value="academic">Academic Matter</option>
                    <option value="transport">Transport Inquiry</option>
                    <option value="feedback">Feedback/Suggestion</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900 text-center sm:text-left">
                    Message *
                  </label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={4}
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    placeholder="Please provide details of your inquiry..."
                  />
                </div>
                
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3 font-semibold text-white hover:from-blue-700 hover:to-blue-800 disabled:opacity-70 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        studentClass: '',
                        subject: '',
                        message: ''
                      });
                    }}
                    className="w-full rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-50 sm:w-auto"
                  >
                    Clear Form
                  </button>
                </div>
                
                <p className="text-center text-sm text-gray-500">
                  By submitting this form, you agree to our privacy policy and consent to being contacted by IBA School.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Office Hours - Centered */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-6 sm:p-8">
            <div className="mb-6 text-center">
              <div className="mb-4 inline-flex items-center justify-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">Office Hours</h2>
              </div>
            </div>
            
            <div className="space-y-4 max-w-md mx-auto">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">Main Office</span>
                <span className="text-gray-700">8:00 AM - 4:00 PM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">Admissions Office</span>
                <span className="text-gray-700">9:00 AM - 3:00 PM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">Accounts Office</span>
                <span className="text-gray-700">10:00 AM - 3:00 PM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">Library</span>
                <span className="text-gray-700">8:00 AM - 6:00 PM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">Weekends</span>
                <span className="text-gray-700">Saturday: 9AM-1PM</span>
              </div>
            </div>
            
            <div className="mt-6 rounded-lg bg-white p-4 max-w-md mx-auto">
              <div className="flex items-center justify-center gap-3">
                <Calendar className="h-5 w-5 text-blue-600" />
                <div className="text-center">
                  <div className="font-medium text-gray-900">Holiday Notice</div>
                  <div className="text-sm text-gray-600">Office closed on Sundays & public holidays</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Department Contacts - Centered */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="rounded-xl sm:rounded-2xl bg-white p-6 sm:p-8 shadow-lg border border-gray-200">
            <div className="mb-6 text-center">
              <div className="mb-4 inline-flex items-center justify-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                  <Building className="h-5 w-5 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">Department Contacts</h2>
              </div>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
              {departments.map((dept, index) => (
                <div key={index} className="rounded-lg border border-gray-200 p-4 hover:border-blue-300 transition-colors text-center">
                  <div className="mb-2 font-medium text-gray-900">{dept.name}</div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-center gap-2">
                      <Users className="h-3 w-3 text-gray-400" />
                      <span className="text-gray-600">{dept.contactPerson}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Phone className="h-3 w-3 text-gray-400" />
                      <a href={`tel:${dept.phone}`} className="text-blue-600 hover:text-blue-700">
                        {dept.phone}
                      </a>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <MailIcon className="h-3 w-3 text-gray-400" />
                      <a href={`mailto:${dept.email}`} className="text-blue-600 hover:text-blue-700">
                        {dept.email}
                      </a>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-gray-600">{dept.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social Media - Centered */}
        <div className="rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-900 to-blue-800 p-6 sm:p-8 text-white mb-12">
          <div className="mb-6 text-center">
            <h2 className="text-xl font-bold sm:text-2xl">Connect With Us</h2>
            <p className="mt-2 text-blue-200">Follow us on social media for latest updates</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8">
            <a 
              href="#" 
              className="flex flex-col items-center rounded-lg bg-white/10 p-3 hover:bg-white/20 transition-colors w-24"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6 mb-1" />
              <span className="text-xs">Facebook</span>
            </a>
            
            <a 
              href="#" 
              className="flex flex-col items-center rounded-lg bg-white/10 p-3 hover:bg-white/20 transition-colors w-24"
              aria-label="Twitter"
            >
              <Twitter className="h-6 w-6 mb-1" />
              <span className="text-xs">Twitter</span>
            </a>
            
            <a 
              href="#" 
              className="flex flex-col items-center rounded-lg bg-white/10 p-3 hover:bg-white/20 transition-colors w-24"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6 mb-1" />
              <span className="text-xs">Instagram</span>
            </a>
            
            <a 
              href="#" 
              className="flex flex-col items-center rounded-lg bg-white/10 p-3 hover:bg-white/20 transition-colors w-24"
              aria-label="YouTube"
            >
              <Youtube className="h-6 w-6 mb-1" />
              <span className="text-xs">YouTube</span>
            </a>
            
            <a 
              href="#" 
              className="flex flex-col items-center rounded-lg bg-white/10 p-3 hover:bg-white/20 transition-colors w-24"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-6 w-6 mb-1" />
              <span className="text-xs">WhatsApp</span>
            </a>
          </div>
          
          <div className="grid gap-4 text-center sm:grid-cols-3">
            <div>
              <div className="text-lg font-bold">5000+</div>
              <div className="text-sm text-blue-200">Social Media Followers</div>
            </div>
            <div>
              <div className="text-lg font-bold">24/7</div>
              <div className="text-sm text-blue-200">Online Support Available</div>
            </div>
            <div>
              <div className="text-lg font-bold">98%</div>
              <div className="text-sm text-blue-200">Response Rate</div>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons - Centered */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/admissions"
            className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-r from-blue-50 to-white p-6 text-center hover:shadow-lg transition-shadow"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Admissions</h3>
            <p className="mt-1 text-sm text-gray-600">Apply for 2024-25</p>
          </Link>
          
          <Link
            href="/visit"
            className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-r from-green-50 to-white p-6 text-center hover:shadow-lg transition-shadow"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Schedule Tour</h3>
            <p className="mt-1 text-sm text-gray-600">Visit our campus</p>
          </Link>
          
          <Link
            href="/faq"
            className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-r from-amber-50 to-white p-6 text-center hover:shadow-lg transition-shadow"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
              <MessageSquare className="h-6 w-6 text-amber-600" />
            </div>
            <h3 className="font-semibold text-gray-900">FAQ</h3>
            <p className="mt-1 text-sm text-gray-600">Find quick answers</p>
          </Link>
          
          <Link
            href="/support"
            className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-r from-purple-50 to-white p-6 text-center hover:shadow-lg transition-shadow"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
              <Phone className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Support</h3>
            <p className="mt-1 text-sm text-gray-600">Technical help</p>
          </Link>
        </div>
        
        {/* Emergency Contact - Centered */}
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <div className="text-center">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Emergency Contact</h3>
            <p className="text-gray-700 mb-4">For urgent matters outside office hours</p>
            <a 
              href="tel:+911234591111" 
              className="text-2xl font-bold text-red-600 hover:text-red-700 block mb-2"
            >
              +91 12345 91111
            </a>
            <p className="text-sm text-gray-600">Available 24/7</p>
          </div>
        </div>
      </div>
    </div>
  );
}