
import project1 from '../assets/projects/chick.png';
import project2 from '../assets/projects/chatbot.png';
export const projects = [
  {
    id: 1,
    title: 'FreshChick – Online Chicken Store',
    description:
      'A Online Chicken web app with product listings, cart,JWT authentication, and an admin dashboard.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    image: project1,
    github: 'https://github.com/',
    live: 'https://chickfrontend.vercel.app/home',
  },
  {
    id: 2,
    title: 'AROBo –Chat and  Voice AI Boat',
    description:
      ' Chat and Voice AI developed using Claude api Sonnet 4.6 Model. Realtime answers from AI',
    tags: ['React', 'Node.js', 'Claude API'],
    image: project2,
    github: 'https://github.com/',
    live: 'https://arobofrotend.vercel.app/',
  },
  {
    id: 3,
    title: 'TaskFlow – Project Manager',
    description:
      'Trello-inspired drag-and-drop project manager with boards, cards, real-time updates, and role-based access control.',
    tags: ['React', 'Express', 'MongoDB', 'DnD Kit'],
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=80',
    github: 'https://github.com/',
    live: '#',
  },
];

export const skills = [
  { name: 'MongoDB',    level: 88, icon: '🍃' },
  { name: 'Express.js', level: 85, icon: '⚡' },
  { name: 'React.js',   level: 90, icon: '⚛️' },
  { name: 'Node.js',    level: 87, icon: '🟢' },
  { name: 'JavaScript', level: 92, icon: '🟡' },
  { name: 'REST APIs',  level: 88, icon: '🔗' },
  { name: 'Git & GitHub', level: 85, icon: '🐙' },
  { name: 'Tailwind CSS', level: 82, icon: '🎨' },
];

export const socialLinks = [
  { label: 'GitHub',   url: 'https://github.com/abdaal',    icon: 'github' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/abdaal', icon: 'linkedin' },
  { label: 'Twitter',  url: 'https://twitter.com/@ali_abdaal18',   icon: 'twitter' },
  { label: 'Email',    url: 'aabdaal02@gmail.com',      icon: 'email' },
];