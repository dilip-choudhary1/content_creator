import { Trophy, TrendingUp, Award } from 'lucide-react';
import { Badge } from './ui/badge';

const topEmployees = [
  { name: 'Anjali Verma', department: 'Digital Banking', points: 145, avatar: '👩‍💻', rank: 1 },
  { name: 'Rohan Mehta', department: 'SME Lending', points: 132, avatar: '👨‍💼', rank: 2 },
  { name: 'Priya Sharma', department: 'Retail Banking', points: 128, avatar: '👩‍💼', rank: 3 },
];

const recentRecognitions = [
  { from: 'Vikram Singh', badge: 'Team Spirit', time: '1 hour ago', points: 7 },
  { from: 'Anjali Verma', badge: 'Great Job!', time: '3 hours ago', points: 6 },
  { from: 'Arjun Desai', badge: 'Innovation', time: '1 day ago', points: 8 },
];

export function RightPanel() {
  return (
    <div className="w-80 space-y-4">
      {/* Top 3 Employees */}
      <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-[#F37021]" />
          <h3 className="text-gray-800" style={{ fontWeight: '600' }}>
            Top 3 This Week
          </h3>
        </div>

        <div className="space-y-3">
          {topEmployees.map((employee) => (
            <div
              key={employee.rank}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                employee.rank === 1
                  ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-[#F37021]'
                  : 'bg-gray-50'
              }`}
            >
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-[#F37021] to-[#70193D] rounded-full flex items-center justify-center text-xl">
                  {employee.avatar}
                </div>
                {employee.rank === 1 && (
                  <div className="absolute -top-1 -right-1 text-lg">👑</div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Badge className="bg-[#70193D] text-white border-0 w-6 h-6 rounded-full p-0 flex items-center justify-center" style={{ fontSize: '11px' }}>
                    {employee.rank}
                  </Badge>
                  <span className="text-gray-800" style={{ fontSize: '14px', fontWeight: '600' }}>
                    {employee.name}
                  </span>
                </div>
                <p className="text-gray-500" style={{ fontSize: '12px' }}>
                  {employee.department}
                </p>
              </div>
              <div className="text-right">
                <div className="text-[#F37021]" style={{ fontWeight: '700' }}>
                  {employee.points}
                </div>
                <div className="text-gray-500" style={{ fontSize: '11px' }}>
                  points
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Recognitions */}
      <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-[#F37021]" />
          <h3 className="text-gray-800" style={{ fontWeight: '600' }}>
            Your Recent Recognitions
          </h3>
        </div>

        <div className="space-y-3">
          {recentRecognitions.map((recognition, index) => (
            <div key={index} className="p-3 bg-orange-50 rounded-lg border border-orange-100">
              <div className="flex items-start justify-between mb-1">
                <span className="text-gray-800" style={{ fontSize: '14px', fontWeight: '600' }}>
                  {recognition.from}
                </span>
                <span className="text-[#F37021]" style={{ fontSize: '13px', fontWeight: '600' }}>
                  +{recognition.points} 🪙
                </span>
              </div>
              <p className="text-gray-600" style={{ fontSize: '13px' }}>
                {recognition.badge}
              </p>
              <p className="text-gray-500 mt-1" style={{ fontSize: '11px' }}>
                {recognition.time}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Milestone Alert */}
      <div className="bg-gradient-to-br from-[#F37021] to-orange-500 rounded-xl shadow-lg p-5 text-white">
        <div className="flex items-start gap-3">
          <div className="text-4xl">🎉</div>
          <div>
            <h3 className="mb-1" style={{ fontWeight: '600' }}>
              Milestone Alert!
            </h3>
            <p style={{ fontSize: '14px', opacity: 0.95 }}>
              You've received <span style={{ fontWeight: '700' }}>50 recognitions</span> this quarter!
            </p>
            <div className="mt-3 bg-white/20 rounded-full h-2 overflow-hidden">
              <div className="bg-white h-full w-[83%]"></div>
            </div>
            <p className="mt-2" style={{ fontSize: '12px', opacity: 0.9 }}>
              17 more to reach Gold status!
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-[#F37021]" />
          <h3 className="text-gray-800" style={{ fontWeight: '600' }}>
            Your Stats
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="text-center p-3 bg-orange-50 rounded-lg">
            <div className="text-[#F37021]" style={{ fontSize: '24px', fontWeight: '700' }}>
              42
            </div>
            <div className="text-gray-600" style={{ fontSize: '12px' }}>
              Given
            </div>
          </div>
          <div className="text-center p-3 bg-orange-50 rounded-lg">
            <div className="text-[#F37021]" style={{ fontSize: '24px', fontWeight: '700' }}>
              38
            </div>
            <div className="text-gray-600" style={{ fontSize: '12px' }}>
              Received
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
