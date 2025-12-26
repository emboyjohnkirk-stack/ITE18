# Complete Peer-to-Peer Tutoring & Skill Sharing System - Cursor Prompt

## Project Overview
Create a fully functional web-based Peer-to-Peer Tutoring & Skill Sharing System for a campus community. This is a React + TypeScript + Tailwind CSS application with persistent state management, allowing students and staff to connect for tutoring and skill sharing.

## Technical Stack
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS v4.0
- **Icons**: lucide-react package
- **State Management**: React useState with localStorage for persistence
- **Routing**: React state-based navigation (no react-router)
- **Images**: Unsplash API for background images

## Design System

### Color Scheme
- **Primary Color**: Emerald/Green theme
- **Primary Emerald**: `bg-emerald-600`, `bg-emerald-700` (hover), `text-emerald-600`
- **Light Emerald**: `bg-emerald-50`, `bg-emerald-100`
- **Accents**: `border-emerald-200`, `ring-emerald-500`
- **Text**: Standard gray scale for readability
- **Cards**: White backgrounds with subtle shadows

### Currency Format
- **All currency must use Philippine Peso (₱)** throughout the entire system
- Format: `₱{amount}` or `₱{amount}/hour`
- Never use dollar signs ($)

### Typography
- Use default Tailwind typography
- No custom font-size, font-weight, or line-height classes unless specifically needed
- Clean, professional, readable text hierarchy

## Application Structure

### File Organization
```
/App.tsx                          # Main application entry point with navigation
/components/
  /LandingPage.tsx               # Landing page with auth
  /StudentDashboard.tsx          # Student main dashboard
  /TutorDashboard.tsx            # Tutor main dashboard
  /BrowseServices.tsx            # Service browsing and search
  /ServiceDetails.tsx            # Individual service details and booking
  /MySessions.tsx                # Student's booked sessions
  /MyServices.tsx                # Tutor's created services
  /Earnings.tsx                  # Tutor's earnings tracking
  /ProfileSettings.tsx           # User profile management
/styles/globals.css              # Global styles with Tailwind
```

## Core Features & Functionalities

### 1. Landing Page (`/components/LandingPage.tsx`)

#### Design Specifications
- **Background**: Library/study environment image from Unsplash (search: "library books study")
- **Hero Section**: 
  - Large heading with emerald gradient text
  - Subheading explaining the platform
  - Two prominent CTA buttons: "Get Started as Student" and "Join as Tutor"
  - Dark overlay on background image for text readability
  
#### Features Section
Display 6 feature cards in a 3-column grid:
1. **Expert Tutors** (BookOpen icon) - "Connect with knowledgeable peers"
2. **Flexible Scheduling** (Calendar icon) - "Book sessions at your convenience"
3. **Affordable Rates** (DollarSign icon) - "Quality education at student-friendly prices"
4. **Verified Profiles** (Shield icon) - "All tutors are verified members"
5. **Instant Messaging** (MessageSquare icon) - "Communicate directly with tutors"
6. **Track Progress** (TrendingUp icon) - "Monitor your learning journey"

#### Authentication
- **Login Modal**: 
  - Email and password fields
  - "Remember me" checkbox
  - "Login" button (emerald colored)
  - Switch to register option
  
- **Register Modal**:
  - Full name, email, password, confirm password fields
  - Role selection: Student or Tutor
  - "Create Account" button (emerald colored)
  - Switch to login option

- **Mock Authentication**: 
  - Any email/password combination works
  - Store user data in localStorage
  - Redirect to appropriate dashboard based on role

### 2. Student Dashboard (`/components/StudentDashboard.tsx`)

#### Design Specifications
- **Background**: Subtle campus/study background image with high opacity overlay for readability
- **Header**: Welcome message with student name, "Browse Services" and "My Sessions" buttons
- **Stats Cards**: 4 cards showing Upcoming Sessions, Completed Sessions, Favorite Tutors, Hours Learned

#### Quick Actions Section
Display 4 action cards in a 2x2 grid:
1. **Browse Services** (Search icon) - Navigate to browse page
2. **My Sessions** (Calendar icon) - Navigate to sessions page
3. **Messages** (MessageSquare icon) - Placeholder for messaging
4. **Profile Settings** (Settings icon) - Navigate to profile settings

#### Upcoming Sessions Preview
- Show next 3 upcoming sessions from student's booked sessions
- Display: Service name, tutor name with avatar, date/time, status badge
- "View All Sessions" link to navigate to My Sessions page

