import { useState } from 'react';
import { User } from '../App';
import { 
  Home, 
  Search, 
  Calendar, 
  User as UserIcon, 
  Bell, 
  LogOut,
  GraduationCap,
  DollarSign,
  Settings,
  LayoutGrid,
  ChevronDown,
} from 'lucide-react';
import { DashboardHome } from './DashboardHome';
import { FindTutors } from './FindTutors';
import { MySessions } from './MySessions';
import { MyProfile } from './MyProfile';
import { Notifications } from './Notifications';
import { TutorDashboardHome } from './TutorDashboardHome';
import { MyServices } from './MyServices';
import { TutorSessions } from './TutorSessions';
import { Earnings } from './Earnings';
import { PaymentHistory } from './PaymentHistory';
import { getNotificationsByUserId } from '../lib/mockData';
import { SettingsModal } from './SettingsModal';
import { useApp } from '../context/AppContext';

interface StudentDashboardProps {
  user: User;
  onLogout: () => void;
  isTutor?: boolean;
}

export function StudentDashboard({ user, onLogout, isTutor = false }: StudentDashboardProps) {
  const { users } = useApp();
  const [activeTab, setActiveTab] = useState<string>('home');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  
  // Get the latest user data from AppContext
  const currentUser = users.find(u => u.id === user.id) || user;
  
  const userNotifications = getNotificationsByUserId(currentUser.id);
  const unreadCount = userNotifications.filter(n => !n.read).length;

  // Student Navigation
  const studentNavigation = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'find', label: 'Browse Services', icon: Search },
    { id: 'sessions', label: 'My Sessions', icon: Calendar },
    { id: 'payments', label: 'Payment History', icon: DollarSign },
  ];

  // Tutor Navigation
  const tutorNavigation = [
    { id: 'home', label: 'Dashboard', icon: Home },
    { id: 'services', label: 'My Services', icon: LayoutGrid },
    { id: 'sessions', label: 'My Sessions', icon: Calendar },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
  ];

  const navigation = isTutor ? tutorNavigation : studentNavigation;

  const renderContent = () => {
    if (isTutor) {
      // Tutor views
      switch (activeTab) {
        case 'home':
          return <TutorDashboardHome user={user} />;
        case 'services':
          return <MyServices user={user} />;
        case 'sessions':
          return <TutorSessions user={user} />;
        case 'earnings':
          return <Earnings user={user} />;
        case 'profile':
          return <MyProfile user={user} isTutor={true} />;
        case 'notifications':
          return <Notifications user={user} />;
        default:
          return <TutorDashboardHome user={user} />;
      }
    } else {
      // Student views
      switch (activeTab) {
        case 'home':
          return <DashboardHome user={user} onNavigate={setActiveTab} />;
        case 'find':
          return <FindTutors user={user} onNavigate={setActiveTab} />;
        case 'sessions':
          return <MySessions user={user} />;
        case 'payments':
          return <PaymentHistory user={user} />;
        case 'profile':
          return <MyProfile user={user} isTutor={false} />;
        case 'notifications':
          return <Notifications user={user} />;
        default:
          return <DashboardHome user={user} onNavigate={setActiveTab} />;
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Subtle Background Image */}
      <div className="fixed inset-0 z-0 opacity-[0.02]">
        <img
          src="https://images.unsplash.com/photo-1752920299210-0b727800ea50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwbGlicmFyeXxlbnwxfHx8fDE3NjQxNDMyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <button
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="bg-emerald-500 p-2 rounded-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h1 className="text-gray-900">CampusTutor</h1>
                <p className="text-gray-600 text-xs">
                  {isTutor ? 'Tutor Dashboard' : 'Student Dashboard'}
                </p>
              </div>
            </button>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <button
                onClick={() => setActiveTab('notifications')}
                className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <img
                    src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                    alt={user.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="hidden md:block text-left">
                    <p className="text-gray-900 text-sm">{user.name}</p>
                    <p className="text-gray-500 text-xs">{isTutor ? 'Tutor' : 'Student'}</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {/* Dropdown Menu */}
                {showProfileMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowProfileMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
                      <button
                        onClick={() => {
                          setActiveTab('profile');
                          setShowProfileMenu(false);
                        }}
                        className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                      >
                        <UserIcon className="w-4 h-4" />
                        My Profile
                      </button>
                      <button
                        onClick={() => {
                          setActiveTab('notifications');
                          setShowProfileMenu(false);
                        }}
                        className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                      >
                        <Bell className="w-4 h-4" />
                        Notifications
                        {unreadCount > 0 && (
                          <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                            {unreadCount}
                          </span>
                        )}
                      </button>
                      <button
                        onClick={() => {
                          setShowSettingsModal(true);
                          setShowProfileMenu(false);
                        }}
                        className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                      >
                        <Settings className="w-4 h-4" />
                        Settings
                      </button>
                      <div className="border-t border-gray-200 my-2" />
                      <button
                        onClick={onLogout}
                        className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-1 -mb-px">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                    activeTab === item.id
                      ? 'border-emerald-500 text-emerald-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      </div>
      {/* Settings Modal */}
      {showSettingsModal && (
        <SettingsModal
          user={user}
          onClose={() => setShowSettingsModal(false)}
        />
      )}
    </div>
  );
}