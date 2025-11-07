import { Bell, User } from 'lucide-react';
import { Badge } from './ui/badge';

interface HeaderProps {
  peerPoints: number;
}

export function Header({ peerPoints }: HeaderProps) {
  return (
    <header className="bg-white border-b border-orange-100 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-[#70193D] to-[#F37021] p-3 rounded-lg">
            <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
            </svg>
          </div>
          <div>
            <div className="text-[#70193D] tracking-tight" style={{ fontSize: '20px', fontWeight: '700' }}>
              ICICI Bank
            </div>
            <div className="text-[#F37021] tracking-wide" style={{ fontSize: '11px', fontWeight: '600' }}>
              PEER POINTS
            </div>
          </div>
        </div>

        {/* Center - Points Balance */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2.5 rounded-full shadow-lg flex items-center gap-2 animate-pulse-slow">
            <span>Your Peer Points Balance:</span>
            <span className="text-2xl">{peerPoints}</span>
            <span className="text-2xl">🪙</span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <button className="relative p-2.5 hover:bg-orange-50 rounded-full transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <Badge className="absolute -top-1 -right-1 bg-[#F37021] text-white border-0 h-5 w-5 flex items-center justify-center p-0">
                3
              </Badge>
            </button>
          </div>
          
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right">
              <div className="text-gray-800" style={{ fontSize: '14px', fontWeight: '600' }}>
                Priya Sharma
              </div>
              <div className="text-gray-500" style={{ fontSize: '12px' }}>
                Retail Banking
              </div>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-[#F37021] to-[#70193D] rounded-full flex items-center justify-center text-white">
              <User className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
