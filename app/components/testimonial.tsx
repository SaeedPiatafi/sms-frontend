// components/Testimonials.tsx
'use client';

import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Rahul Sharma',
      role: 'Class 12 Student',
      text: 'IBA School has been my second home. The teachers are incredibly supportive and the digital learning tools made studying fun and effective. I scored 95% in my boards thanks to their guidance!',
      rating: 5,
    },
    {
      id: 2,
      name: 'Mrs. Priya Mehta',
      role: 'Parent',
      text: 'As a working parent, the parent portal is a lifesaver. I can check my child\'s attendance, grades, and communicate with teachers anytime. The transparency and communication are excellent.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Aditya Verma',
      role: 'Alumni - IIT Delhi',
      text: 'The foundation I received at IBA prepared me for competitive exams. The faculty\'s dedication and focus on conceptual learning helped me crack IIT-JEE. Forever grateful to my school!',
      rating: 5,
    },
    {
      id: 4,
      name: 'Sneha Patel',
      role: 'Class 10 Student',
      text: 'The sports facilities and extracurricular activities are amazing! I got to participate in national level competitions while maintaining my academics. Perfect balance of studies and sports.',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
            What Our Students & Parents Say
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:text-lg">
            Real stories from our school community
          </p>
        </div>

        {/* Testimonials Container */}
        <div className="relative">
          {/* Active Testimonial Card */}
          <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8 md:p-10">
            {/* Quote Icon */}
            <div className="mb-4 flex justify-center sm:mb-6">
              <Quote className="h-8 w-8 text-blue-500 sm:h-10 sm:w-10" />
            </div>

            {/* Testimonial Text */}
            <p className="mb-6 text-center text-base italic text-gray-700 leading-relaxed sm:text-lg sm:mb-8">
              "{testimonials[activeIndex].text}"
            </p>

            {/* User Info */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400 sm:h-5 sm:w-5" />
                ))}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
                {testimonials[activeIndex].name}
              </h3>
              <p className="text-sm text-blue-600 sm:text-base">
                {testimonials[activeIndex].role}
              </p>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <div className="hidden sm:block">
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-8"
              aria-label="Previous testimonial"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow lg:h-12 lg:w-12">
                <ChevronLeft className="h-5 w-5 text-gray-700 lg:h-6 lg:w-6" />
              </div>
            </button>
            
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-8"
              aria-label="Next testimonial"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow lg:h-12 lg:w-12">
                <ChevronRight className="h-5 w-5 text-gray-700 lg:h-6 lg:w-6" />
              </div>
            </button>
          </div>

          {/* Navigation - Mobile */}
          <div className="mt-6 flex items-center justify-center gap-4 sm:hidden">
            <button
              onClick={prevTestimonial}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 text-gray-700" />
            </button>
            
            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    index === activeIndex
                      ? 'w-6 bg-blue-600'
                      : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 text-gray-700" />
            </button>
          </div>

          {/* Dots Indicator - Desktop */}
          <div className="mt-6 hidden justify-center gap-2 sm:flex">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? 'w-8 bg-blue-600'
                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Grid for Desktop */}
        {/* <div className="mt-10 hidden grid-cols-2 gap-6 lg:grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`rounded-xl border p-6 transition-all ${
                activeIndex === index
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
              }`}
              onClick={() => goToTestimonial(index)}
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-blue-400" />
              </div>
              <p className="mb-4 line-clamp-3 text-sm text-gray-600">
                "{testimonial.text}"
              </p>
              <div>
                <h3 className="font-medium text-gray-900">{testimonial.name}</h3>
                <p className="text-sm text-blue-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div> */}

        {/* Testimonial Grid for Tablet */}
        <div className="mt-8 hidden grid-cols-2 gap-4 sm:grid lg:hidden">
          {testimonials.slice(0, 2).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="rounded-xl border border-gray-200 bg-white p-4"
              onClick={() => goToTestimonial(index)}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <Quote className="h-4 w-4 text-blue-400" />
              </div>
              <p className="mb-3 line-clamp-3 text-sm text-gray-600">
                "{testimonial.text.substring(0, 120)}..."
              </p>
              <div>
                <h3 className="text-sm font-medium text-gray-900">{testimonial.name}</h3>
                <p className="text-xs text-blue-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}