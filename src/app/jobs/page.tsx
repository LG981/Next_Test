'use client';

import { useState } from 'react';
import AppLayout from '../../components/AppLayout';

export default function JobsPage() {
  const [activeTab, setActiveTab] = useState('browse');
  const [showPostJobModal, setShowPostJobModal] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    category: 'all',
    urgency: 'all',
    payment: 'all',
    location: 'all'
  });

  const jobCategories = [
    { id: 'all', name: 'All Categories' },
    { id: 'diagnosis', name: 'Diagnosis & Testing' },
    { id: 'parts-sourcing', name: 'Parts Sourcing' },
    { id: 'specialty-repair', name: 'Specialty Repair' },
    { id: 'bulk-work', name: 'Bulk Work' },
    { id: 'consultation', name: 'Technical Consultation' },
    { id: 'training', name: 'Staff Training' }
  ];

  const mockJobs = [
    {
      id: 1,
      title: "iPhone 14 Pro Water Damage Recovery",
      description: "Need specialized water damage recovery for customer's iPhone 14 Pro. Device was submerged for 30 minutes. Basic diagnostics show logic board corrosion.",
      category: "specialty-repair",
      postedBy: "TechFix Pro",
      postedByRating: 4.8,
      budget: "$150-200",
      urgency: "urgent",
      deadline: "24 hours",
      location: "Downtown",
      requirements: ["Microsolder experience", "Component-level repair", "Success guarantee"],
      applications: 3,
      postedTime: "2 hours ago",
      status: "open"
    },
    {
      id: 2,
      title: "Bulk Screen Replacements - 15 Units",
      description: "Looking for a shop to handle 15 Samsung Galaxy S23 screen replacements. All units are the same model, screens and parts provided.",
      category: "bulk-work",
      postedBy: "Circuit Solutions",
      postedByRating: 4.6,
      budget: "$750 total",
      urgency: "moderate",
      deadline: "3 days",
      location: "Midtown",
      requirements: ["Bulk work experience", "Quality guarantee", "Same-day turnaround preferred"],
      applications: 7,
      postedTime: "4 hours ago",
      status: "open"
    },
    {
      id: 3,
      title: "MacBook Pro Logic Board Diagnosis",
      description: "Customer reports MacBook Pro 16\" won't boot. No display, no fans. Need thorough logic board diagnosis and repair quote.",
      category: "diagnosis",
      postedBy: "Digital Doctors",
      postedByRating: 4.9,
      budget: "$75-100",
      urgency: "moderate",
      deadline: "2 days",
      location: "Innovation District",
      requirements: ["Apple certification preferred", "Detailed diagnostic report", "Repair estimate"],
      applications: 5,
      postedTime: "6 hours ago",
      status: "open"
    },
    {
      id: 4,
      title: "Rare Vintage Radio Parts Sourcing",
      description: "Need to source original capacitors and tubes for 1950s Zenith radio restoration. Customer is collector, authenticity required.",
      category: "parts-sourcing",
      postedBy: "Gadget Guru",
      postedByRating: 4.5,
      budget: "$200-300",
      urgency: "low",
      deadline: "2 weeks",
      location: "Westside",
      requirements: ["Vintage electronics experience", "Authentic parts only", "Documentation of authenticity"],
      applications: 2,
      postedTime: "1 day ago",
      status: "open"
    },
    {
      id: 5,
      title: "Gaming Console Repair Training",
      description: "Looking for expert to train our staff on PlayStation 5 and Xbox Series X repair techniques. 4-hour session needed.",
      category: "training",
      postedBy: "ElectroHeal",
      postedByRating: 4.7,
      budget: "$400-500",
      urgency: "low",
      deadline: "1 week",
      location: "Northpark",
      requirements: ["Teaching experience", "Console repair expertise", "Training materials provided"],
      applications: 1,
      postedTime: "1 day ago",
      status: "open"
    },
    {
      id: 6,
      title: "HDMI Port Replacement - Samsung TV",
      description: "65\" Samsung QLED TV with damaged HDMI ports. Need component-level repair, customer willing to pay premium for quick turnaround.",
      category: "specialty-repair",
      postedBy: "Repair Wizards",
      postedByRating: 4.4,
      budget: "$300-400",
      urgency: "urgent",
      deadline: "48 hours",
      location: "Eastside",
      requirements: ["TV repair experience", "HDMI port replacement", "Warranty provided"],
      applications: 4,
      postedTime: "3 hours ago",
      status: "open"
    }
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'moderate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'diagnosis':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'parts-sourcing':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        );
      case 'specialty-repair':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100-4m0 4v2m0-6V4" />
          </svg>
        );
      case 'bulk-work':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        );
      case 'consultation':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'training':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
          </svg>
        );
    }
  };

  return (
    <AppLayout 
      title="Jobs Marketplace" 
      subtitle="Find & Post Work"
      activePage="jobs"
      icon={
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
        </svg>
      }
    >
      <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Repair Jobs Marketplace</h2>
                <p className="text-slate-600 dark:text-slate-400">Connect with other shops to exchange services and expertise</p>
              </div>
              
              <button 
                onClick={() => setShowPostJobModal(true)}
                className="mt-3 sm:mt-0 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span>Post New Job</span>
              </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 dark:border-gray-700">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab('browse')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'browse'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  Browse Jobs ({mockJobs.length})
                </button>
                <button
                  onClick={() => setActiveTab('my-jobs')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'my-jobs'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  My Posted Jobs (2)
                </button>
                <button
                  onClick={() => setActiveTab('applications')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'applications'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  My Applications (3)
                </button>
              </nav>
            </div>
          </div>

          {/* Filters and Search */}
          {activeTab === 'browse' && (
            <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
                {/* Search */}
                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search jobs..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3">
                  <select 
                    value={selectedFilters.category}
                    onChange={(e) => setSelectedFilters({...selectedFilters, category: e.target.value})}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                  >
                    {jobCategories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>

                  <select 
                    value={selectedFilters.urgency}
                    onChange={(e) => setSelectedFilters({...selectedFilters, urgency: e.target.value})}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                  >
                    <option value="all">All Urgency</option>
                    <option value="urgent">Urgent</option>
                    <option value="moderate">Moderate</option>
                    <option value="low">Low Priority</option>
                  </select>

                  <select 
                    value={selectedFilters.payment}
                    onChange={(e) => setSelectedFilters({...selectedFilters, payment: e.target.value})}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                  >
                    <option value="all">All Budgets</option>
                    <option value="under-100">Under $100</option>
                    <option value="100-300">$100-300</option>
                    <option value="300-500">$300-500</option>
                    <option value="500-plus">$500+</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Job Listings */}
          {activeTab === 'browse' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {mockJobs.map((job) => (
                <div key={job.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                  {/* Job Header */}
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                          {getCategoryIcon(job.category)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-lg leading-tight">{job.title}</h3>
                          <div className="flex items-center space-x-1 mt-1">
                            <span className="text-sm text-gray-600 dark:text-gray-400">by</span>
                            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{job.postedBy}</span>
                            <div className="flex items-center space-x-1">
                              <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                              </svg>
                              <span className="text-xs text-gray-600 dark:text-gray-400">{job.postedByRating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getUrgencyColor(job.urgency)}`}>
                        {job.urgency}
                      </span>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{job.description}</p>
                  </div>

                  {/* Job Details */}
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Budget</div>
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{job.budget}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Deadline</div>
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{job.deadline}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Location</div>
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{job.location}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Applications</div>
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{job.applications} shops</div>
                      </div>
                    </div>

                    {/* Requirements */}
                    <div className="mb-4">
                      <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Requirements</div>
                      <div className="flex flex-wrap gap-1">
                        {job.requirements.map((req, index) => (
                          <span key={index} className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 dark:text-gray-400">{job.postedTime}</span>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          Details
                        </button>
                        <button className="px-3 py-1.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors">
                          Apply
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* My Posted Jobs Tab */}
          {activeTab === 'my-jobs' && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Posted Jobs</h3>
                <div className="space-y-4">
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">iPad Screen Repair - 10 Units</h4>
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 rounded-full">Active</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Posted 1 day ago • 5 applications • $450 budget</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Deadline: 2 days</span>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">View Applications</button>
                        <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-700 dark:text-gray-400">Edit</button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">Motherboard Diagnosis Help</h4>
                      <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 rounded-full">In Progress</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Posted 3 days ago • Job assigned to Circuit Solutions • $75 budget</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Expected completion: Today</span>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">Message Shop</button>
                        <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-700 dark:text-gray-400">View Details</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* My Applications Tab */}
          {activeTab === 'applications' && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Job Applications</h3>
                <div className="space-y-4">
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">Samsung TV Power Supply Repair</h4>
                      <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400 rounded-full">Pending</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Applied 2 hours ago • Posted by ElectroHeal • Your bid: $180</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500 dark:text-gray-400">3 other applicants</span>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">View Job</button>
                        <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-700 dark:text-gray-400">Edit Bid</button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">Smartphone Camera Module Replacement</h4>
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 rounded-full">Accepted</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Applied yesterday • Posted by TechFix Pro • Your bid: $95 (Accepted)</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Work starts tomorrow</span>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">Contact Poster</button>
                        <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-700 dark:text-gray-400">View Contract</button>
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">Laptop Liquid Damage Assessment</h4>
                      <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 rounded-full">Not Selected</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Applied 3 days ago • Posted by Gadget Guru • Your bid: $120</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Job awarded to another shop</span>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-700 dark:text-gray-400">View Feedback</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

      {/* Post Job Modal */}
      {showPostJobModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Post a New Job</h3>
                <button 
                  onClick={() => setShowPostJobModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <form className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g., iPhone 13 Screen Replacement x5"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  {jobCategories.filter(cat => cat.id !== 'all').map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                <textarea
                  rows={4}
                  placeholder="Provide detailed information about the job, requirements, and any special considerations..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Budget Range</label>
                  <input
                    type="text"
                    placeholder="e.g., $100-150"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Deadline</label>
                  <input
                    type="text"
                    placeholder="e.g., 2 days, 1 week"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Urgency</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                    <option value="low">Low Priority</option>
                    <option value="moderate">Moderate</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Location Preference</label>
                  <input
                    type="text"
                    placeholder="e.g., Local pickup, Mail-in"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Requirements (one per line)</label>
                <textarea
                  rows={3}
                  placeholder="e.g.,&#10;Experience with water damage&#10;Parts available&#10;Same-day turnaround"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => setShowPostJobModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
                >
                  Post Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
