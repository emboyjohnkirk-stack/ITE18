import { User, Skill, Service, Session, Payment, Feedback, Notification } from '../App';

// Mock Users - Extended with passwords
export const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    name: 'John Martinez',
    email: 'john.martinez@university.edu',
    password: 'password123',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    bio: 'Computer Science major passionate about programming and mathematics. Love helping others learn to code!',
    phone: '+1 (555) 123-4567',
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah.chen@university.edu',
    password: 'password123',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'English Literature professor with a love for writing and public speaking. Published author and debate champion.',
    phone: '+1 (555) 234-5678',
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    email: 'emily.rodriguez@university.edu',
    password: 'password123',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    bio: 'Mathematics professor with 15 years of experience. Specializing in calculus and statistics.',
    phone: '+1 (555) 345-6789',
  },
  {
    id: '4',
    name: 'Michael Johnson',
    email: 'michael.johnson@university.edu',
    password: 'password123',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    bio: 'Graphic Design instructor skilled in Adobe Creative Suite and digital arts. Award-winning designer.',
    phone: '+1 (555) 456-7890',
  },
  {
    id: '5',
    name: 'Lisa Wang',
    email: 'lisa.wang@university.edu',
    password: 'password123',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    bio: 'Biology professor offering help in chemistry and laboratory techniques. Research scientist.',
    phone: '+1 (555) 567-8901',
  },
  {
    id: '6',
    name: 'David Thompson',
    email: 'david.thompson@university.edu',
    password: 'password123',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    bio: 'Physics major with expertise in mechanics and electromagnetism. Looking for math and science help.',
    phone: '+1 (555) 678-9012',
  },
  {
    id: '7',
    name: 'Prof. James Wilson',
    email: 'james.wilson@university.edu',
    password: 'password123',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    bio: 'Computer Science professor specializing in algorithms and data structures.',
    phone: '+1 (555) 789-0123',
  },
  {
    id: '8',
    name: 'Anna Lee',
    email: 'anna.lee@university.edu',
    password: 'password123',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anna',
    bio: 'Business major looking for help with analytics and programming. Dean\'s list student.',
    phone: '+1 (555) 890-1234',
  },
  {
    id: '9',
    name: 'Carlos Garcia',
    email: 'carlos.garcia@university.edu',
    password: 'password123',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
    bio: 'Spanish language tutor and cultural studies professor. Native Spanish speaker.',
    phone: '+1 (555) 901-2345',
  },
  {
    id: '10',
    name: 'Rachel Kim',
    email: 'rachel.kim@university.edu',
    password: 'password123',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel',
    bio: 'Music major specializing in piano and music theory. Looking for advanced theory tutoring.',
    phone: '+1 (555) 012-3456',
  },
  {
    id: 'admin',
    name: 'Admin User',
    email: 'admin@university.edu',
    password: 'admin123',
    role: 'admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    bio: 'System administrator managing the tutoring platform.',
    phone: '+1 (555) 000-0000',
  },
];

