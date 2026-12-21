import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Flame,
  Heart,
  MessageCircle,
  User,
  X,
  Star,
  RotateCcw,
  SlidersHorizontal,
  MapPin,
  GraduationCap,
  BookOpen,
  Home,
  Sparkles,
  Check,
  CheckCheck,
  Send,
  ShieldAlert,
  Ban,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  PauseCircle,
  Trash2,
  Mail,
  ArrowRight,
  Plus,
  Edit3,
  Camera,
  Flag,
  Info,
  Coffee,
  Music,
  Gamepad2,
  Dumbbell,
  Palette,
  Mountain,
  Camera as CameraIcon,
  Utensils,
  Laptop,
  Plane,
  Eye,
  EyeOff,
  Lock,
  AtSign,
  Building2
} from 'lucide-react';

// ============================================================================
// CUSTOM BRAND LOGO (Geometric Campus Diamond + Spark-Heart in Coral-to-Violet)
// ============================================================================
function CampusSparkLogo({ size = 36, className = '' }) {
  const gradId = `campusSparkGrad-${size}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CampusSpark Logo"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF5A79" />
          <stop offset="55%" stopColor="#E11D74" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      {/* Rounded diamond / subtle mortarboard silhouette */}
      <rect
        x="6"
        y="6"
        width="36"
        height="36"
        rx="12"
        fill={`url(#${gradId})`}
      />
      {/* Subtle tilted graduation cap diamond ridge */}
      <path
        d="M24 10.5L36.5 17.5L24 23.5L11.5 17.5L24 10.5Z"
        stroke="white"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeOpacity="0.45"
      />
      {/* Modern geometric spark-heart centerpiece */}
      <path
        d="M24 36.2C24 36.2 14.5 29.8 14.5 22.8C14.5 19.3 17.2 17 20.1 17C21.8 17 23.2 17.9 24 19.3C24.8 17.9 26.2 17 27.9 17C30.8 17 33.5 19.3 33.5 22.8C33.5 29.8 24 36.2 24 36.2Z"
        fill="white"
      />
      {/* Four-point campus spark cutout */}
      <path
        d="M24 21.5L25.1 24.4L28 25.5L25.1 26.6L24 29.5L22.9 26.6L20 25.5L22.9 24.4L24 21.5Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

// ============================================================================
// CONSTANTS & SEED DATA
// ============================================================================

const UNIVERSITY_DOMAINS = {
  'stanford.edu': 'Stanford University',
  'berkeley.edu': 'UC Berkeley',
  'mit.edu': 'MIT',
  'harvard.edu': 'Harvard University',
  'ucla.edu': 'UCLA',
  'nyu.edu': 'New York University',
  'umich.edu': 'University of Michigan',
  'utexas.edu': 'UT Austin',
  'columbia.edu': 'Columbia University',
  'tudelf.nl': 'TU Delft',
  'uva.nl': 'University of Amsterdam',
  'campus.edu': 'Westbrook University'
};

const INTEREST_OPTIONS = [
  { id: 'Coffee', label: 'Coffee', icon: Coffee },
  { id: 'Study Dates', label: 'Study Dates', icon: BookOpen },
  { id: 'Live Music', label: 'Live Music', icon: Music },
  { id: 'Gaming', label: 'Gaming', icon: Gamepad2 },
  { id: 'Intramural Sports', label: 'Intramural Sports', icon: Dumbbell },
  { id: 'Art', label: 'Art & Design', icon: Palette },
  { id: 'Hiking', label: 'Hiking', icon: Mountain },
  { id: 'Photography', label: 'Photography', icon: CameraIcon },
  { id: 'Foodie', label: 'Late-Night Eats', icon: Utensils },
  { id: 'Tech', label: 'Hackathons', icon: Laptop },
  { id: 'Travel', label: 'Spring Break', icon: Plane },
  { id: 'Film', label: 'Indie Film', icon: Sparkles }
];

const INTENT_OPTIONS = ['Long-term', 'Casual', 'Study Buddy / Friends'];
const GRAD_YEARS = ['2025', '2026', '2027', '2028', '2029'];

const INITIAL_USER_PROFILE = {
  id: 'me',
  name: 'Alex Rivera',
  username: 'alexr',
  age: 21,
  gender: 'Non-binary',
  orientation: 'Everyone',
  email: 'arivera@stanford.edu',
  university: 'Stanford University',
  major: 'Computer Science',
  gradYear: '2027',
  dorm: 'Wilbur Hall',
  intent: 'Long-term',
  bio: 'Building apps by day, hunting for the best iced oat latte on campus by afternoon. Always down for a library study sesh or spontaneous taco run.',
  interests: ['Coffee', 'Study Dates', 'Live Music', 'Tech', 'Hiking'],
  photos: [
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
  ],
  prompts: [
    {
      question: 'My go-to late-night campus food is...',
      answer: 'Loaded carne asada fries from the food truck outside the engineering quad.'
    },
    {
      question: "I'm looking for someone to...",
      answer: 'Reserve a good booth at the library with me and split a giant iced matcha.'
    }
  ]
};

const SEED_PROFILES = [
  {
    id: 'p1',
    name: 'Maya Chen',
    age: 20,
    gender: 'Woman',
    university: 'Stanford University',
    sameSchool: true,
    distance: '0.3 mi',
    major: 'Bioengineering',
    gradYear: '2028',
    dorm: 'Stern Hall',
    intent: 'Long-term',
    bio: 'Lab coat by morning, indie concert enthusiast by night. Will beat you at Mario Kart and probably steal your hoodie.',
    interests: ['Coffee', 'Live Music', 'Gaming', 'Study Dates', 'Photography'],
    photos: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'My go-to late-night campus food is...',
        answer: 'Spicy ramen with a soft-boiled egg at 1 AM while debugging my lab report.'
      },
      {
        question: 'Two truths and a lie...',
        answer: 'I met Obama, I can solve a Rubik’s cube in 40 seconds, I hate boba tea.'
      }
    ],
    likedYou: true,
    replyPool: [
      'Haha no way! What kind of music are you into?',
      'Wait, we literally need to grab iced coffee before our next midterms.',
      'Okay that’s actually impressive. You owe me a rematch in Mario Kart though!'
    ]
  },
  {
    id: 'p2',
    name: 'Liam O’Connor',
    age: 22,
    gender: 'Man',
    university: 'Stanford University',
    sameSchool: true,
    distance: '0.5 mi',
    major: 'Architecture',
    gradYear: '2026',
    dorm: 'Row House',
    intent: 'Long-term',
    bio: 'Running on espresso and model glue. Looking for someone to explore weird art galleries and critique campus buildings with.',
    interests: ['Art', 'Coffee', 'Hiking', 'Photography', 'Film'],
    photos: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'My most controversial campus opinion is...',
        answer: 'The brutalist library actually has the best natural light at sunset.'
      },
      {
        question: "I'm looking for someone to...",
        answer: 'Go on a Saturday morning hike and then immediately undo it with pastries.'
      }
    ],
    likedYou: false,
    replyPool: [
      'Finally someone with taste! When are you free this week?',
      'Architecture studio is brutal right now, definitely need a coffee break.'
    ]
  },
  {
    id: 'p3',
    name: 'Sofia Patel',
    age: 21,
    gender: 'Woman',
    university: 'UC Berkeley',
    sameSchool: false,
    distance: '1.2 mi',
    major: 'Economics & Data Science',
    gradYear: '2027',
    dorm: 'Southside Apts',
    intent: 'Casual',
    bio: 'Usually found in the quietest corner of the café with two playlists: lo-fi for spreadsheets and 2000s pop for the gym.',
    interests: ['Study Dates', 'Intramural Sports', 'Foodie', 'Travel', 'Coffee'],
    photos: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'My go-to late-night campus food is...',
        answer: 'Thai basil fried rice from that tiny spot off Telegraph.'
      },
      {
        question: 'The key to my heart is...',
        answer: 'Remembering my coffee order and sending good memes during finals week.'
      }
    ],
    likedYou: true,
    replyPool: [
      'Omg yes! That Thai place is unbeatable.',
      'Are you surviving midterms? I could seriously use a study buddy.'
    ]
  },
  {
    id: 'p4',
    name: 'Marcus Brooks',
    age: 20,
    gender: 'Man',
    university: 'Stanford University',
    sameSchool: true,
    distance: '0.2 mi',
    major: 'Mechanical Engineering',
    gradYear: '2028',
    dorm: 'FroSoCo',
    intent: 'Study Buddy / Friends',
    bio: 'Solar car team captain, amateur chef, and unapologetic sci-fi nerd. Tell me your favorite study spot on campus.',
    interests: ['Tech', 'Intramural Sports', 'Gaming', 'Foodie', 'Hiking'],
    photos: [
      'https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'A green flag in someone is...',
        answer: 'They actually put their phone away during dinner and tip well.'
      },
      {
        question: 'My simple pleasure is...',
        answer: 'Cooking garlic pasta for my roommates after intramural soccer.'
      }
    ],
    likedYou: true,
    replyPool: [
      'Yo! Always down for intramural games or a solid library session.',
      'I’ll cook pasta if you bring the playlist!'
    ]
  },
  {
    id: 'p5',
    name: 'Chloe Park',
    age: 19,
    gender: 'Woman',
    university: 'Stanford University',
    sameSchool: true,
    distance: '0.4 mi',
    major: 'Psychology',
    gradYear: '2029',
    dorm: 'Lagunita Court',
    intent: 'Long-term',
    bio: 'Freshman energy with senior-level iced coffee consumption. Into vinyl records, journaling in the sun, and thrifting.',
    interests: ['Live Music', 'Art', 'Coffee', 'Film', 'Travel'],
    photos: [
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'I spend way too much money on...',
        answer: 'Thrifted jackets and matcha lattes I definitely could make at home.'
      },
      {
        question: 'Let’s debate this topic...',
        answer: 'Is a hot dog a sandwich? (And why are you wrong if you say no?)'
      }
    ],
    likedYou: false,
    replyPool: [
      'That is a bold take, I respect it haha.',
      'What’s the last great thrift find you got?'
    ]
  },
  {
    id: 'p6',
    name: 'Ethan Navarro',
    age: 23,
    gender: 'Man',
    university: 'UC Berkeley',
    sameSchool: false,
    distance: '1.8 mi',
    major: 'Film & Media Studies',
    gradYear: '2025',
    dorm: 'Off-Campus Loft',
    intent: 'Casual',
    bio: 'Senior thesis is consuming my life, so I’m looking for someone to drag me away from Premiere Pro for sunset walks.',
    interests: ['Film', 'Photography', 'Live Music', 'Foodie', 'Coffee'],
    photos: [
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'A movie I can quote word-for-word is...',
        answer: 'Spider-Man: Into the Spider-Verse. Absolute masterpiece.'
      },
      {
        question: "I'm looking for someone to...",
        answer: 'Go to the midnight indie screening with me and dissect the ending over pancakes.'
      }
    ],
    likedYou: true,
    replyPool: [
      'Midnight screening + pancakes sounds like the perfect Friday.',
      'Send me your top 3 movies right now!'
    ]
  },
  {
    id: 'p7',
    name: 'Zoe Martinez',
    age: 21,
    gender: 'Woman',
    university: 'Stanford University',
    sameSchool: true,
    distance: '0.6 mi',
    major: 'Environmental Science',
    gradYear: '2027',
    dorm: 'Toyon Hall',
    intent: 'Long-term',
    bio: 'Plant mom (14 succulents and counting). Love trail running, farmers markets, and terrible puns.',
    interests: ['Hiking', 'Photography', 'Travel', 'Coffee', 'Foodie'],
    photos: [
      'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'My ideal Sunday is...',
        answer: 'Farmers market in the morning, reading on the quad, homemade pizza at night.'
      },
      {
        question: 'Ask me about...',
        answer: 'My backpacking trip last summer where a marmot stole my granola bar.'
      }
    ],
    likedYou: false,
    replyPool: [
      'The marmot had zero regrets, I swear.',
      'We should hit the Dish trail at golden hour!'
    ]
  },
  {
    id: 'p8',
    name: 'Daniel Kim',
    age: 22,
    gender: 'Man',
    university: 'Stanford University',
    sameSchool: true,
    distance: '0.4 mi',
    major: 'Computer Science',
    gradYear: '2026',
    dorm: 'Mirrielees',
    intent: 'Long-term',
    bio: 'Hackathon veteran, amateur guitarist, and loyal fan of late-night boba runs. Always up for deep convos or dumb jokes.',
    interests: ['Tech', 'Live Music', 'Gaming', 'Study Dates', 'Coffee'],
    photos: [
      'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'My go-to late-night campus food is...',
        answer: 'Popcorn chicken and brown sugar boba after pushing code at 2 AM.'
      },
      {
        question: 'Together we could...',
        answer: 'Build a chaotic Spotify playlist and dominate campus trivia night.'
      }
    ],
    likedYou: false,
    replyPool: [
      'Brown sugar boba is literally fuel for CS majors.',
      'What’s your go-to trivia category?'
    ]
  },
  {
    id: 'p9',
    name: 'Hannah Al-Mansoor',
    age: 20,
    gender: 'Woman',
    university: 'Stanford University',
    sameSchool: true,
    distance: '0.3 mi',
    major: 'Political Science',
    gradYear: '2028',
    dorm: 'Branner Hall',
    intent: 'Study Buddy / Friends',
    bio: 'Debate team enthusiast who loves quiet mornings, strong Turkish coffee, and exploring new bookstores.',
    interests: ['Study Dates', 'Coffee', 'Travel', 'Art', 'Film'],
    photos: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'I’m weirdly good at...',
        answer: 'Finding the one open outlet in a packed library.'
      },
      {
        question: 'Let’s bond over...',
        answer: 'Our shared hatred of 8 AM lectures and love for spicy food.'
      }
    ],
    likedYou: false,
    replyPool: [
      '8 AM lectures should honestly be illegal.',
      'Teach me your outlet-finding secrets please!'
    ]
  },
  {
    id: 'p10',
    name: 'Lucas Meyer',
    age: 21,
    gender: 'Man',
    university: 'UC Berkeley',
    sameSchool: false,
    distance: '1.5 mi',
    major: 'Astrophysics',
    gradYear: '2027',
    dorm: 'Foothill',
    intent: 'Long-term',
    bio: 'Stargazer, bouldering addict, and proud owner of a slightly squeaky bike. Will bring snacks to any study session.',
    interests: ['Hiking', 'Intramural Sports', 'Tech', 'Photography', 'Coffee'],
    photos: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'My idea of a perfect first date...',
        answer: 'Grabbing tacos, climbing at the rec center, and stargazing on the hill.'
      },
      {
        question: 'Fun fact about me...',
        answer: 'I named all my lab folders after constellations.'
      }
    ],
    likedYou: false,
    replyPool: [
      'Climbing + tacos is elite. Are you free Thursday?',
      'Wait, what constellation is your current problem set?'
    ]
  },
  {
    id: 'p11',
    name: 'Amara Okafor',
    age: 22,
    gender: 'Woman',
    university: 'Stanford University',
    sameSchool: true,
    distance: '0.7 mi',
    major: 'Product Design',
    gradYear: '2026',
    dorm: 'Rains Apts',
    intent: 'Long-term',
    bio: 'Obsessed with good typography, weekend brunch, and spontaneous road trips up the coast.',
    interests: ['Art', 'Coffee', 'Travel', 'Foodie', 'Live Music'],
    photos: [
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'I judge cafes based on...',
        answer: 'Their Wi-Fi speed, playlist vibe, and whether the iced latte tastes like actual coffee.'
      },
      {
        question: 'Let’s make a deal...',
        answer: 'You pick the restaurant, I’ll pick the dessert spot.'
      }
    ],
    likedYou: false,
    replyPool: [
      'Deal! I know the absolute best gelato place downtown.',
      'Good typography is seriously underrated.'
    ]
  },
  {
    id: 'p12',
    name: 'Noah Lindqvist',
    age: 20,
    gender: 'Man',
    university: 'Stanford University',
    sameSchool: true,
    distance: '0.5 mi',
    major: 'International Relations',
    gradYear: '2028',
    dorm: 'Kimball Hall',
    intent: 'Casual',
    bio: 'Exchange student loving the California sun. Into pickup basketball, cooking homemade cinnamon buns, and indie rock.',
    interests: ['Intramural Sports', 'Foodie', 'Live Music', 'Travel', 'Hiking'],
    photos: [
      'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80'
    ],
    prompts: [
      {
        question: 'One thing I miss from home...',
        answer: 'Proper cardamom buns and late-night summer sunsets.'
      },
      {
        question: 'Challenge me to...',
        answer: 'A game of HORSE at the campus courts. Loser buys iced coffee.'
      }
    ],
    likedYou: false,
    replyPool: [
      'You’re on! I’ve been practicing my jump shot.',
      'Fresh cardamom buns might win me over instantly.'
    ]
  }
];

