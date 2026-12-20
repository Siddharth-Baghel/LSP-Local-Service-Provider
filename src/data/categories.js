export const CATEGORIES = [
  {
    id: 'creative',
    name: 'Creative',
    shortName: 'Creative',
    icon: 'Palette',
    accent: '#5B4B8A',
    accentBg: '#F5F3FA',
    defaultEngagement: 'project',
    description: 'Brand identity, photography, motion editing, digital product design, and storytelling.',
    subcategories: [
      'Graphic Designer',
      'Photographer',
      'Video Editor',
      'Content Creator',
      'UI/UX Designer',
    ],
  },
  {
    id: 'technical',
    name: 'Technical',
    shortName: 'Technical',
    icon: 'Code2',
    accent: '#1A2250',
    accentBg: '#F1F3FA',
    defaultEngagement: 'project',
    description: 'Web and mobile engineering, workstation repairs, networking, and local IT support.',
    subcategories: [
      'Web Developer',
      'Mobile App Developer',
      'Computer Technician',
      'IT Support',
    ],
  },
  {
    id: 'education',
    name: 'Education',
    shortName: 'Education',
    icon: 'GraduationCap',
    accent: '#0F766E',
    accentBg: '#F0FDFA',
    defaultEngagement: 'booking',
    description: 'Home tutors, music lessons, language coaching, and hands-on coding mentors.',
    subcategories: [
      'Home Tutor',
      'Music Teacher',
      'Language Trainer',
      'Coding Instructor',
    ],
  },
  {
    id: 'personal',
    name: 'Personal Services',
    shortName: 'Personal',
    icon: 'Sparkles',
    accent: '#9A3412',
    accentBg: '#FFF7ED',
    defaultEngagement: 'booking',
    description: 'Bridal and editorial makeup, skincare, personal fitness training, and yoga instruction.',
    subcategories: [
      'Makeup Artist',
      'Beautician',
      'Fitness Trainer',
      'Yoga Instructor',
    ],
  },
  {
    id: 'skilled',
    name: 'Skilled Services',
    shortName: 'Skilled',
    icon: 'Wrench',
    accent: '#1E3A5F',
    accentBg: '#F0F6FA',
    defaultEngagement: 'booking',
    description: 'Licensed electricians, plumbers, carpenters, vehicle mechanics, and AC technicians.',
    subcategories: [
      'Electrician',
      'Plumber',
      'Carpenter',
      'Mechanic',
      'AC Technician',
    ],
  },
  {
    id: 'events',
    name: 'Event Services',
    shortName: 'Events',
    icon: 'CalendarHeart',
    accent: '#7C2D53',
    accentBg: '#FDF2F7',
    defaultEngagement: 'project',
    description: 'Full-service event planning, wedding photography, venue decor, and regional catering.',
    subcategories: [
      'Event Planner',
      'Wedding Photographer',
      'Decorator',
      'Caterer',
    ],
  },
];

export const POPULAR_SEARCHES = [
  'Web Developer',
  'Electrician',
  'Photographer',
  'Home Tutor',
  'Yoga Instructor',
  'AC Technician',
  'UI/UX Designer',
  'Wedding Photographer',
];

export function getCategoryById(id) {
  return CATEGORIES.find((cat) => cat.id === id) || null;
}

export function getCategoryName(id) {
  return getCategoryById(id)?.name || 'General';
}
