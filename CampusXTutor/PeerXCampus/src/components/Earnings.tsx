import { User } from '../App';
import { DollarSign, TrendingUp, Calendar, CreditCard, BarChart3 } from 'lucide-react';
import { getUserById, getServiceById } from '../lib/mockData';
import { useApp } from '../context/AppContext';

interface EarningsProps {
  user: User;
}

export function Earnings({ user }: EarningsProps) {
  const { sessions: allSessions, payments: allPayments } = useApp();
  
  const sessions = allSessions.filter(s => s.tutorId === user.id);
  const completedSessions = sessions.filter(s => s.status === 'completed');
  const completedSessionIds = completedSessions.map(s => s.id);
  
  const payments = allPayments.filter(p => completedSessionIds.includes(p.sessionId));
  const completedPayments = payments.filter(p => p.paymentStatus === 'completed');
  const pendingPayments = payments.filter(p => p.paymentStatus === 'pending');

  const totalEarnings = completedPayments.reduce((sum, p) => sum + p.amount, 0);
  const pendingEarnings = pendingPayments.reduce((sum, p) => sum + p.amount, 0);

  // Calculate this month earnings
  const now = new Date();
  const thisMonthPayments = completedPayments.filter(p => {
    const paymentDate = new Date(p.createdAt);
    return paymentDate.getMonth() === now.getMonth() && paymentDate.getFullYear() === now.getFullYear();
  });
  const thisMonthEarnings = thisMonthPayments.reduce((sum, p) => sum + p.amount, 0);

  // Group payments by month
  const paymentsByMonth: { [key: string]: typeof payments } = {};
  completedPayments.forEach(payment => {
    const date = new Date(payment.createdAt);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    if (!paymentsByMonth[key]) {
      paymentsByMonth[key] = [];
    }
    paymentsByMonth[key].push(payment);
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900">Earnings</h2>
        <p className="text-gray-600">Track your tutoring income and payment history</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-10 h-10 opacity-80" />
            <TrendingUp className="w-6 h-6 opacity-60" />
          </div>
          <p className="text-emerald-100 mb-1">Total Earnings</p>
          <p className="text-3xl">₱{totalEarnings.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-10 h-10 opacity-80" />
            <TrendingUp className="w-6 h-6 opacity-60" />
          </div>
          <p className="text-blue-100 mb-1">This Month</p>
          <p className="text-3xl">₱{thisMonthEarnings.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <CreditCard className="w-10 h-10 opacity-80" />
            <BarChart3 className="w-6 h-6 opacity-60" />
          </div>
          <p className="text-yellow-100 mb-1">Pending</p>
          <p className="text-3xl">₱{pendingEarnings.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 mb-2">Completed Sessions</p>
          <p className="text-gray-900 text-2xl">{completedSessions.length}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 mb-2">Total Payments</p>
          <p className="text-gray-900 text-2xl">{completedPayments.length}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 mb-2">Average per Session</p>
          <p className="text-gray-900 text-2xl">
            ₱{completedPayments.length > 0 ? (totalEarnings / completedPayments.length).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) : '0.00'}
          </p>
        </div>
      </div>

      {/* Earnings by Month */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-gray-900">Earnings History</h3>
          <p className="text-gray-600 text-sm">Detailed payment breakdown by month</p>
        </div>
        <div className="p-6">
          {Object.keys(paymentsByMonth).length === 0 ? (
            <div className="text-center py-8">
              <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No earnings yet</p>
              <p className="text-gray-500 text-sm">Your payment history will appear here</p>
            </div>
          ) : (
            <div className="space-y-6">
              {Object.keys(paymentsByMonth)
                .sort()
                .reverse()
                .map(monthKey => {
                  const monthPayments = paymentsByMonth[monthKey];
                  const monthTotal = monthPayments.reduce((sum, p) => sum + p.amount, 0);
                  const [year, month] = monthKey.split('-');
                  const monthName = new Date(parseInt(year), parseInt(month) - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

                  return (
                    <div key={monthKey} className="space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                        <h4 className="text-gray-900">{monthName}</h4>
                        <p className="text-emerald-600">₱{monthTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
                      </div>
                      <div className="space-y-2">
                        {monthPayments.map(payment => {
                          const session = sessions.find(s => s.id === payment.sessionId);
                          const student = session ? getUserById(session.studentId) : null;
                          const service = session ? getServiceById(session.serviceId) : null;
                          const date = new Date(payment.createdAt);

                          return (
                            <div key={payment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div className="flex items-center gap-3">
                                <img
                                  src={student?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${student?.name}`}
                                  alt={student?.name}
                                  className="w-8 h-8 rounded-full"
                                />
                                <div>
                                  <p className="text-gray-900 text-sm">{student?.name}</p>
                                  <p className="text-gray-600 text-xs">{service?.serviceName}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-gray-900">₱{payment.amount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
                                <p className="text-gray-500 text-xs">{date.toLocaleDateString()}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}