const INITIAL_MATCHES = [
  {
    id: 'm1',
    profileId: 'p11',
    matchedAt: '2h ago',
    unread: 1,
    messages: [
      {
        id: 'msg1',
        sender: 'them',
        text: 'Hey Alex! Loved your prompt about late-night carne asada fries—which food truck has the best ones?',
        timestamp: '10:15 AM',
        read: true
      }
    ]
  },
  {
    id: 'm2',
    profileId: 'p12',
    matchedAt: 'Yesterday',
    unread: 0,
    messages: [
      {
        id: 'msg2',
        sender: 'me',
        text: 'Challenge accepted on HORSE—I hope you like buying iced coffee!',
        timestamp: 'Yesterday, 6:40 PM',
        read: true
      },
      {
        id: 'msg3',
        sender: 'them',
        text: 'Big talk for a CS major 😄 Let’s play after midterms this Friday!',
        timestamp: 'Yesterday, 6:48 PM',
        read: true
      }
    ]
  }
];

// Helper to detect university from .edu email
function detectUniversity(email) {
  if (!email || !email.includes('@')) return '';
  const domain = email.split('@')[1].toLowerCase().trim();
  if (UNIVERSITY_DOMAINS[domain]) return UNIVERSITY_DOMAINS[domain];
  if (domain.endsWith('.edu')) {
    const base = domain.replace('.edu', '').split('.').pop();
    return base.charAt(0).toUpperCase() + base.slice(1) + ' University';
  }
  return '';
}

