import AppLayout from '../../components/AppLayout';

export default function ShopsPage() {
  return (
    <AppLayout 
      title="Partner Shops" 
      subtitle="Repair Network"
      activePage="shops"
      icon={
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      }
    >
      <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Electronics Repair Shops</h2>
              
              {/* Filter Dropdown */}
              <div className="relative">
                <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  <span>Filter by</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* Dropdown Menu (hidden by default) */}
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10 hidden">
                  <div className="p-2">
                    <div className="mb-3">
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Rating</label>
                      <select className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                        <option>All Ratings</option>
                        <option>4.5+ Stars</option>
                        <option>4.0+ Stars</option>
                        <option>3.5+ Stars</option>
                      </select>
                    </div>
                    
                    <div className="mb-3">
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Experience</label>
                      <select className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                        <option>All Experience</option>
                        <option>10+ Years</option>
                        <option>5+ Years</option>
                        <option>Under 5 Years</option>
                      </select>
                    </div>
                    
                    <div className="mb-3">
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Response Time</label>
                      <select className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                        <option>Any Response Time</option>
                        <option>Under 1 Hour</option>
                        <option>Under 2 Hours</option>
                        <option>Same Day</option>
                      </select>
                    </div>
                    
                    <div className="flex space-x-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                      <button className="flex-1 px-3 py-2 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                        Clear
                      </button>
                      <button className="flex-1 px-3 py-2 text-xs font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-slate-600 dark:text-slate-400">Find trusted repair specialists in your area</p>
          </div>
          
          {/* Shop Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {[
              {
                id: 1,
                name: "TechFix Pro",
                owner: "Marcus Johnson",
                address: "123 Main St, Downtown",
                yearsInBusiness: 8,
                reviews: 247,
                avgScore: 4.8,
                website: "techfixpro.com",
                phone: "(555) 123-4567",
                email: "info@techfixpro.com",
                avgResponseTime: "2 hours"
              },
              {
                id: 2,
                name: "Circuit Solutions",
                owner: "Sarah Chen",
                address: "456 Oak Avenue, Midtown",
                yearsInBusiness: 12,
                reviews: 189,
                avgScore: 4.6,
                website: "circuitsolutions.net",
                phone: "(555) 987-6543",
                email: "support@circuitsolutions.net",
                avgResponseTime: "1 hour"
              },
              {
                id: 3,
                name: "Digital Doctors",
                owner: "Dash Hassan",
                address: "789 Tech Blvd, Innovation District",
                yearsInBusiness: 5,
                reviews: 324,
                avgScore: 4.9,
                website: "digitaldoctors.co",
                phone: "(555) 456-7890",
                email: "hello@digitaldoctors.co",
                avgResponseTime: "30 minutes"
              },
              {
                id: 4,
                name: "Gadget Guru",
                owner: "Lisa Rodriguez",
                address: "321 Pine Street, Westside",
                yearsInBusiness: 15,
                reviews: 156,
                avgScore: 4.5,
                website: "gadgetguru.repair",
                phone: "(555) 234-5678",
                email: "lisa@gadgetguru.repair",
                avgResponseTime: "4 hours"
              },
              {
                id: 5,
                name: "ElectroHeal",
                owner: "David Kim",
                address: "654 Valley Road, Northpark",
                yearsInBusiness: 7,
                reviews: 278,
                avgScore: 4.7,
                website: "electroheal.com",
                phone: "(555) 345-6789",
                email: "david@electroheal.com",
                avgResponseTime: "1.5 hours"
              },
              {
                id: 6,
                name: "Repair Wizards",
                owner: "Jennifer Taylor",
                address: "987 Cedar Lane, Eastside",
                yearsInBusiness: 10,
                reviews: 203,
                avgScore: 4.4,
                website: "repairwizards.tech",
                phone: "(555) 567-8901",
                email: "info@repairwizards.tech",
                avgResponseTime: "3 hours"
              },
              {
                id: 7,
                name: "Quick Circuit",
                owner: "Robert Miller",
                address: "147 Maple Drive, Southtown",
                yearsInBusiness: 6,
                reviews: 145,
                avgScore: 4.6,
                website: "quickcircuit.repair",
                phone: "(555) 678-9012",
                email: "robert@quickcircuit.repair",
                avgResponseTime: "45 minutes"
              },
              {
                id: 8,
                name: "Mobile Medics",
                owner: "Rachel Green",
                address: "258 Birch Street, Central Plaza",
                yearsInBusiness: 4,
                reviews: 167,
                avgScore: 4.8,
                website: "mobilemedics.net",
                phone: "(555) 789-0123",
                email: "rachel@mobilemedics.net",
                avgResponseTime: "1 hour"
              },
              {
                id: 9,
                name: "Tech Rescue",
                owner: "Michael Brown",
                address: "369 Elm Street, Harbor District",
                yearsInBusiness: 9,
                reviews: 234,
                avgScore: 4.5,
                website: "techrescue.pro",
                phone: "(555) 890-1234",
                email: "mike@techrescue.pro",
                avgResponseTime: "2.5 hours"
              },
              {
                id: 10,
                name: "Device Doctor",
                owner: "Anna Wilson",
                address: "741 Willow Ave, University Area",
                yearsInBusiness: 11,
                reviews: 312,
                avgScore: 4.9,
                website: "devicedoctor.com",
                phone: "(555) 901-2345",
                email: "anna@devicedoctor.com",
                avgResponseTime: "20 minutes"
              }
            ].map((shop) => (
              <div key={shop.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                {/* Shop Image - Compact */}
                <div className="h-32 bg-gradient-to-br from-blue-500 to-purple-600 relative">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center">
                      <svg className="w-8 h-8 mx-auto mb-1 opacity-80" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      <p className="text-xs font-medium opacity-90">Electronics</p>
                    </div>
                  </div>
                  {/* Heart Icon - Top Right */}
                  <button className="absolute top-2 right-2 p-1.5 bg-black/20 rounded-full text-white hover:text-red-400 hover:bg-black/40 transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </button>
                </div>

                {/* Card Content - Compact */}
                <div className="p-4">
                  {/* Header with Contact Info */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1 truncate">{shop.name}</h3>
                      <div className="flex items-start space-x-1.5">
                        <svg className="w-3 h-3 mr-0.5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">{shop.address}</span>
                      </div>
                    </div>
                    
                    {/* Contact Info - Right Side */}
                    <div className="flex flex-col items-end space-y-1 text-xs flex-shrink-0 ml-2">
                      <div className="text-right text-gray-700 dark:text-gray-300 font-medium">
                        {shop.owner}
                      </div>
                      <div className="flex items-center text-blue-600 dark:text-blue-400">
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0 9c-1.657 0-3-4.03-3-9s1.343-9 3-9m0 18c1.657 0 3-4.03 3-9s-1.343-9-3-9m-9 9a9 9 0 919-9" />
                        </svg>
                        <span className="truncate max-w-24">{shop.website}</span>
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span>{shop.phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Stats - Grid Layout */}
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded-md">
                      <div className="text-sm font-bold text-gray-900 dark:text-white">{shop.yearsInBusiness}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Years in Business</div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded-md">
                      <div className="flex items-center justify-center space-x-0.5">
                        <span className="text-sm font-bold text-gray-900 dark:text-white">{shop.avgScore}</span>
                        <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">({shop.reviews} reviews)</div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200 dark:border-gray-600 mb-3"></div>

                  {/* Action Button - Full Width */}
                  <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-md transition-colors">
                    Contact Shop
                  </button>

                  {/* Response Time - Below Button */}
                  <div className="flex items-center justify-center text-xs text-gray-600 dark:text-gray-400 mt-2">
                    <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Avg. Response Time: {shop.avgResponseTime}
                  </div>
                </div>
              </div>
            ))}
          </div>
      </div>
    </AppLayout>
  );
}
