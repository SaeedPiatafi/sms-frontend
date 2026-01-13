// app/not-found.tsx
import Link from 'next/link';
import { 
  Home, 
  School, 
  Search, 
  AlertCircle, 
  BookOpen,
  ArrowLeft,
  Compass
} from 'lucide-react';

export default function NotFound() {
  const usefulLinks = [
    { name: 'Home', href: '/', icon: Home, color: 'from-[#2563EB] to-[#0D9488]' },
    { name: 'About Us', href: '/about', icon: School, color: 'from-[#0D9488] to-[#16A34A]' },
    { name: 'Fee Structure', href: '/fee', icon: BookOpen, color: 'from-[#16A34A] to-[#8B5CF6]' },
    { name: 'Contact', href: '/contact', icon: Compass, color: 'from-[#8B5CF6] to-[#F97316]' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F9FAFB] to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Logo */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0D9488]">
                <School className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#1F2937]">IBA School</h1>
                <p className="text-sm text-[#0D9488] font-medium">404 - Page Not Found</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="text-center mb-12">
            {/* Animated 404 Number */}
            <div className="relative mb-8">
              <div className="text-9xl font-bold bg-gradient-to-r from-[#2563EB] via-[#0D9488] to-[#16A34A] bg-clip-text text-transparent animate-pulse">
                404
              </div>
              <div className="absolute -top-2 -right-2">
                <AlertCircle className="h-12 w-12 text-[#F97316] animate-bounce" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
              Oops! Page Not Found
            </h2>
            
            <p className="text-lg text-[#6B7280] mb-8 max-w-2xl mx-auto">
              The page you're looking for seems to have wandered off into the digital wilderness. 
              Don't worry—even the best students sometimes get lost!
            </p>
          </div>

          {/* Useful Links */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-[#1F2937] mb-6 text-center">
              Quick Navigation
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {usefulLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="group"
                  >
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                      <div className="flex flex-col items-center text-center">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${link.color} mb-4`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-semibold text-[#1F2937] group-hover:text-[#2563EB] transition-colors">
                          {link.name}
                        </span>
                        <p className="text-sm text-[#6B7280] mt-2">
                          Return to {link.name.toLowerCase()} page
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/"
              className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all hover:from-[#1D4ED8] hover:to-[#0F766E]"
            >
              <Home className="h-5 w-5" />
              Back to Homepage
            </Link>
            
            <Link
              href="/contact"
              className="flex items-center gap-2 bg-white border border-[#E5E7EB] text-[#1F2937] px-8 py-3 rounded-xl font-semibold hover:bg-[#F9FAFB] hover:border-[#2563EB] transition-all"
            >
              <ArrowLeft className="h-5 w-5" />
              Report This Issue
            </Link>
          </div>



          {/* Footer Note */}
          <div className="mt-12 text-center">
            <p className="text-sm text-[#6B7280]">
              Error Code: 404 • If you believe this is an error, please contact the 
              <Link href="/contact/it-support" className="text-[#2563EB] hover:underline ml-1">
                IT Support Team
              </Link>
            </p>
            <p className="text-xs text-[#9CA3AF] mt-2">
              © {new Date().getFullYear()} IBA School Management System • All rights reserved
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}