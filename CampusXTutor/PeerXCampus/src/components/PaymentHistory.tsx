import { useState } from 'react';
import { User } from '../App';
import { DollarSign, CreditCard, Calendar, Filter, Download, Eye } from 'lucide-react';
import { getUserById, getServiceById } from '../lib/mockData';
import { useApp } from '../context/AppContext';

interface PaymentHistoryProps {
  user: User;
}

export function PaymentHistory({ user }: PaymentHistoryProps) {
  const { sessions, payments } = useApp();
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'pending' | 'failed'>('all');
  
  // Get user's sessions (as student)
  const userSessions = sessions.filter(s => s.studentId === user.id);
  
  // Get payments for user's sessions
  const paymentsWithDetails = userSessions
    .map(session => {
      const payment = payments.find(p => p.sessionId === session.id);
      const tutor = getUserById(session.tutorId);
      const service = getServiceById(session.serviceId);
      return payment ? { payment, session, tutor, service } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) => new Date(b.payment.createdAt).getTime() - new Date(a.payment.createdAt).getTime());

  const filteredPayments = filterStatus === 'all' 
    ? paymentsWithDetails
    : paymentsWithDetails.filter(item => item.payment.paymentStatus === filterStatus);

  const totalSpent = paymentsWithDetails
    .filter(item => item.payment.paymentStatus === 'completed')
    .reduce((sum, item) => sum + item.payment.amount, 0);

  const pendingAmount = paymentsWithDetails
    .filter(item => item.payment.paymentStatus === 'pending')
    .reduce((sum, item) => sum + item.payment.amount, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      case 'refunded':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'card':
        return <CreditCard className="w-4 h-4" />;
      case 'paypal':
        return <DollarSign className="w-4 h-4" />;
      case 'bank_transfer':
        return <DollarSign className="w-4 h-4" />;
      default:
        return <CreditCard className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900">Payment History</h2>
        <p className="text-gray-600">View and manage your payment transactions</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Spent</p>
              <p className="text-gray-900 text-2xl">₱{totalSpent.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Pending</p>
              <p className="text-gray-900 text-2xl">₱{pendingAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Payments</p>
              <p className="text-gray-900 text-2xl">{paymentsWithDetails.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">Filter by Status:</span>
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="all">All Payments</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {filteredPayments.length === 0 ? (
          <div className="p-12 text-center">
            <DollarSign className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-gray-900 mb-2">No payments found</h3>
            <p className="text-gray-600">
              {filterStatus === 'all'
                ? 'Your payment history will appear here'
                : `No ${filterStatus} payments to display`}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700 text-sm">Date</th>
                  <th className="px-6 py-3 text-left text-gray-700 text-sm">Tutor / Service</th>
                  <th className="px-6 py-3 text-left text-gray-700 text-sm">Method</th>
                  <th className="px-6 py-3 text-left text-gray-700 text-sm">Amount</th>
                  <th className="px-6 py-3 text-left text-gray-700 text-sm">Status</th>
                  <th className="px-6 py-3 text-left text-gray-700 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPayments.map(({ payment, session, tutor, service }) => {
                  const date = new Date(payment.createdAt);
                  
                  return (
                    <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-gray-700">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">{date.toLocaleDateString()}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={tutor?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${tutor?.name}`}
                            alt={tutor?.name}
                            className="w-8 h-8 rounded-full"
                          />
                          <div>
                            <p className="text-gray-900 text-sm">{tutor?.name}</p>
                            <p className="text-gray-600 text-xs">{service?.serviceName}</p>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-gray-700">
                          {getPaymentMethodIcon(payment.paymentMethod)}
                          <span className="text-sm capitalize">{payment.paymentMethod.replace('_', ' ')}</span>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <p className="text-gray-900">₱{payment.amount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
                        {payment.transactionId && (
                          <p className="text-xs text-gray-500 mt-1">ID: {payment.transactionId.slice(0, 12)}...</p>
                        )}
                      </td>
                      
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs ${getStatusColor(payment.paymentStatus)}`}>
                          {payment.paymentStatus.charAt(0).toUpperCase() + payment.paymentStatus.slice(1)}
                        </span>
                      </td>
                      
                      <td className="px-6 py-4">
                        <button
                          className="flex items-center gap-2 px-3 py-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors text-sm"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}