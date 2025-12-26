import { mockUsers, mockSessions, mockSkills, mockFeedback, getUserById, getSkillById } from '../lib/mockData';
import { Download, TrendingUp, Users, Award, Star, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { toast } from 'sonner@2.0.3';

export function AdminReports() {
  // Top Tutors by sessions completed
  const tutorStats = mockSessions
    .filter(s => s.status === 'completed')
    .reduce((acc: any[], session) => {
      const tutor = getUserById(session.tutorId);
      if (!tutor) return acc;

      const existing = acc.find(item => item.tutorId === tutor.id);
      if (existing) {
        existing.sessions++;
        existing.hours += session.duration / 60;
      } else {
        acc.push({
          tutorId: tutor.id,
          name: tutor.name,
          sessions: 1,
          hours: session.duration / 60,
          role: tutor.role,
        });
      }
      return acc;
    }, [])
    .sort((a, b) => b.sessions - a.sessions)
    .slice(0, 5);

  // Most popular skills
  const skillStats = mockSessions
    .reduce((acc: any[], session) => {
      const skill = getSkillById(session.skillId);
      if (!skill) return acc;

      const existing = acc.find(item => item.skillId === skill.id);
      if (existing) {
        existing.sessions++;
      } else {
        acc.push({
          skillId: skill.id,
          skillName: skill.skillName,
          category: skill.category,
          sessions: 1,
        });
      }
      return acc;
    }, [])
    .sort((a, b) => b.sessions - a.sessions)
    .slice(0, 5);

  // Weekly activity
  const weeklyData = [
    { day: 'Mon', sessions: 5 },
    { day: 'Tue', sessions: 8 },
    { day: 'Wed', sessions: 6 },
    { day: 'Thu', sessions: 10 },
    { day: 'Fri', sessions: 7 },
    { day: 'Sat', sessions: 4 },
    { day: 'Sun', sessions: 3 },
  ];

  // Category distribution
  const categoryStats = mockSkills.reduce((acc: any[], skill) => {
    const existing = acc.find(item => item.category === skill.category);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ category: skill.category, count: 1 });
    }
    return acc;
  }, []).sort((a, b) => b.count - a.count);

  const handleDownloadReport = (reportType: string) => {
    toast.success(`${reportType} report downloaded!`, {
      description: 'The report has been saved to your downloads folder.',
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900 mb-2">Reports & Analytics</h2>
          <p className="text-gray-600">
            Generate and download platform reports
          </p>
        </div>
        <button
          onClick={() => handleDownloadReport('Complete System')}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export All Data
        </button>
      </div>

      {/* Report Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <button
              onClick={() => handleDownloadReport('Users')}
              className="text-blue-600 hover:bg-blue-50 p-2 rounded transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
          <h3 className="text-gray-900 mb-1">User Report</h3>
          <p className="text-gray-600 mb-4">
            Complete list of all registered users
          </p>
          <p className="text-gray-700">
            Total: {mockUsers.filter(u => u.role !== 'admin').length} users
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <button
              onClick={() => handleDownloadReport('Sessions')}
              className="text-green-600 hover:bg-green-50 p-2 rounded transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
          <h3 className="text-gray-900 mb-1">Session Report</h3>
          <p className="text-gray-600 mb-4">
            All tutoring sessions and their status
          </p>
          <p className="text-gray-700">
            Total: {mockSessions.length} sessions
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <button
              onClick={() => handleDownloadReport('Feedback')}
              className="text-purple-600 hover:bg-purple-50 p-2 rounded transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
          <h3 className="text-gray-900 mb-1">Feedback Report</h3>
          <p className="text-gray-600 mb-4">
            All ratings and feedback comments
          </p>
          <p className="text-gray-700">
            Total: {mockFeedback.length} reviews
          </p>
        </div>
      </div>

      {/* Top Tutors */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
          <h3 className="text-gray-900">Top Tutors by Sessions</h3>
        </div>

        {tutorStats.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No completed sessions yet</p>
        ) : (
          <div className="space-y-4">
            {tutorStats.map((tutor, index) => (
              <div key={tutor.tutorId} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-center w-10 h-10 bg-indigo-600 text-white rounded-full">
                  #{index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-gray-900">{tutor.name}</p>
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs capitalize">
                      {tutor.role}
                    </span>
                  </div>
                  <p className="text-gray-600">
                    {tutor.sessions} session{tutor.sessions !== 1 ? 's' : ''} • {tutor.hours.toFixed(1)} hours
                  </p>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="text-gray-700">4.9</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Popular Skills */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-indigo-600" />
            <h3 className="text-gray-900">Most Popular Skills</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={skillStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="skillName" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sessions" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-5 h-5 text-indigo-600" />
            <h3 className="text-gray-900">Weekly Session Activity</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="sessions" stroke="#6366f1" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Skills by Category Table */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-gray-900 mb-6">Skills Distribution by Category</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-gray-700">Category</th>
                <th className="px-6 py-3 text-left text-gray-700">Number of Skills</th>
                <th className="px-6 py-3 text-left text-gray-700">Percentage</th>
                <th className="px-6 py-3 text-left text-gray-700">Distribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {categoryStats.map((cat) => {
                const percentage = (cat.count / mockSkills.length) * 100;
                return (
                  <tr key={cat.category} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{cat.category}</td>
                    <td className="px-6 py-4 text-gray-700">{cat.count}</td>
                    <td className="px-6 py-4 text-gray-700">{percentage.toFixed(1)}%</td>
                    <td className="px-6 py-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-indigo-600 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
          <h4 className="text-blue-900 mb-2">Avg. Session Duration</h4>
          <p className="text-blue-900">
            {mockSessions.length > 0
              ? Math.round(mockSessions.reduce((acc, s) => acc + s.duration, 0) / mockSessions.length)
              : 0} min
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
          <h4 className="text-green-900 mb-2">Completion Rate</h4>
          <p className="text-green-900">
            {mockSessions.length > 0
              ? Math.round((mockSessions.filter(s => s.status === 'completed').length / mockSessions.length) * 100)
              : 0}%
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
          <h4 className="text-purple-900 mb-2">Avg. Rating</h4>
          <p className="text-purple-900">
            {mockFeedback.length > 0
              ? (mockFeedback.reduce((acc, f) => acc + f.rating, 0) / mockFeedback.length).toFixed(1)
              : '0.0'} / 5.0
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200">
          <h4 className="text-orange-900 mb-2">Active Tutors</h4>
          <p className="text-orange-900">
            {new Set(mockSkills.map(s => s.userId)).size}
          </p>
        </div>
      </div>
    </div>
  );
}
