export type UserRole = 'student' | 'council' | 'faculty' | 'admin';

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  organizer: string;
  organizerType: 'council' | 'faculty' | 'admin';
  description: string;
  shortDescription: string;
  bannerImage: string;
  registrationDeadline: string;
  category: 'technical' | 'cultural' | 'sports' | 'academic' | 'workshop' | 'hackathon';
  attendees?: number;
  maxAttendees?: number;
  status?: 'pending' | 'approved' | 'rejected';
  councilId?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  priority: 'high' | 'medium' | 'low';
  type: 'academic' | 'faculty' | 'council';
  author: string;
  status?: 'pending' | 'approved' | 'rejected';
}

export interface CalendarEvent {
  id: string;
  date: Date;
  title: string;
  type: 'academic' | 'faculty' | 'council';
  subType: 'exam' | 'viva' | 'deadline' | 'event' | 'form' | 'notice' | 'workshop' | 'fest';
  color: string;
}

export interface Council {
  id: string;
  name: string;
  category: 'technical' | 'non-technical';
  description: string;
  members: number;
  upcomingEvents: number;
  logo?: string;
  color: string;
  head?: string;
  socialLink?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  className?: string;
  year?: string;
  rollNumber?: string;
  councilId?: string;
  avatar?: string;
}

export const mockCouncils: Council[] = [
  // Technical Councils
  { id: 'csi', name: 'CSI', category: 'technical', description: 'Computer Society of India', members: 150, upcomingEvents: 3, color: '#3B82F6', head: 'Rahul Sharma', socialLink: 'https://www.instagram.com/csi_vesit?igsh=ZW9wZTR2dW01N3V6' },
  { id: 'iste', name: 'ISTE', category: 'technical', description: 'Indian Society for Technical Education', members: 120, upcomingEvents: 2, color: '#8B5CF6', head: 'Priya Desai' },
  { id: 'ieee', name: 'IEEE', category: 'technical', description: 'Institute of Electrical and Electronics Engineers', members: 180, upcomingEvents: 4, color: '#06B6D4', head: 'Amit Kumar' },
  { id: 'isa', name: 'ISA', category: 'technical', description: 'Instrumentation Society of America', members: 90, upcomingEvents: 1, color: '#10B981', head: 'Sneha Patil' },
  { id: 'codecell', name: 'CodeCell', category: 'technical', description: 'Competitive Programming Community', members: 200, upcomingEvents: 5, color: '#F59E0B', head: 'Arjun Mehta' },
  { id: 'questit', name: 'QuestIT', category: 'technical', description: 'IT Quiz and Learning Community', members: 85, upcomingEvents: 2, color: '#EF4444', head: 'Neha Singh' },
  { id: 'makers', name: 'Makers Bhavan', category: 'technical', description: 'Hardware & Prototyping Lab', members: 70, upcomingEvents: 1, color: '#EC4899', head: 'Karan Joshi' },
  { id: 'tinkerers', name: "Tinkerer's Lab", category: 'technical', description: 'Innovation & Design Thinking', members: 95, upcomingEvents: 3, color: '#6366F1', head: 'Pooja Rao' },
  { id: 'aicollegion', name: 'AI Collegion', category: 'technical', description: 'Artificial Intelligence Community', members: 140, upcomingEvents: 2, color: '#14B8A6', head: 'Vikram Nair' },

  // Non-Technical Councils
  { id: 'cultural', name: 'Cultural Council', category: 'non-technical', description: 'Arts, Dance, Music & Drama', members: 250, upcomingEvents: 6, color: '#F59E0B', head: 'Anjali Verma' },
  { id: 'veslit', name: 'VESLit', category: 'non-technical', description: 'Literature & Debating Society', members: 110, upcomingEvents: 2, color: '#8B5CF6', head: 'Rohan Kulkarni' },
  { id: 'vesitconnect', name: 'VESITConnect', category: 'non-technical', description: 'Student Networking & Mentorship', members: 300, upcomingEvents: 3, color: '#3B82F6', head: 'Ishita Gupta' },
  { id: 'vpc', name: 'VPC', category: 'non-technical', description: 'VESIT Photography Club', members: 130, upcomingEvents: 4, color: '#EC4899', head: 'Aditya Shah' },
  { id: 'nss', name: 'NSS', category: 'non-technical', description: 'National Service Scheme', members: 180, upcomingEvents: 2, color: '#10B981', head: 'Kavya Reddy' },
  { id: 'gcc', name: 'GCC', category: 'non-technical', description: 'Green Campus Committee', members: 75, upcomingEvents: 1, color: '#22C55E', head: 'Manish Iyer' },
  { id: 'sort', name: 'SORT', category: 'non-technical', description: 'Social Outreach & Responsibility Team', members: 90, upcomingEvents: 2, color: '#F59E0B', head: 'Shreya Jain' },
  { id: 'sports', name: 'Sports Council', category: 'non-technical', description: 'Athletics & Sports Events', members: 220, upcomingEvents: 5, color: '#EF4444', head: 'Siddharth Pillai' },
];

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Utsav 2026 - Annual Cultural Fest',
    date: '2026-04-25',
    time: '9:00 AM - 10:00 PM',
    venue: 'VESIT Campus',
    organizer: 'Cultural Council',
    organizerType: 'council',
    description: 'VESIT\'s flagship cultural festival featuring dance, music, drama, fashion shows, and celebrity performances. Three days of non-stop entertainment, competitions, and cultural celebrations.',
    shortDescription: 'Annual cultural extravaganza with performances and competitions',
    bannerImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200',
    registrationDeadline: '2026-04-20',
    category: 'cultural',
    attendees: 450,
    maxAttendees: 500,
    status: 'approved',
    councilId: 'cultural'
  },
  {
    id: '2',
    title: 'Illusion 2026 - Tech Fest',
    date: '2026-04-28',
    time: '10:00 AM - 8:00 PM',
    venue: 'Main Auditorium',
    organizer: 'CodeCell',
    organizerType: 'council',
    description: 'VESIT\'s premier technical festival featuring coding competitions, hackathons, tech talks, workshops, and innovation exhibitions.',
    shortDescription: 'Premier technical festival with coding competitions',
    bannerImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200',
    registrationDeadline: '2026-04-22',
    category: 'hackathon',
    attendees: 380,
    maxAttendees: 400,
    status: 'approved',
    councilId: 'codecell'
  },
  {
    id: '3',
    title: 'AI/ML Workshop by Google',
    date: '2026-04-22',
    time: '2:00 PM - 6:00 PM',
    venue: 'Seminar Hall A',
    organizer: 'AI Collegion',
    organizerType: 'council',
    description: 'Hands-on workshop on Artificial Intelligence and Machine Learning conducted by Google engineers.',
    shortDescription: 'Industry workshop on AI/ML by Google engineers',
    bannerImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200',
    registrationDeadline: '2026-04-18',
    category: 'workshop',
    attendees: 95,
    maxAttendees: 100,
    status: 'approved',
    councilId: 'aicollegion'
  },
  {
    id: '4',
    title: 'Inter-College Sports Championship',
    date: '2026-05-05',
    time: '8:00 AM - 6:00 PM',
    venue: 'Sports Complex',
    organizer: 'Sports Council',
    organizerType: 'council',
    description: 'Annual inter-college sports meet featuring cricket, football, basketball, volleyball, athletics, and more.',
    shortDescription: 'Inter-college sports competition across multiple events',
    bannerImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200',
    registrationDeadline: '2026-04-30',
    category: 'sports',
    attendees: 220,
    maxAttendees: 250,
    status: 'pending',
    councilId: 'sports'
  },
  {
    id: '5',
    title: 'HackVESIT 2026',
    date: '2026-04-30',
    time: '9:00 AM - 9:00 AM (+1 day)',
    venue: 'Computer Labs & Auditorium',
    organizer: 'IEEE',
    organizerType: 'council',
    description: '24-hour hackathon where teams build innovative solutions to real-world problems.',
    shortDescription: '24-hour hackathon with industry mentorship',
    bannerImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200',
    registrationDeadline: '2026-04-25',
    category: 'hackathon',
    attendees: 150,
    maxAttendees: 200,
    status: 'approved',
    councilId: 'ieee'
  },
];

