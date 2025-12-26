import { User, Service } from '../App';
import { X, Star, Clock, DollarSign, Calendar, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { getUserById } from '../lib/mockData';

interface ServiceDetailsModalProps {
  service: Service;
  onClose: () => void;
}

export function ServiceDetailsModal({ service, onClose }: ServiceDetailsModalProps) {
  const tutor = getUserById(service.tutorId);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-6 border-b border-gray-200 rounded-t-2xl">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-gray-900">{service.serviceName}</h2>
              <span className={`px-3 py-1 text-sm rounded-lg ${
                service.status === 'active'
                  ? 'bg-green-100 text-green-700'
                  : service.status === 'draft'
                  ? 'bg-gray-100 text-gray-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
              </span>
            </div>
            <p className="text-gray-600 text-sm">Service Details & Information</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Tutor Info */}
          {tutor && (
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
              <img
                src={tutor.avatar}
                alt={tutor.name}
                className="w-16 h-16 rounded-full border-2 border-emerald-500"
              />
              <div>
                <h3 className="text-gray-900">{tutor.name}</h3>
                <p className="text-gray-600 text-sm">{service.subject}</p>
              </div>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
              <div className="flex items-center gap-2 text-emerald-700 mb-1">
                <DollarSign className="w-5 h-5" />
                <span className="text-sm">Rate</span>
              </div>
              <p className="text-gray-900">₱{service.rate.toLocaleString()}/hr</p>
            </div>

            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-center gap-2 text-blue-700 mb-1">
                <Clock className="w-5 h-5" />
                <span className="text-sm">Duration</span>
              </div>
              <p className="text-gray-900">{service.duration} min</p>
            </div>

            {service.averageRating && (
              <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                <div className="flex items-center gap-2 text-yellow-700 mb-1">
                  <Star className="w-5 h-5 fill-yellow-400" />
                  <span className="text-sm">Rating</span>
                </div>
                <p className="text-gray-900">{service.averageRating.toFixed(1)}</p>
              </div>
            )}

            {service.totalBookings !== undefined && (
              <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                <div className="flex items-center gap-2 text-purple-700 mb-1">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm">Bookings</span>
                </div>
                <p className="text-gray-900">{service.totalBookings}</p>
              </div>
            )}
          </div>

          {/* Tags */}
          {service.tags && service.tags.length > 0 && (
            <div>
              <h3 className="text-gray-900 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm border border-emerald-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <h3 className="text-gray-900 mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed">{service.description}</p>
          </div>

          {/* What You'll Learn */}
          {service.whatYoullLearn && service.whatYoullLearn.length > 0 && (
            <div>
              <h3 className="text-gray-900 mb-3">What You'll Learn</h3>
              <ul className="space-y-2">
                {service.whatYoullLearn.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Requirements */}
          {service.requirements && service.requirements.length > 0 && (
            <div>
              <h3 className="text-gray-900 mb-3">Requirements</h3>
              <ul className="space-y-2">
                {service.requirements.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Availability */}
          <div>
            <h3 className="text-gray-900 mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-600" />
              Availability
            </h3>
            <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
              <p className="text-gray-700">{service.availability}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-2xl">
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
