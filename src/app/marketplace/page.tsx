import AppLayout from '../../components/AppLayout';
import TabNavigation from './TabNavigation';

export default function MarketplacePage({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const activeTab = (Array.isArray(searchParams.tab) ? searchParams.tab[0] : searchParams.tab) || 'parts';

  const partsCategories = [
    { name: "Screens", icon: "📱", color: "from-blue-500 to-indigo-600" },
    { name: "Batteries", icon: "🔋", color: "from-emerald-500 to-teal-600" },
    { name: "Charging Ports", icon: "🔌", color: "from-yellow-500 to-orange-600" },
    { name: "Cameras", icon: "📷", color: "from-purple-500 to-pink-600" },
    { name: "Speakers", icon: "🔊", color: "from-cyan-500 to-blue-600" },
    { name: "Motherboards", icon: "🖥️", color: "from-slate-500 to-gray-600" },
    { name: "Cables", icon: "🔗", color: "from-red-500 to-rose-600" },
    { name: "Buttons", icon: "⚪", color: "from-indigo-500 to-purple-600" },
    { name: "Memory", icon: "💾", color: "from-pink-500 to-rose-600" },
    { name: "Sensors", icon: "📡", color: "from-teal-500 to-cyan-600" },
    { name: "Flex Cables", icon: "🔌", color: "from-lime-500 to-green-600" },
    { name: "Adhesives", icon: "🏷️", color: "from-violet-500 to-purple-600" }
  ];

  const deviceCategories = [
    { name: "iPhones", icon: "📱", color: "from-blue-500 to-indigo-600" },
    { name: "Android", icon: "🤖", color: "from-emerald-500 to-teal-600" },
    { name: "iPads", icon: "📱", color: "from-purple-500 to-pink-600" },
    { name: "Tablets", icon: "📟", color: "from-cyan-500 to-blue-600" },
    { name: "MacBooks", icon: "💻", color: "from-slate-500 to-gray-600" },
    { name: "Laptops", icon: "💻", color: "from-yellow-500 to-orange-600" },
    { name: "Desktops", icon: "🖥️", color: "from-red-500 to-rose-600" },
    { name: "Gaming", icon: "🎮", color: "from-indigo-500 to-purple-600" },
    { name: "Watches", icon: "⌚", color: "from-amber-500 to-yellow-600" },
    { name: "Headphones", icon: "🎧", color: "from-teal-500 to-cyan-600" },
    { name: "TVs", icon: "📺", color: "from-pink-500 to-rose-600" },
    { name: "Other", icon: "⚙️", color: "from-orange-500 to-red-600" }
  ];

  const accessoriesCategories = [
    { name: "Cases & Covers", icon: "📱", color: "from-blue-500 to-indigo-600" },
    { name: "Screen Protectors", icon: "🛡️", color: "from-emerald-500 to-teal-600" },
    { name: "Chargers", icon: "🔌", color: "from-yellow-500 to-orange-600" },
    { name: "Power Banks", icon: "🔋", color: "from-purple-500 to-pink-600" },
    { name: "Car Mounts", icon: "🚗", color: "from-cyan-500 to-blue-600" },
    { name: "Wireless Chargers", icon: "📡", color: "from-slate-500 to-gray-600" },
    { name: "USB Cables", icon: "🔗", color: "from-red-500 to-rose-600" },
    { name: "Adapters", icon: "🔄", color: "from-indigo-500 to-purple-600" },
    { name: "Stands & Holders", icon: "📐", color: "from-amber-500 to-yellow-600" },
    { name: "Cleaning Kits", icon: "🧽", color: "from-teal-500 to-cyan-600" },
    { name: "Storage Cards", icon: "💾", color: "from-pink-500 to-rose-600" },
    { name: "Bluetooth Items", icon: "📶", color: "from-orange-500 to-red-600" }
  ];

  const toolsCategories = [
    { name: "Screwdrivers", icon: "🪚", color: "from-blue-500 to-indigo-600" },
    { name: "Prying Tools", icon: "🔧", color: "from-emerald-500 to-teal-600" },
    { name: "Suction Cups", icon: "🔴", color: "from-yellow-500 to-orange-600" },
    { name: "Heat Guns", icon: "🔥", color: "from-purple-500 to-pink-600" },
    { name: "Multimeters", icon: "📊", color: "from-cyan-500 to-blue-600" },
    { name: "Soldering Iron", icon: "⚡", color: "from-slate-500 to-gray-600" },
    { name: "Tweezers", icon: "✂️", color: "from-red-500 to-rose-600" },
    { name: "Anti-Static", icon: "⚡", color: "from-indigo-500 to-purple-600" },
    { name: "Magnifiers", icon: "🔍", color: "from-amber-500 to-yellow-600" },
    { name: "Work Mats", icon: "🟦", color: "from-teal-500 to-cyan-600" },
    { name: "Tool Kits", icon: "🧰", color: "from-pink-500 to-rose-600" },
    { name: "Testing Tools", icon: "🔬", color: "from-orange-500 to-red-600" }
  ];

  return (
    <AppLayout 
      title="Marketplace" 
      subtitle="Parts & Devices"
      activePage="marketplace"
      icon={
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      }
    >
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">Marketplace</h2>
          <p className="text-slate-600 dark:text-slate-400 text-base">Browse parts, devices, accessories, and tools for your repair business</p>
        </div>

        {/* Tab Navigation */}
        <TabNavigation activeTab={activeTab} />

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {(activeTab === 'parts' ? partsCategories :
            activeTab === 'devices' ? deviceCategories :
            activeTab === 'accessories' ? accessoriesCategories :
            activeTab === 'tools' ? toolsCategories : partsCategories
          ).map((category) => (
            <div key={category.name} className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-xl shadow-lg border border-white/20 dark:border-slate-700/50 p-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group">
              <div className="text-center">
                <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center shadow-lg mb-3 mx-auto group-hover:scale-110 transition-transform duration-200`}>
                  <span className="text-2xl">{category.icon}</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
