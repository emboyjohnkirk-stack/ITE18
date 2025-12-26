import { User, Service } from '../App';
import { X, Mail, Award, Star, BookOpen, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import libraryBg from 'figma:asset/9b39fd143f1f98c66c8feb9b56fdc18f441cbc5d.png';

interface TutorProfileModalProps {
  tutor: User;
  onClose: () => void;
  onBookService?: (service: Service) => void;
}

export function TutorProfileModal({ tutor, onClose, onBookService }: TutorProfileModalProps) {
  const { services, sessions, skills, feedback } = useApp();

  // Get tutor's services
  const tutorServices = services.filter(s => s.tutorId === tutor.id && s.status === 'active');

  // Get tutor's skills
  const tutorSkills = skills.filter(s => s.userId === tutor.id);

  // Get tutor's completed sessions count
  const completedSessions = sessions.filter(
    s => s.tutorId === tutor.id && s.status === 'completed'
  ).length;

  // Calculate average rating
  const tutorFeedback = feedback.filter(f => {
    const session = sessions.find(s => s.id === f.sessionId);
    return session && session.tutorId === tutor.id;
  });

  const averageRating = tutorFeedback.length > 0
    ? tutorFeedback.reduce((acc, f) => acc + f.rating, 0) / tutorFeedback.length
    : 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto my-8">
          {/* Header with Background */}
          <div className="relative h-48">
            <img
              src={libraryBg}
              alt="Profile Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/90 via-emerald-500/80 to-teal-500/90"></div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Profile Content */}
          <div className="px-8 pb-8">
            <div className="flex flex-col md:flex-row items-start gap-6 -mt-20 mb-8">
              {/* Avatar */}
              <div className="relative">
                <img
                  src={tutor.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${tutor.name}`}
                  alt={tutor.name}
                  className="w-40 h-40 rounded-2xl border-4 border-white shadow-2xl"
                />
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                  <Star className="w-6 h-6 text-white fill-white" />
                </div>
              </div>

              {/* Tutor Info */}
              <div className="flex-1">
                <h2 className="text-gray-900 mb-2 text-3xl">{tutor.name}</h2>
                <div className="flex flex-wrap gap-4 mb-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Award className="w-5 h-5 text-emerald-600" />
                    <span className="capitalize text-lg">Tutor</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-5 h-5 text-emerald-600" />
                    <span className="text-lg">{tutor.email}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm">
                    Verified Tutor
                  </span>
                  <span className="px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm">
                    Active Member
                  </span>
                </div>
              </div>
            </div>

            {/* About Section */}
            {tutor.bio && (
              <div className="mb-8 bg-gradient-to-r from-gray-50 to-emerald-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-gray-900 mb-3 text-xl flex items-center gap-2">
                  <Award className="w-6 h-6 text-emerald-600" />
                  About
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {tutor.bio}
                </p>
              </div>
            )}

            {/* Stats */}
            <div className="mb-8 grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
                <div className="flex items-center justify-center gap-1 mb-2">
                  <p className="text-gray-900 text-2xl">{averageRating.toFixed(1)}</p>
                  <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                </div>
                <p className="text-gray-600">Average Rating</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
                <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <p className="text-gray-900 text-2xl mb-1">{completedSessions}</p>
                <p className="text-gray-600">Sessions Completed</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
                <BookOpen className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <p className="text-gray-900 text-2xl mb-1">{tutorServices.length}</p>
                <p className="text-gray-600">Active Services</p>
              </div>
            </div>

            {/* Skills */}
            {tutorSkills.length > 0 && (
              <div className="mb-8">
                <h3 className="text-gray-900 mb-4 text-xl flex items-center gap-2">
                  <Award className="w-6 h-6 text-emerald-600" />
                  Skills & Expertise
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {tutorSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-gray-900 font-medium">{skill.skillName}</p>
                        <span className="px-3 py-1 bg-emerald-600 text-white rounded-full text-xs capitalize">
                          {skill.proficiencyLevel}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">{skill.description}</p>
                      <div className="mt-2">
                        <span className="inline-block px-3 py-1 bg-white text-gray-700 rounded-full text-xs">
                          {skill.category}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Available Services */}
            {tutorServices.length > 0 && (
              <div>
                <h3 className="text-gray-900 mb-4 text-xl flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-emerald-600" />
                  Available Services
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {tutorServices.map((service) => (
                    <div
                      key={service.id}
                      className="p-5 bg-white border-2 border-gray-200 rounded-xl hover:border-emerald-300 hover:shadow-lg transition-all"
                    >
                      <div className="mb-3">
                        <h4 className="text-gray-900 mb-2">{service.serviceName}</h4>
                        <p className="text-gray-600 text-sm line-clamp-2">{service.description}</p>
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-emerald-600 text-xl">₱{service.rate}/hr</span>
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs">
                          {service.subject}
                        </span>
                      </div>
                      {onBookService && (
                        <button
                          onClick={() => onBookService(service)}
                          className="w-full px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                        >
                          Book This Service
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            {tutorFeedback.length > 0 && (
              <div className="mt-8">
                <h3 className="text-gray-900 mb-4 text-xl flex items-center gap-2">
                  <Star className="w-6 h-6 text-emerald-600" />
                  Reviews ({tutorFeedback.length})
                </h3>
                <div className="space-y-4">
                  {tutorFeedback.slice(0, 5).map((review) => (
                    <div
                      key={review.id}
                      className="p-4 bg-gray-50 rounded-xl border border-gray-200"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'text-yellow-500 fill-yellow-500'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-gray-500 text-sm ml-2">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
