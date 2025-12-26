import { useState } from 'react';
import { mockSessions, getUserById, getSkillById } from '../lib/mockData';
import { Calendar, Search, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function AdminSessions() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'accepted' | 'completed' | 'canceled'>('all');

  const filteredSessions = mockSessions.filter(session => {
    const tutor = getUserById(session.tutorId);
    const student = getUserById(session.studentId);
    const skill = getSkillById(session.skillId);

    const matchesSearch = 
      tutor?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill?.skillName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || session.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'accepted':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'canceled':
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-blue-100 text-blue-700';
      case 'accepted':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'canceled':
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">Session Management</h2>
        <p className="text-gray-600">
          Monitor and manage all tutoring sessions
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by tutor, student, or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Sessions', count: mockSessions.length },
              { id: 'pending', label: 'Pending', count: mockSessions.filter(s => s.status === 'pending').length },
              { id: 'accepted', label: 'Accepted', count: mockSessions.filter(s => s.status === 'accepted').length },
              { id: 'completed', label: 'Completed', count: mockSessions.filter(s => s.status === 'completed').length },
              { id: 'canceled', label: 'Canceled', count: mockSessions.filter(s => s.status === 'canceled').length },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setStatusFilter(item.id as any)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  statusFilter === item.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sessions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-gray-700">Session Details</th>
                <th className="px-6 py-3 text-left text-gray-700">Tutor</th>
                <th className="px-6 py-3 text-left text-gray-700">Student</th>
                <th className="px-6 py-3 text-left text-gray-700">Date & Time</th>
                <th className="px-6 py-3 text-left text-gray-700">Duration</th>
                <th className="px-6 py-3 text-left text-gray-700">Status</th>
                <th className="px-6 py-3 text-right text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSessions.map((session) => {
                const tutor = getUserById(session.tutorId);
                const student = getUserById(session.studentId);
                const skill = getSkillById(session.skillId);
                const dateTime = new Date(session.dateTime);

                return (
                  <tr key={session.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-gray-900 mb-1">{skill?.skillName}</p>
                        {session.location && (
                          <p className="text-gray-600 text-xs">{session.location}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <img
                          src={tutor?.avatar}
                          alt={tutor?.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="text-gray-700">{tutor?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <img
                          src={student?.avatar}
                          alt={student?.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="text-gray-700">{student?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-700">
                        <p>{dateTime.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}</p>
                        <p className="text-xs text-gray-600">
                          {dateTime.toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700">{session.duration} min</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs capitalize ${getStatusColor(session.status)}`}>
                        {getStatusIcon(session.status)}
                        {session.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => toast.info('Viewing session details')}
                          className="px-3 py-1 text-indigo-600 hover:bg-indigo-50 rounded transition-colors text-xs"
                        >
                          View
                        </button>
                        {session.status === 'pending' && (
                          <button
                            onClick={() => toast.error('Session canceled by admin')}
                            className="px-3 py-1 text-red-600 hover:bg-red-50 rounded transition-colors text-xs"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredSessions.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No sessions found</p>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-700">Pending</h4>
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <p className="text-gray-900">
            {mockSessions.filter(s => s.status === 'pending').length}
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-700">Accepted</h4>
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-900">
            {mockSessions.filter(s => s.status === 'accepted').length}
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-700">Completed</h4>
            <CheckCircle className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-gray-900">
            {mockSessions.filter(s => s.status === 'completed').length}
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-700">Total Hours</h4>
            <Clock className="w-5 h-5 text-indigo-600" />
          </div>
          <p className="text-gray-900">
            {Math.round(mockSessions.filter(s => s.status === 'completed').reduce((acc, s) => acc + s.duration, 0) / 60)}h
          </p>
        </div>
      </div>
    </div>
  );
}
