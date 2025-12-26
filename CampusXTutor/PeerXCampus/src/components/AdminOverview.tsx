import { mockUsers, mockSessions, mockSkills, mockFeedback } from '../lib/mockData';
import { Users, Calendar, Award, Star, TrendingUp, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

export function AdminOverview() {
  const totalUsers = mockUsers.filter(u => u.role !== 'admin').length;
  const totalSessions = mockSessions.length;
  const completedSessions = mockSessions.filter(s => s.status === 'completed').length;
  const totalSkills = mockSkills.length;
  const avgRating = mockFeedback.reduce((acc, f) => acc + f.rating, 0) / mockFeedback.length || 0;

  const stats = [
    {
      label: 'Total Users',
      value: totalUsers,
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      label: 'Total Sessions',
      value: totalSessions,
      icon: Calendar,
      color: 'bg-green-500',
      change: '+23%',
    },
    {
      label: 'Skills Offered',
      value: totalSkills,
      icon: Award,
      color: 'bg-purple-500',
      change: '+8%',
    },
    {
      label: 'Average Rating',
      value: avgRating.toFixed(1),
      icon: Star,
      color: 'bg-yellow-500',
      change: '+0.3',
    },
  ];

  // Session status data
  const sessionStatusData = [
    { name: 'Completed', value: mockSessions.filter(s => s.status === 'completed').length, color: '#10b981' },
    { name: 'Accepted', value: mockSessions.filter(s => s.status === 'accepted').length, color: '#3b82f6' },
    { name: 'Pending', value: mockSessions.filter(s => s.status === 'pending').length, color: '#f59e0b' },
    { name: 'Canceled', value: mockSessions.filter(s => s.status === 'canceled').length, color: '#ef4444' },
  ];

  // Skills by category
  const categoryData = mockSkills.reduce((acc: any, skill) => {
    const existing = acc.find((item: any) => item.category === skill.category);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ category: skill.category, count: 1 });
    }
    return acc;
  }, []);

  // Monthly sessions trend
  const monthlyData = [
    { month: 'Jul', sessions: 8 },
    { month: 'Aug', sessions: 12 },
    { month: 'Sep', sessions: 15 },
    { month: 'Oct', sessions: 18 },
    { month: 'Nov', sessions: 21 },
    { month: 'Dec', sessions: 25 },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h2 className="text-gray-900 mb-2">Dashboard Overview</h2>
        <p className="text-gray-600">
          Monitor and manage the peer tutoring platform
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-600 text-xs bg-green-50 px-2 py-1 rounded">
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-600 mb-1">{stat.label}</p>
              <p className="text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Session Status Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4">Session Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sessionStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {sessionStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {sessionStatusData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-gray-700">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills by Category */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4">Skills by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
          <h3 className="text-gray-900">Sessions Trend (Last 6 Months)</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="sessions" stroke="#6366f1" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center gap-3 mb-3">
            <Activity className="w-8 h-8 text-blue-600" />
            <h3 className="text-blue-900">Active Tutors</h3>
          </div>
          <p className="text-blue-900 mb-1">{mockSkills.length > 0 ? new Set(mockSkills.map(s => s.userId)).size : 0}</p>
          <p className="text-blue-700">Users actively tutoring</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <h3 className="text-green-900">Completion Rate</h3>
          </div>
          <p className="text-green-900 mb-1">
            {totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0}%
          </p>
          <p className="text-green-700">Sessions successfully completed</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
          <div className="flex items-center gap-3 mb-3">
            <Star className="w-8 h-8 text-purple-600" />
            <h3 className="text-purple-900">Top Rated</h3>
          </div>
          <p className="text-purple-900 mb-1">Sarah Chen</p>
          <p className="text-purple-700">Highest rated tutor (5.0)</p>
        </div>
      </div>
    </div>
  );
}

// Import CheckCircle for the stats card
import { CheckCircle } from 'lucide-react';
