// app/about/page.tsx
import Link from "next/link";
import {
  Award,
  Users,
  BookOpen,
  MapPin,
  Calendar,
  GraduationCap,
  Star,
  CheckCircle,
  Quote,
  Building,
  Target,
  Heart,
  Globe,
  Shield,
  Trophy,
  Lightbulb,
  UserCheck,
  Clock,
  Phone,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Header */}
      <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="text-center">
            <div className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 sm:px-4 sm:py-2 backdrop-blur-sm">
              <Building className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
              <span className="text-xs sm:text-sm font-semibold text-white">
                Since 1999
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
              About IBA School
            </h1>
            <p className="mx-auto mt-3 max-w-3xl text-base text-blue-100 sm:text-xl">
              Excellence in Education • Character Building • Future Ready
              Learning
            </p>
            <div className="mt-4 sm:mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs text-white sm:text-sm">
                CBSE Affiliated
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs text-white sm:text-sm">
                NAAC A+ Grade
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs text-white sm:text-sm">
                ISO 9001:2015
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs text-white sm:text-sm">
                Ranked #1
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 sm:py-12 lg:py-16">
        {/* Vision & Mission */}
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12 mb-12 sm:mb-16 lg:mb-20">
          {/* Vision */}
          <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-6 sm:p-8">
            <div className="mb-4 sm:mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-blue-600">
                <Target className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Our Vision
              </h2>
            </div>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              To be a premier educational institution that nurtures
              intellectually competent, morally upright, socially responsible,
              and globally competitive individuals.
            </p>
            <div className="mt-4 sm:mt-6 rounded-lg bg-white p-3 sm:p-4">
              <h3 className="mb-2 font-semibold text-gray-900">
                Key Focus Areas:
              </h3>
              <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mt-1 flex-shrink-0" />
                  Holistic personality development
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mt-1 flex-shrink-0" />
                  Technological integration in education
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mt-1 flex-shrink-0" />
                  Global citizenship and awareness
                </li>
              </ul>
            </div>
          </div>

          {/* Mission */}
          <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-green-50 to-green-100 p-6 sm:p-8">
            <div className="mb-4 sm:mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-green-600">
                <Lightbulb className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Our Mission
              </h2>
            </div>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              To provide quality education that empowers students with
              knowledge, skills, and values through innovative teaching and a
              caring environment.
            </p>
            <div className="mt-4 sm:mt-6 rounded-lg bg-white p-3 sm:p-4">
              <h3 className="mb-2 font-semibold text-gray-900">Commitment:</h3>
              <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mt-1 flex-shrink-0" />
                  Academic excellence and innovation
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mt-1 flex-shrink-0" />
                  Character and value-based education
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mt-1 flex-shrink-0" />
                  Inclusive and safe learning environment
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Principal's Message */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Principal's Message
            </h2>
            <p className="mt-2 text-gray-600">
              Words from our esteemed Principal
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Principal Photo - Mobile on top, Desktop on left */}
            <div className="lg:col-span-1 order-1 lg:order-1">
              <div className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-lg sm:shadow-2xl">
                <div
                  className="aspect-[3/4] bg-gradient-to-br from-blue-200 to-blue-300 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80')",
                  }}
                />
                <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 p-3 sm:p-4 text-white shadow-lg sm:shadow-xl">
                  <div className="text-center">
                    <div className="text-lg sm:text-2xl font-bold">25+</div>
                    <div className="text-xs sm:text-sm">Years in Education</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="lg:col-span-2 order-2 lg:order-2">
              <div className="rounded-xl sm:rounded-2xl bg-white p-6 sm:p-8 shadow-lg">
                <Quote className="mb-3 sm:mb-4 h-6 w-6 sm:h-8 sm:w-8 text-blue-500" />
                <h3 className="mb-4 sm:mb-6 text-xl sm:text-2xl font-bold text-gray-900">
                  Welcome to IBA School - Where Dreams Take Flight
                </h3>

                <div className="space-y-3 sm:space-y-4 text-gray-700">
                  <p className="text-base leading-relaxed">
                    Dear Students, Parents, and Well-wishers,
                  </p>

                  <p className="text-sm sm:text-base leading-relaxed">
                    At IBA School, we believe that education is not just about
                    academic excellence but about shaping character, building
                    values, and nurturing talent. For over two decades, we have
                    been committed to providing an environment where every
                    student can discover their potential.
                  </p>

                  <p className="text-sm sm:text-base leading-relaxed">
                    Our approach combines traditional values with modern
                    teaching methodologies, ensuring that our students are not
                    only well-prepared for examinations but also for life's
                    challenges. We take pride in our dedicated faculty,
                    state-of-the-art facilities, and a curriculum that balances
                    academics, sports, arts, and technology.
                  </p>

                  <p className="text-sm sm:text-base leading-relaxed">
                    As we continue our journey of excellence, we remain
                    committed to our core values of integrity, innovation, and
                    inclusivity. We welcome you to join our IBA family and be
                    part of this transformative educational experience.
                  </p>
                </div>

                <div className="mt-6 sm:mt-8 flex items-center gap-3 sm:gap-4">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600" />
                  <div>
                    <div className="font-bold text-gray-900 text-sm sm:text-base">
                      Dr. Sarah Johnson
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600">
                      Principal, IBA School
                    </div>
                    <div className="text-xs sm:text-sm text-blue-600">
                      M.Ed., Ph.D. (Education)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Our Core Values
            </h2>
            <p className="mt-2 text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            <div className="rounded-xl bg-white p-4 sm:p-6 shadow-sm sm:shadow-lg border border-gray-100">
              <div className="mb-3 sm:mb-4 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-blue-100">
                <Heart className="h-5 w-5 sm:h-7 sm:w-7 text-blue-600" />
              </div>
              <h3 className="mb-2 text-lg sm:text-xl font-semibold text-gray-900">
                Compassion
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Fostering empathy, kindness, and respect for all members of our
                community.
              </p>
            </div>

            <div className="rounded-xl bg-white p-4 sm:p-6 shadow-sm sm:shadow-lg border border-gray-100">
              <div className="mb-3 sm:mb-4 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-green-100">
                <Shield className="h-5 w-5 sm:h-7 sm:w-7 text-green-600" />
              </div>
              <h3 className="mb-2 text-lg sm:text-xl font-semibold text-gray-900">
                Integrity
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Upholding honesty, ethical behavior, and moral principles in all
                actions.
              </p>
            </div>

            <div className="rounded-xl bg-white p-4 sm:p-6 shadow-sm sm:shadow-lg border border-gray-100">
              <div className="mb-3 sm:mb-4 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-amber-100">
                <Trophy className="h-5 w-5 sm:h-7 sm:w-7 text-amber-600" />
              </div>
              <h3 className="mb-2 text-lg sm:text-xl font-semibold text-gray-900">
                Excellence
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Striving for the highest standards in academics, sports, and
                personal growth.
              </p>
            </div>

            <div className="rounded-xl bg-white p-4 sm:p-6 shadow-sm sm:shadow-lg border border-gray-100">
              <div className="mb-3 sm:mb-4 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-purple-100">
                <Globe className="h-5 w-5 sm:h-7 sm:w-7 text-purple-600" />
              </div>
              <h3 className="mb-2 text-lg sm:text-xl font-semibold text-gray-900">
                Innovation
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Embracing creativity, technology, and progressive teaching
                methodologies.
              </p>
            </div>
          </div>
        </div>

        {/* School History - Mobile Timeline */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Our Journey
            </h2>
            <p className="mt-2 text-gray-600">
              Milestones that define our legacy of excellence
            </p>
          </div>

          <div className="relative pl-6 sm:pl-0">
            {/* Timeline Line - Mobile */}
            <div className="absolute left-3 h-full w-1 bg-blue-200 sm:hidden" />

            {/* Timeline Line - Desktop */}
            <div className="absolute left-1/2 h-full w-1 -translate-x-1/2 bg-blue-200 hidden sm:block" />

            <div className="space-y-8 sm:space-y-12">
              {[
                {
                  year: "1999",
                  title: "Foundation",
                  desc: "IBA School established with 150 students and 12 faculty",
                },
                {
                  year: "2005",
                  title: "CBSE Affiliation",
                  desc: "Received CBSE recognition and expanded to senior secondary",
                },
                {
                  year: "2010",
                  title: "New Campus",
                  desc: "Moved to current 10-acre campus with modern infrastructure",
                },
                {
                  year: "2015",
                  title: "NAAC A+ Grade",
                  desc: "Awarded highest accreditation by National Assessment Council",
                },
                {
                  year: "2020",
                  title: "Digital Transformation",
                  desc: "Implemented complete digital learning ecosystem",
                },
                {
                  year: "2024",
                  title: "Global Recognition",
                  desc: "Ranked among top 100 schools nationally",
                },
              ].map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-start sm:items-center ${
                    index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div
                    className="absolute left-0 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-blue-600 border-2 sm:border-4 border-white shadow sm:hidden"
                    style={{ left: "12px" }}
                  />
                  <div className="absolute left-1/2 z-10 h-6 w-6 -translate-x-1/2 rounded-full bg-blue-600 border-4 border-white shadow-lg hidden sm:block" />

                  {/* Year - Mobile */}
                  <div className="w-full sm:w-1/2 sm:pr-8 sm:text-right hidden sm:block">
                    <div className="text-xl sm:text-2xl font-bold text-blue-600">
                      {milestone.year}
                    </div>
                  </div>

                  {/* Year - Mobile */}
                  <div className="mb-2 w-full sm:hidden">
                    <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1">
                      <Calendar className="h-3 w-3 text-blue-600" />
                      <span className="font-bold text-blue-700 text-sm">
                        {milestone.year}
                      </span>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="w-full sm:w-1/2">
                    <div
                      className={`rounded-xl bg-white p-4 sm:p-6 shadow-sm sm:shadow-lg border border-gray-200 ${
                        index % 2 === 0 ? "sm:ml-8" : "sm:mr-8"
                      }`}
                    >
                      <h3 className="mb-1 sm:mb-2 text-lg sm:text-xl font-bold text-gray-900">
                        {milestone.title}
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600">
                        {milestone.desc}
                      </p>
                    </div>
                  </div>

                  {/* Year - Desktop right side */}
                  {index % 2 !== 0 && (
                    <div className="w-1/2 pl-8 text-left hidden sm:block">
                      <div className="text-xl sm:text-2xl font-bold text-blue-600">
                        {milestone.year}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements & Recognition */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Achievements & Recognition
            </h2>
            <p className="mt-2 text-gray-600">
              Celebrating excellence and accomplishments
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-50 to-white p-6 sm:p-8 text-center">
              <div className="mb-4 inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-blue-100">
                <Trophy className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600" />
              </div>
              <h3 className="mb-2 text-lg sm:text-xl font-bold text-gray-900">
                Academic Excellence
              </h3>
              <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-700">
                <li>98% Board Results (2024)</li>
                <li>50+ Merit Certificates</li>
                <li>25+ National Rank Holders</li>
                <li>100% First Division</li>
              </ul>
            </div>

            <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-green-50 to-white p-6 sm:p-8 text-center">
              <div className="mb-4 inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-green-100">
                <Award className="h-8 w-8 sm:h-10 sm:w-10 text-green-600" />
              </div>
              <h3 className="mb-2 text-lg sm:text-xl font-bold text-gray-900">
                Sports & Arts
              </h3>
              <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-700">
                <li>State Level Champions</li>
                <li>National Sports Awards</li>
                <li>Art & Cultural Fest Winners</li>
                <li>Olympiad Medalists</li>
              </ul>
            </div>

            <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-50 to-white p-6 sm:p-8 text-center">
              <div className="mb-4 inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-amber-100">
                <Star className="h-8 w-8 sm:h-10 sm:w-10 text-amber-600" />
              </div>
              <h3 className="mb-2 text-lg sm:text-xl font-bold text-gray-900">
                Accreditations
              </h3>
              <ul className="space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-700">
                <li>NAAC A+ Grade</li>
                <li>CBSE Affiliation</li>
                <li>ISO 9001:2015 Certified</li>
                <li>Green School Award</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Campus & Facilities */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Campus & Facilities
            </h2>
            <p className="mt-2 text-gray-600">
              State-of-the-art infrastructure for holistic development
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "🔬",
                title: "Science Labs",
                desc: "Physics, chemistry, biology labs",
              },
              {
                icon: "💻",
                title: "Computer Labs",
                desc: "Latest tech with high-speed internet",
              },
              {
                icon: "📚",
                title: "Digital Library",
                desc: "20,000+ books & resources",
              },
              {
                icon: "⚽",
                title: "Sports Complex",
                desc: "Indoor stadium & swimming pool",
              },
              {
                icon: "🎨",
                title: "Art Studio",
                desc: "Music, dance & art rooms",
              },
              {
                icon: "🏥",
                title: "Medical Room",
                desc: "Full-time nurse available",
              },
              { icon: "🍽️", title: "Cafeteria", desc: "Hygienic food options" },
              { icon: "🚌", title: "Transport", desc: "GPS-enabled buses" },
            ].map((facility, index) => (
              <div
                key={index}
                className="rounded-lg sm:rounded-xl bg-white p-3 sm:p-4 shadow-sm border border-gray-200"
              >
                <div className="mb-2 sm:mb-3 text-2xl sm:text-3xl">
                  {facility.icon}
                </div>
                <h3 className="mb-1 font-semibold text-gray-900 text-sm sm:text-base">
                  {facility.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  {facility.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Facts */}
        <div className="rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-900 to-blue-800 p-6 sm:p-8 text-white mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-6 sm:mb-8 text-center">
            <h2 className="text-xl sm:text-3xl font-bold">
              IBA School at a Glance
            </h2>
            <p className="mt-2 text-blue-200 text-sm sm:text-base">
              Key facts and figures about our institution
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-6 sm:mb-8">
            <div className="text-center">
              <div className="mb-1 sm:mb-2 text-2xl sm:text-4xl font-bold">
                2,000+
              </div>
              <div className="text-blue-200 text-xs sm:text-sm">
                Current Students
              </div>
            </div>
            <div className="text-center">
              <div className="mb-1 sm:mb-2 text-2xl sm:text-4xl font-bold">
                150+
              </div>
              <div className="text-blue-200 text-xs sm:text-sm">
                Qualified Faculty
              </div>
            </div>
            <div className="text-center">
              <div className="mb-1 sm:mb-2 text-2xl sm:text-4xl font-bold">
                25+
              </div>
              <div className="text-blue-200 text-xs sm:text-sm">
                Years of Excellence
              </div>
            </div>
            <div className="text-center">
              <div className="mb-1 sm:mb-2 text-2xl sm:text-4xl font-bold">
                98%
              </div>
              <div className="text-blue-200 text-xs sm:text-sm">
                Satisfaction Rate
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg sm:rounded-xl bg-white/10 p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-xs sm:text-sm">
                  Classes: Nursery to XII
                </span>
              </div>
            </div>
            <div className="rounded-lg sm:rounded-xl bg-white/10 p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-xs sm:text-sm">
                  Student-Teacher Ratio: 15:1
                </span>
              </div>
            </div>
            <div className="rounded-lg sm:rounded-xl bg-white/10 p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <Building className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-xs sm:text-sm">Campus: 10 Acres</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact & Visit */}

        {/* Leadership Team & Contact */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-gradient-to-br from-gray-50 to-white p-6 sm:p-8 shadow-lg">
            <h2 className="mb-6 text-xl sm:text-2xl font-bold text-gray-900">
              Visit Our Campus
            </h2>
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                    Address
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    IBA School, Knowledge City
                    <br />
                    123 Education Street,
                    <br />
                    City, State 12345, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                    Office Hours
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Monday - Friday: 8:00 AM - 4:00 PM
                    <br />
                    Saturday: 9:00 AM - 1:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                    Contact
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Phone: +91 12345 67890
                    <br />
                    Email: info@ibaschool.edu
                  </p>
                </div>
              </div>

              <Link
                href="/visit"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 sm:px-6 py-2 sm:py-3 text-white text-sm sm:text-base hover:bg-blue-700 transition-colors"
              >
                Schedule Campus Tour
                <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
              </Link>
            </div>
          </div>

          {/* Leadership Team Section - Added here */}
          <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-6 sm:p-8 shadow-lg">
            <div className="mb-6 text-center">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                Our Leadership Team
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                Dedicated educators guiding our students
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {/* Vice Principal */}
              <div className="text-center">
                <div className="mb-3 mx-auto h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gradient-to-r from-blue-400 to-blue-500" />
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                  Mr. Rajesh Kumar
                </h3>
                <p className="text-blue-600 text-xs sm:text-sm">
                  Vice Principal
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  M.Sc., M.Ed. - 18 Years Experience
                </p>
              </div>

              {/* Head of Academics */}
              <div className="text-center">
                <div className="mb-3 mx-auto h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gradient-to-r from-green-400 to-green-500" />
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                  Ms. Priya Sharma
                </h3>
                <p className="text-green-600 text-xs sm:text-sm">
                  Head of Academics
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  Ph.D. (Physics) - 15 Years Experience
                </p>
              </div>

              {/* Sports Director */}
              <div className="text-center">
                <div className="mb-3 mx-auto h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gradient-to-r from-amber-400 to-amber-500" />
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                  Mr. Vijay Singh
                </h3>
                <p className="text-amber-600 text-xs sm:text-sm">
                  Sports Director
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  National Level Coach - 12 Years
                </p>
              </div>

              {/* Head of Administration */}
              <div className="text-center">
                <div className="mb-3 mx-auto h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gradient-to-r from-purple-400 to-purple-500" />
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                  Mrs. Anjali Mehta
                </h3>
                <p className="text-purple-600 text-xs sm:text-sm">
                  Head of Administration
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  MBA, LLB - 10 Years Experience
                </p>
              </div>
            </div>

            {/* Department Stats */}
            <div className="mt-6 sm:mt-8 rounded-lg bg-white/50 p-4">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-lg sm:text-xl font-bold text-blue-600">
                    12
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">HODs</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-bold text-blue-600">
                    45+
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    PhD Faculty
                  </div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-bold text-blue-600">
                    8
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    Departments
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/faculty"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 transition-colors"
            >
              Meet All Faculty Members
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