#### Recommended Services
- Show 3 recommended services based on mock data
- Display: Service card with image, title, tutor name, rating, price per hour
- "Book Now" button navigating to service details

### 3. Tutor Dashboard (`/components/TutorDashboard.tsx`)

#### Design Specifications
- **Background**: Subtle teaching/classroom background image with high opacity overlay
- **Header**: Welcome message with tutor name, "Create Service" and "My Services" buttons
- **Stats Cards**: 4 cards showing Active Services, Total Students, This Month Earnings (₱), Average Rating

#### Quick Actions Section
Display 4 action cards:
1. **Create Service** (Plus icon) - Open service creation form
2. **My Services** (BookOpen icon) - Navigate to services page
3. **View Earnings** (DollarSign icon) - Navigate to earnings page
4. **Profile Settings** (Settings icon) - Navigate to profile settings

#### Create Service Form (appears when clicking Create Service)
- **Fields**:
  - Service Title (text input)
  - Category (dropdown): Academic, Language, Technology, Arts & Music, Sports & Fitness, Professional Skills, Other
  - Description (textarea)
  - Price per Hour (₱) (number input)
  - Duration options (checkboxes): 30 min, 1 hour, 1.5 hours, 2 hours
  - Available Days (checkboxes): Monday-Sunday
  - Available Time Slots (checkboxes): Morning (8AM-12PM), Afternoon (12PM-5PM), Evening (5PM-9PM)
- **Validation**: All fields required except duration/time can have multiple selections
- **Action**: Creates service and adds to tutor's services list in localStorage

#### Recent Bookings
- Show last 5 bookings from students
- Display: Student name with avatar, service name, date/time, status, earnings (₱)

#### Performance Overview Chart
- Monthly earnings visualization (placeholder for now)
- Display total earnings, sessions completed, and average rating

### 4. Browse Services (`/components/BrowseServices.tsx`)

#### Design Specifications
- **Header**: "Browse Tutoring Services" title
- **Search & Filters Section**:
  - Search bar (searches by title and description)
  - Category filter dropdown
  - Price range filter (₱0-500, ₱500-1000, ₱1000-2000, ₱2000+)
  - Rating filter (4+ stars, 3+ stars, All)
  - Sort by dropdown (Price: Low to High, Price: High to Low, Rating, Newest)

#### Service Grid
- Display all available services in a responsive grid (3 columns on desktop, 2 on tablet, 1 on mobile)
- Each service card shows:
  - Service image (placeholder or category-related)
  - Category badge
  - Service title
  - Tutor name with small avatar
  - Rating (stars) and review count
  - Price per hour (₱)
  - Short description preview
  - "View Details" button (emerald)

#### Filtering & Search
- Real-time filtering based on search query
- Combine multiple filters (category, price, rating)
- Update grid dynamically without page reload

### 5. Service Details (`/components/ServiceDetails.tsx`)

#### Design Specifications
- **Back Button**: Return to browse services
- **Service Header**:
  - Large service image
  - Category badge
  - Service title
  - Rating and reviews count
  - Price per hour (₱) prominently displayed

#### Service Information Tabs
1. **Overview Tab**:
   - Full description
   - What you'll learn (bullet points)
   - Duration options available
   
2. **About Tutor Tab**:
   - Tutor profile picture
   - Full name and title
   - Bio/expertise
   - Total students taught
   - Average rating
   - Member since date
   
3. **Reviews Tab**:
   - List of student reviews with ratings
   - Student name, date, rating, comment
   - Overall rating breakdown

#### Availability Section
- **Available Days**: Display selected days as badges
- **Time Slots**: Display available time slots as badges
- **Calendar**: Simple date picker for selecting session date

#### Booking Section
- **Select Date**: Date picker (only future dates)
- **Select Duration**: Dropdown with available durations
- **Select Time Slot**: Radio buttons for available time slots
- **Total Price Calculation**: Duration × Price per hour (₱)
- **Book Session Button**: 
  - Emerald colored, prominent
  - Validates all selections
  - Creates booking in localStorage
  - Shows success message
  - Offers "View My Sessions" link after successful booking

#### Booking Success Flow
- After clicking "Book Session", show success message modal
- Display booking confirmation details
- Provide "View My Sessions" button that navigates directly to My Sessions page
- Close button to return to service details

### 6. My Sessions (`/components/MySessions.tsx`)

