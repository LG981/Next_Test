import AppLayout from '../../components/AppLayout';

export default function KnowledgeHubPage() {
  return (
    <AppLayout 
      title="Knowledge Hub" 
      subtitle="Repair Guides & Resources"
      activePage="knowledge-hub"
      icon={
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      }
    >
      {/* Main Content */}
      <main className="p-4 sm:p-6 lg:p-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Knowledge Hub 📚</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">Comprehensive guides for repair processes and business practices.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Total Articles</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">247</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Recent Updates</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">12</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Categories</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">18</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-white/20 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Contributors</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">24</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Main Knowledge Hub Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Repair Processes Section */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-slate-700/50">
            <div className="p-8 border-b border-slate-200/50 dark:border-slate-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Repair Processes</h2>
                    <p className="text-slate-600 dark:text-slate-400">Technical guides and repair procedures</p>
                  </div>
                </div>
                <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm">
                  View All (142)
                </button>
              </div>
            </div>
            <div className="p-8">
              <div className="space-y-6">
                {/* Device Categories */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Device Categories</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: 'iPhone Repairs', count: 45, icon: '📱', color: 'from-blue-500 to-blue-600' },
                      { name: 'Samsung Repairs', count: 32, icon: '📱', color: 'from-emerald-500 to-emerald-600' },
                      { name: 'iPad Repairs', count: 28, icon: '📲', color: 'from-purple-500 to-purple-600' },
                      { name: 'MacBook Repairs', count: 22, icon: '💻', color: 'from-orange-500 to-orange-600' }
                    ].map((category) => (
                      <div key={category.name} className="bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-4 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-all duration-200 group">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-200`}>
                            <span className="text-lg">{category.icon}</span>
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900 dark:text-white text-sm">{category.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{category.count} guides</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Repair Guides */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Guides</h3>
                  <div className="space-y-3">
                    {[
                      { title: 'iPhone 15 Pro Screen Replacement', category: 'iPhone', difficulty: 'Intermediate', time: '45 min', updated: '2 days ago' },
                      { title: 'Samsung Galaxy S24 Battery Swap', category: 'Samsung', difficulty: 'Advanced', time: '60 min', updated: '1 week ago' },
                      { title: 'iPad Air 5 Charging Port Repair', category: 'iPad', difficulty: 'Expert', time: '90 min', updated: '3 days ago' }
                    ].map((guide, index) => (
                      <div key={index} className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-700/20 rounded-2xl cursor-pointer transition-all duration-200 group">
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                            {guide.title}
                          </h4>
                          <div className="flex items-center space-x-3 mt-1">
                            <span className="text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 px-2 py-1 rounded-full">
                              {guide.category}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              guide.difficulty === 'Beginner' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' :
                              guide.difficulty === 'Intermediate' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' :
                              guide.difficulty === 'Advanced' ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                              'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
                            }`}>
                              {guide.difficulty}
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              {guide.time} • Updated {guide.updated}
                            </span>
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Practices Section */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-slate-700/50">
            <div className="p-8 border-b border-slate-200/50 dark:border-slate-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Business Practices</h2>
                    <p className="text-slate-600 dark:text-slate-400">Policies, procedures, and best practices</p>
                  </div>
                </div>
                <button className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium text-sm">
                  View All (105)
                </button>
              </div>
            </div>
            <div className="p-8">
              <div className="space-y-6">
                {/* Business Categories */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Practice Areas</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: 'Customer Service', count: 28, icon: '🤝', color: 'from-emerald-500 to-emerald-600' },
                      { name: 'Quality Control', count: 22, icon: '✅', color: 'from-blue-500 to-blue-600' },
                      { name: 'Safety Protocols', count: 19, icon: '🛡️', color: 'from-red-500 to-red-600' },
                      { name: 'Inventory Mgmt', count: 24, icon: '📦', color: 'from-purple-500 to-purple-600' }
                    ].map((category) => (
                      <div key={category.name} className="bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-4 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-all duration-200 group">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-200`}>
                            <span className="text-lg">{category.icon}</span>
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900 dark:text-white text-sm">{category.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{category.count} articles</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Business Articles */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Articles</h3>
                  <div className="space-y-3">
                    {[
                      { title: 'Customer Communication Best Practices', category: 'Customer Service', type: 'Policy', updated: '1 day ago' },
                      { title: 'Quality Assurance Checklist', category: 'Quality Control', type: 'Procedure', updated: '4 days ago' },
                      { title: 'Handling Difficult Customer Situations', category: 'Customer Service', type: 'Guide', updated: '1 week ago' }
                    ].map((article, index) => (
                      <div key={index} className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-700/20 rounded-2xl cursor-pointer transition-all duration-200 group">
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200">
                            {article.title}
                          </h4>
                          <div className="flex items-center space-x-3 mt-1">
                            <span className="text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-1 rounded-full">
                              {article.category}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              article.type === 'Policy' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' :
                              article.type === 'Procedure' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' :
                              'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
                            }`}>
                              {article.type}
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              Updated {article.updated}
                            </span>
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Access and Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Access */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-slate-700/50">
            <div className="p-8 border-b border-slate-200/50 dark:border-slate-700/50">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Quick Access</h3>
            </div>
            <div className="p-8">
              <div className="space-y-4">
                <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>Search All Articles</span>
                </button>
                <button className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  <span>Bookmarked Items</span>
                </button>
                <button className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Recently Viewed</span>
                </button>
                <button className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                  <span>Popular This Week</span>
                </button>
              </div>
            </div>
          </div>

          {/* Knowledge Metrics */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-slate-700/50">
            <div className="p-8 border-b border-slate-200/50 dark:border-slate-700/50">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Knowledge Metrics</h3>
            </div>
            <div className="p-8">
              <div className="space-y-6">
                {[
                  { label: 'Most Viewed Article', value: 'iPhone 14 Screen Repair', count: '1,247 views' },
                  { label: 'Top Contributor', value: 'Tech Team Lead', count: '23 articles' },
                  { label: 'Newest Addition', value: 'Safety Protocol Update', count: '2 hours ago' },
                  { label: 'Pending Reviews', value: 'Quality Updates', count: '5 articles' }
                ].map((metric, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl">
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{metric.label}</p>
                      <p className="font-semibold text-slate-900 dark:text-white">{metric.value}</p>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{metric.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contribution Tools */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-slate-700/50">
            <div className="p-8 border-b border-slate-200/50 dark:border-slate-700/50">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Contribute</h3>
            </div>
            <div className="p-8">
              <div className="space-y-4">
                <button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <span>Write Article</span>
                </button>
                <button className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>Add Video Guide</span>
                </button>
                <button className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <span>Upload Resources</span>
                </button>
                <button className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Submit Feedback</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </AppLayout>
  );
}