// Mock Services
export const mockServices: Service[] = [
  {
    id: 'srv1',
    tutorId: '1',
    serviceName: 'Python Programming Fundamentals',
    subject: 'Programming',
    description: 'Learn Python from scratch! This course covers variables, data types, loops, functions, and object-oriented programming. Perfect for beginners.',
    rate: 1400, // ₱1,400/hr
    availability: 'Mon-Fri 2pm-6pm',
    status: 'active',
    tags: ['Python', 'Programming', 'Beginner'],
    duration: 60,
    whatYoullLearn: [
      'Python syntax and basic programming concepts',
      'Data structures (lists, dictionaries, sets)',
      'Functions and modules',
      'Object-oriented programming basics'
    ],
    requirements: ['Laptop with Python installed', 'Basic computer skills'],
    averageRating: 4.9,
    totalBookings: 45,
  },
  {
    id: 'srv2',
    tutorId: '1',
    serviceName: 'Web Development with React',
    subject: 'Programming',
    description: 'Master modern web development with React. Learn components, hooks, state management, and build real projects.',
    rate: 1700, // ₱1,700/hr
    availability: 'Mon, Wed, Fri 3pm-7pm',
    status: 'active',
    tags: ['React', 'JavaScript', 'Web Development'],
    duration: 90,
    whatYoullLearn: [
      'React components and JSX',
      'State and props management',
      'React Hooks (useState, useEffect)',
      'Building responsive web applications'
    ],
    requirements: ['Basic JavaScript knowledge', 'Code editor installed'],
    averageRating: 5.0,
    totalBookings: 32,
  },
  {
    id: 'srv3',
    tutorId: '2',
    serviceName: 'Creative Writing Workshop',
    subject: 'Writing',
    description: 'Unlock your creative potential! Learn storytelling, character development, and effective writing techniques.',
    rate: 1600, // ₱1,600/hr
    availability: 'Tue, Thu 10am-4pm',
    status: 'active',
    tags: ['Writing', 'Creative Writing', 'Literature'],
    duration: 60,
    whatYoullLearn: [
      'Story structure and plot development',
      'Character creation and development',
      'Dialogue writing techniques',
      'Editing and revision strategies'
    ],
    averageRating: 4.8,
    totalBookings: 38,
  },
  {
    id: 'srv4',
    tutorId: '2',
    serviceName: 'Essay Writing & Academic Papers',
    subject: 'Writing',
    description: 'Master academic writing! Learn how to write compelling essays, research papers, and improve your writing style.',
    rate: 1500, // ₱1,500/hr
    availability: 'Mon-Fri 9am-5pm',
    status: 'active',
    tags: ['Academic Writing', 'Essays', 'Research'],
    duration: 60,
    whatYoullLearn: [
      'Essay structure and thesis development',
      'Research and citation methods',
      'Critical analysis and argumentation',
      'Grammar and style improvement'
    ],
    requirements: ['Writing samples (optional)'],
    averageRating: 4.9,
    totalBookings: 56,
  },
  {
    id: 'srv5',
    tutorId: '3',
    serviceName: 'Calculus Mastery',
    subject: 'Mathematics',
    description: 'Conquer calculus! From limits to integrals, get personalized help with all calculus topics.',
    rate: 2000, // ₱2,000/hr
    availability: 'Mon-Thu 1pm-6pm',
    status: 'active',
    tags: ['Calculus', 'Mathematics', 'Advanced'],
    duration: 90,
    whatYoullLearn: [
      'Limits and continuity',
      'Derivatives and applications',
      'Integrals and techniques',
      'Multivariable calculus basics'
    ],
    requirements: ['Algebra proficiency', 'Scientific calculator'],
    averageRating: 5.0,
    totalBookings: 67,
  },
  {
    id: 'srv6',
    tutorId: '3',
    serviceName: 'Statistics & Data Analysis',
    subject: 'Mathematics',
    description: 'Learn statistics from a PhD mathematician. Probability, hypothesis testing, and real-world applications.',
    rate: 1800, // ₱1,800/hr
    availability: 'Tue, Thu, Sat 10am-5pm',
    status: 'active',
    tags: ['Statistics', 'Data Analysis', 'Mathematics'],
    duration: 60,
    whatYoullLearn: [
      'Probability theory and distributions',
      'Hypothesis testing',
      'Statistical inference',
      'Data interpretation and visualization'
    ],
    averageRating: 4.9,
    totalBookings: 43,
  },
  {
    id: 'srv7',
    tutorId: '4',
    serviceName: 'Adobe Photoshop Masterclass',
    subject: 'Design',
    description: 'Become a Photoshop pro! Learn photo editing, graphic design, and digital art creation.',
    rate: 1700, // ₱1,700/hr
    availability: 'Mon, Wed, Fri 11am-6pm',
    status: 'active',
    tags: ['Photoshop', 'Design', 'Digital Art'],
    duration: 120,
    whatYoullLearn: [
      'Photoshop interface and tools',
      'Photo editing and retouching',
      'Layer management and effects',
      'Creating digital artwork'
    ],
    requirements: ['Adobe Photoshop installed'],
    averageRating: 4.7,
    totalBookings: 29,
  },
  {
    id: 'srv8',
    tutorId: '4',
    serviceName: 'UI/UX Design Fundamentals',
    subject: 'Design',
    description: 'Learn user-centered design! Create beautiful, functional interfaces with Figma.',
    rate: 2000, // ₱2,000/hr
    availability: 'Tue, Thu 2pm-7pm',
    status: 'active',
    tags: ['UI/UX', 'Design', 'Figma'],
    duration: 90,
    whatYoullLearn: [
      'Design principles and color theory',
      'User research and personas',
      'Wireframing and prototyping',
      'Usability testing'
    ],
    requirements: ['Figma account (free)'],
    averageRating: 4.8,
    totalBookings: 34,
  },
  {
    id: 'srv9',
    tutorId: '5',
    serviceName: 'Organic Chemistry Made Easy',
    subject: 'Science',
    description: 'Demystify organic chemistry! Learn reactions, mechanisms, and nomenclature with a PhD researcher.',
    rate: 1900, // ₱1,900/hr
    availability: 'Mon, Wed, Fri 9am-3pm',
    status: 'active',
    tags: ['Chemistry', 'Science', 'Organic Chemistry'],
    duration: 90,
    whatYoullLearn: [
      'Nomenclature and structure',
      'Reaction mechanisms',
      'Functional groups and properties',
      'Synthesis strategies'
    ],
    requirements: ['Basic chemistry knowledge', 'Molecular model kit (optional)'],
    averageRating: 4.6,
    totalBookings: 27,
  },
  {
    id: 'srv10',
    tutorId: '7',
    serviceName: 'Data Structures & Algorithms',
    subject: 'Programming',
    description: 'Master DSA for technical interviews! Learn arrays, trees, graphs, sorting, and algorithm analysis.',
    rate: 2300, // ₱2,300/hr
    availability: 'Tue, Thu 3pm-8pm',
    status: 'active',
    tags: ['Algorithms', 'Data Structures', 'Programming'],
    duration: 90,
    whatYoullLearn: [
      'Arrays, linked lists, stacks, queues',
      'Trees and graphs',
      'Sorting and searching algorithms',
      'Time and space complexity analysis'
    ],
    requirements: ['Programming knowledge (any language)', 'LeetCode account'],
    averageRating: 5.0,
    totalBookings: 51,
  },
  {
    id: 'srv11',
    tutorId: '9',
    serviceName: 'Conversational Spanish',
    subject: 'Languages',
    description: 'Learn Spanish from a native speaker! Focus on conversation, pronunciation, and cultural understanding.',
    rate: 1400, // ₱1,400/hr
    availability: 'Mon-Fri 10am-6pm',
    status: 'active',
    tags: ['Spanish', 'Languages', 'Conversation'],
    duration: 60,
    whatYoullLearn: [
      'Everyday conversational Spanish',
      'Pronunciation and accent',
      'Common phrases and idioms',
      'Cultural context and etiquette'
    ],
    averageRating: 4.9,
    totalBookings: 41,
  },
];