#### Design Specifications
- **Header**: "My Sessions" title with count
- **Tabs**: Upcoming, Completed, Cancelled

#### Session Display
For each session show:
- Service image and title
- Tutor name with avatar
- Date and time
- Duration
- Total price (₱)
- Status badge (Upcoming/Completed/Cancelled)
- Session details (description)

#### Upcoming Sessions
- Display all future sessions sorted by date
- Show countdown to session
- **NO Cancel button** (removed as per requirements)
- "Join Session" button (placeholder for future video functionality)

#### Completed Sessions
- Display past sessions
- Show "Leave Review" button if not reviewed yet
- Display review if already submitted

#### Cancelled Sessions
- Display cancelled sessions with cancellation reason
- Muted/grayed out styling

#### Empty States
- Show friendly message when no sessions in category
- "Browse Services" button to discover tutors

### 7. My Services (`/components/MyServices.tsx`)

#### Design Specifications
- **Header**: "My Services" title with count
- **Create New Service Button**: Opens creation form

#### Service Management
For each service show:
- Service image
- Title and category
- Price per hour (₱)
- Status badge (Active/Paused)
- Number of bookings
- Total earnings (₱)
- Average rating
- **Action Buttons**:
  - Edit (opens edit form)
  - Pause/Activate (toggles service status)
  - Delete (with confirmation)

#### Edit Service Form
- Same fields as create service form
- Pre-populated with existing data
- Save changes updates localStorage

#### Service Statistics
- Total bookings
- Total earnings (₱)
- Average session duration
- Student retention rate

### 8. Earnings (`/components/Earnings.tsx`)

#### Design Specifications
- **Header**: "Earnings Overview"
- **Summary Cards**: Total Earnings (₱), This Month (₱), Pending (₱), Available to Withdraw (₱)

#### Earnings Breakdown
- **Filter Options**: This Month, Last Month, Last 3 Months, All Time
- **Earnings Table**:
  - Date
  - Service name
  - Student name
  - Duration
  - Amount (₱)
  - Status (Completed/Pending)

#### Charts & Analytics
- Monthly earnings trend (line chart placeholder)
- Earnings by service category (pie chart placeholder)
- Top performing services

#### Withdrawal Section
- Display available balance (₱)
- "Withdraw Earnings" button (placeholder)
- Transaction history

### 9. Profile Settings (`/components/ProfileSettings.tsx`)

#### Design Specifications
- **Header**: "Profile Settings" with modern emerald-themed styling
- **Background**: Gradient emerald background for header section
- **Layout**: Sidebar navigation + content area

#### Sidebar Tabs
1. Personal Information
2. Account Settings
3. Notification Preferences
4. Privacy & Security
5. Payment Methods (for tutors)

#### Personal Information Tab
- **Profile Picture**: 
  - Large circular avatar display
  - Upload button (placeholder)
  - Remove button
- **Editable Fields**:
  - Full Name (text input)
  - Email (text input, disabled)
  - Phone Number (text input)
  - Bio/About (textarea)
  - Location (text input)
  - Languages (multi-select or text input)
- **For Tutors Only**:
  - Expertise/Specialization
  - Years of Experience
  - Education Background
  - Certifications
- **Save Changes Button**: Updates localStorage

#### Account Settings Tab
- Change Password section
- Email preferences
- Account type (Student/Tutor)
- Delete account option (with confirmation)

#### Notification Preferences Tab
- Toggle switches for:
  - Email notifications
  - Booking confirmations
  - Session reminders
  - New message alerts
  - Marketing emails
  - Weekly summary

#### Privacy & Security Tab
- Profile visibility settings
- Two-factor authentication toggle
- Login history
- Connected devices

#### Payment Methods Tab (Tutors Only)
- Add payment method (GCash, Bank Transfer, PayPal)
- Default payment method selection
- Withdrawal preferences

## State Management & Data Persistence

### localStorage Keys
```typescript
// User data
'currentUser' // { id, email, name, role, avatar, bio, phone, location, ... }

// Services data
'services' // Array of all services created by tutors

// Bookings data
'bookings' // Array of all session bookings

// Reviews data
'reviews' // Array of reviews for services

// User preferences
'userPreferences' // Notification settings, privacy settings, etc.
```

### Mock Data Structure

