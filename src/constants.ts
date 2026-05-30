import { Course, Faculty, Topper, Testimonial } from './types';

export const COURSES: Course[] = [
  {
    id: 'jee',
    name: 'IIT-JEE (Main + Advanced)',
    duration: '1 & 2 Year Programs',
    fees: 'Starting ₹45,000',
    timing: '8:00 AM - 1:00 PM',
    benefits: ['Detailed Theory', 'Daily Practice Papers', 'Periodic Mock Tests', 'Doubt Clearing Sessions'],
    description: 'Premier coaching for engineering aspirants with focus on conceptual depth and problem-solving speed.',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'neet',
    name: 'NEET / Medical Excellence',
    duration: '1 & 2 Year Programs',
    fees: 'Starting ₹42,000',
    timing: '2:00 PM - 7:00 PM',
    benefits: ['NCERT Focused Learning', 'Biology Specialization', 'Regular Performance Reviews', 'Access to Digital Library'],
    description: 'Transforming medical aspirants into future doctors through expert guidance in Physics, Chemistry, and Biology.',
    image: 'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'boards',
    name: 'Class 9th to 12th Boards',
    duration: 'Full Academic Session',
    fees: 'Starting ₹15,000',
    timing: '4:00 PM - 8:00 PM',
    benefits: ['Foundation Building', 'Regular Class Tests', 'Parent-Teacher Interaction', 'Comprehensive Notes'],
    description: 'Strong foundation for secondary and senior secondary students to excel in board examinations and beyond.',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=2000&auto=format&fit=crop'
  }
];

export const TOPPERS: Topper[] = [
  {
    name: 'Rahul Sharma',
    rank: 'AIR 456',
    score: '99.8 Percentile',
    course: 'JEE Advanced',
    image: 'https://i.pravatar.cc/150?u=rahul'
  },
  {
    name: 'Priya Verma',
    rank: 'Score 685/720',
    score: 'NEET UG Selected',
    course: 'NEET',
    image: 'https://i.pravatar.cc/150?u=priya'
  },
  {
    name: 'Amit Gupta',
    rank: '96.4%',
    score: 'CBSE Board Merit',
    course: 'Class 12th',
    image: 'https://i.pravatar.cc/150?u=amit'
  }
];

export const FACULTY: Faculty[] = [
  {
    name: 'Dr. S. K. Jain',
    qualification: 'Ph.D. in Physics',
    experience: '15+ Years',
    subject: 'Physics',
    image: 'https://i.pravatar.cc/150?u=jain'
  },
  {
    name: 'Mrs. Rekha Yadav',
    qualification: 'M.Sc. B.Ed (Gold Medalist)',
    experience: '12+ Years',
    subject: 'Biology',
    image: 'https://i.pravatar.cc/150?u=rekha'
  },
  {
    name: 'Mr. Vivek Rathore',
    qualification: 'B.Tech (IIT Kanpur)',
    experience: '10+ Years',
    subject: 'Mathematics',
    image: 'https://i.pravatar.cc/150?u=vivek'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Suresh Choudhary',
    course: 'JEE Aspirant',
    text: 'AJMER CAREER ACADEMY changed my perspective on Physics. The teachers are incredibly helpful and always ready to clear doubts.'
  },
  {
    name: 'Anita Devi',
    course: 'Parent',
    text: 'We are very happy with the progress our son has made. The regular test reports kept us informed and encouraged.'
  }
];
