import { useState, useEffect } from 'react';
import { User, Service } from '../App';
import { X, Plus, Trash2, Calendar as CalendarIcon } from 'lucide-react';
import { categories } from '../lib/mockData';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner@2.0.3';
import { Calendar } from './Calendar';
import { useApi } from '../lib/useApi';

interface CreateServiceModalProps {
  user: User;
  service: Service | null;
  onClose: () => void;
  onSave: (service: Service) => void;
}

// Common tags for services
const commonTags = [
  'Beginner',
  'Intermediate',
  'Advanced',
  'Expert',
  'Online',
  'In-Person',
  'Flexible Schedule',
  'Weekend Available',
  'English',
  'Filipino',
  'Exam Prep',
  'Homework Help',
  'Project Assistance',
  'Group Sessions',
  'One-on-One'
];

interface AvailabilitySlot {
  date: string;
  time: string;
}

export function CreateServiceModal({ user, service, onClose, onSave }: CreateServiceModalProps) {
  const { addService, updateService } = useApp();
  const { fetchData, isLoading } = useApi();
  const [formData, setFormData] = useState({
    serviceName: service?.serviceName || '',
    subject: service?.subject || categories[0],
    description: service?.description || '',
    rate: service?.rate || 1500,
    availability: service?.availability || '',
    duration: service?.duration || 60,
    tags: service?.tags || [],
    status: service?.status || 'active' as 'active' | 'inactive' | 'draft',
    whatYoullLearn: service?.whatYoullLearn || [],
    requirements: service?.requirements || [],
  });

  const [newLearn, setNewLearn] = useState('');
  const [newRequirement, setNewRequirement] = useState('');
  const [showAvailabilityPicker, setShowAvailabilityPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const [availabilitySlots, setAvailabilitySlots] = useState<AvailabilitySlot[]>([]);

  // Parse existing availability when editing a service
  useEffect(() => {
    if (service?.availability) {
      const parsed = parseAvailabilityString(service.availability);
      if (parsed.length > 0) {
        setAvailabilitySlots(parsed);
      } else {
        // If parsing failed (old format like "Mon-Fri 2pm-6pm"), keep it as text
        // User can clear it and add new slots, or keep it as is
        setFormData(prev => ({ ...prev, availability: service.availability }));
      }
    }
  }, [service]);

  // Function to parse availability string back to slots
  const parseAvailabilityString = (availabilityStr: string): AvailabilitySlot[] => {
    const slots: AvailabilitySlot[] = [];
    
    // Check if it's in our structured format with actual dates
    // Format: "Mon, Dec 20 10:00" or "Wed Dec 22 15:00"
    // This regex looks for: Day Month DD HH:MM pattern
    const datePattern = /([A-Z][a-z]{2}),?\s+([A-Z][a-z]{2})\s+(\d{1,2})\s+(\d{2}:\d{2})/g;
    let match;
    
    while ((match = datePattern.exec(availabilityStr)) !== null) {
      const [, , monthStr, dayStr, time] = match;
      
      // Convert month name to number
      const monthMap: { [key: string]: number } = {
        'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5,
        'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
      };
      
      const month = monthMap[monthStr];
      if (month === undefined) continue;
      
      const day = parseInt(dayStr);
      const currentYear = new Date().getFullYear();
      
      // Create date in YYYY-MM-DD format
      const dateObj = new Date(currentYear, month, day);
      const year = dateObj.getFullYear();
      const monthNum = String(dateObj.getMonth() + 1).padStart(2, '0');
      const dayNum = String(dateObj.getDate()).padStart(2, '0');
      const dateStr = `${year}-${monthNum}-${dayNum}`;
      
      slots.push({
        date: dateStr,
        time: time
      });
    }
    
    return slots;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.serviceName.trim()) {
      toast.error('Please enter a service name');
      return;
    }
    if (!formData.description.trim()) {
      toast.error('Please enter a description');
      return;
    }

    // Convert availability slots to readable string for display
    const availabilityText = availabilitySlots.length > 0
      ? availabilitySlots.map(slot => {
          const dateObj = new Date(slot.date);
          const dateStr = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
          return `${dateStr} ${slot.time}`;
        }).join(', ')
      : formData.availability;

    if (!availabilityText && availabilitySlots.length === 0) {
      toast.error('Please add at least one availability slot');
      return;
    }

    // Prepare data for API (convert to snake_case and backend format)
    const apiData: any = {
      service_name: formData.serviceName,
      subject: formData.subject || null,
      description: formData.description || null,
      availability: 'available', // Backend expects: 'available', 'unavailable', or 'busy'
      status: formData.status || 'active',
      rate: formData.rate,
      duration: formData.duration || 60,
    };

    // Add optional fields only if they have values
    if (formData.tags && formData.tags.length > 0) {
      apiData.tags = formData.tags;
    }
    if (formData.whatYoullLearn && formData.whatYoullLearn.length > 0) {
      apiData.what_youll_learn = formData.whatYoullLearn;
    }
    if (formData.requirements && formData.requirements.length > 0) {
      apiData.requirements = formData.requirements;
    }

    try {
      let response: any;
      if (service) {
        // Update existing service
        response = await fetchData(`/services/${service.id}`, {
          method: 'PUT',
          body: apiData,
        });
      } else {
        // Create new service
        response = await fetchData('/services', {
          method: 'POST',
          body: apiData,
        });
      }

      if (response && !(response as any)._isError && response.success) {
        // Map backend response to frontend format
        const backendService = response.data;
        const newService: Service = {
          id: String(backendService.service_id || backendService.id),
          tutorId: String(backendService.tutor_id || user.id),
          serviceName: backendService.service_name,
          subject: backendService.subject,
          description: backendService.description,
          rate: parseFloat(backendService.rate),
          availability: availabilityText || formData.availability,
          status: backendService.status,
          tags: backendService.tags || [],
          duration: backendService.duration || 60,
          whatYoullLearn: backendService.what_youll_learn || [],
          requirements: backendService.requirements || [],
          averageRating: backendService.average_rating,
          totalBookings: backendService.total_bookings || 0,
        };

        // Also update local context for immediate UI update
        if (service) {
          updateService(service.id, newService);
        } else {
          addService(newService);
        }

        toast.success(response.message || (service ? 'Service updated successfully' : 'Service created successfully'));
        onSave(newService);
        onClose();
      } else {
        const errorMsg = response?.message || response?.errors || 'Failed to save service';
        toast.error(typeof errorMsg === 'string' ? errorMsg : 'Validation failed. Please check your input.');
      }
    } catch (error: any) {
      toast.error(error?.message || 'Failed to save service. Please try again.');
    }
  };

  const toggleTag = (tag: string) => {
    if (formData.tags.includes(tag)) {
      setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
    } else {
      setFormData({ ...formData, tags: [...formData.tags, tag] });
    }
  };

  const addLearnItem = () => {
    if (newLearn.trim()) {
      setFormData({ ...formData, whatYoullLearn: [...formData.whatYoullLearn, newLearn.trim()] });
      setNewLearn('');
    }
  };

  const removeLearnItem = (index: number) => {
    setFormData({ ...formData, whatYoullLearn: formData.whatYoullLearn.filter((_, i) => i !== index) });
  };

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setFormData({ ...formData, requirements: [...formData.requirements, newRequirement.trim()] });
      setNewRequirement('');
    }
  };

  const removeRequirement = (index: number) => {
    setFormData({ ...formData, requirements: formData.requirements.filter((_, i) => i !== index) });
  };

  const toggleTime = (time: string) => {
    if (selectedTimes.includes(time)) {
      setSelectedTimes(selectedTimes.filter(t => t !== time));
    } else {
      setSelectedTimes([...selectedTimes, time]);
    }
  };

  const handleAddAvailability = () => {
    if (!selectedDate) {
      toast.error('Please select a date first');
      return;
    }
    if (selectedTimes.length === 0) {
      toast.error('Please select at least one time slot');
      return;
    }

    // Add all selected times for the selected date
    const newSlots = selectedTimes.map(time => ({
      date: selectedDate,
      time: time
    }));

    setAvailabilitySlots([...availabilitySlots, ...newSlots]);
    
    // Reset selection but keep the picker open for adding more dates
    setSelectedDate('');
    setSelectedTimes([]);
    
    toast.success(`Added ${newSlots.length} availability slot(s)`);
  };

  const removeAvailabilitySlot = (index: number) => {
    setAvailabilitySlots(availabilitySlots.filter((_, i) => i !== index));
    toast.success('Availability slot removed');
  };

  // Time slots
  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
    '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-6 border-b border-gray-200 rounded-t-2xl">
          <div>
            <h2 className="text-gray-900">{service ? 'Edit Service' : 'Create New Service'}</h2>
            <p className="text-gray-600 text-sm">Fill in the details about your tutoring service</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-gray-900">Basic Information</h3>

            <div>
              <label className="block text-gray-700 mb-2">Service Name *</label>
              <input
                type="text"
                value={formData.serviceName}
                onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="e.g., Python Programming for Beginners"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Subject/Category *</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                rows={3}
                placeholder="Describe what students will learn in this service..."
                required
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-gray-700 mb-2">Tags</label>
              <div className="grid grid-cols-3 gap-2">
                {commonTags.map(tag => (
                  <label
                    key={tag}
                    className={`flex items-center gap-2 px-3 py-2 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.tags.includes(tag)
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={formData.tags.includes(tag)}
                      onChange={() => toggleTag(tag)}
                      className="w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                    />
                    <span className="text-sm">{tag}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing & Availability */}
          <div className="space-y-4">
            <h3 className="text-gray-900">Pricing & Availability</h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Rate per Hour (₱) *</label>
                <input
                  type="number"
                  value={formData.rate}
                  onChange={(e) => setFormData({ ...formData, rate: parseFloat(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  min="100"
                  step="50"
                  placeholder="1500"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Duration (minutes) *</label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                >
                  <option value={30}>30 minutes</option>
                  <option value={60}>60 minutes</option>
                  <option value={90}>90 minutes</option>
                  <option value={120}>120 minutes</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Availability Slots *
                {availabilitySlots.length > 0 && (
                  <span className="text-emerald-600 text-sm ml-2">
                    ({availabilitySlots.length} slot{availabilitySlots.length !== 1 ? 's' : ''} added)
                  </span>
                )}
              </label>
              
              {/* Show availability slots if any */}
              {availabilitySlots.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                  {availabilitySlots.map((slot, index) => {
                    const dateObj = new Date(slot.date);
                    const dateStr = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    return (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-white text-emerald-700 rounded-full text-sm border border-emerald-300"
                      >
                        {dateStr} {slot.time}
                        <button
                          type="button"
                          onClick={() => removeAvailabilitySlot(index)}
                          className="hover:text-emerald-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowAvailabilityPicker(!showAvailabilityPicker)}
                className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-emerald-500 hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2 text-gray-600 hover:text-emerald-700"
              >
                <CalendarIcon className="w-5 h-5" />
                {showAvailabilityPicker ? 'Close Availability Picker' : 'Add Availability Slots'}
              </button>

              {showAvailabilityPicker && (
                <div className="mt-4 p-4 border-2 border-emerald-200 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50">
                  <p className="text-sm text-gray-700 mb-4">
                    <strong>Step 1:</strong> Select a date from the calendar below<br/>
                    <strong>Step 2:</strong> Select one or multiple time slots<br/>
                    <strong>Step 3:</strong> Click "Add Selected Slots" to confirm<br/>
                    <strong>Step 4:</strong> Repeat for additional dates
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Calendar */}
                    <div>
                      <label className="block text-gray-700 mb-2">Select Date</label>
                      <Calendar
                        selectedDate={selectedDate}
                        onSelectDate={setSelectedDate}
                      />
                    </div>

                    {/* Time Slots */}
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Select Time Slots
                        {selectedDate && (
                          <span className="text-emerald-600 ml-2">
                            ({new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})
                          </span>
                        )}
                      </label>
                      <div className="grid grid-cols-2 gap-2 max-h-80 overflow-y-auto p-2 bg-white rounded-lg border border-gray-200">
                        {timeSlots.map(time => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => toggleTime(time)}
                            disabled={!selectedDate}
                            className={`px-3 py-2 rounded-lg border-2 transition-colors text-sm ${
                              selectedTimes.includes(time)
                                ? 'border-emerald-500 bg-emerald-500 text-white'
                                : selectedDate
                                ? 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50'
                                : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                      
                      {!selectedDate && (
                        <p className="mt-2 text-xs text-gray-500">
                          Please select a date first to enable time selection
                        </p>
                      )}
                      
                      {selectedTimes.length > 0 && (
                        <div className="mt-2 text-sm text-emerald-700 bg-emerald-100 px-3 py-2 rounded-lg">
                          ✓ {selectedTimes.length} time slot(s) selected
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddAvailability}
                    disabled={!selectedDate || selectedTimes.length === 0}
                    className="mt-4 w-full px-4 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Add Selected Slots to Service
                  </button>
                </div>
              )}
              
              <p className="text-gray-500 text-xs mt-2">
                Add specific dates and times when you're available. You can select multiple dates and times.
              </p>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Status *</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' | 'draft' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* What You'll Learn */}
          <div className="space-y-4">
            <h3 className="text-gray-900">What Students Will Learn</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={newLearn}
                onChange={(e) => setNewLearn(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLearnItem())}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="Add a learning outcome"
              />
              <button
                type="button"
                onClick={addLearnItem}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            {formData.whatYoullLearn.length > 0 && (
              <ul className="space-y-2">
                {formData.whatYoullLearn.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-700 bg-gray-50 px-3 py-2 rounded-lg">
                    <span className="flex-1">{item}</span>
                    <button type="button" onClick={() => removeLearnItem(index)} className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Requirements */}
          <div className="space-y-4">
            <h3 className="text-gray-900">Requirements (Optional)</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={newRequirement}
                onChange={(e) => setNewRequirement(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addRequirement())}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="Add a requirement"
              />
              <button
                type="button"
                onClick={addRequirement}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            {formData.requirements.length > 0 && (
              <ul className="space-y-2">
                {formData.requirements.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-700 bg-gray-50 px-3 py-2 rounded-lg">
                    <span className="flex-1">{item}</span>
                    <button type="button" onClick={() => removeRequirement(index)} className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Actions */}
          <div className="sticky bottom-0 bg-white flex justify-end gap-3 pt-4 border-t border-gray-200 pb-2">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors shadow-lg hover:shadow-xl disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Saving...' : (service ? 'Update Service' : 'Create Service')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}