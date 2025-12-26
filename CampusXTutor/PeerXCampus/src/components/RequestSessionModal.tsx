import { useState } from 'react';
import { User, Skill } from '../App';
import { getUserById } from '../lib/mockData';
import { X, Calendar, Clock, MapPin, MessageSquare } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface RequestSessionModalProps {
  skill: Skill;
  currentUser: User;
  onClose: () => void;
}

export function RequestSessionModal({ skill, currentUser, onClose }: RequestSessionModalProps) {
  const tutor = getUserById(skill.userId);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    duration: '60',
    location: 'Library',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, this would create a session in the database
    toast.success(`Session request sent to ${tutor?.name}!`, {
      description: 'You will be notified when they respond.',
    });
    
    onClose();
  };

  if (!tutor) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-gray-900 mb-1">Request Tutoring Session</h2>
            <p className="text-gray-600">Schedule a session with {tutor.name}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Tutor & Skill Info */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-100">
            <div className="flex items-start gap-4">
              <img
                src={tutor.avatar}
                alt={tutor.name}
                className="w-16 h-16 rounded-full"
              />
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">{tutor.name}</h3>
                <p className="text-gray-600 mb-2">{skill.skillName}</p>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-white text-indigo-700 rounded text-xs capitalize">
                    {tutor.role}
                  </span>
                  <span className="px-2 py-1 bg-white text-purple-700 rounded text-xs capitalize">
                    {skill.proficiencyLevel}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-indigo-200">
              <p className="text-gray-700">{skill.description}</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Date and Time */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  <Calendar className="inline w-4 h-4 mr-2" />
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  <Clock className="inline w-4 h-4 mr-2" />
                  Preferred Time
                </label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-gray-700 mb-2">
                <Clock className="inline w-4 h-4 mr-2" />
                Duration
              </label>
              <select
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="90">1.5 hours</option>
                <option value="120">2 hours</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="block text-gray-700 mb-2">
                <MapPin className="inline w-4 h-4 mr-2" />
                Preferred Location
              </label>
              <select
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="Library">Library</option>
                <option value="Study Room">Study Room</option>
                <option value="Coffee Shop">Coffee Shop</option>
                <option value="Computer Lab">Computer Lab</option>
                <option value="Online">Online (Video Call)</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-gray-700 mb-2">
                <MessageSquare className="inline w-4 h-4 mr-2" />
                Additional Notes (Optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="What would you like to focus on in this session?"
                rows={4}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Send Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
