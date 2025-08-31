import AppLayout from '../../components/AppLayout';

export default function InboxPage() {
  return (
    <AppLayout 
      title="Omni-Channel Inbox" 
      subtitle="Customer Communications"
      activePage="inbox"
      icon={
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      }
    >
      {/* Main Inbox Layout */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Channel Sidebar */}
        <div className="w-80 bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border-r border-white/20 dark:border-slate-700/50 flex flex-col">
          {/* Inbox Stats */}
          <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Inbox</h2>
              <div className="flex items-center space-x-2">
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">12</span>
                <button className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-all duration-200">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-900 dark:text-white">24</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Unread</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-900 dark:text-white">8</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Urgent</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-900 dark:text-white">156</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Total</p>
              </div>
            </div>
          </div>

          {/* Channel Filters */}
          <div className="p-4 border-b border-slate-200/50 dark:border-slate-700/50">
            <div className="space-y-2">
              {[
                { name: 'All Messages', count: 156, icon: '📫', active: true },
                { name: 'Email', count: 45, icon: '📧' },
                { name: 'SMS', count: 23, icon: '💬' },
                { name: 'WhatsApp', count: 31, icon: '📱' },
                { name: 'Facebook', count: 18, icon: '👥' },
                { name: 'Instagram', count: 12, icon: '📷' },
                { name: 'Live Chat', count: 27, icon: '💭' }
              ].map((channel) => (
                <button
                  key={channel.name}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${
                    channel.active 
                      ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 shadow-md'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-700/50 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{channel.icon}</span>
                    <span className="text-sm font-medium">{channel.name}</span>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                    channel.active 
                      ? 'bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-200'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                  }`}>
                    {channel.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-b border-slate-200/50 dark:border-slate-700/50">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-2 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span className="text-sm">New Message</span>
              </button>
              <button className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium py-2 px-4 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2M7 4h10M7 4v16a2 2 0 002 2h6a2 2 0 002-2V4M9 9h6M9 13h6" />
                </svg>
                <span className="text-sm">Templates</span>
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="flex-1 p-4 overflow-y-auto">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-3">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { time: '2m ago', action: 'New message from Sarah', channel: 'Email' },
                { time: '5m ago', action: 'WhatsApp reply sent', channel: 'WhatsApp' },
                { time: '12m ago', action: 'Live chat started', channel: 'Website' },
                { time: '18m ago', action: 'SMS notification sent', channel: 'SMS' }
              ].map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-700/20 rounded-lg transition-all duration-200">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm text-slate-900 dark:text-white">{activity.action}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{activity.channel} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Message List */}
        <div className="flex-1 bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl border-r border-white/20 dark:border-slate-700/50 flex flex-col">
          {/* Message List Header */}
          <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">All Messages (156)</h3>
              <div className="flex items-center space-x-2">
                <select className="px-3 py-1.5 text-sm bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300">
                  <option>All Status</option>
                  <option>Unread</option>
                  <option>Read</option>
                  <option>Urgent</option>
                </select>
                <button className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-all duration-200">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto">
            <div className="divide-y divide-slate-200/50 dark:divide-slate-700/50">
              {[
                {
                  id: 1,
                  customer: 'Sarah Johnson',
                  channel: 'Email',
                  subject: 'iPhone 13 Pro repair inquiry',
                  preview: 'Hi, I need a quote for replacing my iPhone 13 Pro screen...',
                  time: '2 min ago',
                  unread: true,
                  urgent: false,
                  avatar: 'SJ',
                  status: 'new'
                },
                {
                  id: 2,
                  customer: 'Mike Chen',
                  channel: 'WhatsApp',
                  subject: 'Battery replacement follow-up',
                  preview: 'Thank you for the quick service! The battery is working great.',
                  time: '15 min ago',
                  unread: true,
                  urgent: false,
                  avatar: 'MC',
                  status: 'satisfied'
                },
                {
                  id: 3,
                  customer: 'Emma Davis',
                  channel: 'Live Chat',
                  subject: 'MacBook keyboard issue',
                  preview: 'Several keys on my MacBook are not responding...',
                  time: '32 min ago',
                  unread: false,
                  urgent: true,
                  avatar: 'ED',
                  status: 'urgent'
                },
                {
                  id: 4,
                  customer: 'Alex Rodriguez',
                  channel: 'SMS',
                  subject: 'Pickup notification',
                  preview: 'Your iPad repair is complete and ready for pickup.',
                  time: '1 hour ago',
                  unread: false,
                  urgent: false,
                  avatar: 'AR',
                  status: 'completed'
                },
                {
                  id: 5,
                  customer: 'Lisa Wong',
                  channel: 'Facebook',
                  subject: 'Google Pixel camera repair',
                  preview: 'Is it possible to repair the rear camera on a Pixel 7?',
                  time: '2 hours ago',
                  unread: true,
                  urgent: false,
                  avatar: 'LW',
                  status: 'inquiry'
                },
                {
                  id: 6,
                  customer: 'David Kim',
                  channel: 'Instagram',
                  subject: 'Service pricing question',
                  preview: 'Do you offer student discounts for phone repairs?',
                  time: '3 hours ago',
                  unread: false,
                  urgent: false,
                  avatar: 'DK',
                  status: 'question'
                }
              ].map((message) => (
                <div key={message.id} className={`p-6 hover:bg-slate-50/50 dark:hover:bg-slate-700/20 cursor-pointer transition-all duration-200 ${message.unread ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      {/* Avatar */}
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg ${
                        message.channel === 'Email' ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                        message.channel === 'WhatsApp' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        message.channel === 'Live Chat' ? 'bg-gradient-to-r from-purple-500 to-purple-600' :
                        message.channel === 'SMS' ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
                        message.channel === 'Facebook' ? 'bg-gradient-to-r from-blue-600 to-indigo-600' :
                        'bg-gradient-to-r from-pink-500 to-rose-600'
                      }`}>
                        {message.avatar}
                      </div>
                      
                      {/* Message Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className={`font-semibold ${message.unread ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                            {message.customer}
                          </h4>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                            message.channel === 'Email' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' :
                            message.channel === 'WhatsApp' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                            message.channel === 'Live Chat' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400' :
                            message.channel === 'SMS' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' :
                            message.channel === 'Facebook' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' :
                            'bg-pink-100 text-pink-700 dark:bg-pink-900/20 dark:text-pink-400'
                          }`}>
                            {message.channel}
                          </span>
                          {message.urgent && (
                            <span className="bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 text-xs px-2 py-1 rounded-full font-medium">
                              Urgent
                            </span>
                          )}
                        </div>
                        <p className={`font-medium mb-1 ${message.unread ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                          {message.subject}
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                          {message.preview}
                        </p>
                      </div>
                    </div>
                    
                    {/* Time and Status */}
                    <div className="flex flex-col items-end space-y-2">
                      <span className="text-xs text-slate-500 dark:text-slate-400">{message.time}</span>
                      {message.unread && (
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Conversation View */}
        <div className="w-96 bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl flex flex-col">
          {/* Conversation Header */}
          <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                  SJ
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Sarah Johnson</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">📧 Email • Online</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-all duration-200">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </button>
                <button className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-all duration-200">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </button>
              </div>
            </div>
            
            {/* Conversation Info */}
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-slate-700 dark:text-slate-300">Repair ID: REP-2024-001</p>
                  <p className="text-slate-500 dark:text-slate-400">iPhone 13 Pro - Screen Replacement</p>
                </div>
                <span className="bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 px-2 py-1 rounded-full text-xs font-medium">
                  Quote Pending
                </span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {/* Customer Message */}
            <div className="flex justify-start">
              <div className="max-w-[80%] bg-slate-100 dark:bg-slate-700 rounded-2xl p-4">
                <p className="text-sm text-slate-900 dark:text-white">
                  Hi, I need a quote for replacing my iPhone 13 Pro screen. It was dropped and has several cracks across the display. The touch functionality still works though.
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">2 minutes ago</p>
              </div>
            </div>

            {/* Agent Response */}
            <div className="flex justify-end">
              <div className="max-w-[80%] bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-4">
                <p className="text-sm text-white">
                  Hello Sarah! Thank you for reaching out. I can definitely help you with the iPhone 13 Pro screen replacement. Let me prepare a quote for you.
                </p>
                <p className="text-xs text-blue-200 mt-2">1 minute ago</p>
              </div>
            </div>

            {/* System Message */}
            <div className="flex justify-center">
              <div className="bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 px-4 py-2 rounded-full text-xs font-medium">
                Quote generated and sent via email
              </div>
            </div>
          </div>

          {/* Message Input */}
          <div className="p-6 border-t border-slate-200/50 dark:border-slate-700/50">
            <div className="flex items-center space-x-3 mb-4">
              <button className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 font-medium py-2 px-3 rounded-xl transition-all duration-200 text-sm">
                📋 Send Quote
              </button>
              <button className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 font-medium py-2 px-3 rounded-xl transition-all duration-200 text-sm">
                📅 Book Repair
              </button>
            </div>
            
            <div className="flex items-end space-x-3">
              <div className="flex-1">
                <textarea 
                  placeholder="Type your message..."
                  rows={3}
                  className="w-full px-4 py-3 text-sm bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                ></textarea>
              </div>
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
