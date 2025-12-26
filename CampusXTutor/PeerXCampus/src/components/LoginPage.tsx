import { useState, useEffect, useRef } from 'react';
import { User } from '../App';
import { mockUsers, categories } from '../lib/mockData';
import { toast } from 'sonner@2.0.3';
import { useApi } from '../lib/useApi';
import { GraduationCap, Mail, Lock, UserPlus, Search, MapPin, Calendar, CheckCircle, Shield, Clock, Star, Users, TrendingUp, Award, MessageCircle, Phone, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { Calendar as CalendarPicker } from './Calendar';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

type AuthType = 'student' | 'tutor';

interface ApiUser {
  id?: string | number;
  student_id?: number;
  tutor_id?: number;
  name: string;
  email: string;
  role?: AuthType;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<AuthType>('student');
  const [searchSubject, setSearchSubject] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const { fetchData, isLoading, error } = useApi();

  // Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setShowCalendar(false);
      }
    };

    if (showCalendar) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCalendar]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const response = await fetchData('/login', {
      method: 'POST',
      body: { email, password, type: role },
    });
    
    if (response) {
      const normalizedUser = normalizeUser(response.user as ApiUser, response.type as AuthType);
      const dashboardPath = (response.redirect_to as string) || getDashboardPath(normalizedUser.role);

      toast.success(`Welcome back, ${normalizedUser.name}!`);
      localStorage.setItem('token', response.token as string);
      onLogin(normalizedUser);
      window.history.replaceState(null, '', dashboardPath);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    
    const response = await fetchData('/register', {
        method: 'POST',
        body: { name, email, password, password_confirmation: password, type: role },
    });

    if (response) {
        const normalizedUser = normalizeUser(response.user as ApiUser, response.type as AuthType);
        const dashboardPath = (response.redirect_to as string) || getDashboardPath(normalizedUser.role);

        toast.success(`Account created successfully! Welcome, ${normalizedUser.name}!`);
        localStorage.setItem('token', response.token as string);
        onLogin(normalizedUser);
        window.history.replaceState(null, '', dashboardPath);
    }
  };

  const getDashboardPath = (userRole: AuthType) =>
    userRole === 'tutor' ? '/tutor/dashboard' : '/student/dashboard';

  const normalizeUser = (apiUser: ApiUser, userRole: AuthType): User => ({
    id: String(apiUser.id ?? apiUser.student_id ?? apiUser.tutor_id ?? ''),
    name: apiUser.name,
    email: apiUser.email,
    role: userRole,
  });

  const handleGoogleAuth = (mode: 'login' | 'register') => {
    const frontendBase = window.location.origin;
    const params = new URLSearchParams({
      mode,
      type: role,
      redirect_url: frontendBase,
    });

    window.location.href = `http://localhost:8000/auth/google/redirect?${params.toString()}`;
  };

  const handleSearchTutors = () => {
    toast.info('Please login to search for tutors');
    setShowLoginModal(true);
    setIsRegistering(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button onClick={() => scrollToSection('hero')} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <GraduationCap className="w-6 h-6 text-emerald-600" />
              <span className="text-gray-900">CAMPUSTUTOR</span>
            </button>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('hero')} className="text-gray-600 hover:text-gray-900 transition-colors text-sm">HOME</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-600 hover:text-gray-900 transition-colors text-sm">ABOUT</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-gray-600 hover:text-gray-900 transition-colors text-sm">HOW IT WORKS</button>
            </nav>

            {/* Right buttons */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  setShowLoginModal(true);
                  setIsRegistering(false);
                }}
                className="px-4 py-2 text-gray-700 text-sm hover:text-gray-900 transition-colors"
              >
                Login
              </button>
              <button 
                onClick={() => {
                  setShowLoginModal(true);
                  setIsRegistering(true);
                }}
                className="px-5 py-2 bg-emerald-500 text-white rounded text-sm hover:bg-emerald-600 transition-colors"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Background Image */}
      <section id="hero" className="relative h-[700px] bg-gray-100">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1718327453695-4d32b94c90a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBzdHVkeWluZyUyMGxpYnJhcnl8ZW58MXx8fHwxNzY0MjQ5NDI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Campus Library Study Area"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 via-gray-900/70 to-emerald-900/80"></div>
        </div>

        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-4 max-w-6xl mx-auto">
            <h1 className="text-white mb-6 text-6xl drop-shadow-lg">
              Peer-to-Peer Tutoring in Caraga State University
            </h1>
            <p className="text-white text-xl mb-4 drop-shadow-md">
              Connect with verified student and staff tutors for personalized learning
            </p>
            <div className="flex items-center justify-center gap-3 text-white mb-16">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
              <span className="text-lg">Professional help guaranteed • Safe & Verified</span>
              <CheckCircle className="w-6 h-6 text-emerald-400" />
            </div>

            {/* Search Form */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-5xl mx-auto border border-gray-100">
              <h3 className="text-gray-900 mb-6 text-center text-2xl">Find Your Perfect Tutor</h3>
              <div className="grid md:grid-cols-4 gap-5">
                <div className="md:col-span-1">
                  <label className="block text-gray-700 mb-3 text-base">Subject</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                      value={searchSubject}
                      onChange={(e) => setSearchSubject(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg text-gray-700 text-base focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                    >
                      <option value="">All subjects</option>
                      {categories.slice(0, 10).map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="md:col-span-1">
                  <label className="block text-gray-700 mb-3 text-base">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg text-gray-700 text-base focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all">
                      <option>On Campus</option>
                      <option>Library</option>
                      <option>Online</option>
                    </select>
                  </div>
                </div>

                <div className="md:col-span-1">
                  <label className="block text-gray-700 mb-3 text-base">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none z-10" />
                    <input
                      type="text"
                      value={searchDate ? new Date(searchDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
                      onClick={() => setShowCalendar(!showCalendar)}
                      readOnly
                      placeholder="Select date"
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg text-gray-700 text-base focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all cursor-pointer"
                    />
                    {showCalendar && (
                      <div className="absolute top-full left-0 mt-2 z-50" ref={calendarRef}>
                        <CalendarPicker
                          selectedDate={searchDate}
                          onSelectDate={(date) => {
                            setSearchDate(date);
                            setShowCalendar(false);
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-1 flex items-end">
                  <button 
                    onClick={handleSearchTutors}
                    className="w-full bg-emerald-500 text-white py-4 rounded-lg hover:bg-emerald-600 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    SEARCH FOR TUTORS
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-gradient-to-r from-gray-50 to-emerald-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 items-center">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700">4.9/5 Average Rating</p>
            </div>
            <div className="flex flex-col items-center">
              <Users className="w-10 h-10 text-emerald-600 mb-2" />
              <p className="text-gray-700">500+ Active Students</p>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-10 h-10 text-emerald-600 mb-2" />
              <p className="text-gray-700">100+ Verified Tutors</p>
            </div>
            <div className="flex flex-col items-center">
              <CheckCircle className="w-10 h-10 text-emerald-600 mb-2" />
              <p className="text-gray-700">CSU Accredited</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4 text-5xl">How It Works</h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              Getting started with CampusTutor is easy. Follow these simple steps to connect with expert tutors and start improving your grades today.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="text-center group">
              <div className="relative mb-8 overflow-hidden rounded-2xl shadow-xl transform transition-transform group-hover:scale-105">
                <img
                  src="https://images.unsplash.com/photo-1758525861882-39151c7a9804?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc2VhcmNoaW5nJTIwb25saW5lfGVufDF8fHx8MTc2NDIzMDgyOXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Search for tutor"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg text-2xl">
                  1
                </div>
              </div>
              <h3 className="text-gray-900 mb-4 text-2xl">SEARCH & DISCOVER</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Browse through our verified tutors by subject, rating, and availability. Filter by your specific needs and find the perfect match for your learning goals.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center group">
              <div className="relative mb-8 overflow-hidden rounded-2xl shadow-xl transform transition-transform group-hover:scale-105">
                <img
                  src="https://images.unsplash.com/photo-1565688420536-11a4ddfa246f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGJvb2tpbmclMjBhcHBvaW50bWVudHxlbnwxfHx8fDE3NjQyMzA4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Book session"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg text-2xl">
                  2
                </div>
              </div>
              <h3 className="text-gray-900 mb-4 text-2xl">BOOK A SESSION</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Schedule sessions at your convenience with our easy booking system. Choose your preferred time, location, and session duration with instant confirmation.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center group">
              <div className="relative mb-8 overflow-hidden rounded-2xl shadow-xl transform transition-transform group-hover:scale-105">
                <img
                  src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHN0dWRlbnQlMjBsZWFybmluZ3xlbnwxfHx8fDE3NjQxMTc3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Learn and succeed"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg text-2xl">
                  3
                </div>
              </div>
              <h3 className="text-gray-900 mb-4 text-2xl">LEARN & EXCEL</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Get personalized one-on-one help from peer tutors who understand your challenges. Track your progress and achieve your academic goals with confidence.
              </p>
            </div>
          </div>

          <div className="text-center mt-16">
            <p className="text-gray-700 text-xl mb-8 max-w-2xl mx-auto">
              Join hundreds of students who have improved their grades by an average of <span className="text-emerald-600">2 letter grades</span> through our peer tutoring platform
            </p>
            <button 
              onClick={() => {
                setShowLoginModal(true);
                setIsRegistering(true);
              }}
              className="px-12 py-4 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-lg"
            >
              GET STARTED NOW
            </button>
          </div>
        </div>
      </section>

      {/* App Promo Section */}
      <section className="py-24 bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-3xl blur-2xl opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1720659201153-e0c195776963?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMHNtaWxpbmd8ZW58MXx8fHwxNjQxMzkzNzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Student using platform"
                className="relative rounded-3xl shadow-2xl border-4 border-white"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-2xl">500+</p>
                    <p className="text-gray-600 text-sm">Active Users</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Text */}
            <div>
              <div className="inline-block px-6 py-2 bg-emerald-100 text-emerald-700 rounded-full mb-6 text-lg">
                Available Everywhere
              </div>
              <h2 className="text-gray-900 mb-6 text-5xl">
                <span className="text-emerald-500">Learn On The Go!</span><br />
                Access Anywhere, Anytime
              </h2>
              <p className="text-gray-600 text-xl mb-8 leading-relaxed">
                Whether you're on campus, in the library, or studying from home, connect with tutors and schedule sessions through our easy-to-use platform. Seamlessly accessible on all your devices for maximum convenience.
              </p>
              
              {/* Features List */}
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <span className="text-gray-700 text-lg">Desktop & Mobile Friendly</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <span className="text-gray-700 text-lg">Real-Time Session Updates</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <span className="text-gray-700 text-lg">Instant Notifications</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => {
                    setShowLoginModal(true);
                    setIsRegistering(false);
                  }}
                  className="flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg"
                >
                  <GraduationCap className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-xs">Access on</div>
                    <div>Web Platform</div>
                  </div>
                </button>
                <button className="flex items-center gap-3 px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-all transform hover:scale-105">
                  <GraduationCap className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-xs">Coming Soon</div>
                    <div>Mobile App</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div>
              <div className="flex items-center gap-5 mb-8">
                <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center shadow-xl">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h2 className="text-white text-4xl mb-2">Quality Guaranteed</h2>
                  <p className="text-emerald-400 text-lg">Trusted by CSU Students</p>
                </div>
              </div>
              <p className="text-gray-200 text-lg mb-8 leading-relaxed">
                All our tutors are verified students and staff members from Caraga State University. We ensure quality through rigorous verification, peer reviews, ratings, and continuous feedback monitoring to maintain the highest standards of academic excellence.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-4 bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                  <CheckCircle className="w-7 h-7 text-emerald-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-white mb-1 text-lg">University-Verified Tutors</h4>
                    <p className="text-gray-300">All tutors undergo strict verification to ensure they meet our quality standards</p>
                  </div>
                </li>
                <li className="flex items-start gap-4 bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                  <Star className="w-7 h-7 text-emerald-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-white mb-1 text-lg">Peer-Reviewed & Rated</h4>
                    <p className="text-gray-300">Real feedback from students helps maintain high-quality tutoring services</p>
                  </div>
                </li>
                <li className="flex items-start gap-4 bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                  <Shield className="w-7 h-7 text-emerald-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-white mb-1 text-lg">Safe Campus Environment</h4>
                    <p className="text-gray-300">All sessions take place in secure, monitored campus locations</p>
                  </div>
                </li>
              </ul>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-gray-900 transition-all transform hover:scale-105 shadow-lg text-lg"
              >
                Learn More About Us
              </button>
            </div>

            {/* Right: Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 rounded-2xl blur-3xl"></div>
              <img
                src="https://images.unsplash.com/photo-1629360021730-3d258452c425?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXRvciUyMHRlYWNoaW5nJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjQyMzA4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Quality tutoring"
                className="relative rounded-2xl shadow-2xl border-4 border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-white mb-16 text-4xl">What Students Say About Us</h2>
          
          <div className="grid md:grid-cols-2 gap-10">
            {/* Testimonial 1 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:transform hover:scale-105 transition-all">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=sarah"
                  alt="Student"
                  className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                />
                <div>
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-5 h-5 fill-white text-white" />
                    ))}
                  </div>
                  <cite className="text-white not-italic">
                    Sarah Chen
                  </cite>
                  <p className="text-emerald-100 text-sm">Computer Science</p>
                </div>
              </div>
              <blockquote className="text-white text-lg leading-relaxed">
                "CampusTutor helped me improve my grades significantly. The tutors are knowledgeable, patient, and truly understand the curriculum. I went from struggling in Calculus to getting an A!"
              </blockquote>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:transform hover:scale-105 transition-all">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=michael"
                  alt="Student"
                  className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                />
                <div>
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-5 h-5 fill-white text-white" />
                    ))}
                  </div>
                  <cite className="text-white not-italic">
                    Michael Rodriguez
                  </cite>
                  <p className="text-emerald-100 text-sm">Engineering</p>
                </div>
              </div>
              <blockquote className="text-white text-lg leading-relaxed">
                "Finding a tutor has never been easier! The platform is user-friendly and the tutors are amazing. I especially love how I can book sessions that fit my schedule. Highly recommend!"
              </blockquote>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-white text-xl">Join <span className="text-2xl">500+ satisfied students</span> improving their grades</p>
          </div>
        </div>
      </section>

      {/* Trust and Security Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-gray-900 mb-4 text-5xl">
              Why Choose CampusTutor?
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              Your trust, security, and academic success are our top priorities. Here's what makes us the best choice for peer tutoring.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 mb-16">
            {/* Feature 1 */}
            <div className="text-center group hover:transform hover:scale-105 transition-all">
              <div className="w-28 h-28 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <Shield className="w-14 h-14 text-emerald-600" />
              </div>
              <h3 className="text-gray-900 mb-4 text-2xl">Secure Platform</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Your data is protected with university-grade security and encrypted connections
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center group hover:transform hover:scale-105 transition-all">
              <div className="w-28 h-28 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <CheckCircle className="w-14 h-14 text-emerald-600" />
              </div>
              <h3 className="text-gray-900 mb-4 text-2xl">Quality First</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                All tutors are verified, peer-reviewed, and maintain high rating standards
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center group hover:transform hover:scale-105 transition-all">
              <div className="w-28 h-28 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <Award className="w-14 h-14 text-emerald-600" />
              </div>
              <h3 className="text-gray-900 mb-4 text-2xl">Expert Tutors</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Top-rated students and staff members with proven academic track records
              </p>
            </div>

            {/* Feature 4 */}
            <div className="text-center group hover:transform hover:scale-105 transition-all">
              <div className="w-28 h-28 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <Clock className="w-14 h-14 text-emerald-600" />
              </div>
              <h3 className="text-gray-900 mb-4 text-2xl">Quick Booking</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Book sessions in minutes with our intuitive interface and instant confirmation
              </p>
            </div>

            {/* Feature 5 */}
            <div className="text-center group hover:transform hover:scale-105 transition-all">
              <div className="w-28 h-28 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <MessageCircle className="w-14 h-14 text-emerald-600" />
              </div>
              <h3 className="text-gray-900 mb-4 text-2xl">Easy Communication</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Stay connected with tutors through our integrated messaging system
              </p>
            </div>

            {/* Feature 6 */}
            <div className="text-center group hover:transform hover:scale-105 transition-all">
              <div className="w-28 h-28 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <TrendingUp className="w-14 h-14 text-emerald-600" />
              </div>
              <h3 className="text-gray-900 mb-4 text-2xl">Affordable Rates</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Competitive peer-to-peer pricing within the campus community
              </p>
            </div>
          </div>

          <div className="text-center">
            <button 
              onClick={() => scrollToSection('about')}
              className="px-12 py-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg text-lg"
            >
              Discover More
            </button>
          </div>
        </div>
      </section>

      {/* Email Signup CTA */}
      <section className="py-24 bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzAtMS4xMDUuODk1LTIgMi0yaDJjMS4xMDUgMCAyIC44OTUgMiAydjJjMCAxLjEwNS0uODk1IDItMiAyaC0yYy0xLjEwNSAwLTItLjg5NS0yLTJ2LTJ6TTE4IDE0YzAtMS4xMDUuODk1LTIgMi0yaDJjMS4xMDUgMCAyIC44OTUgMiAydjJjMCAxLjEwNS0uODk1IDItMiAyaC0yYy0xLjEwNSAwLTItLjg5NS0yLTJ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="mb-8">
            <div className="inline-block px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white mb-6">
              🎓 Start Your Academic Journey
            </div>
            <h2 className="text-white mb-6 text-5xl drop-shadow-lg">
              You're One Step Away From Better Grades
            </h2>
            <p className="text-white text-xl mb-10 max-w-3xl mx-auto drop-shadow-md">
              Join CampusTutor today and connect with expert peer tutors who will help you achieve your academic goals. Registration is quick, easy, and free!
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 max-w-3xl mx-auto mb-8">
            <input
              type="email"
              placeholder="Enter your university email"
              className="flex-1 px-8 py-5 rounded-xl text-gray-900 text-lg focus:ring-4 focus:ring-white/50 focus:outline-none shadow-xl"
            />
            <button 
              onClick={() => {
                setShowLoginModal(true);
                setIsRegistering(true);
              }}
              className="px-10 py-5 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all transform hover:scale-105 shadow-xl whitespace-nowrap text-lg"
            >
              Get Started Now
            </button>
          </div>

          <div className="flex items-center justify-center gap-8 text-white/90">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Free to Join</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Verified Tutors</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Instant Booking</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Company */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="text-xl">CAMPUSTUTOR</span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Empowering students through peer-to-peer learning at Caraga State University. Join our community of learners today.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-500 transition-all transform hover:scale-110">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-500 transition-all transform hover:scale-110">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-500 transition-all transform hover:scale-110">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-500 transition-all transform hover:scale-110">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white mb-6 text-lg">SERVICES</h4>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => {
                      setShowLoginModal(true);
                      setIsRegistering(false);
                    }}
                    className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block"
                  >
                    Find Tutors
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      setShowLoginModal(true);
                      setIsRegistering(true);
                    }}
                    className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block"
                  >
                    Become a Tutor
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('how-it-works')}
                    className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block"
                  >
                    Subject Areas
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('how-it-works')}
                    className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block"
                  >
                    How It Works
                  </button>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white mb-6 text-lg">COMPANY</h4>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => scrollToSection('about')}
                    className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block"
                  >
                    About Us
                  </button>
                </li>
                <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block">Contact</a></li>
                <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block">FAQ</a></li>
                <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Get Started */}
            <div>
              <h4 className="text-white mb-6 text-lg">GET STARTED</h4>
              <ul className="space-y-3 mb-6">
                <li>
                  <button 
                    onClick={() => {
                      setShowLoginModal(true);
                      setIsRegistering(false);
                    }}
                    className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block"
                  >
                    Student Login
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      setShowLoginModal(true);
                      setIsRegistering(false);
                    }}
                    className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block"
                  >
                    Tutor Login
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      setShowLoginModal(true);
                      setIsRegistering(true);
                    }}
                    className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block"
                  >
                    Register Now
                  </button>
                </li>
                <li><a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors hover:translate-x-1 transform inline-block">Help & Support</a></li>
              </ul>
              
              <div className="pt-6 border-t border-gray-800">
                <p className="text-gray-400 text-sm mb-2">Contact Us</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Mail className="w-4 h-4" />
                    <span>support@campustutor.csu.edu.ph</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Phone className="w-4 h-4" />
                    <span>+63 912 345 6789</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-gray-800 mt-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-gray-400">
                © 2025 CampusTutor - Caraga State University. All rights reserved.
              </p>
              <div className="flex gap-8 text-gray-400">
                <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Terms & Conditions</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Login/Register Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => {
                setShowLoginModal(false);
                setEmail('');
                setPassword('');
                setName('');
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>

            <div className="mb-6">
              <h2 className="text-gray-800 mb-2">
                {isRegistering ? 'Create Account' : 'Welcome Back'}
              </h2>
              <p className="text-gray-600">
                {isRegistering 
                  ? 'Join the peer tutoring community' 
                  : 'Sign in to your account'}
              </p>
            </div>

            <form onSubmit={isRegistering ? handleRegister : handleLogin} className="space-y-4">
              {isRegistering && (
                <div>
                  <label className="block text-gray-700 mb-2">Full Name</label>
                  <div className="relative">
                    <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="your.email@university.edu"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>

              {isRegistering && (
                <div>
                  <label className="block text-gray-700 mb-2">I am a...</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as 'student' | 'tutor')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="student">Student</option>
                    <option value="tutor">Tutor</option>
                  </select>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-emerald-500 text-white py-3 rounded-lg hover:bg-emerald-600 transition-colors"
                disabled={isLoading}
              >
                {isLoading ? 'Processing...' : (isRegistering ? 'Create Account' : 'Sign In')}
              </button>
            </form>

            <div className="mt-4">
              <div className="flex items-center my-4">
                <div className="flex-grow h-px bg-gray-200" />
                <span className="px-3 text-gray-500 text-sm">or continue with</span>
                <div className="flex-grow h-px bg-gray-200" />
              </div>
              <button
                type="button"
                onClick={() => handleGoogleAuth(isRegistering ? 'register' : 'login')}
                className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-3 hover:bg-gray-50 transition-colors"
              >
                <img
                  src="https://www.gstatic.com/oauth-consent/scope-icon-2x.png"
                  alt="Google"
                  className="w-5 h-5"
                />
                <span className="text-gray-700">
                  {isRegistering ? 'Sign up with Google' : 'Sign in with Google'}
                </span>
              </button>
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsRegistering(!isRegistering)}
                className="text-emerald-600 hover:text-emerald-700"
              >
                {isRegistering 
                  ? 'Already have an account? Sign in' 
                  : "Don't have an account? Register"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}