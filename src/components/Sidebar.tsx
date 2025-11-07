import { Home, Award, Trophy, Gift, BarChart3, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const menuItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'wall', label: 'Recognition Wall', icon: Award, emoji: '🧱' },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, emoji: '🏆' },
  { id: 'redeem', label: 'Redeem Store', icon: Gift, emoji: '🎁' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, emoji: '📊' },
  { id: 'settings', label: 'Settings', icon: Settings, emoji: '⚙️' },
];

export function Sidebar({ currentView, onNavigate }: SidebarProps) {
  return (
    <aside className="w-72 bg-white border-r border-orange-100 p-4 shadow-sm">
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id || (currentView === 'home' && item.id === 'wall');
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[#F37021] to-orange-500 text-white shadow-md'
                  : 'text-gray-700 hover:bg-orange-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.emoji && <span className="text-lg">{item.emoji}</span>}
            </button>
          );
        })}

        <div className="pt-4 mt-4 border-t border-orange-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all">
            <LogOut className="w-5 h-5" />
            <span className="flex-1 text-left">Logout</span>
            <span className="text-lg">🚪</span>
          </button>
        </div>
      </nav>

      {/* Stats Card */}
      <div className="mt-6 p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200">
        <div className="text-center">
          <div className="text-gray-600" style={{ fontSize: '12px' }}>
            Your Impact This Month
          </div>
          <div className="text-[#F37021] mt-2" style={{ fontSize: '32px', fontWeight: '700' }}>
            42
          </div>
          <div className="text-gray-600" style={{ fontSize: '12px' }}>
            Recognitions Sent
          </div>
        </div>
      </div>
    </aside>
  );
}