function getIcebreakers(profile) {
  const firstPrompt = profile.prompts?.[0];
  return [
    `What's your favorite spot to study for ${profile.major}?`,
    firstPrompt
      ? `About "${firstPrompt.answer.slice(0, 28)}..." — I need the full story!`
      : `Hey ${profile.name.split(' ')[0]}! How is your semester going?`,
    `Coffee at the quad or late-night food truck run?`
  ];
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

// Animated Confetti Piece for Match Modal
function ConfettiBurst() {
  const colors = ['#FF4B6E', '#FF8A5B', '#FACC15', '#34D399', '#60A5FA', '#A78BFA'];
  const pieces = Array.from({ length: 28 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    color: colors[i % colors.length],
    delay: `${Math.random() * 0.4}s`,
    duration: `${1.4 + Math.random() * 1.2}s`,
    size: `${6 + Math.random() * 6}px`,
    rotate: `${Math.random() * 360}deg`
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute -top-4 rounded-sm animate-bounce"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            transform: `rotate(${p.rotate})`,
            animation: `confettiFall ${p.duration} ease-out ${p.delay} forwards`
          }}
        />
      ))}
    </div>
  );
}

// Reusable Modal Shell
function Modal({ isOpen, onClose, children, title }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-fadeIn">
      <div
        className="w-full sm:max-w-md max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-2xl border border-zinc-200/80 dark:border-zinc-800"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur">
            <h3 className="text-lg font-bold tracking-tight">{title}</h3>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

// Interest Pill
function InterestTag({ label, shared }) {
  const found = INTEREST_OPTIONS.find((i) => i.id === label || i.label === label);
  const Icon = found ? found.icon : Sparkles;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
        shared
          ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30'
          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-transparent'
      }`}
    >
      <Icon className="w-3.5 h-3.5" />
      {found ? found.label : label}
    </span>
  );
}

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function App() {
  // Theme State
  const [darkMode, setDarkMode] = useState(false);

  // Auth / Onboarding Flow
  // 'auth' | 'onboarding' | 'app'
  const [view, setView] = useState('auth');
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [signupForm, setSignupForm] = useState({
    name: '',
    username: '',
    password: '',
    age: '',
    university: '',
    department: '',
    gradYear: '2027'
  });

  // Load persisted accounts from localStorage
  const [accounts, setAccounts] = useState(() => {
    try {
      const saved = localStorage.getItem('campusspark_accounts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Navigation Tabs: 'discover' | 'likes' | 'chat' | 'profile'
  const [activeTab, setActiveTab] = useState('discover');

  // Core Data States
  const [userProfile, setUserProfile] = useState(INITIAL_USER_PROFILE);
  const [profiles] = useState(SEED_PROFILES);
  const [swipedIds, setSwipedIds] = useState({}); // { [id]: 'like' | 'pass' | 'superlike' }
  const [history, setHistory] = useState([]); // for rewind
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [blockedIds, setBlockedIds] = useState([]);
  const [pausedProfile, setPausedProfile] = useState(false);

  // Active Chat & Modals
  const [activeMatchId, setActiveMatchId] = useState(null);
  const [chatInput, setChatInput] = useState('');
  const [typingMatchId, setTypingMatchId] = useState(null);
  const [selectedProfile, setSelectedProfile] = useState(null); // Full profile modal
  const [matchModalProfile, setMatchModalProfile] = useState(null); // "It's a Match!"
  const [showFilters, setShowFilters] = useState(false);
  const [reportTarget, setReportTarget] = useState(null);
  const [reportReason, setReportReason] = useState('Inappropriate behavior');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [toast, setToast] = useState(null);

  // Smart Filters
  const [filters, setFilters] = useState({
    sameSchoolOnly: false,
    gradYear: 'All',
    intent: 'All',
    major: 'All'
  });

  // Swipe Gesture State
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const [exitDirection, setExitDirection] = useState(null); // 'left' | 'right' | 'up'
  const [photoIndex, setPhotoIndex] = useState(0);
  const messagesEndRef = useRef(null);

  // Show temporary toast notification
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2600);
  }, []);

  // Scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMatchId, matches, typingMatchId]);

  // Derived: Profiles available for Discovery
  const discoverQueue = useMemo(() => {
    const matchedProfileIds = new Set(matches.map((m) => m.profileId));
    return profiles.filter((p) => {
      if (swipedIds[p.id]) return false;
      if (matchedProfileIds.has(p.id)) return false;
      if (blockedIds.includes(p.id)) return false;
      if (filters.sameSchoolOnly && !p.sameSchool) return false;
      if (filters.gradYear !== 'All' && p.gradYear !== filters.gradYear) return false;
      if (filters.intent !== 'All' && p.intent !== filters.intent) return false;
      if (filters.major !== 'All' && p.major !== filters.major) return false;
      return true;
    });
  }, [profiles, swipedIds, matches, blockedIds, filters]);

  const currentCard = discoverQueue[0] || null;
  const nextCard = discoverQueue[1] || null;

  // Derived: Likes You (profiles who liked the user & haven't been matched/swiped/blocked)
  const likesYouList = useMemo(() => {
    const matchedProfileIds = new Set(matches.map((m) => m.profileId));
    return profiles.filter(
      (p) =>
        p.likedYou &&
        !swipedIds[p.id] &&
        !matchedProfileIds.has(p.id) &&
        !blockedIds.includes(p.id)
    );
  }, [profiles, swipedIds, matches, blockedIds]);

  const totalUnread = useMemo(
    () => matches.reduce((sum, m) => sum + (m.unread || 0), 0),
    [matches]
  );

  const uniqueMajors = useMemo(
    () => ['All', ...Array.from(new Set(profiles.map((p) => p.major)))],
    [profiles]
  );

  // Active Match object
  const activeMatch = matches.find((m) => m.id === activeMatchId) || null;
  const activeMatchProfile = activeMatch
    ? profiles.find((p) => p.id === activeMatch.profileId)
    : null;

  // Reset photo index when card changes
  useEffect(() => {
    setPhotoIndex(0);
  }, [currentCard?.id]);

  // Trigger Swipe Action
  const handleSwipe = useCallback(
    (profile, action) => {
      if (!profile) return;
      const dir = action === 'pass' ? 'left' : action === 'superlike' ? 'up' : 'right';
      setExitDirection(dir);

      setTimeout(() => {
        setSwipedIds((prev) => ({ ...prev, [profile.id]: action }));
        setHistory((prev) => [{ profileId: profile.id, action }, ...prev]);
        setExitDirection(null);
        setDragOffset({ x: 0, y: 0 });

        if (action === 'like' || action === 'superlike') {
          const isMatch = profile.likedYou || action === 'superlike' || Math.random() < 0.35;
          if (isMatch) {
            const newMatch = {
              id: `m-${Date.now()}`,
              profileId: profile.id,
              matchedAt: 'Just now',
              unread: 0,
              messages: []
            };
            setMatches((prev) => {
              if (prev.some((m) => m.profileId === profile.id)) return prev;
              return [newMatch, ...prev];
            });
            setMatchModalProfile(profile);
          } else if (action === 'superlike') {
            showToast(`Super Liked ${profile.name}! ⭐`, 'success');
          }
        }
      }, 240);
    },
    [showToast]
  );

  // Rewind Last Swipe
  const handleRewind = () => {
    if (history.length === 0) {
      showToast('Nothing to rewind yet!');
      return;
    }
    const [last, ...rest] = history;
    setHistory(rest);
    setSwipedIds((prev) => {
      const next = { ...prev };
      delete next[last.profileId];
      return next;
    });
    showToast('Brought back last profile!');
  };

  // Drag / Touch Handlers for Card Stack
  const handlePointerDown = (e) => {
    if (exitDirection) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX || e.touches?.[0]?.clientX || 0,
      y: e.clientY || e.touches?.[0]?.clientY || 0
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging || !currentCard) return;
    const clientX = e.clientX || e.touches?.[0]?.clientX || 0;
    const clientY = e.clientY || e.touches?.[0]?.clientY || 0;
    setDragOffset({
      x: clientX - dragStartRef.current.x,
      y: (clientY - dragStartRef.current.y) * 0.35
    });
  };

  const handlePointerUp = () => {
    if (!isDragging || !currentCard) return;
    setIsDragging(false);
    if (dragOffset.x > 105) {
      handleSwipe(currentCard, 'like');
    } else if (dragOffset.x < -105) {
      handleSwipe(currentCard, 'pass');
    } else if (dragOffset.y < -85) {
      handleSwipe(currentCard, 'superlike');
    } else {
      setDragOffset({ x: 0, y: 0 });
    }
  };

  // Send Message in Chat + Simulated Reply
  const handleSendMessage = (textOverride) => {
    const text = (textOverride ?? chatInput).trim();
    if (!text || !activeMatch || !activeMatchProfile) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: true
    };

    const targetMatchId = activeMatch.id;
    const targetProfile = activeMatchProfile;

    setMatches((prev) =>
      prev.map((m) =>
        m.id === targetMatchId
          ? { ...m, messages: [...m.messages, newMsg], unread: 0 }
          : m
      )
    );
    setChatInput('');

    // Simulate typing indicator and reply
    setTypingMatchId(targetMatchId);
    setTimeout(() => {
      const replyPool = targetProfile.replyPool || [
        'Haha I love that! Tell me more!',
        'Wait, we seriously need to grab coffee on campus soon.'
      ];
      const replyText = replyPool[Math.floor(Math.random() * replyPool.length)];
      const replyMsg = {
        id: `msg-r-${Date.now()}`,
        sender: 'them',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: true
      };
      setMatches((prev) =>
        prev.map((m) =>
          m.id === targetMatchId
            ? {
                ...m,
                messages: [...m.messages, replyMsg],
                unread: activeMatchId === targetMatchId ? 0 : (m.unread || 0) + 1
              }
            : m
        )
      );
      setTypingMatchId(null);
    }, 1400);
  };

  // Report / Unmatch / Block
  const handleUnmatch = (profileId) => {
    setBlockedIds((prev) => [...prev, profileId]);
    setMatches((prev) => prev.filter((m) => m.profileId !== profileId));
    if (activeMatchProfile?.id === profileId) setActiveMatchId(null);
    setSelectedProfile(null);
    showToast('Unmatched and hidden from your feed.');
  };

  const handleSubmitReport = () => {
    if (!reportTarget) return;
    handleUnmatch(reportTarget.id);
    setReportTarget(null);
    showToast(`Report submitted (${reportReason}). Thanks for keeping CampusSpark safe.`, 'success');
  };

  // Login Handler (Username & Password)
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const uname = loginUsername.trim().toLowerCase();
    const pwd = loginPassword;
    if (!uname || !pwd) {
      setAuthError('Please enter both username and password.');
      return;
    }
    const found = accounts.find(
      (acc) => acc.username.toLowerCase() === uname && acc.password === pwd
    );
    if (!found) {
      setAuthError('Invalid username or password. Create a new account or try Demo Mode.');
      return;
    }
    setAuthError('');
    setUserProfile((prev) => ({
      ...prev,
      name: found.name,
      username: found.username,
      age: Number(found.age) || 20,
      university: found.university,
      major: found.department,
      gradYear: found.gradYear || '2027'
    }));
    setView('app');
    showToast(`Welcome back, ${found.name.split(' ')[0]}!`, 'success');
  };

  // Sign Up Handler (Create New Account & persist in localStorage)
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    const { name, username, password, age, university, department, gradYear } = signupForm;
    const cleanName = name.trim();
    const cleanUsername = username.trim().toLowerCase();
    const cleanUniv = university.trim();
    const cleanDept = department.trim();

    if (!cleanName || !cleanUsername || !password || !age || !cleanUniv || !cleanDept) {
      setAuthError('Please fill out all required fields to create your account.');
      return;
    }
    if (Number(age) < 18) {
      setAuthError('You must be at least 18 years old to join CampusSpark.');
      return;
    }
    if (accounts.some((acc) => acc.username.toLowerCase() === cleanUsername)) {
      setAuthError('That username is already taken. Please choose another one.');
      return;
    }

    const newAccount = {
      name: cleanName,
      username: cleanUsername,
      password,
      age: Number(age),
      university: cleanUniv,
      department: cleanDept,
      gradYear: gradYear || '2027'
    };

    const updatedAccounts = [...accounts, newAccount];
    setAccounts(updatedAccounts);
    try {
      localStorage.setItem('campusspark_accounts', JSON.stringify(updatedAccounts));
    } catch {
      // ignore storage quota errors
    }

    setAuthError('');
    setUserProfile((prev) => ({
      ...prev,
      name: cleanName,
      username: cleanUsername,
      age: Number(age),
      university: cleanUniv,
      major: cleanDept,
      gradYear: gradYear || '2027'
    }));
    setLoginUsername('');
    setLoginPassword('');
    setView('app');
    showToast(`Account created! Welcome, ${cleanName.split(' ')[0]}!`, 'success');
  };

  // Open a match conversation
  const openMatchChat = (matchId) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, unread: 0 } : m))
    );
    setActiveMatchId(matchId);
    setActiveTab('chat');
  };

  // Reset all swipes
  const handleResetFeed = () => {
    setSwipedIds({});
    setHistory([]);
    setFilters({ sameSchoolOnly: false, gradYear: 'All', intent: 'All', major: 'All' });
    showToast('Discovery feed refreshed!');
  };

  // Custom styles for confetti animation
  const customStyles = `
    @keyframes confettiFall {
      0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(480px) rotate(720deg); opacity: 0; }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.97); }
      to { opacity: 1; transform: scale(1); }
    }
    .animate-fadeIn {
      animation: fadeIn 0.22s ease-out forwards;
    }
  `;

  // ============================================================================
  // RENDER: AUTH SCREEN
  // ============================================================================
  if (view === 'auth') {
    return (
      <div className={darkMode ? 'dark' : ''}>
        <style>{customStyles}</style>
        <div className="min-h-screen w-full bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center p-0 sm:p-6 transition-colors">
          <div className="relative w-full sm:max-w-[420px] min-h-screen sm:min-h-[820px] sm:rounded-[40px] bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden flex flex-col justify-between p-8 border border-zinc-200/80 dark:border-zinc-800">
            {/* Ambient gradient blobs */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-rose-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-orange-400/20 blur-3xl" />

            {/* Top bar */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CampusSparkLogo size={40} className="shadow-lg shadow-fuchsia-500/25 rounded-xl" />
                <span className="text-xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                  Campus<span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600">Spark</span>
                </span>
               <p className="fixed bottom-4 left-0 right-0 text-center text-xs text-gray-500 dark:text-gray-400 z-10 pointer-events-none">
  Made with  by <span className="font-semibold text-gray-900 dark:text-white">Mangesh</span>
</p>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:scale-105 transition"
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>

            {/* Center hero */}
            <div className="relative z-10 my-auto py-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-50 dark:bg-violet-500/15 text-fuchsia-600 dark:text-violet-300 text-xs font-bold mb-4">
                <GraduationCap className="w-3.5 h-3.5" />
                College Dating & Study Connections
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.12] mb-2">
                Find your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-fuchsia-600 to-violet-600">
                  campus spark
                </span>
                .
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed mb-5">
                Connect with students across majors and universities. Log in or create a new account to start matching.
              </p>

              {/* Login / Sign Up Segmented Tabs */}
              <div className="grid grid-cols-2 p-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError('');
                  }}
                  className={`py-2 rounded-xl text-xs font-bold transition ${
                    authMode === 'login'
                      ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signup');
                    setAuthError('');
                  }}
                  className={`py-2 rounded-xl text-xs font-bold transition ${
                    authMode === 'signup'
                      ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  Create Account
                </button>
              </div>

              {authMode === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-3">
                  <div className="relative">
                    <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <input
                      type="text"
                      value={loginUsername}
                      onChange={(e) => {
                        setLoginUsername(e.target.value);
                        if (authError) setAuthError('');
                      }}
                      placeholder="Username"
                      className="w-full pl-11 pr-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        if (authError) setAuthError('');
                      }}
                      placeholder="Password"
                      className="w-full pl-11 pr-11 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {authError && (
                    <p className="text-xs text-rose-500 font-medium px-1">{authError}</p>
                  )}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 via-fuchsia-600 to-violet-600 text-white font-bold text-sm shadow-lg shadow-fuchsia-500/25 hover:opacity-95 active:scale-[0.99] transition flex items-center justify-center gap-2"
                  >
                    Log In
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSignupSubmit} className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={signupForm.name}
                      onChange={(e) => {
                        setSignupForm({ ...signupForm, name: e.target.value });
                        if (authError) setAuthError('');
                      }}
                      placeholder="Full Name"
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 text-xs focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    />
                    <input
                      type="number"
                      min="18"
                      max="40"
                      value={signupForm.age}
                      onChange={(e) => {
                        setSignupForm({ ...signupForm, age: e.target.value });
                        if (authError) setAuthError('');
                      }}
                      placeholder="Age (18+)"
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 text-xs focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    />
                  </div>
                  <div className="relative">
                    <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
                    <input
                      type="text"
                      value={signupForm.username}
                      onChange={(e) => {
                        setSignupForm({ ...signupForm, username: e.target.value });
                        if (authError) setAuthError('');
                      }}
                      placeholder="Choose a Username"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 text-xs focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={signupForm.password}
                      onChange={(e) => {
                        setSignupForm({ ...signupForm, password: e.target.value });
                        if (authError) setAuthError('');
                      }}
                      placeholder="Create Password"
                      className="w-full pl-9 pr-10 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 text-xs focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="relative">
                    <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
                    <input
                      type="text"
                      value={signupForm.university}
                      onChange={(e) => {
                        setSignupForm({ ...signupForm, university: e.target.value });
                        if (authError) setAuthError('');
                      }}
                      placeholder="University / College Name"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 text-xs focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    />
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      value={signupForm.department}
                      onChange={(e) => {
                        setSignupForm({ ...signupForm, department: e.target.value });
                        if (authError) setAuthError('');
                      }}
                      placeholder="Department / Major"
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 text-xs focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    />
                  </div>
                  {authError && (
                    <p className="text-xs text-rose-500 font-medium px-1">{authError}</p>
                  )}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-500 via-fuchsia-600 to-violet-600 text-white font-bold text-sm shadow-lg shadow-fuchsia-500/25 hover:opacity-95 active:scale-[0.99] transition flex items-center justify-center gap-2"
                  >
                    Create Account & Start
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              <div className="flex items-center gap-3 my-4">
                <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                <span className="text-xs font-medium text-zinc-400">OR</span>
                <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
              </div>

              {/* Instant Demo Mode */}
              <button
                onClick={() => {
                  setView('app');
                  showToast('Welcome to Demo Mode! Start swiping', 'success');
                }}
                className="w-full py-3 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold text-sm shadow-md hover:opacity-90 active:scale-[0.99] transition flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400 dark:text-fuchsia-600" />
                Explore Demo Mode (Instant)
              </button>
            </div>

            <p className="relative z-10 text-center text-[11px] text-zinc-400 dark:text-zinc-500">
              Built for university students. Safe, private, and moderated.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER: ONBOARDING WIZARD
  // ============================================================================
  if (view === 'onboarding') {
    const toggleInterest = (id) => {
      setUserProfile((prev) => {
        const exists = prev.interests.includes(id);
        return {
          ...prev,
          interests: exists
            ? prev.interests.filter((x) => x !== id)
            : prev.interests.length < 6
            ? [...prev.interests, id]
            : prev.interests
        };
      });
    };

    return (
      <div className={darkMode ? 'dark' : ''}>
        <style>{customStyles}</style>
        <div className="min-h-screen w-full bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center p-0 sm:p-6">
          <div className="w-full sm:max-w-[420px] min-h-screen sm:min-h-[820px] sm:rounded-[40px] bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-2xl border border-zinc-200/80 dark:border-zinc-800 flex flex-col overflow-hidden">
            {/* Header with progress */}
            <div className="px-6 pt-6 pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center justify-between mb-3">
                <button
                  onClick={() =>
                    onboardingStep === 1 ? setView('auth') : setOnboardingStep((s) => s - 1)
                  }
                  className="p-2 -ml-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-bold text-rose-500 uppercase tracking-wider">
                  Step {onboardingStep} of 3
                </span>
                <button
                  onClick={() => setView('app')}
                  className="text-xs font-semibold text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  Skip
                </button>
              </div>
              <div className="w-full h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all duration-300"
                  style={{ width: `${(onboardingStep / 3) * 100}%` }}
                />
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {onboardingStep === 1 && (
                <>
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight">The Basics</h2>
                    <p className="text-xs text-zinc-500 mt-1">
                      Verified at <span className="font-semibold text-rose-500">{userProfile.university}</span>
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-zinc-500 uppercase">Full Name</label>
                      <input
                        value={userProfile.name}
                        onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                        className="mt-1 w-full px-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-zinc-500 uppercase">Age</label>
                        <input
                          type="number"
                          min="18"
                          max="35"
                          value={userProfile.age}
                          onChange={(e) =>
                            setUserProfile({ ...userProfile, age: Number(e.target.value) })
                          }
                          className="mt-1 w-full px-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-zinc-500 uppercase">Class Year</label>
                        <select
                          value={userProfile.gradYear}
                          onChange={(e) => setUserProfile({ ...userProfile, gradYear: e.target.value })}
                          className="mt-1 w-full px-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                        >
                          {GRAD_YEARS.map((y) => (
                            <option key={y} value={y}>
                              Class of {y}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-zinc-500 uppercase">Major</label>
                      <input
                        value={userProfile.major}
                        onChange={(e) => setUserProfile({ ...userProfile, major: e.target.value })}
                        className="mt-1 w-full px-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-zinc-500 uppercase">Campus Dorm / Area</label>
                      <input
                        value={userProfile.dorm}
                        onChange={(e) => setUserProfile({ ...userProfile, dorm: e.target.value })}
                        className="mt-1 w-full px-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                  </div>
                </>
              )}

              {onboardingStep === 2 && (
                <>
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight">Your Vibe</h2>
                    <p className="text-xs text-zinc-500 mt-1">
                      Pick up to 6 interests and what you’re looking for.
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-zinc-500 uppercase mb-2 block">
                      Dating Intent
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {INTENT_OPTIONS.map((intent) => (
                        <button
                          key={intent}
                          onClick={() => setUserProfile({ ...userProfile, intent })}
                          className={`px-4 py-3 rounded-2xl text-left text-sm font-semibold border transition ${
                            userProfile.intent === intent
                              ? 'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400'
                              : 'border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                          }`}
                        >
                          {intent}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-zinc-500 uppercase mb-2 block">
                      Interests ({userProfile.interests.length}/6)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {INTEREST_OPTIONS.map((item) => {
                        const selected = userProfile.interests.includes(item.id);
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            onClick={() => toggleInterest(item.id)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                              selected
                                ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                                : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {onboardingStep === 3 && (
                <>
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight">Prompts & Bio</h2>
                    <p className="text-xs text-zinc-500 mt-1">
                      Give people an easy way to start a conversation!
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-zinc-500 uppercase">Short Bio</label>
                      <textarea
                        rows={3}
                        value={userProfile.bio}
                        onChange={(e) => setUserProfile({ ...userProfile, bio: e.target.value })}
                        className="mt-1 w-full px-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none"
                      />
                    </div>
                    {userProfile.prompts.map((prompt, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-rose-50/60 dark:bg-zinc-800/70 border border-rose-100 dark:border-zinc-700 space-y-2"
                      >
                        <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                          {prompt.question}
                        </p>
                        <input
                          value={prompt.answer}
                          onChange={(e) => {
                            const updated = [...userProfile.prompts];
                            updated[idx] = { ...updated[idx], answer: e.target.value };
                            setUserProfile({ ...userProfile, prompts: updated });
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Footer CTA */}
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800">
              <button
                onClick={() => {
                  if (onboardingStep < 3) setOnboardingStep((s) => s + 1);
                  else {
                    setView('app');
                    showToast('Profile created! Ready to spark 🔥', 'success');
                  }
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-400 text-white font-bold text-sm shadow-lg shadow-rose-500/25 hover:opacity-95 transition"
              >
                {onboardingStep < 3 ? 'Next Step' : 'Start Discovering'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER: MAIN APPLICATION SHELL
  // ============================================================================
  return (
    <div className={darkMode ? 'dark' : ''}>
      <style>{customStyles}</style>
      <div className="min-h-screen w-full bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center p-0 sm:p-4 lg:p-6 transition-colors">
        {/* Centered App Container */}
        <div className="relative w-full sm:max-w-[430px] h-screen sm:h-[850px] sm:rounded-[40px] bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-2xl border-0 sm:border border-zinc-200/80 dark:border-zinc-800 flex flex-col overflow-hidden">
          {/* Toast Notification */}
          {toast && (
            <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-zinc-900/95 dark:bg-white/95 text-white dark:text-zinc-900 text-xs font-semibold shadow-xl animate-fadeIn whitespace-nowrap">
              {toast.message}
            </div>
          )}

          {/* Top Header */}
          {!(activeTab === 'chat' && activeMatchId) && (
            <header className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800/80 bg-white/90 dark:bg-zinc-900/90 backdrop-blur z-20 shrink-0">
              <div className="flex items-center gap-2">
                <CampusSparkLogo size={34} className="rounded-lg shadow-sm" />
                <span className="text-lg font-extrabold tracking-tight">
                  Campus<span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600">Spark</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                {activeTab === 'discover' && (
                  <button
                    onClick={() => setShowFilters(true)}
                    className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition relative"
                    aria-label="Filters"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    {(filters.sameSchoolOnly ||
                      filters.gradYear !== 'All' ||
                      filters.intent !== 'All' ||
                      filters.major !== 'All') && (
                      <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
                    )}
                  </button>
                )}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </header>
          )}

          {/* MAIN CONTENT AREA */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden relative bg-zinc-50/70 dark:bg-zinc-950/60">
            {/* ==================== TAB 1: DISCOVER ==================== */}
            {activeTab === 'discover' && (
              <div className="h-full flex flex-col p-4">
                {pausedProfile ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
                    <div className="w-16 h-16 rounded-3xl bg-amber-100 dark:bg-amber-500/20 text-amber-500 flex items-center justify-center mb-4">
                      <PauseCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Profile Paused</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                      You’re hidden from discovery right now. Good luck with finals!
                    </p>
                    <button
                      onClick={() => setPausedProfile(false)}
                      className="px-6 py-3 rounded-full bg-rose-500 text-white font-bold text-sm shadow-lg shadow-rose-500/25"
                    >
                      Resume Discovery
                    </button>
                  </div>
                ) : currentCard ? (
                  <>
                    {/* Card Stack */}
                    <div className="relative flex-1 min-h-[460px] select-none touch-none">
                      {/* Next Card Preview */}
                      {nextCard && (
                        <div className="absolute inset-0 rounded-3xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 scale-[0.95] translate-y-3 opacity-80 transition-all duration-300 pointer-events-none">
                          <img
                            src={nextCard.photos[0]}
                            alt={nextCard.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      {/* Active Swipeable Card */}
                      <div
                        onMouseDown={handlePointerDown}
                        onMouseMove={handlePointerMove}
                        onMouseUp={handlePointerUp}
                        onMouseLeave={handlePointerUp}
                        onTouchStart={handlePointerDown}
                        onTouchMove={handlePointerMove}
                        onTouchEnd={handlePointerUp}
                        style={{
                          transform: exitDirection
                            ? exitDirection === 'left'
                              ? 'translateX(-140%) rotate(-18deg)'
                              : exitDirection === 'right'
                              ? 'translateX(140%) rotate(18deg)'
                              : 'translateY(-130%) scale(0.95)'
                            : `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${
                                dragOffset.x * 0.045
                              }deg)`,
                          transition: isDragging
                            ? 'none'
                            : 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s',
                          opacity: exitDirection ? 0 : 1
                        }}
                        className="absolute inset-0 rounded-3xl overflow-hidden bg-zinc-900 shadow-xl cursor-grab active:cursor-grabbing"
                      >
                        {/* Photo */}
                        <img
                          src={currentCard.photos[photoIndex] || currentCard.photos[0]}
                          alt={currentCard.name}
                          className="w-full h-full object-cover pointer-events-none"
                        />

                        {/* Photo progress bars */}
                        {currentCard.photos.length > 1 && (
                          <div className="absolute top-3 left-3 right-3 flex gap-1.5 z-20">
                            {currentCard.photos.map((_, idx) => (
                              <button
                                key={idx}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPhotoIndex(idx);
                                }}
                                className={`h-1 flex-1 rounded-full transition-all ${
                                  idx === photoIndex ? 'bg-white' : 'bg-white/40'
                                }`}
                              />
                            ))}
                          </div>
                        )}

                        {/* Swipe Stamps */}
                        {dragOffset.x > 40 && (
                          <div className="absolute top-12 left-6 px-4 py-1.5 rounded-xl border-4 border-emerald-400 text-emerald-400 font-extrabold text-2xl tracking-wider -rotate-12 bg-black/20 backdrop-blur-sm z-20">
                            LIKE
                          </div>
                        )}
                        {dragOffset.x < -40 && (
                          <div className="absolute top-12 right-6 px-4 py-1.5 rounded-xl border-4 border-rose-500 text-rose-500 font-extrabold text-2xl tracking-wider rotate-12 bg-black/20 backdrop-blur-sm z-20">
                            PASS
                          </div>
                        )}
                        {dragOffset.y < -45 && (
                          <div className="absolute bottom-36 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-xl border-4 border-sky-400 text-sky-400 font-extrabold text-xl tracking-wider bg-black/20 backdrop-blur-sm z-20">
                            SUPER LIKE
                          </div>
                        )}

                        {/* Gradient Overlay */}
                        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none" />

                        {/* Card Info Overlay */}
                        <div className="absolute inset-x-0 bottom-0 p-5 text-white z-10">
                          <div className="flex items-end justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-semibold">
                                  {currentCard.sameSchool ? 'Same Campus' : currentCard.distance}
                                </span>
                                <span className="px-2.5 py-0.5 rounded-full bg-rose-500/80 backdrop-blur-md text-[11px] font-semibold">
                                  {currentCard.intent}
                                </span>
                              </div>
                              <h2 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                                {currentCard.name},{' '}
                                <span className="font-normal text-white/90">{currentCard.age}</span>
                              </h2>
                              <p className="text-xs text-white/85 flex items-center gap-1.5 mt-0.5">
                                <GraduationCap className="w-3.5 h-3.5" />
                                {currentCard.major} • ’{currentCard.gradYear.slice(2)}
                              </p>
                              <p className="text-xs text-white/75 flex items-center gap-1.5 mt-0.5">
                                <MapPin className="w-3.5 h-3.5" />
                                {currentCard.university} • {currentCard.dorm}
                              </p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProfile(currentCard);
                              }}
                              className="p-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition"
                              aria-label="View full profile"
                            >
                              <Info className="w-5 h-5" />
                            </button>
                          </div>

                          {/* Featured Prompt */}
                          {currentCard.prompts?.[0] && (
                            <div className="mt-3 p-3 rounded-2xl bg-white/15 backdrop-blur-md border border-white/15">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-rose-200">
                                {currentCard.prompts[0].question}
                              </p>
                              <p className="text-xs font-medium text-white mt-0.5 line-clamp-2">
                                {currentCard.prompts[0].answer}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Buttons */}
                    <div className="flex items-center justify-center gap-4 pt-4 pb-1 shrink-0">
                      <button
                        onClick={handleRewind}
                        className="w-12 h-12 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-amber-500 shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition"
                        aria-label="Rewind"
                      >
                        <RotateCcw className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleSwipe(currentCard, 'pass')}
                        className="w-14 h-14 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-rose-500 shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition"
                        aria-label="Pass"
                      >
                        <X className="w-7 h-7 stroke-[2.5]" />
                      </button>
                      <button
                        onClick={() => handleSwipe(currentCard, 'superlike')}
                        className="w-12 h-12 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sky-500 shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition"
                        aria-label="Super Like"
                      >
                        <Star className="w-5 h-5 fill-sky-500" />
                      </button>
                      <button
                        onClick={() => handleSwipe(currentCard, 'like')}
                        className="w-14 h-14 rounded-full bg-gradient-to-tr from-rose-500 to-orange-400 text-white shadow-lg shadow-rose-500/30 flex items-center justify-center hover:scale-110 active:scale-95 transition"
                        aria-label="Like"
                      >
                        <Heart className="w-7 h-7 fill-white" />
                      </button>
                    </div>
                  </>
                ) : (
                  /* Empty State */
                  <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
                    <div className="w-20 h-20 rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-500 flex items-center justify-center mb-4">
                      <Sparkles className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-extrabold mb-2">
                      You've seen everyone on campus for now!
                    </h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                      Check back after the next lecture or reset your filters to see more students.
                    </p>
                    <button
                      onClick={handleResetFeed}
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-orange-400 text-white font-bold text-sm shadow-lg shadow-rose-500/25 hover:opacity-95 transition"
                    >
                      Reset Feed & Filters
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ==================== TAB 2: LIKES YOU ==================== */}
            {activeTab === 'likes' && (
              <div className="p-4 space-y-4">
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight">Likes You</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {likesYouList.length}{' '}
                    {likesYouList.length === 1 ? 'student' : 'students'} already sparked on your profile.
                  </p>
                </div>

                {likesYouList.length === 0 ? (
                  <div className="py-20 text-center">
                    <Heart className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
                    <p className="font-bold text-sm">No new likes right now</p>
                    <p className="text-xs text-zinc-500 mt-1">
                      Keep swiping in Discover to get more matches!
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {likesYouList.map((p) => (
                      <div
                        key={p.id}
                        className="relative rounded-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 aspect-[3/4] shadow-md group cursor-pointer"
                        onClick={() => setSelectedProfile(p)}
                      >
                        <img
                          src={p.photos[0]}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                          Liked You
                        </div>
                        <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                          <p className="font-bold text-sm leading-tight">
                            {p.name.split(' ')[0]}, {p.age}
                          </p>
                          <p className="text-[11px] text-white/80 truncate">{p.major}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSwipe(p, 'pass');
                              }}
                              className="flex-1 py-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur flex items-center justify-center"
                            >
                              <X className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSwipe(p, 'like');
                              }}
                              className="flex-1 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 flex items-center justify-center shadow"
                            >
                              <Heart className="w-4 h-4 fill-white" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ==================== TAB 3: MATCHES & CHAT ==================== */}
            {activeTab === 'chat' && !activeMatchId && (
              <div className="p-4 space-y-5">
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight">Matches</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Your campus connections ready to chat.
                  </p>
                </div>

                {/* New Matches Horizontal Row */}
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                  {matches.map((m) => {
                    const p = profiles.find((x) => x.id === m.profileId);
                    if (!p) return null;
                    return (
                      <button
                        key={m.id}
                        onClick={() => openMatchChat(m.id)}
                        className="flex flex-col items-center gap-1.5 shrink-0 group"
                      >
                        <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-rose-500 to-orange-400">
                          <img
                            src={p.photos[0]}
                            alt={p.name}
                            className="w-16 h-16 rounded-full object-cover border-2 border-white dark:border-zinc-900"
                          />
                          {m.unread > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white dark:border-zinc-900">
                              {m.unread}
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-semibold truncate w-16">
                          {p.name.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Messages List */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 px-1">
                    Messages
                  </h3>
                  {matches.length === 0 ? (
                    <div className="py-16 text-center text-zinc-500 text-sm">
                      No matches yet. Start swiping in Discover!
                    </div>
                  ) : (
                    matches.map((m) => {
                      const p = profiles.find((x) => x.id === m.profileId);
                      if (!p) return null;
                      const lastMsg = m.messages[m.messages.length - 1];
                      return (
                        <button
                          key={m.id}
                          onClick={() => openMatchChat(m.id)}
                          className="w-full flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-rose-200 dark:hover:border-rose-900 transition text-left"
                        >
                          <img
                            src={p.photos[0]}
                            alt={p.name}
                            className="w-12 h-12 rounded-full object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-sm truncate">{p.name}</span>
                              <span className="text-[11px] text-zinc-400 shrink-0">
                                {lastMsg ? lastMsg.timestamp : m.matchedAt}
                              </span>
                            </div>
                            <p
                              className={`text-xs truncate mt-0.5 ${
                                m.unread > 0
                                  ? 'font-semibold text-zinc-900 dark:text-white'
                                  : 'text-zinc-500 dark:text-zinc-400'
                              }`}
                            >
                              {lastMsg
                                ? (lastMsg.sender === 'me' ? 'You: ' : '') + lastMsg.text
                                : 'New match! Say hi with an icebreaker 👋'}
                            </p>
                          </div>
                          {m.unread > 0 && (
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" />
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* ACTIVE CONVERSATION VIEW */}
            {activeTab === 'chat' && activeMatch && activeMatchProfile && (
              <div className="h-full flex flex-col bg-white dark:bg-zinc-900">
                {/* Chat Header */}
                <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveMatchId(null)}
                      className="p-1.5 -ml-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setSelectedProfile(activeMatchProfile)}
                      className="flex items-center gap-2.5 text-left"
                    >
                      <img
                        src={activeMatchProfile.photos[0]}
                        alt={activeMatchProfile.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-bold text-sm leading-tight">
                          {activeMatchProfile.name}
                        </p>
                        <p className="text-[11px] text-emerald-500 font-medium">
                          {activeMatchProfile.major} • Online
                        </p>
                      </div>
                    </button>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setReportTarget(activeMatchProfile)}
                      className="p-2 rounded-full text-zinc-400 hover:text-rose-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      title="Report"
                    >
                      <Flag className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleUnmatch(activeMatchProfile.id)}
                      className="p-2 rounded-full text-zinc-400 hover:text-rose-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      title="Unmatch / Block"
                    >
                      <Ban className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-zinc-50/60 dark:bg-zinc-950/50">
                  {activeMatch.messages.length === 0 && (
                    <div className="py-6 text-center space-y-4">
                      <img
                        src={activeMatchProfile.photos[0]}
                        alt={activeMatchProfile.name}
                        className="w-20 h-20 rounded-full object-cover mx-auto ring-4 ring-rose-500/20"
                      />
                      <div>
                        <p className="font-bold text-sm">
                          You matched with {activeMatchProfile.name}!
                        </p>
                        <p className="text-xs text-zinc-500 mt-1">
                          Break the ice with a prompt-inspired opener:
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        {getIcebreakers(activeMatchProfile).map((ice, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSendMessage(ice)}
                            className="px-4 py-2.5 rounded-2xl bg-white dark:bg-zinc-900 border border-rose-200 dark:border-rose-900/60 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition text-left"
                          >
                            “{ice}”
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeMatch.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.sender === 'me' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                          msg.sender === 'me'
                            ? 'bg-gradient-to-tr from-rose-500 to-orange-400 text-white rounded-br-sm'
                            : 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-bl-sm border border-zinc-100 dark:border-zinc-700'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-zinc-400 mt-1 flex items-center gap-1 px-1">
                        {msg.timestamp}
                        {msg.sender === 'me' && (
                          <CheckCheck className="w-3 h-3 text-sky-500" />
                        )}
                      </span>
                    </div>
                  ))}

                  {typingMatchId === activeMatch.id && (
                    <div className="flex items-start">
                      <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:150ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:300ms]" />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="p-3 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center gap-2 shrink-0"
                >
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={`Message ${activeMatchProfile.name.split(' ')[0]}...`}
                    className="flex-1 px-4 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim()}
                    className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-orange-400 text-white flex items-center justify-center disabled:opacity-40 shadow-md transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}

            {/* ==================== TAB 4: PROFILE & SETTINGS ==================== */}
            {activeTab === 'profile' && (
              <div className="p-4 space-y-5 pb-8">
                {/* Profile Hero Card */}
                <div className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-sm text-center">
                  <div className="relative w-24 h-24 mx-auto mb-3">
                    <img
                      src={userProfile.photos[0]}
                      alt={userProfile.name}
                      className="w-full h-full rounded-full object-cover ring-4 ring-rose-500/20"
                    />
                    <button
                      onClick={() => {
                        setOnboardingStep(1);
                        setView('onboarding');
                      }}
                      className="absolute bottom-0 right-0 p-2 rounded-full bg-rose-500 text-white shadow-md hover:scale-105 transition"
                      aria-label="Edit profile"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h2 className="text-xl font-extrabold">
                    {userProfile.name}, {userProfile.age}
                  </h2>
                  {userProfile.username && (
                    <p className="text-xs font-semibold text-zinc-400">@{userProfile.username}</p>
                  )}
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {userProfile.major} • Class of {userProfile.gradYear}
                  </p>
                  <p className="text-xs font-semibold text-rose-500 mt-1 flex items-center justify-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                    {userProfile.university}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
                    {userProfile.bio}
                  </p>
                  <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                    {userProfile.interests.map((i) => (
                      <InterestTag key={i} label={i} />
                    ))}
                  </div>
                </div>

                {/* Settings List */}
                <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 divide-y divide-zinc-100 dark:divide-zinc-800 overflow-hidden">
                  <button
                    onClick={() => {
                      setOnboardingStep(1);
                      setView('onboarding');
                    }}
                    className="w-full flex items-center justify-between p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/60 transition"
                  >
                    <div className="flex items-center gap-3">
                      <Camera className="w-5 h-5 text-rose-500" />
                      <div className="text-left">
                        <p className="text-sm font-semibold">Edit Profile & Prompts</p>
                        <p className="text-[11px] text-zinc-500">Update major, dorm, bio, and interests</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  </button>

                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <PauseCircle className="w-5 h-5 text-amber-500" />
                      <div className="text-left">
                        <p className="text-sm font-semibold">Pause my profile</p>
                        <p className="text-[11px] text-zinc-500">Hide during finals week</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setPausedProfile(!pausedProfile);
                        showToast(
                          !pausedProfile ? 'Profile paused.' : 'Profile active again!'
                        );
                      }}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                        pausedProfile ? 'bg-amber-500' : 'bg-zinc-200 dark:bg-zinc-700'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white shadow transform transition-transform ${
                          pausedProfile ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      {darkMode ? (
                        <Sun className="w-5 h-5 text-sky-400" />
                      ) : (
                        <Moon className="w-5 h-5 text-indigo-500" />
                      )}
                      <div className="text-left">
                        <p className="text-sm font-semibold">Dark Mode</p>
                        <p className="text-[11px] text-zinc-500">Easier on the eyes at 2 AM</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                        darkMode ? 'bg-rose-500' : 'bg-zinc-200 dark:bg-zinc-700'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white shadow transform transition-transform ${
                          darkMode ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="w-full flex items-center gap-3 p-4 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition"
                  >
                    <Trash2 className="w-5 h-5" />
                    <span className="text-sm font-semibold">Delete Account / Log Out</span>
                  </button>
                </div>
              </div>
            )}
          </main>

          {/* BOTTOM NAVIGATION BAR */}
          <nav className="px-4 py-2.5 bg-white/95 dark:bg-zinc-900/95 backdrop-blur border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-around shrink-0 z-20">
            {[
              { id: 'discover', label: 'Discover', icon: Flame },
              { id: 'likes', label: 'Likes', icon: Heart, badge: likesYouList.length },
              { id: 'chat', label: 'Chat', icon: MessageCircle, badge: totalUnread },
              { id: 'profile', label: 'Profile', icon: User }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id !== 'chat') setActiveMatchId(null);
                  }}
                  className={`relative flex flex-col items-center gap-1 px-4 py-1 rounded-2xl transition ${
                    isActive
                      ? 'text-rose-500'
                      : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
                  }`}
                >
                  <div className="relative">
                    <Icon
                      className={`w-6 h-6 transition-transform ${
                        isActive ? 'scale-110 fill-rose-500/15' : ''
                      }`}
                    />
                    {tab.badge > 0 && (
                      <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-bold">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* ==================== MODALS ==================== */}

          {/* Full Profile Modal */}
          <Modal
            isOpen={!!selectedProfile}
            onClose={() => setSelectedProfile(null)}
            title={selectedProfile ? `${selectedProfile.name}, ${selectedProfile.age}` : ''}
          >
            {selectedProfile && (
              <div className="p-5 space-y-5">
                <div className="grid grid-cols-2 gap-2">
                  {selectedProfile.photos.map((url, idx) => (
                    <img
                      key={idx}
                      src={url}
                      alt={selectedProfile.name}
                      className={`w-full rounded-2xl object-cover ${
                        idx === 0 ? 'col-span-2 h-64' : 'h-40'
                      }`}
                    />
                  ))}
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold">
                      {selectedProfile.intent}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5" />
                      {selectedProfile.major} • ’{selectedProfile.gradYear.slice(2)}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold flex items-center gap-1">
                      <Home className="w-3.5 h-3.5" />
                      {selectedProfile.dorm}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 pt-2 leading-relaxed">
                    {selectedProfile.bio}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {selectedProfile.prompts?.map((pr, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-rose-50/70 dark:bg-zinc-800/80 border border-rose-100 dark:border-zinc-700"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        {pr.question}
                      </p>
                      <p className="text-sm font-medium mt-1">{pr.answer}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                    Interests
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProfile.interests.map((i) => (
                      <InterestTag
                        key={i}
                        label={i}
                        shared={userProfile.interests.includes(i)}
                      />
                    ))}
                  </div>
                </div>

                {/* Safety Actions */}
                <div className="flex items-center justify-center gap-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <button
                    onClick={() => {
                      setReportTarget(selectedProfile);
                      setSelectedProfile(null);
                    }}
                    className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-rose-500"
                  >
                    <Flag className="w-3.5 h-3.5" /> Report
                  </button>
                  <button
                    onClick={() => handleUnmatch(selectedProfile.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-rose-500"
                  >
                    <Ban className="w-3.5 h-3.5" /> Block / Hide
                  </button>
                </div>
              </div>
            )}
          </Modal>

          {/* Celebratory "It's a Match!" Modal */}
          {matchModalProfile && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-6 animate-fadeIn">
              <div className="relative w-full max-w-sm rounded-[32px] bg-gradient-to-b from-rose-500 via-fuchsia-600 to-violet-700 p-7 text-white text-center overflow-hidden shadow-2xl">
                <ConfettiBurst />
                <div className="relative z-10">
                  <div className="flex justify-center mb-3">
                    <CampusSparkLogo size={46} className="shadow-xl rounded-2xl ring-2 ring-white/40" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-3">
                    <Sparkles className="w-3.5 h-3.5" /> CampusSpark Match
                  </span>
                  <h2 className="text-4xl font-extrabold tracking-tight mb-2">
                    It’s a Match!
                  </h2>
                  <p className="text-sm text-white/90 mb-6">
                    You and {matchModalProfile.name.split(' ')[0]} both sparked on each other.
                  </p>
                  <div className="flex items-center justify-center -space-x-4 mb-7">
                    <img
                      src={userProfile.photos[0]}
                      alt="You"
                      className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                    <img
                      src={matchModalProfile.photos[0]}
                      alt={matchModalProfile.name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                  </div>
                  <div className="space-y-2.5">
                    <button
                      onClick={() => {
                        const existing = matches.find(
                          (m) => m.profileId === matchModalProfile.id
                        );
                        setMatchModalProfile(null);
                        if (existing) openMatchChat(existing.id);
                      }}
                      className="w-full py-3.5 rounded-2xl bg-white text-rose-600 font-extrabold text-sm shadow-lg hover:bg-zinc-50 transition"
                    >
                      Send a Message
                    </button>
                    <button
                      onClick={() => setMatchModalProfile(null)}
                      className="w-full py-3 rounded-2xl bg-white/20 text-white font-bold text-sm hover:bg-white/30 transition"
                    >
                      Keep Swiping
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Smart Filters Modal */}
          <Modal
            isOpen={showFilters}
            onClose={() => setShowFilters(false)}
            title="Smart Filters"
          >
            <div className="p-5 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">Same Campus Only</p>
                  <p className="text-xs text-zinc-500">Only show {userProfile.university}</p>
                </div>
                <button
                  onClick={() =>
                    setFilters((f) => ({ ...f, sameSchoolOnly: !f.sameSchoolOnly }))
                  }
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                    filters.sameSchoolOnly ? 'bg-rose-500' : 'bg-zinc-200 dark:bg-zinc-700'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transform transition-transform ${
                      filters.sameSchoolOnly ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-zinc-500">
                  Graduation Year
                </label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['All', ...GRAD_YEARS].map((y) => (
                    <button
                      key={y}
                      onClick={() => setFilters((f) => ({ ...f, gradYear: y }))}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                        filters.gradYear === y
                          ? 'bg-rose-500 text-white border-rose-500'
                          : 'border-zinc-200 dark:border-zinc-700'
                      }`}
                    >
                      {y === 'All' ? 'Any Year' : `’${y.slice(2)}`}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-zinc-500">Intent</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['All', ...INTENT_OPTIONS].map((intent) => (
                    <button
                      key={intent}
                      onClick={() => setFilters((f) => ({ ...f, intent }))}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                        filters.intent === intent
                          ? 'bg-rose-500 text-white border-rose-500'
                          : 'border-zinc-200 dark:border-zinc-700'
                      }`}
                    >
                      {intent}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-zinc-500">Major</label>
                <select
                  value={filters.major}
                  onChange={(e) => setFilters((f) => ({ ...f, major: e.target.value }))}
                  className="mt-2 w-full px-4 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
                >
                  {uniqueMajors.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() =>
                    setFilters({
                      sameSchoolOnly: false,
                      gradYear: 'All',
                      intent: 'All',
                      major: 'All'
                    })
                  }
                  className="flex-1 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-sm font-bold"
                >
                  Reset
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="flex-1 py-3 rounded-2xl bg-rose-500 text-white text-sm font-bold shadow-md"
                >
                  Apply ({discoverQueue.length})
                </button>
              </div>
            </div>
          </Modal>

          {/* Report Modal */}
          <Modal
            isOpen={!!reportTarget}
            onClose={() => setReportTarget(null)}
            title="Report Profile"
          >
            <div className="p-5 space-y-4">
              <p className="text-xs text-zinc-500">
                Reports are confidential. Let us know why you’re reporting{' '}
                <span className="font-bold text-zinc-900 dark:text-white">
                  {reportTarget?.name}
                </span>
                .
              </p>
              <div className="space-y-2">
                {[
                  'Inappropriate behavior',
                  'Fake profile / not a student',
                  'Spam or scam',
                  'Harassment'
                ].map((reason) => (
                  <button
                    key={reason}
                    onClick={() => setReportReason(reason)}
                    className={`w-full px-4 py-3 rounded-2xl text-left text-sm font-medium border transition ${
                      reportReason === reason
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400'
                        : 'border-zinc-200 dark:border-zinc-700'
                    }`}
                  >
                    {reason}
                  </button>
                ))}
              </div>
              <button
                onClick={handleSubmitReport}
                className="w-full py-3 rounded-2xl bg-rose-500 text-white font-bold text-sm"
              >
                Submit Report & Block
              </button>
            </div>
          </Modal>

          {/* Delete / Logout Confirmation Modal */}
          <Modal
            isOpen={showDeleteConfirm}
            onClose={() => setShowDeleteConfirm(false)}
            title="Delete Account?"
          >
            <div className="p-5 space-y-4">
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                This will log you out and return to the sign-in screen. In Demo Mode, all matches reset cleanly on refresh.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-sm font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    setView('auth');
                    showToast('Signed out of CampusSpark.');
                  }}
                  className="flex-1 py-3 rounded-2xl bg-rose-500 text-white text-sm font-bold"
                >
                  Confirm
                </button>
              </div>
            </div>
          </Modal>
        </div>
      </div>
    </div>
  );
}
