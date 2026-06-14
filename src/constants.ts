import { Course, Faculty, Topper, Testimonial } from './types';

export const COURSES: Course[] = [
  {
    id: 'secondary-school',
    name: 'Secondary Education & Coaching (Class 7th, 8th, 9th & 10th)',
    duration: '1 Year Full Program',
    fees: '₹15,999',
    timing: '4:00 PM - 7:00 PM',
    benefits: ['Coaching for 7th, 8th, 9th & 10th Boards', 'Experienced Board Educators', 'Weekly Performance Checks', 'Detailed NCERT Worksheets'],
    description: 'Transforming fundamentals for secondary students. Specially designed batches focusing on individual scores, conceptual depth, and academic confidence in all core subjects.',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'science-coaching',
    name: 'Senior Secondary Science (Class 11th & 12th Science)',
    duration: '1 Year Program',
    fees: '₹15,999',
    timing: '3:00 PM - 6:00 PM',
    benefits: ['Physics under PhD Teacher (Sharma Ji)', 'Comprehensive Physics, Chemistry & Biology', 'Lab-centric Concept Practical Explanations', 'Special Doubt Clearing Slots'],
    description: 'Premier academic track for 11th and 12th grade Science students in Ajmer. Exceptional study material designed to ace board examinations and competitive baselines with expert tutoring.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'commerce-coaching',
    name: 'Senior Secondary Commerce (Class 11th & 12th Commerce)',
    duration: '1 Year Program',
    fees: '₹15,999',
    timing: '3:30 PM - 6:30 PM',
    benefits: ['Dedicated Accounts & Economics Coaches', 'Business Studies Mastery Sessions', 'Previous 10 Years Solved Papers', 'Career Counselling for Professional Streams'],
    description: 'Empowering future business minds. Complete interactive tutoring for 11th and 12th commerce students covering accountancy, economics, business studies, and foundational maths with high board scores.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'career-counselling',
    name: 'Unified Tutoring & Career Counselling',
    duration: 'Continuous Mentorship',
    fees: 'Free Resource',
    timing: 'Flexible / Weekend batches',
    benefits: ['Direct Career Roadmap Planning', 'Interactive Goal Setting Sessions', 'Parent-Student Joint Guidance Sessions', 'Post-Board Guidance on Engineering/Medical/Commerce fields'],
    description: 'Professional career counseling guidance tailored to help students in Ajmer recognize their unique strengths, navigate secondary board choices, and choose winning modern career tracks.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2000&auto=format&fit=crop'
  }
];

export const TOPPERS: Topper[] = [
  {
    name: 'Excellence Board Topper',
    rank: '98.2% Secondary Board',
    score: 'Shiksha Merit Batch',
    course: '10th Secondary Boards',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFLTouFzrgQmUBkptsK_sec-09NDckI2_3V1KAgxQuWcv7r9NbNNAdmtjrfntdYAQtWhsH8xBWHIHmv1vSgAuN0k-Fx1b2JIrJZuD0WvIQpTAMxrYLXAu2vwblqJWQlrUUwkmdl4fBL-4c=s680-w680-h510-rw'
  },
  {
    name: 'Physics Excellence Merit',
    rank: '95.6% Science stream',
    score: 'Top Physics Scorer (100/100)',
    course: '12th Science',
    image: 'https://i.pravatar.cc/150?u=shikshaTopper1'
  },
  {
    name: 'Commerce Top Ranker',
    rank: '96.8% Commerce Board',
    score: 'Perfect Accounts Score',
    course: '12th Commerce',
    image: 'https://i.pravatar.cc/150?u=shikshaTopper2'
  }
];

export const FACULTY: Faculty[] = [
  {
    name: 'Sharma Ji',
    qualification: 'Ph.D. in Physics',
    experience: '5+ Years of Academic Excellence',
    subject: 'Physics & Senior Science Head',
    image: 'https://i.pravatar.cc/150?u=sharmaji'
  },
  {
    name: 'Mrs. Ritu Sen',
    qualification: 'M.Com, B.Ed (Accountancy Specialist)',
    experience: '8+ Years teaching Senior Commerce',
    subject: 'Accountancy & Business Studies',
    image: 'https://i.pravatar.cc/150?u=ritus'
  },
  {
    name: 'Mr. Pankaj Vyas',
    qualification: 'M.Sc. Mathematics',
    experience: '6+ Years mentoring Board streams',
    subject: 'Mathematics & Mental Ability',
    image: 'https://i.pravatar.cc/150?u=pankajv'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Yash Vardhan Rathore',
    course: 'Class 12th Board Student',
    text: 'Learning Physics under Sharma Ji made everything so easy! The simple practical examples helped me secure top grades in my secondary boards.'
  },
  {
    name: 'Mahendra Kumar Solanki',
    course: 'Parent',
    text: 'The Shiksha Institute has completely transformed my daughters approach to learning. The weekly updates and career counselling sessions are amazing.'
  }
];