export const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'End Semester Examination Schedule',
    content: 'End semester examinations for all departments will be conducted from May 15-28, 2026. Detailed timetables will be uploaded to the academic portal by April 25.',
    date: '2026-04-18',
    priority: 'high',
    type: 'academic',
    author: 'Examination Controller',
    status: 'approved'
  },
  {
    id: '2',
    title: 'Project Viva Dates Announced',
    content: 'Final year project viva voce will be held from May 5-8, 2026. Students must submit final reports by April 30.',
    date: '2026-04-17',
    priority: 'high',
    type: 'academic',
    author: 'HOD Office',
    status: 'approved'
  },
  {
    id: '3',
    title: 'SIH 2026 Registration Extended',
    content: 'Smart India Hackathon 2026 registration deadline has been extended to April 25. Teams can register through the official SIH portal.',
    date: '2026-04-16',
    priority: 'high',
    type: 'faculty',
    author: 'Innovation Cell',
    status: 'approved'
  },
  {
    id: '4',
    title: 'Placement Drive - Infosys',
    content: 'Infosys campus recruitment for final year students on April 28, 2026. Eligibility: 60% aggregate, no active backlogs.',
    date: '2026-04-15',
    priority: 'high',
    type: 'faculty',
    author: 'Placement Cell',
    status: 'approved'
  },
];

