import React from "react";

const features = [
  {
    title: "Upload Records",
    desc: "Easily upload your academic records securely and access them anytime.",
    icon: (
      <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 16v-8m0 0l-4 4m4-4l4 4M4 20h16" />
      </svg>
    ),
  },
  {
    title: "Browse by Branch",
    desc: "Find records and achievements by branch for streamlined navigation.",
    icon: (
      <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 7h18M3 12h18M3 17h18" />
      </svg>
    ),
  },
  {
    title: "Track Achievements",
    desc: "Monitor your progress and celebrate milestones throughout your academic journey.",
    icon: (
      <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="bg-white shadow flex items-center justify-between px-8 py-4">
        <div className="flex items-center space-x-2">
          <span className="font-bold text-xl text-blue-600">CARP</span>
        </div>
        <ul className="flex space-x-6 font-medium text-gray-700">
          <li><a href="#" className="hover:text-blue-600">Home</a></li>
          <li><a href="#upload" className="hover:text-blue-600">Upload</a></li>
          <li><a href="#browse" className="hover:text-blue-600">Browse</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-1 bg-gradient-to-br from-blue-50 to-blue-100 text-center px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-4">
          Your Academic Journey in One Place
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-8">
          Upload, organize, and showcase your achievements
        </p>
        <a
          href="#upload"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition"
        >
          Get Started
        </a>
      </section>

      {/* Features Section */}
      <section className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card 1: Upload Academic Records */}
        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center text-center">
          {/* Upload Icon */}
          <svg className="w-10 h-10 text-blue-500 mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 16v-8m0 0l-4 4m4-4l4 4M4 20h16" />
          </svg>
          <h3 className="text-xl font-bold text-gray-800">Upload Academic Records</h3>
          <p className="mt-2 text-gray-600">
            Easily upload your academic records securely and access them anytime.
          </p>
        </div>
        {/* Card 2: Browse by Branch */}
        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center text-center">
          {/* Search Icon */}
          <svg className="w-10 h-10 text-green-500 mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <h3 className="text-xl font-bold text-gray-800">Browse by Branch</h3>
          <p className="mt-2 text-gray-600">
            Find records and achievements by branch for streamlined navigation.
          </p>
        </div>
        {/* Card 3: Showcase Achievements */}
        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center text-center">
          {/* Award Icon */}
          <svg className="w-10 h-10 text-yellow-500 mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4" />
            <path d="M6 20l6-6 6 6" />
          </svg>
          <h3 className="text-xl font-bold text-gray-800">Showcase Achievements</h3>
          <p className="mt-2 text-gray-600">
            Highlight your academic milestones and share your success.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 text-center py-4 mt-auto">
        <span className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} StudentRecords. All rights reserved.
        </span>
      </footer>
    </div>
  );
}