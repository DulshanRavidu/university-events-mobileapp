import { Event } from '../store/slices/eventsSlice';

// API Base URLs
const DUMMYJSON_BASE_URL = 'https://dummyjson.com';
const OPEN_LIBRARY_BASE_URL = 'https://openlibrary.org';

export interface LoginCredentials {
  username: string; // DummyJSON uses username, not email
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    username: string;
  };
  token?: string | null;
}

// Helper function to handle API errors
const handleApiError = (error: any): never => {
  if (error.message) {
    throw error;
  } else {
    throw new Error('An unexpected error occurred');
  }
};

// Mock local storage for users (replace with real API later)
import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_STORAGE_KEY = '@registered_users';

// Get all registered users from local storage
const getRegisteredUsers = async (): Promise<any[]> => {
  try {
    const usersStr = await AsyncStorage.getItem(USERS_STORAGE_KEY);
    return usersStr ? JSON.parse(usersStr) : [];
  } catch (error) {
    console.error('Error reading users from storage:', error);
    return [];
  }
};

// Save a new user to local storage
const saveUser = async (user: any): Promise<void> => {
  try {
    const users = await getRegisteredUsers();
    users.push(user);
    await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving user to storage:', error);
    throw new Error('Failed to save user');
  }
};

// Authentication API using local mock authentication
// Note: This is for development only. Replace with real API when available.
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  try {
    console.log('Attempting login with username:', credentials.username);
    
    // Get registered users from local storage
    const users = await getRegisteredUsers();
    console.log('Total registered users:', users.length);
    console.log('Registered usernames:', users.map((u: any) => u.username));
    
    // Find user by username and password
    const user = users.find(
      (u: any) => u.username === credentials.username && u.password === credentials.password
    );

    if (!user) {
      console.log('User not found. Please register first.');
      throw new Error('Invalid username or password');
    }

    console.log('Login successful for user:', user.username);
    
    // Generate a mock token
    const token = `mock_token_${user.id}_${Date.now()}`;

    return {
      user: {
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        username: user.username,
      },
      token,
    };
  } catch (error: any) {
    console.error('Login error:', error.message);
    handleApiError(error);
    throw error;
  }
};

export const register = async (data: RegisterData): Promise<AuthResponse> => {
  try {
    console.log('Attempting registration for username:', data.username);
    
    // Get existing users
    const users = await getRegisteredUsers();
    
    // Check if username already exists
    const existingUser = users.find((u: any) => u.username === data.username);
    if (existingUser) {
      throw new Error('Username already exists');
    }

    // Check if email already exists
    const existingEmail = users.find((u: any) => u.email === data.email);
    if (existingEmail) {
      throw new Error('Email already exists');
    }

    // Create new user
    const newUser = {
      id: `user_${Date.now()}`,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      username: data.username,
      password: data.password, // In production, this should be hashed!
    };

    // Save user to local storage
    await saveUser(newUser);

    console.log('User registered successfully:', newUser.username);

    // Generate a mock token and auto-login
    const token = `mock_token_${newUser.id}_${Date.now()}`;

    return {
      user: {
        id: newUser.id,
        name: `${newUser.firstName} ${newUser.lastName}`,
        email: newUser.email,
        username: newUser.username,
      },
      token,
    };
  } catch (error: any) {
    console.error('Registration error:', error.message);
    handleApiError(error);
    throw error;
  }
};