export const mockCalendarEvents: CalendarEvent[] = [
  { id: '1', date: new Date(2026, 3, 20), title: 'Blood Donation Camp', type: 'academic', subType: 'event', color: '#B91C1C' },
  { id: '2', date: new Date(2026, 3, 30), title: 'Project Report Submission', type: 'academic', subType: 'deadline', color: '#B91C1C' },
  { id: '3', date: new Date(2026, 4, 5), title: 'Final Year Project Viva', type: 'academic', subType: 'viva', color: '#DC2626' },
  { id: '4', date: new Date(2026, 4, 15), title: 'End Sem Exams Start', type: 'academic', subType: 'exam', color: '#991B1B' },
  { id: '6', date: new Date(2026, 3, 22), title: 'Placement Cell Registration', type: 'faculty', subType: 'deadline', color: '#F59E0B' },
  { id: '7', date: new Date(2026, 3, 25), title: 'SIH Registration Deadline', type: 'faculty', subType: 'deadline', color: '#F59E0B' },
  { id: '10', date: new Date(2026, 3, 22), title: 'AI/ML Workshop', type: 'council', subType: 'workshop', color: '#10B981' },
  { id: '11', date: new Date(2026, 3, 25), title: 'Utsav 2026', type: 'council', subType: 'fest', color: '#8B5CF6' },
  { id: '13', date: new Date(2026, 3, 28), title: 'Illusion 2026', type: 'council', subType: 'fest', color: '#3B82F6' },
  { id: '14', date: new Date(2026, 3, 30), title: 'HackVESIT 2026', type: 'council', subType: 'event', color: '#6366F1' },
];

export const userRegistrations = ['1', '2', '3', '5'];

// Current logged-in user (can be changed based on role selection)
export let currentUser: User = {
  id: '1',
  name: 'Arjun Patel',
  email: 'arjun.patel@vesit.edu.in',
  role: 'student',
  department: 'Computer Engineering',
  className: 'TE INFT B',
  year: 'Third Year',
  rollNumber: '2023BTECS001'
};

export const setCurrentUser = (user: User) => {
  currentUser = user;
};

// Mock users for different roles
export const mockUsers: Record<UserRole, User> = {
  student: {
    id: '1',
    name: 'Arjun Patel',
    email: 'arjun.patel@vesit.edu.in',
    role: 'student',
    department: 'Computer Engineering',
    className: 'TE INFT B',
    year: 'Third Year',
    rollNumber: '2023BTECS001'
  },
  council: {
    id: '2',
    name: 'Priya Desai',
    email: 'priya.desai@vesit.edu.in',
    role: 'council',
    councilId: 'codecell',
    department: 'Computer Engineering'
  },
  faculty: {
    id: '3',
    name: 'Dr. Rajesh Sharma',
    email: 'rajesh.sharma@vesit.edu.in',
    role: 'faculty',
    department: 'Computer Engineering'
  },
  admin: {
    id: '4',
    name: 'Admin User',
    email: 'admin@vesit.edu.in',
    role: 'admin'
  }
};
