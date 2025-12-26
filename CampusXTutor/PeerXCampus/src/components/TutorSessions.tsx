import { useEffect, useMemo, useState } from 'react';
import { User } from '../App';
import { Calendar, Clock, MapPin, User as UserIcon, CheckCircle, XCircle, Eye, MessageCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useApi } from '../lib/useApi';

interface TutorSessionsProps {
  user: User;
}

export function TutorSessions({ user }: TutorSessionsProps) {
  const [activeTab, setActiveTab] = useState<'scheduled' | 'completed' | 'cancelled'>('scheduled');
  const { fetchData, isLoading } = useApi<any>();
  // Sessions fetched from API for this tutor
  const [apiSessions, setApiSessions] = useState<any[]>([]);

  // Load tutor sessions from backend
  useEffect(() => {
    const load = async () => {
      const res: any = await fetchData('/tutor/dashboard/sessions');
      if (res && res.success && Array.isArray(res.data)) {
        setApiSessions(res.data);
      }
    };
    load();
  }, [fetchData]);

  // Normalize status for grouping: treat pending/approved as scheduled
  const normalizeStatus = (status?: string) => {
    const s = (status || '').toLowerCase();
    if (s === 'pending' || s === 'approved' || s === 'scheduled') return 'scheduled';
    if (s === 'completed') return 'completed';
    if (s === 'cancelled') return 'cancelled';
    return 'scheduled';
  };

  const sortedSessions = useMemo(() => {
    // Convert to a uniform shape and sort for display
    const mapped = apiSessions.map((sess: any) => {
      return {
        id: String(sess.session_id ?? sess.id),
        student: sess.student || null,
        service: sess.service || null,
        payment: sess.payment || null,
        feedback: sess.feedback || null,
        dateTime: sess.session_date,
        duration: sess.duration,
        status: normalizeStatus(sess.status),
        location: sess.location,
        notes: sess.notes,
      };
    });

    const byDateAsc = (a: any, b: any) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime();
    const byDateDesc = (a: any, b: any) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime();

    return {
      scheduled: mapped.filter(s => s.status === 'scheduled').sort(byDateAsc),
      completed: mapped.filter(s => s.status === 'completed').sort(byDateDesc),
      cancelled: mapped.filter(s => s.status === 'cancelled').sort(byDateDesc),
    };
  }, [apiSessions]);

  const currentSessions = useMemo(() => {
    return (sortedSessions as any)[activeTab] || [];
  }, [sortedSessions, activeTab]);

  const handleMarkCompleted = (sessionId: string) => {
    toast.success('Session marked as completed');
  };

  const handleCancel = (sessionId: string) => {
    if (window.confirm('Are you sure you want to cancel this session?')) {
      toast.success('Session cancelled successfully');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900">My Sessions</h2>
        <p className="text-gray-600">Manage your tutoring sessions with students</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('scheduled')}
          className={`px-4 py-3 border-b-2 transition-colors ${
            activeTab === 'scheduled'
              ? 'border-emerald-500 text-emerald-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Upcoming ({sortedSessions.scheduled?.length ?? 0})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`px-4 py-3 border-b-2 transition-colors ${
            activeTab === 'completed'
              ? 'border-emerald-500 text-emerald-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Completed ({sortedSessions.completed?.length ?? 0})
        </button>
        <button
          onClick={() => setActiveTab('cancelled')}
          className={`px-4 py-3 border-b-2 transition-colors ${
            activeTab === 'cancelled'
              ? 'border-emerald-500 text-emerald-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Cancelled ({sortedSessions.cancelled?.length ?? 0})
        </button>
      </div>

      {/* Sessions List */}
      {currentSessions.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-900 mb-2">No {activeTab} sessions</h3>
          <p className="text-gray-600">
            {activeTab === 'scheduled' ? 'Your upcoming sessions will appear here' : `You don't have any ${activeTab} sessions yet`}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {currentSessions.map((session: any) => {
            const student = session.student;
            const service = session.service;
            const payment = session.payment;
            const feedback = session.feedback;
            const date = new Date(session.dateTime);

            return (
              <div key={session.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={student?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${student?.name}`}
                      alt={student?.name}
                      className="w-14 h-14 rounded-full"
                    />
                    <div>
                      <h3 className="text-gray-900 mb-1">{student?.name}</h3>
                      <p className="text-gray-600">{service?.serviceName}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {session.duration} min
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`inline-flex px-3 py-1 rounded-full text-sm ${
                      session.status === 'scheduled'
                        ? 'bg-blue-100 text-blue-700'
                        : session.status === 'completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                    </span>
                    {payment && (
                      <p className="text-gray-900 mt-2">₱{payment.amount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
                    )}
                  </div>
                </div>

                {/* Location & Notes */}
                <div className="mb-4 space-y-2">
                  {session.location && (
                    <div className="flex items-start gap-2 text-gray-600 text-sm">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{session.location}</span>
                    </div>
                  )}
                  {session.notes && (
                    <div className="flex items-start gap-2 text-gray-600 text-sm">
                      <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{session.notes}</span>
                    </div>
                  )}
                </div>

                {/* Feedback (for completed sessions) */}
                {activeTab === 'completed' && feedback && (
                  <div className="mb-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={`text-lg ${
                              star <= feedback.rating ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="text-gray-600 text-sm">Student Feedback</span>
                    </div>
                    <p className="text-gray-700 text-sm">{feedback.comment}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                  {activeTab === 'scheduled' && (
                    <>
                      <button
                        onClick={() => handleMarkCompleted(session.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors text-sm"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Mark as Completed
                      </button>
                      <button
                        onClick={() => handleCancel(session.id)}
                        className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm"
                      >
                        <XCircle className="w-4 h-4" />
                        Cancel Session
                      </button>
                      <button
                        className="ml-auto flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                    </>
                  )}
                  {(activeTab === 'completed' || activeTab === 'cancelled') && (
                    <button
                      className="ml-auto flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