// Mock Sessions with payments
export const mockSessions: Session[] = [
  {
    id: 'ses1',
    tutorId: '1',
    studentId: '6',
    serviceId: 'srv1',
    dateTime: '2025-11-30T14:00:00',
    startTime: '14:00',
    endTime: '15:00',
    duration: 60,
    status: 'scheduled',
    location: 'Library Room 301',
    notes: 'First session - Python basics. Please bring laptop.',
    paymentId: 'pay1',
  },
  {
    id: 'ses2',
    tutorId: '2',
    studentId: '6',
    serviceId: 'srv4',
    dateTime: '2025-12-01T10:00:00',
    startTime: '10:00',
    endTime: '11:00',
    duration: 60,
    status: 'scheduled',
    location: 'Writing Center',
    notes: 'Essay review for English 101 - bring draft.',
    paymentId: 'pay2',
  },
  {
    id: 'ses3',
    tutorId: '3',
    studentId: '8',
    serviceId: 'srv5',
    dateTime: '2025-11-28T13:00:00',
    startTime: '13:00',
    endTime: '14:30',
    duration: 90,
    status: 'completed',
    location: 'Math Building 205',
    notes: 'Derivatives and applications.',
    paymentId: 'pay3',
  },
  {
    id: 'ses4',
    tutorId: '1',
    studentId: '8',
    serviceId: 'srv2',
    dateTime: '2025-11-27T15:00:00',
    startTime: '15:00',
    endTime: '16:30',
    duration: 90,
    status: 'completed',
    location: 'Computer Lab 3',
    notes: 'React hooks introduction.',
    paymentId: 'pay4',
  },
  {
    id: 'ses5',
    tutorId: '7',
    studentId: '6',
    serviceId: 'srv10',
    dateTime: '2025-11-29T16:00:00',
    startTime: '16:00',
    endTime: '17:30',
    duration: 90,
    status: 'completed',
    location: 'Online (Zoom)',
    notes: 'Graph algorithms practice.',
    paymentId: 'pay5',
  },
  {
    id: 'ses6',
    tutorId: '4',
    studentId: '10',
    serviceId: 'srv7',
    dateTime: '2025-12-02T11:00:00',
    startTime: '11:00',
    endTime: '13:00',
    duration: 120,
    status: 'scheduled',
    location: 'Design Studio',
    notes: 'Photoshop layers and effects.',
    paymentId: 'pay6',
  },
  {
    id: 'ses7',
    tutorId: '9',
    studentId: '8',
    serviceId: 'srv11',
    dateTime: '2025-12-03T14:00:00',
    startTime: '14:00',
    endTime: '15:00',
    duration: 60,
    status: 'scheduled',
    location: 'Language Center',
    notes: 'Conversational practice - intermediate level.',
    paymentId: 'pay7',
  },
  {
    id: 'ses8',
    tutorId: '5',
    studentId: '6',
    serviceId: 'srv9',
    dateTime: '2025-11-26T09:00:00',
    startTime: '09:00',
    endTime: '10:30',
    duration: 90,
    status: 'completed',
    location: 'Chemistry Lab',
    notes: 'Reaction mechanisms review.',
    paymentId: 'pay8',
  },
  {
    id: 'ses9',
    tutorId: '3',
    studentId: '10',
    serviceId: 'srv6',
    dateTime: '2025-11-25T10:00:00',
    startTime: '10:00',
    endTime: '11:00',
    duration: 60,
    status: 'completed',
    location: 'Math Building 101',
    notes: 'Probability distributions.',
    paymentId: 'pay9',
  },
  {
    id: 'ses10',
    tutorId: '2',
    studentId: '10',
    serviceId: 'srv3',
    dateTime: '2025-12-04T13:00:00',
    startTime: '13:00',
    endTime: '14:00',
    duration: 60,
    status: 'scheduled',
    location: 'Library Quiet Room',
    notes: 'Creative writing workshop - short story.',
    paymentId: 'pay10',
  },
];

