import { Trophy, Medal, Award, Filter } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';

const leaderboardData = [
  { rank: 1, name: 'Anjali Verma', department: 'Digital Banking', branch: 'Mumbai', points: 245, trend: '+15', avatar: '👩‍💻' },
  { rank: 2, name: 'Rohan Mehta', department: 'SME Lending', branch: 'Delhi', points: 232, trend: '+12', avatar: '👨‍💼' },
  { rank: 3, name: 'Priya Sharma', department: 'Retail Banking', branch: 'Mumbai', points: 228, trend: '+18', avatar: '👩‍💼' },
  { rank: 4, name: 'Vikram Singh', department: 'Branch Operations', branch: 'Bangalore', points: 215, trend: '+10', avatar: '👨‍💼' },
  { rank: 5, name: 'Sneha Kapoor', department: 'Risk Management', branch: 'Mumbai', points: 198, trend: '+8', avatar: '👩‍💼' },
  { rank: 6, name: 'Arjun Desai', department: 'Customer Service', branch: 'Delhi', points: 187, trend: '+14', avatar: '👨‍💼' },
  { rank: 7, name: 'Kavita Reddy', department: 'Digital Banking', branch: 'Bangalore', points: 175, trend: '+6', avatar: '👩‍💻' },
  { rank: 8, name: 'Amit Patel', department: 'Retail Banking', branch: 'Mumbai', points: 168, trend: '+11', avatar: '👨‍💼' },
  { rank: 9, name: 'Neha Gupta', department: 'SME Lending', branch: 'Delhi', points: 156, trend: '+9', avatar: '👩‍💼' },
  { rank: 10, name: 'Rahul Iyer', department: 'Branch Operations', branch: 'Chennai', points: 142, trend: '+7', avatar: '👨‍💼' },
];

export function Leaderboard() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedBranch, setSelectedBranch] = useState('All Branches');

  const getRankIcon = (rank: number) => {
    if (rank === 1) return { icon: '👑', color: 'from-yellow-400 to-yellow-500' };
    if (rank === 2) return { icon: '🥈', color: 'from-gray-300 to-gray-400' };
    if (rank === 3) return { icon: '🥉', color: 'from-orange-400 to-orange-500' };
    return { icon: rank.toString(), color: 'from-gray-100 to-gray-200' };
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-800 mb-2 flex items-center gap-3" style={{ fontSize: '28px', fontWeight: '700' }}>
          <Trophy className="w-8 h-8 text-[#F37021]" />
          Leaderboard 🏆
        </h1>
        <p className="text-gray-600">
          Top performers making a difference
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-4 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="text-gray-700" style={{ fontWeight: '600' }}>
              Filter by:
            </span>
          </div>
          
          <div className="flex gap-2">
            {['All Time', 'This Month', 'This Week'].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter.toLowerCase())}
                className={`px-4 py-2 rounded-lg transition-all ${
                  selectedFilter === filter.toLowerCase()
                    ? 'bg-[#F37021] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F37021]"
          >
            <option>All Branches</option>
            <option>Mumbai</option>
            <option>Delhi</option>
            <option>Bangalore</option>
            <option>Chennai</option>
          </select>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="mb-6 flex items-end justify-center gap-4">
        {[leaderboardData[1], leaderboardData[0], leaderboardData[2]].map((person, index) => {
          const actualRank = person.rank;
          const height = actualRank === 1 ? 'h-48' : actualRank === 2 ? 'h-40' : 'h-32';
          const order = actualRank === 1 ? 'order-2' : actualRank === 2 ? 'order-1' : 'order-3';
          
          return (
            <motion.div
              key={person.name}
              className={`${order} flex flex-col items-center`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="relative mb-3">
                <div className={`w-20 h-20 bg-gradient-to-br from-[#F37021] to-[#70193D] rounded-full flex items-center justify-center text-3xl border-4 ${
                  actualRank === 1 ? 'border-yellow-400' : actualRank === 2 ? 'border-gray-300' : 'border-orange-300'
                }`}>
                  {person.avatar}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-xl">
                  {actualRank === 1 ? '👑' : actualRank === 2 ? '🥈' : '🥉'}
                </div>
              </div>
              <div className={`${height} w-40 bg-gradient-to-b ${
                actualRank === 1 ? 'from-yellow-100 to-yellow-200 border-yellow-400' :
                actualRank === 2 ? 'from-gray-100 to-gray-200 border-gray-300' :
                'from-orange-100 to-orange-200 border-orange-300'
              } rounded-t-xl border-4 flex flex-col items-center justify-center p-4 shadow-lg`}>
                <div className="text-gray-800 text-center mb-2" style={{ fontWeight: '700' }}>
                  {person.name}
                </div>
                <div className="text-gray-600 text-center mb-3" style={{ fontSize: '12px' }}>
                  {person.department}
                </div>
                <div className="text-[#F37021]" style={{ fontSize: '28px', fontWeight: '700' }}>
                  {person.points}
                </div>
                <div className="text-gray-600" style={{ fontSize: '12px' }}>
                  points
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full Leaderboard Table */}
      <div className="bg-white rounded-xl shadow-sm border border-orange-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-orange-50 to-orange-100 border-b border-orange-200">
              <tr>
                <th className="px-6 py-4 text-left text-gray-700" style={{ fontWeight: '600' }}>Rank</th>
                <th className="px-6 py-4 text-left text-gray-700" style={{ fontWeight: '600' }}>Employee</th>
                <th className="px-6 py-4 text-left text-gray-700" style={{ fontWeight: '600' }}>Department</th>
                <th className="px-6 py-4 text-left text-gray-700" style={{ fontWeight: '600' }}>Branch</th>
                <th className="px-6 py-4 text-left text-gray-700" style={{ fontWeight: '600' }}>Points</th>
                <th className="px-6 py-4 text-left text-gray-700" style={{ fontWeight: '600' }}>Trend</th>
              </tr>
            </thead>
            <tbody>
              {leaderboardData.map((person, index) => {
                const rankInfo = getRankIcon(person.rank);
                return (
                  <motion.tr
                    key={person.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`border-b border-gray-100 hover:bg-orange-50 transition-colors ${
                      person.rank <= 3 ? 'bg-orange-50/30' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className={`w-10 h-10 bg-gradient-to-br ${rankInfo.color} rounded-full flex items-center justify-center shadow-sm`}>
                        <span style={{ fontWeight: '700' }}>{rankInfo.icon}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#F37021] to-[#70193D] rounded-full flex items-center justify-center text-xl">
                          {person.avatar}
                        </div>
                        <span className="text-gray-800" style={{ fontWeight: '600' }}>
                          {person.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{person.department}</td>
                    <td className="px-6 py-4">
                      <Badge className="bg-gray-100 text-gray-700 border-0">
                        {person.branch}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <span className="text-[#F37021]" style={{ fontSize: '18px', fontWeight: '700' }}>
                          {person.points}
                        </span>
                        <span>🪙</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className="bg-green-100 text-green-700 border-0">
                        ↑ {person.trend}
                      </Badge>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
