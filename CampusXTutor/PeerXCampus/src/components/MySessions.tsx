import { useState } from 'react';
import { User, Session } from '../App';
import { getUserById, getServiceById } from '../lib/mockData';
import { Calendar, Clock, MapPin, User as UserIcon, CheckCircle, XCircle, AlertCircle, Star } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { FeedbackModal } from './FeedbackModal';
import { useApp } from '../context/AppContext';

interface MySessionsProps {
  user: User;
}

export function MySessions({ user }: MySessionsProps) {
  const { sessions } = useApp();
  const [filter, setFilter] = useState<'all' | 'scheduled' | 'completed' | 'cancelled'>('all');
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  // Get sessions where user is tutor or student
  const mySessions = sessions.filter(
    s => s.tutorId === user.id || s.studentId === user.id
  );

  const filteredSessions = mySessions.filter((session) => {
    if (filter === 'all') return true;
    if (filter === 'scheduled') return session.status === 'scheduled';
    if (filter === 'completed') return session.status === 'completed';
    if (filter === 'cancelled') return session.status === 'cancelled';
    return true;
  });

  const handleAcceptSession = (sessionId: string) => {
    toast.success('Session accepted!', {
      description: 'The student has been notified.',
    });
  };

  const handleRejectSession = (sessionId: string) => {
    toast.error('Session rejected', {
      description: 'The student has been notified.',
    });
  };

  const handleCancelSession = (sessionId: string) => {
    toast.info('Session canceled', {
      description: 'The other party has been notified.',
    });
  };

  const handleProvideFeedback = (session: Session) => {
    setSelectedSession(session);
    setShowFeedbackModal(true);
  };

  const getStatusColor = (status: Session['status']) => {
    switch (status) {
      case 'scheduled':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'completed':
        return 'bg-blue-100 text-blue-700';
      case 'cancelled':
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: Session['status']) => {
    switch (status) {
      case 'scheduled':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'cancelled':
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2 text-4xl">My Sessions</h2>
        <p className="text-gray-600 text-lg">
          View and manage your tutoring sessions
        </p>
      </div>

      {/* Session Stats */}
      <div className="grid sm:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-white shadow-lg">
          <Calendar className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-3xl mb-1">{mySessions.length}</p>
          <p className="text-emerald-100">Total Sessions</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <Clock className="w-8 h-8 mb-2 text-yellow-600" />
          <p className="text-gray-900 text-3xl mb-1">{mySessions.filter(s => s.status === 'scheduled').length}</p>
          <p className="text-gray-600">Scheduled</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <CheckCircle className="w-8 h-8 mb-2 text-blue-600" />
          <p className="text-gray-900 text-3xl mb-1">{mySessions.filter(s => s.status === 'completed').length}</p>
          <p className="text-gray-600">Completed</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <AlertCircle className="w-8 h-8 mb-2 text-orange-600" />
          <p className="text-gray-900 text-3xl mb-1">{mySessions.filter(s => s.status === 'pending').length}</p>
          <p className="text-gray-600">Pending</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <h3 className="text-gray-900 mb-4 text-xl">Filter Sessions</h3>
        <div className="flex flex-wrap gap-3">
          {[
            { id: 'all', label: 'All Sessions' },
            { id: 'scheduled', label: 'Scheduled' },
            { id: 'completed', label: 'Completed' },
            { id: 'cancelled', label: 'Cancelled' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id as any)}
              className={`px-6 py-3 rounded-xl transition-all transform text-lg ${
                filter === item.id
                  ? 'bg-emerald-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sessions List */}
      {filteredSessions.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-lg border-2 border-dashed border-gray-300">
          <div className="w-24 h-24 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-12 h-12 text-emerald-600" />
          </div>
          <h3 className="text-gray-900 mb-3 text-2xl">No sessions found</h3>
          <p className="text-gray-600 text-lg">
            {filter === 'all' 
              ? 'You have no sessions yet. Start by finding a tutor or sharing your skills!'
              : `No ${filter} sessions`}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredSessions.map((session) => {
            const isTutor = session.tutorId === user.id;
            const otherUser = getUserById(isTutor ? session.studentId : session.tutorId);
            const service = getServiceById(session.serviceId);
            const dateTime = new Date(session.dateTime);
            const isPast = dateTime < new Date();

            return (
              <div
                key={session.id}
                className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Session Info */}
                  <div className="flex-1 space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-gray-900 mb-2 text-2xl">
                          {service?.serviceName}
                        </h3>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${getStatusColor(session.status)}`}>
                            {getStatusIcon(session.status)}
                            <span className="text-lg">{session.status.charAt(0).toUpperCase() + session.status.slice(1)}</span>
                          </span>
                          <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl">
                            {isTutor ? 'Teaching' : 'Learning'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid sm:grid-cols-2 gap-4 text-gray-600 text-lg">
                      <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                        <UserIcon className="w-6 h-6 text-emerald-600" />
                        <span>
                          {isTutor ? 'Student' : 'Tutor'}: <span className="text-gray-900">{otherUser?.name}</span>
                        </span>
                      </div>
                      <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                        <Calendar className="w-6 h-6 text-emerald-600" />
                        <span>
                          {dateTime.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                        <Clock className="w-6 h-6 text-emerald-600" />
                        <span>
                          {dateTime.toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                          })} ({session.duration} min)
                        </span>
                      </div>
                      {session.location && (
                        <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                          <MapPin className="w-6 h-6 text-emerald-600" />
                          <span>{session.location}</span>
                        </div>
                      )}
                    </div>

                    {/* Notes */}
                    {session.notes && (
                      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200">
                        <p className="text-gray-700 text-lg">
                          <span className="text-gray-900">Notes: </span>
                          {session.notes}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex lg:flex-col gap-3">
                    {session.status === 'pending' && isTutor && (
                      <>
                        <button
                          onClick={() => handleAcceptSession(session.id)}
                          className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg text-lg"
                        >
                          <CheckCircle className="w-5 h-5" />
                          Accept
                        </button>
                        <button
                          onClick={() => handleRejectSession(session.id)}
                          className="flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all transform hover:scale-105 shadow-lg text-lg"
                        >
                          <XCircle className="w-5 h-5" />
                          Reject
                        </button>
                      </>
                    )}

                    {session.status === 'completed' && (
                      <button
                        onClick={() => handleProvideFeedback(session)}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg text-lg"
                      >
                        <Star className="w-5 h-5" />
                        Give Feedback
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Feedback Modal */}
      {showFeedbackModal && selectedSession && (
        <FeedbackModal
          session={selectedSession}
          currentUser={user}
          onClose={() => {
            setShowFeedbackModal(false);
            setSelectedSession(null);
          }}
        />
      )}
    </div>
  );
}