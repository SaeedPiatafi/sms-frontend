// app/about/page.tsx
import Link from 'next/link';
import { 
  Award, 
  Users, 
  BookOpen, 
  MapPin, 
  Calendar,
  GraduationCap,
  Star,
  CheckCircle,
  Quote
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Header */}
      <div className="relative bg-gradient-to-r from-blue-900 to-blue-800">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              About IBA School
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-blue-100">
              Excellence in education since 1999 - Shaping future leaders through 
              holistic development and academic brilliance
            </p>
          </div>
        </div>
      </div>

      {/* Principal Section */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Left - Principal Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              {/* Principal Image */}
              <div 
                className="aspect-[3/4] bg-gradient-to-br from-blue-200 to-blue-300"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              
              {/* Image Badge */}
              <div className="absolute -bottom-6 -right-6 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white shadow-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold">25+</div>
                  <div className="text-sm">Years Experience</div>
                </div>
              </div>
            </div>
            
            {/* Quote Card */}
            <div className="mt-8 rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 p-6 shadow-lg">
              <Quote className="mb-2 h-8 w-8 text-blue-600" />
              <p className="text-lg font-medium text-gray-800 italic">
                "Education is not preparation for life; education is life itself."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-blue-600" />
                <div>
                  <div className="font-semibold text-gray-900">Dr. Sarah Johnson</div>
                  <div className="text-sm text-gray-600">Principal, IBA School</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Principal Info */}
          <div>
            <div className="mb-6">
              <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
                Principal's Message
              </span>
            </div>
            
            <h2 className="mb-6 text-3xl font-bold text-gray-900 sm:text-4xl">
              Welcome to IBA School
            </h2>
            
            <div className="space-y-4 text-gray-700">
              <p className="text-lg leading-relaxed">
                At IBA School, we believe in nurturing not just academic excellence but also 
                character, creativity, and compassion. Our mission is to provide a transformative 
                educational experience that prepares students for the challenges of tomorrow.
              </p>
              
              <p className="text-lg leading-relaxed">
                With over two decades of excellence, we have consistently ranked among the top 
                schools in the state, thanks to our dedicated faculty, innovative curriculum, 
                and state-of-the-art facilities.
              </p>
              
              <p className="text-lg leading-relaxed">
                Our holistic approach to education ensures that every student receives 
                personalized attention and opportunities to excel in academics, sports, arts, 
                and leadership.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-blue-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-100 p-2">
                    <GraduationCap className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">2,000+</div>
                    <div className="text-sm text-gray-600">Successful Alumni</div>
                  </div>
                </div>
              </div>
              
              <div className="rounded-xl bg-green-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-green-100 p-2">
                    <Star className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">98%</div>
                    <div className="text-sm text-gray-600">Board Results</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Principal */}
            <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50/50 p-6">
              <h3 className="mb-4 text-xl font-semibold text-gray-900">
                Contact the Principal
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-blue-100 p-2">
                    <Calendar className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-gray-700">Meeting Hours: Mon-Fri, 10AM-12PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-blue-100 p-2">
                    <BookOpen className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-gray-700">Appointment required via admin office</span>
                </div>
              </div>
              <Link
                href="/contact/principal"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
              >
                Schedule Meeting
              </Link>
            </div>
          </div>
        </div>

        {/* School History */}
        <div className="mt-20 rounded-2xl bg-gradient-to-r from-blue-50 to-white p-8 shadow-lg">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Our Journey Since 1999</h2>
            <p className="mt-2 text-gray-600">Milestones that define our legacy</p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
                1999
              </div>
              <h3 className="font-semibold text-gray-900">Foundation</h3>
              <p className="mt-2 text-sm text-gray-600">School established with 150 students</p>
            </div>
            
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
                2005
              </div>
              <h3 className="font-semibold text-gray-900">CBSE Affiliation</h3>
              <p className="mt-2 text-sm text-gray-600">Got recognized by CBSE board</p>
            </div>
            
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
                2015
              </div>
              <h3 className="font-semibold text-gray-900">NAAC A+</h3>
              <p className="mt-2 text-sm text-gray-600">Received highest accreditation</p>
            </div>
            
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
                2024
              </div>
              <h3 className="font-semibold text-gray-900">Digital Campus</h3>
              <p className="mt-2 text-sm text-gray-600">Complete digital transformation</p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-20">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
            <p className="mt-2 text-gray-600">Principles that guide our educational philosophy</p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <Award className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">Excellence</h3>
              <p className="text-gray-600">
                Striving for the highest standards in academics, sports, and character development.
              </p>
            </div>
            
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">Inclusivity</h3>
              <p className="text-gray-600">
                Creating an environment where every student feels valued and empowered to succeed.
              </p>
            </div>
            
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
                <BookOpen className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">Innovation</h3>
              <p className="text-gray-600">
                Embracing new teaching methodologies and technologies to enhance learning experiences.
              </p>
            </div>
          </div>
        </div>

        {/* Campus Info */}
        <div className="mt-20 rounded-2xl bg-gradient-to-br from-blue-900 to-blue-800 p-8 text-white">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Campus Location</h3>
              <p className="text-blue-100">
                123 Education Street, Knowledge City,<br />
                State 12345, India
              </p>
            </div>
            
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">School Hours</h3>
              <p className="text-blue-100">
                Monday - Friday: 8:00 AM - 3:00 PM<br />
                Office Hours: 9:00 AM - 5:00 PM
              </p>
            </div>
            
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Accreditations</h3>
              <p className="text-blue-100">
                CBSE Affiliated<br />
                NAAC A+ Grade<br />
                ISO 9001:2015 Certified
              </p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <Link
              href="/visit"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3 font-semibold text-blue-700 transition-all hover:bg-blue-50 hover:shadow-lg"
            >
              Schedule Campus Visit
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}