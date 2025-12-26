import { useState } from 'react';
import { User, Service, Session, Payment } from '../App';
import { X, Calendar, Clock, DollarSign, CreditCard, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { getUserById } from '../lib/mockData';
import { toast } from 'sonner@2.0.3';
import { useApp } from '../context/AppContext';
import { Calendar as CalendarPicker } from './Calendar';
import { useApi } from '../lib/useApi';

interface BookingModalProps {
  service: Service;
  student: User;
  onClose: () => void;
  onNavigateToSessions?: () => void;
}

export function BookingModal({ service, student, onClose, onNavigateToSessions }: BookingModalProps) {
  const { addSession, addPayment, addNotification } = useApp();
  const { fetchData, isLoading } = useApi();
  const [step, setStep] = useState(1); // 1: Date/Time, 2: Confirm, 3: Payment, 4: Success
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [duration, setDuration] = useState(service.duration);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'bank_transfer'>('card');
  const [cardNumber, setCardNumber] = useState('');

  const tutor = getUserById(service.tutorId);
  const totalAmount = (service.rate * duration) / 60;

  const handleNext = () => {
    if (step === 1 && (!selectedDate || !selectedTime)) {
      toast.error('Please select a date and time');
      return;
    }
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handlePayment = async () => {
    if (paymentMethod === 'card' && !cardNumber) {
      toast.error('Please enter card details');
      return;
    }

    if (!selectedDate || !selectedTime) {
      toast.error('Please select a date and time');
      return;
    }

    // Calculate end time based on duration
    const [hours, minutes] = selectedTime.split(':').map(Number);
    const startDateTime = new Date(`${selectedDate}T${selectedTime}`);
    const endDateTime = new Date(startDateTime.getTime() + duration * 60000);
    const endTime = `${String(endDateTime.getHours()).padStart(2, '0')}:${String(endDateTime.getMinutes()).padStart(2, '0')}`;

    // Prepare session_date as datetime string
    const sessionDateTime = `${selectedDate} ${selectedTime}:00`;

    // Prepare data for API (convert to snake_case and backend format)
    const apiData: any = {
      tutor_id: parseInt(service.tutorId),
      service_id: parseInt(service.id),
      session_date: sessionDateTime,
      duration: duration,
      start_time: selectedTime,
      end_time: endTime,
      location: null,
      notes: null,
      payment: {
        amount: totalAmount,
        payment_method: paymentMethod,
        payment_status: 'completed',
      },
    };

    try {
      const response: any = await fetchData('/sessions', {
        method: 'POST',
        body: apiData,
      });

      if (response && !(response as any)._isError && response.success) {
        // Map backend response to frontend format
        const backendSession = response.data;
        const newSession: Session = {
          id: String(backendSession.session_id || backendSession.id),
          tutorId: String(backendSession.tutor_id),
          studentId: String(backendSession.student_id),
          serviceId: String(backendSession.service_id),
          dateTime: backendSession.session_date || sessionDateTime,
          duration: backendSession.duration || duration,
          status: backendSession.status || 'pending',
          paymentId: backendSession.payment_id ? String(backendSession.payment_id) : undefined,
        };

        // Create payment object if available
        if (backendSession.payment) {
          const newPayment: Payment = {
            id: String(backendSession.payment.payment_id || backendSession.payment.id),
            sessionId: newSession.id,
            amount: parseFloat(backendSession.payment.amount || totalAmount),
            paymentMethod: backendSession.payment.payment_method || paymentMethod,
            paymentStatus: backendSession.payment.payment_status || 'completed',
            transactionId: backendSession.payment.transaction_id || `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            createdAt: backendSession.payment.created_at || new Date().toISOString(),
          };
          addPayment(newPayment);
        }

        // Add to context for immediate UI update
        addSession(newSession);

        // Create notifications for both student and tutor
        addNotification({
          id: `notif_${Date.now()}_student`,
          userId: student.id,
          type: 'session',
          title: 'Session Booked Successfully',
          message: `Your session with ${tutor?.name} for ${service.serviceName} has been confirmed for ${selectedDate} at ${selectedTime}.`,
          date: new Date().toISOString(),
          read: false,
        });

        addNotification({
          id: `notif_${Date.now()}_tutor`,
          userId: service.tutorId,
          type: 'session',
          title: 'New Session Booking',
          message: `${student.name} has booked a session for ${service.serviceName} on ${selectedDate} at ${selectedTime}.`,
          date: new Date().toISOString(),
          read: false,
        });

        setStep(4);
        toast.success('Payment successful! Session booked.');
      } else {
        const errorMsg = response?.message || response?.errors || 'Failed to book session';
        toast.error(typeof errorMsg === 'string' ? errorMsg : 'Validation failed. Please check your input.');
      }
    } catch (error: any) {
      toast.error(error?.message || 'Failed to book session. Please try again.');
    }
  };

  // Generate time slots
  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-gray-900">Book Session</h2>
            <p className="text-gray-600 text-sm">Step {step} of 4</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 pt-4">
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full ${
                  s <= step ? 'bg-emerald-500' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Select Date & Time */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-gray-900 mb-4">Select Date & Time</h3>
                
                {/* Date Selection */}
                <div className="mb-6">
                  <label className="block text-gray-700 mb-2">Choose a date</label>
                  <CalendarPicker
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                  />
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-gray-700 mb-2">Choose a time</label>
                  <div className="grid grid-cols-5 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 rounded-lg border-2 transition-colors ${
                          selectedTime === time
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-gray-700 mb-2">Duration</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value={30}>30 minutes</option>
                    <option value={60}>60 minutes</option>
                    <option value={90}>90 minutes</option>
                    <option value={120}>120 minutes</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Confirm Details */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-gray-900 mb-4">Confirm Details</h3>
              
              <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <img
                    src={tutor?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${tutor?.name}`}
                    alt={tutor?.name}
                    className="w-16 h-16 rounded-full"
                  />
                  <div className="flex-1">
                    <h4 className="text-gray-900">{service.serviceName}</h4>
                    <p className="text-gray-600">with {tutor?.name}</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock className="w-4 h-4" />
                    <span>{selectedTime} ({duration} minutes)</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <DollarSign className="w-4 h-4" />
                    <span>₱{service.rate.toLocaleString()}/hr × {duration} min = ₱{totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <p className="text-emerald-800">
                  <strong>Total Amount:</strong> ₱{totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-gray-900 mb-4">Payment Information</h3>

              {/* Payment Method */}
              <div>
                <label className="block text-gray-700 mb-2">Payment Method</label>
                <div className="space-y-2">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full p-4 rounded-lg border-2 flex items-center gap-3 transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    <span>Credit/Debit Card</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('paypal')}
                    className={`w-full p-4 rounded-lg border-2 flex items-center gap-3 transition-colors ${
                      paymentMethod === 'paypal'
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <DollarSign className="w-5 h-5" />
                    <span>PayPal</span>
                  </button>
                </div>
              </div>

              {/* Card Details */}
              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Total Amount</span>
                  <span className="text-gray-900 text-xl">₱{totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-gray-900 mb-2">Booking Confirmed!</h3>
              <p className="text-gray-600 mb-6">
                Your tutoring session has been booked successfully. You'll receive a confirmation email shortly.
              </p>
              <div className="bg-gray-50 rounded-lg p-6 text-left max-w-md mx-auto">
                <h4 className="text-gray-900 mb-3">Session Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service:</span>
                    <span className="text-gray-900">{service.serviceName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tutor:</span>
                    <span className="text-gray-900">{tutor?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="text-gray-900">{new Date(selectedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="text-gray-900">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="text-gray-700">Total Paid:</span>
                    <span className="text-gray-900">₱{totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between gap-3 p-6 border-t border-gray-200">
          {step < 4 ? (
            <>
              <button
                onClick={step === 1 ? onClose : handleBack}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {step === 1 ? 'Cancel' : 'Back'}
              </button>
              <button
                onClick={step === 3 ? handlePayment : handleNext}
                disabled={isLoading}
                className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Processing...' : (step === 3 ? 'Pay Now' : 'Next')}
              </button>
            </>
          ) : (
            <button
              onClick={onNavigateToSessions || onClose}
              className="w-full px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg text-lg"
            >
              View My Sessions
            </button>
          )}
        </div>
      </div>
    </div>
  );
}