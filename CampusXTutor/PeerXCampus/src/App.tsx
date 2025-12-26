import React, { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { Toaster } from 'sonner';
import { AppProvider } from './context/AppContext';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'tutor' | 'staff' | 'admin';
  avatar?: string;
  bio?: string;
  password?: string;
  phone?: string;
}

export interface Skill {
  id: string;
  userId: string;
  skillName: string;
  category: string;
  description: string;
  proficiencyLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface Service {
  id: string;
  tutorId: string;
  serviceName: string;
  subject: string;
  description: string;
  rate: number; // per hour
  availability: string;
  status: 'active' | 'inactive' | 'draft';
  tags: string[];
  duration: number; // default duration in minutes
  whatYoullLearn?: string[];
  requirements?: string[];
  averageRating?: number;
  totalBookings?: number;
}

export interface Session {
  id: string;
  tutorId: string;
  studentId: string;
  serviceId: string;
  dateTime: string;
  startTime?: string;
  endTime?: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled' | 'pending';
  location?: string;
  notes?: string;
  cancelledBy?: 'student' | 'tutor' | 'system';
  cancellationReason?: string;
  paymentId?: string;
}

export interface Payment {
  id: string;
  sessionId: string;
  amount: number;
  paymentMethod: 'card' | 'paypal' | 'bank_transfer';
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  transactionId?: string;
  refundReason?: string;
  refundedAt?: string;
  createdAt: string;
}

export interface Feedback {
  id: string;
  sessionId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'session' | 'payment' | 'feedback' | 'system';
  title: string;
  message: string;
  date: string;
  read: boolean;
  actionUrl?: string;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleGoogleCallback = () => {
      if (window.location.pathname !== '/auth/google/callback') {
        return false;
      }

      const params = new URLSearchParams(window.location.search);
      const token = params.get('token');
      const type = params.get('type') as User['role'] | null;
      const userId = params.get('user_id');
      const name = params.get('name');
      const email = params.get('email');
      const redirectTo =
        params.get('redirect_to') ||
        (type === 'tutor' || type === 'staff' ? '/tutor/dashboard' : '/student/dashboard');

      if (token && type && name && email) {
        const user: User = {
          id: userId ?? '',
          name,
          email,
          role: type,
        };

        localStorage.setItem('token', token);
        localStorage.setItem('currentUser', JSON.stringify(user));
        setCurrentUser(user);

        // Clean up the URL and go to dashboard
        window.history.replaceState(null, '', redirectTo);
      } else {
        // If something is missing, just send them back to the home page
        window.history.replaceState(null, '', '/');
      }

      return true;
    };

    const handledFromGoogle = handleGoogleCallback();

    // Check if user is already logged in (regular flow)
    if (!handledFromGoogle) {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
    }
    setIsLoading(false);

    // Listen for storage changes to keep user data in sync
    const handleStorageChange = () => {
      const updatedUser = localStorage.getItem('currentUser');
      if (updatedUser) {
        setCurrentUser(JSON.parse(updatedUser));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Also sync user data from AppContext when it changes
  useEffect(() => {
    const syncUserData = () => {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser && currentUser) {
        const parsed = JSON.parse(storedUser);
        if (JSON.stringify(parsed) !== JSON.stringify(currentUser)) {
          setCurrentUser(parsed);
        }
      }
    };

    // Check for updates every second when user is logged in
    const interval = currentUser ? setInterval(syncUserData, 1000) : null;
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    if (window.location.pathname !== '/') {
      window.history.replaceState(null, '', '/');
    }
  };

  useEffect(() => {
    if (currentUser) {
      const dashboardPath =
        currentUser.role === 'tutor' || currentUser.role === 'staff'
          ? '/tutor/dashboard'
          : '/student/dashboard';

      if (window.location.pathname !== dashboardPath) {
        window.history.replaceState(null, '', dashboardPath);
      }
    }
  }, [currentUser]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <AppProvider
        children={
          <>
            <LoginPage onLogin={handleLogin} />
            <Toaster position="top-right" />
          </>
        }
      />
    );
  }

  return (
    <AppProvider
      children={
        <>
          {currentUser.role === 'admin' ? (
            <AdminDashboard user={currentUser} onLogout={handleLogout} />
          ) : currentUser.role === 'staff' || currentUser.role === 'tutor' ? (
            <StudentDashboard user={currentUser} onLogout={handleLogout} isTutor={true} />
          ) : (
            <StudentDashboard user={currentUser} onLogout={handleLogout} isTutor={false} />
          )}
          <Toaster position="top-right" />
        </>
      }
    />
  );
}