// University Events Data - Based on real university events
const universityEvents: Event[] = [
  {
    id: 'event-1',
    title: 'University Open Day 2025',
    description: 'Step into your future at our Open Day! Join us to explore our campus, meet faculty members, learn about degree programs, and discover student life. 9:00 AM onwards.',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800',
    date: new Date(2025, 1, 1, 9, 0).toISOString(),
    location: 'Main Campus',
    category: 'Academic',
    status: 'upcoming',
    organizer: 'Admissions Office',
    attendees: 500,
  },
  {
    id: 'event-2',
    title: 'Career Fair 2025',
    description: 'Connect with top employers, explore career opportunities, and network with industry professionals. Bring your resume and be ready to make connections that could shape your future career.',
    image: 'https://t4.ftcdn.net/jpg/15/45/73/47/240_F_1545734736_BOMacFiFDOONvf8OlM2MnK5An7d0QaCQ.jpg',
    date: new Date(2025, 0, 28, 10, 0).toISOString(),
    location: 'Convention Center',
    category: 'Career',
    status: 'active',
    organizer: 'Career Guidance Unit',
    attendees: 350,
  },
  {
    id: 'event-3',
    title: 'Annual Research Symposium 2025',
    description: 'We are happy to announce the Annual Research Symposium featuring cutting-edge research presentations from students and faculty across all departments. Showcase your research and learn from peers.',
    image: 'https://t3.ftcdn.net/jpg/00/52/55/44/240_F_52554426_q7vhoedIhH9W0Icz8FrDms5QKQs89pGq.jpg',
    date: new Date(2025, 0, 22, 9, 0).toISOString(),
    location: 'Research Center Auditorium',
    category: 'Research',
    status: 'upcoming',
    organizer: 'Research Office',
    attendees: 280,
  },
  {
    id: 'event-4',
    title: 'Mobile App Development Workshop',
    description: 'A comprehensive two-day workshop on mobile app development covering React Native, Flutter, and native iOS/Android development. Hands-on sessions with industry experts.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
    date: new Date(2025, 1, 5, 9, 0).toISOString(),
    location: 'Computer Labs - Building A',
    category: 'Technology',
    status: 'upcoming',
    organizer: 'Computing Department',
    attendees: 120,
  },
  {
    id: 'event-5',
    title: 'Cultural Festival 2025',
    description: 'Join us for our annual cultural celebration featuring music, dance, food, and traditions from around the world. Experience the diversity of our university community.',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
    date: new Date(2025, 1, 15, 17, 0).toISOString(),
    location: 'Open Air Theater',
    category: 'Cultural',
    status: 'popular',
    organizer: 'Cultural Society',
    attendees: 450,
  },
  {
    id: 'event-6',
    title: 'Entrepreneurship & Innovation Session',
    description: 'Join us for an engaging session on accelerating career advancement through technology innovation and entrepreneurship. Learn from successful entrepreneurs and innovators.',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800',
    date: new Date(2025, 1, 10, 14, 0).toISOString(),
    location: 'Innovation Hub',
    category: 'Career',
    status: 'upcoming',
    organizer: 'Business School',
    attendees: 200,
  },
  {
    id: 'event-7',
    title: 'Sports Day 2025',
    description: 'Annual inter-faculty sports competition featuring cricket, volleyball, basketball, athletics, and more. Show your team spirit and compete for glory!',
    image: 'https://t4.ftcdn.net/jpg/05/34/49/73/240_F_534497376_VQxMgnIu9gGmySflLyqPU4lfsN2D8oH3.jpg',
    date: new Date(2025, 1, 20, 8, 0).toISOString(),
    location: 'Sports Complex',
    category: 'Sports',
    status: 'active',
    organizer: 'Sports Council',
    attendees: 600,
  },
  {
    id: 'event-8',
    title: 'AI & Machine Learning Seminar',
    description: 'Explore the latest developments in artificial intelligence and machine learning. Guest speakers from leading tech companies will share insights on AI applications and career opportunities.',
    image: 'https://t4.ftcdn.net/jpg/05/71/28/05/240_F_571280527_3HIbkmiJUOu7wE9gAXFwcyXz2btwyMdT.jpg',
    date: new Date(2025, 1, 12, 13, 0).toISOString(),
    location: 'Auditorium B',
    category: 'Technology',
    status: 'upcoming',
    organizer: 'AI Research Lab',
    attendees: 180,
  },
  {
    id: 'event-9',
    title: 'Fresher Welcome 2025',
    description: 'Welcome ceremony for new students joining the February 2025 intake. Meet your peers, learn about university facilities, and start your academic journey with us!',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800',
    date: new Date(2025, 1, 3, 10, 0).toISOString(),
    location: 'Main Auditorium',
    category: 'Academic',
    status: 'upcoming',
    organizer: 'Student Affairs',
    attendees: 400,
  },
  {
    id: 'event-10',
    title: 'Cybersecurity Workshop',
    description: 'Learn about network security, ethical hacking, and protecting digital assets. Hands-on practical sessions covering the latest cybersecurity tools and techniques.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
    date: new Date(2025, 1, 18, 9, 0).toISOString(),
    location: 'IT Labs',
    category: 'Technology',
    status: 'active',
    organizer: 'Cybersecurity Club',
    attendees: 90,
  },
  {
    id: 'event-11',
    title: 'Alumni Networking Evening',
    description: 'Connect with successful alumni, hear their career stories, and build your professional network. Great opportunity for mentorship and career guidance.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
    date: new Date(2025, 1, 25, 18, 0).toISOString(),
    location: 'Grand Hall',
    category: 'Career',
    status: 'popular',
    organizer: 'Alumni Association',
    attendees: 250,
  },
  {
    id: 'event-12',
    title: 'Hackathon 2025',
    description: '24-hour coding challenge! Form teams, solve real-world problems, and compete for amazing prizes. All skill levels welcome. Food and refreshments provided.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
    date: new Date(2025, 2, 1, 8, 0).toISOString(),
    location: 'Innovation Lab',
    category: 'Technology',
    status: 'upcoming',
    organizer: 'Computing Society',
    attendees: 150,
  },
];

