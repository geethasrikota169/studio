import { addDays } from 'date-fns';

export type Event = {
  id: string;
  title: string;
  category: 'Workshop' | 'Social' | 'Sports' | 'Academic' | 'Concert';
  date: Date;
  location: string;
  description: string;
  image: string;
};

export type Post = {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  timestamp: string;
  content: string;
  image?: string;
};

const today = new Date();

export const allEvents: Event[] = [
  {
    id: '1',
    title: 'AI & The Future Workshop',
    category: 'Workshop',
    date: today,
    location: 'Engineering Building, Room 201',
    description: 'Join us for an interactive workshop on the future of Artificial Intelligence and its impact on various industries. No prior experience needed!',
    image: 'event-workshop',
  },
  {
    id: '2',
    title: 'Welcome Back BBQ',
    category: 'Social',
    date: addDays(today, 1),
    location: 'Campus Quad',
    description: 'Kick off the new semester with a fun BBQ! Free food, music, and games. A great opportunity to meet new people.',
    image: 'event-social',
  },
  {
    id: '3',
    title: 'Varsity Basketball Game',
    category: 'Sports',
    date: addDays(today, 2),
    location: 'University Arena',
    description: 'Cheer on our university basketball team as they take on their rivals. Wear your school colors and show your support!',
    image: 'event-sports',
  },
  {
    id: '4',
    title: 'Guest Lecture: Quantum Physics',
    category: 'Academic',
    date: today,
    location: 'Science Hall, Auditorium A',
    description: 'A special lecture by Dr. Evelyn Reed on the fascinating world of quantum mechanics. Open to all students and faculty.',
    image: 'event-academic',
  },
  {
    id: '5',
    title: 'Campus Fest Concert',
    category: 'Concert',
    date: addDays(today, 5),
    location: 'Main Stage, Great Lawn',
    description: 'Our annual music festival is back! Featuring live performances from local bands and student artists. Dont miss out!',
    image: 'event-concert',
  },
    {
    id: '6',
    title: 'Yoga on the Lawn',
    category: 'Sports',
    date: today,
    location: 'Great Lawn',
    description: 'Start your day with a refreshing outdoor yoga session. All levels welcome. Please bring your own mat.',
    image: 'event-sports',
  },
];

export const socialFeed: Post[] = [
    {
        id: 'post1',
        author: {
            name: 'Alex Johnson',
            avatar: 'avatar1'
        },
        timestamp: '2h ago',
        content: 'Beautiful sunset over the library tonight! 🌇 #campuslife #university',
        image: 'feed1'
    },
    {
        id: 'post2',
        author: {
            name: 'Brenda Smith',
            avatar: 'avatar2'
        },
        timestamp: '5h ago',
        content: 'Anyone else cramming for midterms? The coffee shop is my new home. ☕️📚',
        image: 'feed3'
    },
    {
        id: 'post3',
        author: {
            name: 'Charles Davis',
            avatar: 'avatar3'
        },
        timestamp: '1d ago',
        content: 'Great turnout at the basketball game last night! What a win! 🏀 Go Team!',
    }
];