#### User Object
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'tutor';
  avatar?: string;
  bio?: string;
  phone?: string;
  location?: string;
  languages?: string[];
  expertise?: string[]; // for tutors
  yearsExperience?: number; // for tutors
  education?: string; // for tutors
  memberSince: string; // ISO date
  rating?: number; // for tutors
  totalStudents?: number; // for tutors
}
```

#### Service Object
```typescript
interface Service {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorAvatar?: string;
  title: string;
  category: string;
  description: string;
  pricePerHour: number; // in Philippine Peso
  durations: number[]; // in minutes [30, 60, 90, 120]
  availableDays: string[]; // ['Monday', 'Tuesday', ...]
  timeSlots: string[]; // ['Morning', 'Afternoon', 'Evening']
  rating: number;
  reviewCount: number;
  imageUrl?: string;
  status: 'active' | 'paused';
  createdAt: string; // ISO date
  totalBookings: number;
  totalEarnings: number;
}
```

#### Booking Object
```typescript
interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  serviceImage?: string;
  studentId: string;
  studentName: string;
  studentAvatar?: string;
  tutorId: string;
  tutorName: string;
  tutorAvatar?: string;
  date: string; // ISO date
  time: string; // e.g., "10:00 AM"
  duration: number; // in minutes
  totalPrice: number; // in Philippine Peso
  status: 'upcoming' | 'completed' | 'cancelled';
  createdAt: string; // ISO date
  reviewed?: boolean;
}
```

#### Review Object
```typescript
interface Review {
  id: string;
  serviceId: string;
  studentId: string;
  studentName: string;
  studentAvatar?: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string; // ISO date
}
```

### Initial Mock Data

Create comprehensive mock data on first app load:
- **10-15 pre-populated services** across different categories
- **5-7 mock tutors** with profiles
- **3-4 mock students** with profiles
- **Sample bookings** for demonstration
- **Sample reviews** for services

### Persistence Implementation

All state changes must be immediately persisted to localStorage:
- When a student books a session → add to 'bookings' in localStorage
- When a tutor creates a service → add to 'services' in localStorage
- When user updates profile → update 'currentUser' in localStorage
- When preferences change → update 'userPreferences' in localStorage

On app load:
- Read from localStorage
- Initialize state with stored data
- If no data exists, populate with initial mock data

## Navigation & Routing

### Navigation Structure
```
Landing Page
├─ Student Login → Student Dashboard
│   ├─ Browse Services → Service Details → Booking Flow → My Sessions
│   ├─ My Sessions
│   └─ Profile Settings
│
└─ Tutor Login → Tutor Dashboard
    ├─ Create Service → My Services
    ├─ My Services
    ├─ Earnings
    └─ Profile Settings
```

### Navigation Implementation
- Use React state for current page/view
- Pass navigation handler as props to components
- Each component should have a back/navigate function
- Maintain navigation history for back button functionality

### Top Navigation Bar (All authenticated pages)
- **Left**: Logo/App name, back button (where applicable)
- **Center**: Current page title
- **Right**: 
  - Notifications icon (bell) with badge
  - Messages icon with badge
  - User avatar dropdown:
    - Profile Settings
    - Switch to Student/Tutor view (if applicable)
    - Logout

## Specific Implementation Requirements

### 1. Booking Flow Must Work Perfectly
- Student clicks "Book Session" on service details
- Validates date, time, duration selection
- Calculates total price (₱)
- Creates booking object
- Saves to localStorage under 'bookings'
- Shows success message with booking details
- Provides "View My Sessions" button
- Clicking "View My Sessions" navigates to My Sessions page
- New booking appears in "Upcoming" tab
- **No Cancel button should appear** on session cards

### 2. Service Creation Must Persist
- Tutor fills out create service form
- Validates all required fields
- Creates service object with unique ID
- Saves to localStorage under 'services'
- Shows success message
- Service appears in "My Services" immediately
- Service appears in "Browse Services" for students

### 3. Profile Settings Must Be Functional
- All input fields must be editable
- Changes save to localStorage on "Save Changes"
- Updated data reflects immediately across all components
- Profile picture upload (use placeholder for actual upload)
- Different fields for students vs tutors

### 4. Currency Display
- **Every single price display must use ₱** (Philippine Peso symbol)
- Format: `₱{amount}` for whole numbers
- Format: `₱{amount}/hour` for rates
- Never use $, USD, or any other currency

### 5. Dashboard Backgrounds
- Student Dashboard: Subtle campus/study background (Unsplash: "university campus students")
- Tutor Dashboard: Subtle teaching/classroom background (Unsplash: "teacher classroom")
- Both must have high opacity white overlay (90-95%) for text readability
- Landing page: Library/books background (Unsplash: "library books study") with darker overlay

### 6. Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Grid adjustments: 3 columns → 2 columns → 1 column
- Stack navigation on mobile
- Hamburger menu for mobile navigation

### 7. Loading States & Empty States
- Show loading spinner when fetching data
- Empty state messages with relevant CTAs
- Skeleton loaders for cards (optional)

### 8. Form Validation
- Required field validation
- Email format validation
- Password strength requirements (min 6 characters)
- Confirm password matching
- Price must be positive number
- Date must be in future
- Show error messages clearly

### 9. Success/Error Messages
- Toast notifications for actions (create, update, delete)
- Success: Green/emerald background
- Error: Red background
- Auto-dismiss after 3-5 seconds

### 10. Accessibility
- Proper semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Focus states visible
- Color contrast compliance

## Styling Guidelines

### Card Component Pattern
```tsx
<div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
  {/* Card content */}