// Mock Payments
export const mockPayments: Payment[] = [
  {
    id: 'pay1',
    sessionId: 'ses1',
    amount: 25,
    paymentMethod: 'card',
    paymentStatus: 'completed',
    transactionId: 'txn_1A2B3C4D',
    createdAt: '2025-11-27T10:30:00',
  },
  {
    id: 'pay2',
    sessionId: 'ses2',
    amount: 26,
    paymentMethod: 'paypal',
    paymentStatus: 'completed',
    transactionId: 'txn_2B3C4D5E',
    createdAt: '2025-11-27T11:15:00',
  },
  {
    id: 'pay3',
    sessionId: 'ses3',
    amount: 52.5,
    paymentMethod: 'card',
    paymentStatus: 'completed',
    transactionId: 'txn_3C4D5E6F',
    createdAt: '2025-11-26T09:00:00',
  },
  {
    id: 'pay4',
    sessionId: 'ses4',
    amount: 45,
    paymentMethod: 'card',
    paymentStatus: 'completed',
    transactionId: 'txn_4D5E6F7G',
    createdAt: '2025-11-25T14:00:00',
  },
  {
    id: 'pay5',
    sessionId: 'ses5',
    amount: 60,
    paymentMethod: 'bank_transfer',
    paymentStatus: 'completed',
    transactionId: 'txn_5E6F7G8H',
    createdAt: '2025-11-27T15:00:00',
  },
  {
    id: 'pay6',
    sessionId: 'ses6',
    amount: 60,
    paymentMethod: 'card',
    paymentStatus: 'completed',
    transactionId: 'txn_6F7G8H9I',
    createdAt: '2025-11-28T10:00:00',
  },
  {
    id: 'pay7',
    sessionId: 'ses7',
    amount: 24,
    paymentMethod: 'paypal',
    paymentStatus: 'completed',
    transactionId: 'txn_7G8H9I0J',
    createdAt: '2025-11-28T12:00:00',
  },
  {
    id: 'pay8',
    sessionId: 'ses8',
    amount: 49.5,
    paymentMethod: 'card',
    paymentStatus: 'completed',
    transactionId: 'txn_8H9I0J1K',
    createdAt: '2025-11-24T08:00:00',
  },
  {
    id: 'pay9',
    sessionId: 'ses9',
    amount: 32,
    paymentMethod: 'card',
    paymentStatus: 'completed',
    transactionId: 'txn_9I0J1K2L',
    createdAt: '2025-11-23T09:00:00',
  },
  {
    id: 'pay10',
    sessionId: 'ses10',
    amount: 28,
    paymentMethod: 'paypal',
    paymentStatus: 'completed',
    transactionId: 'txn_0J1K2L3M',
    createdAt: '2025-11-29T11:00:00',
  },
];

