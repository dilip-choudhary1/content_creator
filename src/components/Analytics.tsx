import { BarChart3, TrendingUp, Award, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const monthlyData = [
  { month: 'Jan', given: 32, received: 28 },
  { month: 'Feb', given: 38, received: 35 },
  { month: 'Mar', given: 42, received: 38 },
  { month: 'Apr', given: 45, received: 41 },
  { month: 'May', given: 48, received: 45 },
  { month: 'Jun', given: 52, received: 48 },
];

const badgeData = [
  { name: 'Innovation', value: 35, color: '#A855F7' },
  { name: 'Team Player', value: 28, color: '#10B981' },
  { name: 'Customer First', value: 22, color: '#3B82F6' },
  { name: 'Excellence', value: 15, color: '#F59E0B' },
];

const departmentData = [
  { department: 'Digital Banking', recognitions: 145 },
  { department: 'Retail Banking', recognitions: 128 },
  { department: 'SME Lending', recognitions: 112 },
  { department: 'Branch Ops', recognitions: 98 },
  { department: 'Risk Mgmt', recognitions: 87 },
];

export function Analytics() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-800 mb-2 flex items-center gap-3" style={{ fontSize: '28px', fontWeight: '700' }}>
          <BarChart3 className="w-8 h-8 text-[#F37021]" />
          Analytics 📊
        </h1>
        <p className="text-gray-600">
          Track your recognition journey and impact
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-[#F37021]" />
            </div>
            <span className="text-green-600 bg-green-50 px-2 py-1 rounded" style={{ fontSize: '12px' }}>
              +12%
            </span>
          </div>
          <div className="text-[#F37021]" style={{ fontSize: '28px', fontWeight: '700' }}>
            52
          </div>
          <div className="text-gray-600" style={{ fontSize: '13px' }}>
            Recognitions Given
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-green-600 bg-green-50 px-2 py-1 rounded" style={{ fontSize: '12px' }}>
              +8%
            </span>
          </div>
          <div className="text-blue-600" style={{ fontSize: '28px', fontWeight: '700' }}>
            48
          </div>
          <div className="text-gray-600" style={{ fontSize: '13px' }}>
            Recognitions Received
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-green-600 bg-green-50 px-2 py-1 rounded" style={{ fontSize: '12px' }}>
              +5
            </span>
          </div>
          <div className="text-purple-600" style={{ fontSize: '28px', fontWeight: '700' }}>
            28
          </div>
          <div className="text-gray-600" style={{ fontSize: '13px' }}>
            Unique Colleagues
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">🪙</span>
            </div>
            <span className="text-orange-600 bg-orange-50 px-2 py-1 rounded" style={{ fontSize: '12px' }}>
              Current
            </span>
          </div>
          <div className="text-[#F37021]" style={{ fontSize: '28px', fontWeight: '700' }}>
            220
          </div>
          <div className="text-gray-600" style={{ fontSize: '13px' }}>
            Points Balance
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly Trend */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-6">
          <h3 className="text-gray-800 mb-4" style={{ fontWeight: '600' }}>
            Monthly Recognition Trend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Line type="monotone" dataKey="given" stroke="#F37021" strokeWidth={3} dot={{ fill: '#F37021', r: 4 }} />
              <Line type="monotone" dataKey="received" stroke="#70193D" strokeWidth={3} dot={{ fill: '#70193D', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#F37021] rounded-full"></div>
              <span className="text-gray-600" style={{ fontSize: '13px' }}>Given</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#70193D] rounded-full"></div>
              <span className="text-gray-600" style={{ fontSize: '13px' }}>Received</span>
            </div>
          </div>
        </div>

        {/* Badge Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-6">
          <h3 className="text-gray-800 mb-4" style={{ fontWeight: '600' }}>
            Recognition by Badge Type
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={badgeData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={(entry) => `${entry.name}: ${entry.value}%`}
                labelLine={false}
              >
                {badgeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department Leaderboard */}
      <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-6">
        <h3 className="text-gray-800 mb-4" style={{ fontWeight: '600' }}>
          Recognitions by Department
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={departmentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="department" stroke="#666" style={{ fontSize: '12px' }} />
            <YAxis stroke="#666" style={{ fontSize: '12px' }} />
            <Tooltip />
            <Bar dataKey="recognitions" fill="#F37021" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Achievement Milestones */}
      <div className="mt-6 bg-gradient-to-r from-[#F37021] to-orange-500 rounded-xl shadow-lg p-6 text-white">
        <h3 className="mb-4" style={{ fontWeight: '600', fontSize: '18px' }}>
          Your Achievements 🏆
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
            <div className="text-3xl mb-2">🌟</div>
            <div style={{ fontWeight: '600' }}>Rising Star</div>
            <p style={{ fontSize: '13px', opacity: 0.9 }}>50+ recognitions received</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
            <div className="text-3xl mb-2">🤝</div>
            <div style={{ fontWeight: '600' }}>Team Champion</div>
            <p style={{ fontSize: '13px', opacity: 0.9 }}>Recognized 25+ colleagues</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
            <div className="text-3xl mb-2">💫</div>
            <div style={{ fontWeight: '600' }}>Consistency King</div>
            <p style={{ fontSize: '13px', opacity: 0.9 }}>Active for 6 months straight</p>
          </div>
        </div>
      </div>
    </div>
  );
}