</div>
```

### Button Patterns
```tsx
// Primary button
<button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition-colors">

// Secondary button  
<button className="bg-white hover:bg-gray-50 text-emerald-600 border border-emerald-600 px-6 py-2 rounded-lg transition-colors">

// Danger button
<button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors">
```

### Input Pattern
```tsx
<input 
  type="text"
  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
/>
```

### Badge Pattern
```tsx
// Status badge
<span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm">
  Active
</span>

// Category badge
<span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
  Technology
</span>
```

## Additional Features

### Search Functionality
- Real-time search in Browse Services
- Search by title, description, tutor name
- Debounced input for performance

### Filter Functionality
- Multiple filters can be applied simultaneously
- Filter by category, price range, rating
- Clear all filters option

### Sort Functionality
- Sort by price (ascending/descending)
- Sort by rating
- Sort by newest first

### Rating Display
- Use star icons from lucide-react
- Show filled stars for rating
- Show count of reviews
- Interactive rating input for reviews

### Avatar System
- Generate avatar placeholders using initials
- Colorful background based on name hash
- Circular avatars throughout
- Different sizes for different contexts

### Date/Time Handling
- Use JavaScript Date object
- Format dates consistently (e.g., "Jan 15, 2025")
- Format times consistently (e.g., "10:00 AM")
- Show relative times where appropriate ("2 days from now")

### Statistics & Metrics
- Calculate dynamically from bookings/services data
- Update in real-time as data changes
- Display with appropriate formatting (₱ for money, numbers with commas)

## Testing Checklist

After implementation, verify:
- [ ] Student can register and login
- [ ] Tutor can register and login
- [ ] Student dashboard shows correct stats
- [ ] Tutor dashboard shows correct stats
- [ ] Browse services displays all services
- [ ] Search functionality works
- [ ] Filters work correctly
- [ ] Service details page displays all information
- [ ] Booking flow completes successfully
- [ ] Booked session appears in "My Sessions"
- [ ] "View My Sessions" button navigates correctly
- [ ] No Cancel button on session cards
- [ ] Tutor can create new service
- [ ] Created service appears in "My Services"
- [ ] Created service appears in "Browse Services"
- [ ] Profile settings can be edited and saved
- [ ] All prices display with ₱ symbol
- [ ] All images load correctly
- [ ] Responsive design works on mobile
- [ ] All navigation works correctly
- [ ] Data persists after page refresh
- [ ] All forms validate correctly
- [ ] Success/error messages appear

## Final Notes

### Code Quality
- Use TypeScript for type safety
- Implement proper error handling
- Add comments for complex logic
- Follow React best practices
- Keep components focused and reusable

### Performance
- Minimize re-renders with proper state management
- Use React.memo for expensive components
- Debounce search inputs
- Lazy load images

### Future Enhancements (Don't implement, just prepare for)
- Real-time messaging between students and tutors
- Video call integration for sessions
- Payment gateway integration
- Email notifications
- Advanced analytics dashboard
- Mobile app version
- Admin panel for platform management

---

## How to Use This Prompt in Cursor

1. Copy this entire document
2. Open Cursor IDE
3. Create a new project
4. Open Cursor's AI chat
5. Paste this prompt
6. Ask: "Please implement this complete Peer-to-Peer Tutoring & Skill Sharing System exactly as described"
7. The AI will create all necessary files and components
8. Test all functionalities using the checklist above

The system should be fully functional with all features working exactly as specified.
