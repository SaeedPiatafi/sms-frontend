// components/Footer.tsx
import Link from 'next/link';
import { 
  School, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Calendar,
  UserCircle,
  Shield,
  BookOpen
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Quick links
  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Fee Structure', href: '/fee' },
    { label: 'Contact Us', href: '/contact' },
  ];

  // Important pages
  const importantPages = [
    { label: 'Privacy Policy', href: '/privacy', icon: Shield },
    { label: 'Terms of Service', href: '/terms', icon: Shield },
    { label: 'Student Portal', href: '/portal/student', icon: UserCircle },
    { label: 'Teacher Portal', href: '/portal/teacher', icon: UserCircle },
  ];

  // Social media links
  const socialLinks = [
    { platform: 'Facebook', href: '#', icon: Facebook, color: 'hover:text-blue-600' },
    { platform: 'Twitter', href: '#', icon: Twitter, color: 'hover:text-blue-400' },
    { platform: 'Instagram', href: '#', icon: Instagram, color: 'hover:text-pink-600' },
    { platform: 'YouTube', href: '#', icon: Youtube, color: 'hover:text-red-600' },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* School Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700">
                <School className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">IBA School</h3>
                <p className="text-sm text-blue-300">Excellence in Education</p>
              </div>
            </div>
            
            <p className="text-sm text-gray-300">
              Providing quality education since 1995. Shaping future leaders through innovation, integrity, and excellence.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">
                  123 Education Street, City, State 12345
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">info@ibaschool.edu</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-300 transition-colors hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Pages */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">Important Pages</h3>
            <ul className="space-y-3">
              {importantPages.map((page) => {
                const Icon = page.icon;
                return (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="flex items-center gap-2 text-sm text-gray-300 transition-colors hover:text-blue-400"
                    >
                      <Icon className="h-3 w-3" />
                      {page.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="space-y-6">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">Stay Updated</h3>
              <p className="mb-4 text-sm text-gray-300">
                Subscribe to our newsletter for latest updates and announcements.
              </p>
              <form className="space-y-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-3 text-sm font-semibold text-white transition-all hover:from-blue-700 hover:to-blue-800 hover:shadow-lg"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="mb-4 text-sm font-semibold text-white">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      className={`rounded-lg bg-gray-800 p-2.5 text-gray-400 transition-all hover:bg-gray-700 ${social.color}`}
                      aria-label={social.platform}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-400">
                © {currentYear} IBA School Management System. All rights reserved.
              </p>
              <p className="mt-1 text-xs text-gray-500">
                An ISO 9001:2015 Certified Institution
              </p>
            </div>
          </div>
          
          {/* Accreditation Badges */}
        
        </div>
      </div>
    </footer>
  );
} 