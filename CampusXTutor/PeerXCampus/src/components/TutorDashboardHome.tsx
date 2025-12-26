import { User } from '../App';
import { Calendar, DollarSign, Star, Users, TrendingUp, BookOpen, Clock, Award } from 'lucide-react';
import { getUserById, getServiceById } from '../lib/mockData';
import { useApp } from '../context/AppContext';
import libraryBg from 'figma:asset/9b39fd143f1f98c66c8feb9b56fdc18f441cbc5d.png';

interface TutorDashboardHomeProps {
  user: User;
}

export function TutorDashboardHome({ user }: TutorDashboardHomeProps) {
  const { services: allServices, sessions: allSessions, payments: allPayments, feedback: allFeedback } = useApp();
  
  // Filter for current tutor's data
  const services = allServices.filter(s => s.tutorId === user.id);
  const sessions = allSessions.filter(s => s.tutorId === user.id);
  
  const upcomingSessions = sessions.filter(s => s.status === 'scheduled').sort((a, b) => 
    new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
  );
  const completedSessions = sessions.filter(s => s.status === 'completed');
  
  // Calculate total earnings
  const completedSessionIds = completedSessions.map(s => s.id);
  const earnings = allPayments
    .filter(p => completedSessionIds.includes(p.sessionId) && p.paymentStatus === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  // Get recent feedback
  const recentFeedback = allFeedback
    .filter(f => completedSessionIds.includes(f.sessionId))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  // Calculate average rating
  const allRatings = allFeedback
    .filter(f => completedSessionIds.includes(f.sessionId))
    .map(f => f.rating);
  const averageRating = allRatings.length > 0 
    ? (allRatings.reduce((sum, r) => sum + r, 0) / allRatings.length).toFixed(1)
    : '0.0';

  // Get unique students
  const uniqueStudents = new Set(completedSessions.map(s => s.studentId)).size;

  return (
    <div className="space-y-8">
      {/* Welcome Banner with Background */}
      <div className="relative bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl overflow-hidden shadow-2xl">
        <img
          src={libraryBg}
          alt="Dashboard Background"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/90 to-teal-600/90"></div>
        <div className="relative p-8 text-white">
          <h2 className="text-white mb-2 text-4xl">Welcome back, {user.name}! 👋</h2>
          <p className="text-emerald-100 text-lg">Here's what's happening with your tutoring services today.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Active Services */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-emerald-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Active Services</p>
          <p className="text-gray-900 text-2xl">{services.filter(s => s.status === 'active').length}</p>
        </div>

        {/* Upcoming Sessions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <Clock className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Upcoming Sessions</p>
          <p className="text-gray-900 text-2xl">{upcomingSessions.length}</p>
        </div>

        {/* Total Earnings */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Total Earnings</p>
          <p className="text-gray-900 text-2xl">₱{earnings.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
        </div>

        {/* Average Rating */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <Award className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Average Rating</p>
          <div className="flex items-center gap-2">
            <p className="text-gray-900 text-2xl">{averageRating}</p>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= parseFloat(averageRating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Sessions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-gray-900">Upcoming Sessions</h3>
            <p className="text-gray-600 text-sm">Your next scheduled tutoring sessions</p>
          </div>
          <div className="p-6">
            {upcomingSessions.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No upcoming sessions</p>
                <p className="text-gray-500 text-sm">Your scheduled sessions will appear here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingSessions.slice(0, 5).map((session) => {
                  const student = getUserById(session.studentId);
                  const service = getServiceById(session.serviceId);
                  const date = new Date(session.dateTime);
                  
                  return (
                    <div key={session.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <img
                        src={student?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${student?.name}`}
                        alt={student?.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-900">{student?.name}</p>
                        <p className="text-gray-600 text-sm">{service?.serviceName}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {date.toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                          Scheduled
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Recent Feedback */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-gray-900">Recent Feedback</h3>
            <p className="text-gray-600 text-sm">What students are saying about you</p>
          </div>
          <div className="p-6">
            {recentFeedback.length === 0 ? (
              <div className="text-center py-8">
                <Star className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No feedback yet</p>
                <p className="text-gray-500 text-sm">Student reviews will appear here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentFeedback.map((feedback) => {
                  const session = sessions.find(s => s.id === feedback.sessionId);
                  const student = session ? getUserById(session.studentId) : null;
                  
                  return (
                    <div key={feedback.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-start gap-3 mb-2">
                        <img
                          src={student?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${student?.name}`}
                          alt={student?.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-gray-900 text-sm">{student?.name}</p>
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-3 h-3 ${
                                    star <= feedback.rating
                                      ? 'text-yellow-400 fill-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm">{feedback.comment}</p>
                          <p className="text-gray-500 text-xs mt-2">
                            {new Date(feedback.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-6 text-white">
          <Users className="w-10 h-10 mb-4 opacity-80" />
          <p className="text-emerald-100 text-sm mb-1">Total Students Helped</p>
          <p className="text-3xl">{uniqueStudents}</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-6 text-white">
          <Calendar className="w-10 h-10 mb-4 opacity-80" />
          <p className="text-blue-100 text-sm mb-1">Completed Sessions</p>
          <p className="text-3xl">{completedSessions.length}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl p-6 text-white">
          <Star className="w-10 h-10 mb-4 opacity-80" />
          <p className="text-purple-100 text-sm mb-1">Total Reviews</p>
          <p className="text-3xl">{recentFeedback.length}</p>
        </div>
      </div>
    </div>
  );
}