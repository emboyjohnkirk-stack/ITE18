import { useEffect, useMemo, useState } from 'react';
import { User, Service } from '../App';
import { Search, Star, Clock, DollarSign, BookOpen, Award, TrendingUp, Filter, Eye } from 'lucide-react';
import { getUserById } from '../lib/mockData';
import { BookingModal } from './BookingModal';
import { TutorProfileModal } from './TutorProfileModal';
import { useApp } from '../context/AppContext';
import { useApi } from '../lib/useApi';

interface FindTutorsProps {
  user: User;
  onNavigate?: (tab: string) => void;
}

export function FindTutors({ user, onNavigate }: FindTutorsProps) {
  const { services: servicesFromContext } = useApp();
  const { fetchData } = useApi<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedTutor, setSelectedTutor] = useState<User | null>(null);
  const [showTutorProfile, setShowTutorProfile] = useState(false);

  // Services fetched from API (preferred over mock/context)
  const [apiServices, setApiServices] = useState<Service[]>([]);
  // Map service.id -> tutor info from API for accurate display
  const [tutorInfoByService, setTutorInfoByService] = useState<Record<string, { name: string; avatar?: string }>>({});

  // Load real services from backend on mount
  useEffect(() => {
    const loadServices = async () => {
      // Prefer the student dashboard services endpoint (includes tutor relation)
      const res: any = await fetchData('/student/dashboard/services');
      if (res && res.success && Array.isArray(res.data)) {
        const mapped: Service[] = res.data.map((s: any) => ({
          id: String(s.service_id ?? s.id),
          tutorId: String(s.tutor_id ?? s.tutor?.tutor_id ?? ''),
          serviceName: s.service_name ?? s.name ?? 'Untitled Service',
          subject: s.subject ?? 'General',
          description: s.description ?? '',
          rate: Number(s.rate ?? 0),
          availability: s.availability ?? 'available',
          status: (s.status ?? 'active') as Service['status'],
          tags: Array.isArray(s.tags) ? s.tags : (s.tags ? (typeof s.tags === 'string' ? [s.tags] : []) : []),
          duration: Number(s.duration ?? 60),
          whatYoullLearn: Array.isArray(s.what_youll_learn) ? s.what_youll_learn : undefined,
          requirements: Array.isArray(s.requirements) ? s.requirements : undefined,
          averageRating: (s.average_rating ?? undefined) as number | undefined,
          totalBookings: (s.total_bookings ?? undefined) as number | undefined,
        }));
        setApiServices(mapped);

        // Build tutor info map from API
        const tutorMap: Record<string, { name: string; avatar?: string }> = {};
        res.data.forEach((s: any) => {
          const key = String(s.service_id ?? s.id);
          const t = s.tutor || {};
          tutorMap[key] = {
            name: t.name ?? t.full_name ?? 'Tutor',
            avatar: t.avatar ?? undefined,
          };
        });
        setTutorInfoByService(tutorMap);
      }
    };
    loadServices();
  }, [fetchData]);

  const availableServices = useMemo(() => {
    return apiServices.length > 0 ? apiServices : servicesFromContext;
  }, [apiServices, servicesFromContext]);

  // Get unique subjects from all services
  const uniqueSubjects = Array.from(new Set(availableServices.map(s => s.subject).filter(Boolean)));

  const filteredServices = availableServices.filter((service) => {
    // Prefer API tutor info; fallback to mock/local user DB if absent
    const apiTutor = tutorInfoByService[service.id];
    const tutor = apiTutor || getUserById(service.tutorId);
    const matchesSearch = 
      service.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      ((apiTutor?.name || tutor?.name || '') as string).toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === 'all' || service.subject === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleBookSession = (service: Service) => {
    setSelectedService(service);
    setShowBookingModal(true);
  };

  const handleViewProfile = (tutor: User) => {
    setSelectedTutor(tutor);
    setShowTutorProfile(true);
  };

  const handleBookFromProfile = (service: Service) => {
    setShowTutorProfile(false);
    setSelectedService(service);
    setShowBookingModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">Browse Tutoring Services</h2>
        <p className="text-gray-600">
          Find the perfect tutor and book a learning session
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by tutor name, service name, subject, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Subjects
            </button>
            {uniqueSubjects.map((subject) => (
              <button
                key={subject}
                onClick={() => setSelectedCategory(subject)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === subject
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div>
        <p className="text-gray-600 mb-4">
          {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''} found
        </p>

        {filteredServices.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-200">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-gray-900 mb-2">No services found</h3>
            <p className="text-gray-600">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => {
              const apiTutor = tutorInfoByService[service.id];
              const tutor = apiTutor || getUserById(service.tutorId);
              if (!tutor && !apiTutor) return null;

              return (
                <div
                  key={service.id}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                >
                  {/* Tutor Info */}
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={(apiTutor?.avatar || (tutor as any)?.avatar) || `https://api.dicebear.com/7.x/avataaars/svg?seed=${(apiTutor?.name || (tutor as any)?.name || 'Tutor')}`}
                      alt={(apiTutor?.name || (tutor as any)?.name || 'Tutor')}
                      className="w-16 h-16 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-gray-900 mb-1">{apiTutor?.name || (tutor as any)?.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs capitalize">
                          {tutor.role === 'staff' ? 'Tutor' : tutor.role}
                        </span>
                        {service.averageRating && (
                          <div className="flex items-center gap-1 text-yellow-500">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="text-gray-700 text-sm">{service.averageRating.toFixed(1)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Service Details */}
                  <div className="space-y-3 mb-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-gray-900">{service.serviceName}</h4>
                        <BookOpen className="w-5 h-5 text-emerald-600" />
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {service.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {service.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        <span>₱{service.rate.toLocaleString()}/hr</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{service.duration} min</span>
                      </div>
                      {service.totalBookings && (
                        <div className="flex items-center gap-1">
                          <Award className="w-4 h-4" />
                          <span>{service.totalBookings}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleBookSession(service)}
                      className="w-full flex items-center justify-center gap-2 bg-emerald-500 text-white py-2.5 rounded-lg hover:bg-emerald-600 transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                      Book Session
                    </button>
                    <button
                      onClick={() => handleViewProfile(tutor)}
                      className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-2.5 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      View Profile
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedService && (
        <BookingModal
          service={selectedService}
          student={user}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedService(null);
          }}
          onNavigateToSessions={() => {
            setShowBookingModal(false);
            setSelectedService(null);
            onNavigate?.('sessions');
          }}
        />
      )}

      {/* Tutor Profile Modal */}
      {showTutorProfile && selectedTutor && (
        <TutorProfileModal
          tutor={selectedTutor}
          onClose={() => {
            setShowTutorProfile(false);
            setSelectedTutor(null);
          }}
          onBookSession={handleBookFromProfile}
        />
      )}
    </div>
  );
}