// Events API - Returns university events
export const fetchEvents = async (): Promise<Event[]> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return universityEvents;
  } catch (error: any) {
    console.error('Failed to fetch events:', error);
    throw new Error('Failed to load events');
  }
};

export const fetchEventDetails = async (eventId: string): Promise<Event> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const event = universityEvents.find(e => e.id === eventId);
    
    if (!event) {
      throw new Error('Event not found');
    }
    
    return event;
  } catch (error: any) {
    console.error('Error fetching event details:', error);
    throw new Error('Failed to load event details');
  }
};

// Fallback events in case API fails
const getFallbackEvents = (): Event[] => {
  const now = new Date();
  return [
    {
      id: '1',
      title: 'Tech Innovation Summit 2024',
      description:
        'Join us for an exciting day of tech talks, workshops, and networking opportunities. Explore the latest trends in AI, blockchain, and cloud computing.',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800',
      date: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      location: 'Main Auditorium',
      category: 'Technology',
      status: 'upcoming',
      organizer: 'Computer Science Department',
      attendees: 250,
    },
    {
      id: '2',
      title: 'Annual Sports Day',
      description:
        'A day filled with competitive sports, team building activities, and fun games. All students and faculty are welcome to participate.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
      date: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      location: 'Sports Complex',
      category: 'Sports',
      status: 'upcoming',
      organizer: 'Sports Committee',
      attendees: 500,
    },
    {
      id: '3',
      title: 'Career Fair 2024',
      description:
        'Connect with top employers and explore career opportunities. Bring your resume and make a lasting impression.',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800',
      date: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      location: 'Convention Center',
      category: 'Career',
      status: 'active',
      organizer: 'Career Services',
      attendees: 800,
    },
    {
      id: '4',
      title: 'Cultural Night',
      description:
        'Experience diverse cultures through music, dance, and food. A celebration of our university community.',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800',
      date: new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000).toISOString(),
      location: 'Open Air Theater',
      category: 'Cultural',
      status: 'upcoming',
      organizer: 'Cultural Society',
      attendees: 600,
    },
    {
      id: '5',
      title: 'Hackathon 2024',
      description:
        '48-hour coding competition. Build innovative solutions and win exciting prizes. Food and drinks provided.',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800',
      date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      location: 'Computer Labs',
      category: 'Technology',
      status: 'popular',
      organizer: 'Developer Club',
      attendees: 150,
    },
    {
      id: '6',
      title: 'Research Symposium',
      description:
        'Showcase your research projects and learn from peers. Open to all departments.',
      image: 'https://images.unsplash.com/photo-1532619675605-1ede6c9ed2d7?w=800',
      date: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString(),
      location: 'Research Center',
      category: 'Academic',
      status: 'upcoming',
      organizer: 'Research Office',
      attendees: 300,
    },
  ];
};