// Mock Feedback
export const mockFeedback: Feedback[] = [
  {
    id: 'fb1',
    sessionId: 'ses3',
    rating: 5,
    comment: 'Dr. Rodriguez is an amazing teacher! Her explanations of derivatives were crystal clear. I finally understand calculus!',
    createdAt: '2025-11-28T15:00:00',
  },
  {
    id: 'fb2',
    sessionId: 'ses4',
    rating: 5,
    comment: 'John made React so easy to understand. Great examples and very patient. Highly recommend!',
    createdAt: '2025-11-27T17:00:00',
  },
  {
    id: 'fb3',
    sessionId: 'ses5',
    rating: 5,
    comment: 'Prof. Wilson knows his algorithms! Excellent teaching style and great practice problems.',
    createdAt: '2025-11-29T18:00:00',
  },
  {
    id: 'fb4',
    sessionId: 'ses8',
    rating: 4,
    comment: 'Lisa is very knowledgeable about organic chemistry. Would appreciate more practice problems next time.',
    createdAt: '2025-11-26T11:00:00',
  },
  {
    id: 'fb5',
    sessionId: 'ses9',
    rating: 5,
    comment: 'Dr. Rodriguez makes statistics fun! Great real-world examples and clear explanations.',
    createdAt: '2025-11-25T12:00:00',
  },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'not1',
    userId: '6',
    type: 'session',
    title: 'Session Confirmed',
    message: 'Your session with John Martinez for Python Programming is confirmed for Nov 30 at 2:00 PM',
    date: '2025-11-27T10:35:00',
    read: false,
    actionUrl: '/sessions',
  },
  {
    id: 'not2',
    userId: '6',
    type: 'session',
    title: 'Session Reminder',
    message: 'Your session with Sarah Chen is tomorrow at 10:00 AM. Location: Writing Center',
    date: '2025-11-30T09:00:00',
    read: false,
    actionUrl: '/sessions',
  },
  {
    id: 'not3',
    userId: '8',
    type: 'feedback',
    title: 'New Feedback',
    message: 'John Martinez received your 5-star feedback. Thank you!',
    date: '2025-11-27T17:05:00',
    read: true,
  },
  {
    id: 'not4',
    userId: '8',
    type: 'payment',
    title: 'Payment Successful',
    message: 'Your payment of $24.00 for Spanish session has been processed successfully',
    date: '2025-11-28T12:05:00',
    read: true,
    actionUrl: '/payments',
  },
  {
    id: 'not5',
    userId: '1',
    type: 'session',
    title: 'New Booking',
    message: 'David Thompson booked your Python Programming session for Nov 30 at 2:00 PM',
    date: '2025-11-27T10:30:00',
    read: false,
    actionUrl: '/tutor/sessions',
  },
  {
    id: 'not6',
    userId: '2',
    type: 'feedback',
    title: 'New 5-Star Review!',
    message: 'Rachel Kim left a 5-star review for your Creative Writing session',
    date: '2025-11-25T12:10:00',
    read: false,
    actionUrl: '/tutor/feedback',
  },
];

// Keep old skills for backward compatibility
export const mockSkills: Skill[] = [
  {
    id: 's1',
    userId: '1',
    skillName: 'Python Programming',
    category: 'Programming',
    description: 'Teaching Python from basics to advanced',
    proficiencyLevel: 'expert',
  },
  {
    id: 's2',
    userId: '2',
    skillName: 'Creative Writing',
    category: 'Writing',
    description: 'Essays, creative writing, storytelling',
    proficiencyLevel: 'expert',
  },
];

// Categories
export const categories = [
  'Programming',
  'Mathematics',
  'Writing',
  'Communication',
  'Design',
  'Science',
  'Languages',
  'Music',
  'Business',
  'Arts',
];

// Helper functions
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const getServiceById = (id: string): Service | undefined => {
  return mockServices.find(service => service.id === id);
};

export const getServicesByTutorId = (tutorId: string): Service[] => {
  return mockServices.filter(service => service.tutorId === tutorId);
};

export const getSessionsByStudentId = (studentId: string): Session[] => {
  return mockSessions.filter(session => session.studentId === studentId);
};

export const getSessionsByTutorId = (tutorId: string): Session[] => {
  return mockSessions.filter(session => session.tutorId === tutorId);
};

export const getPaymentBySessionId = (sessionId: string): Payment | undefined => {
  return mockPayments.find(payment => payment.sessionId === sessionId);
};

export const getFeedbackBySessionId = (sessionId: string): Feedback | undefined => {
  return mockFeedback.find(feedback => feedback.sessionId === sessionId);
};

export const getNotificationsByUserId = (userId: string): Notification[] => {
  return mockNotifications.filter(notification => notification.userId === userId);
};

export const getSkillsByUserId = (userId: string): Skill[] => {
  return mockSkills.filter(skill => skill.userId === userId);
};

export const getSkillById = (id: string): Skill | undefined => {
  return mockSkills.find(skill => skill.id === id);
};