import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, Service, Session, Payment, Feedback, Notification, Skill } from '../App';
import { 
  mockUsers, 
  mockServices, 
  mockSessions, 
  mockPayments, 
  mockFeedback, 
  mockNotifications,
  mockSkills 
} from '../lib/mockData';

interface AppContextType {
  users: User[];
  services: Service[];
  sessions: Session[];
  payments: Payment[];
  feedback: Feedback[];
  notifications: Notification[];
  skills: Skill[];
  updateUser: (userId: string, updates: Partial<User>) => void;
  addService: (service: Service) => void;
  updateService: (serviceId: string, updates: Partial<Service>) => void;
  deleteService: (serviceId: string) => void;
  addSession: (session: Session) => void;
  updateSession: (sessionId: string, updates: Partial<Session>) => void;
  addPayment: (payment: Payment) => void;
  addFeedback: (feedback: Feedback) => void;
  addNotification: (notification: Notification) => void;
  markNotificationAsRead: (notificationId: string) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (skillId: string, updates: Partial<Skill>) => void;
  deleteSkill: (skillId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children?: ReactNode }) {
  // Load from localStorage or use mock data
  const [users, setUsers] = useState<User[]>(() => {
    const stored = localStorage.getItem('users');
    return stored ? JSON.parse(stored) : mockUsers;
  });

  const [services, setServices] = useState<Service[]>(() => {
    const stored = localStorage.getItem('services');
    return stored ? JSON.parse(stored) : mockServices;
  });

  const [sessions, setSessions] = useState<Session[]>(() => {
    const stored = localStorage.getItem('sessions');
    return stored ? JSON.parse(stored) : mockSessions;
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    const stored = localStorage.getItem('payments');
    return stored ? JSON.parse(stored) : mockPayments;
  });

  const [feedback, setFeedback] = useState<Feedback[]>(() => {
    const stored = localStorage.getItem('feedback');
    return stored ? JSON.parse(stored) : mockFeedback;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const stored = localStorage.getItem('notifications');
    return stored ? JSON.parse(stored) : mockNotifications;
  });

  const [skills, setSkills] = useState<Skill[]>(() => {
    const stored = localStorage.getItem('skills');
    return stored ? JSON.parse(stored) : mockSkills;
  });

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('feedback', JSON.stringify(feedback));
  }, [feedback]);

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('skills', JSON.stringify(skills));
  }, [skills]);

  const updateUser = (userId: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, ...updates } : user
    ));
    
    // Update current user in localStorage if it's the one being updated
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const parsed = JSON.parse(currentUser);
      if (parsed.id === userId) {
        localStorage.setItem('currentUser', JSON.stringify({ ...parsed, ...updates }));
      }
    }
  };

  const addService = (service: Service) => {
    setServices(prev => [...prev, service]);
  };

  const updateService = (serviceId: string, updates: Partial<Service>) => {
    setServices(prev => prev.map(service => 
      service.id === serviceId ? { ...service, ...updates } : service
    ));
  };

  const deleteService = (serviceId: string) => {
    setServices(prev => prev.filter(service => service.id !== serviceId));
  };

  const addSession = (session: Session) => {
    setSessions(prev => [...prev, session]);
  };

  const updateSession = (sessionId: string, updates: Partial<Session>) => {
    setSessions(prev => prev.map(session => 
      session.id === sessionId ? { ...session, ...updates } : session
    ));
  };

  const addPayment = (payment: Payment) => {
    setPayments(prev => [...prev, payment]);
  };

  const addFeedback = (feedback: Feedback) => {
    setFeedback(prev => [...prev, feedback]);
  };

  const addNotification = (notification: Notification) => {
    setNotifications(prev => [...prev, notification]);
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === notificationId ? { ...notif, read: true } : notif
    ));
  };

  const addSkill = (skill: Skill) => {
    setSkills(prev => [...prev, skill]);
  };

  const updateSkill = (skillId: string, updates: Partial<Skill>) => {
    setSkills(prev => prev.map(skill => 
      skill.id === skillId ? { ...skill, ...updates } : skill
    ));
  };

  const deleteSkill = (skillId: string) => {
    setSkills(prev => prev.filter(skill => skill.id !== skillId));
  };

  return (
    <AppContext.Provider
      value={{
        users,
        services,
        sessions,
        payments,
        feedback,
        notifications,
        skills,
        updateUser,
        addService,
        updateService,
        deleteService,
        addSession,
        updateSession,
        addPayment,
        addFeedback,
        addNotification,
        markNotificationAsRead,
        addSkill,
        updateSkill,
        deleteSkill,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
