import { Course, Faculty, Topper, Testimonial } from './types';

export const COURSES: Course[] = [
  {
    id: 'ias-ras',
    name: 'IAS & RAS Career Foundation Program',
    duration: '1 Year Full Program',
    fees: '₹15,999',
    timing: '8:00 AM - 12:00 PM',
    benefits: ['Classes under Certified Mentors', 'Regular Prelims & Mains Answer Writing', 'Monthly General Studies Tests', 'Detailed Study Materials'],
    description: 'Transforming competitive dreams into reality. Specially designed batches focusing on General Studies, current affairs, writing drills, and civil services analytical thinking.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'ssc-exams',
    name: 'SSC (CGL, CHSL, MTS) & Government Jobs',
    duration: '1 Year Program',
    fees: '₹15,999',
    timing: '9:00 AM - 1:00 PM',
    benefits: ['Quantitative Aptitude special batch', 'Mock Tests & Speed Tests', 'Doubt Clearing Sessions', 'Detailed General Awareness Cover'],
    description: 'Complete syllabus coverage for all Central & State government clerical and management recruitments with high-speed shortcut trick techniques.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'police-constable-si',
    name: 'Police Recruitment Exam Coaching (SI & Constable)',
    duration: '1 Year Program',
    fees: '₹15,999',
    timing: '2:00 PM - 6:00 PM',
    benefits: ['Physical Training Guidance', 'Rajasthan General Knowledge mastery', 'Interactive Daily Quizzes', 'Previous 15 Years papers solved'],
    description: 'Special exam-focused training for young patriots aiming to join Rajasthan Police as SI or Constables. Excellent faculty guidance paired with strong discipline.',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'teacher-patwari',
    name: 'Teacher Recruitment (REET/Grade) & Patwari Prep',
    duration: '1 Year Full Preparation',
    fees: '₹15,999',
    timing: '4:00 PM - 8:00 PM',
    benefits: ['Teaching methodology classes', 'Complete General Knowledge syllabus', 'Regular OMR practice tests', 'Specialised revision booklets'],
    description: 'Top-tier syllabus coaching designed to secure state teacher recruitment exams and revenue department Patwari exams, utilizing robust mock analysis and experienced guidance.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2000&auto=format&fit=crop'
  }
];

export const TOPPERS: Topper[] = [
  {
    name: 'Aditya Raj',
    rank: 'IAS Selected (AIR 14)',
    score: 'Panorama Pride Civil Streams',
    course: 'IAS Prep Program',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFFEwthIgAWig4GN6-2U7PHWiPG8cohodyaTekXvBDGvJyLkTgKWkC_7XPwp6WWVDY38xzjkcwLz-JmSbLb4crNRHDGbQP5RHbvbrEEGE-nUQOMJ3Tkt3Hl5Pe4av95Jx5kyWlIMA=s680-w680-h510-rw'
  },
  {
    name: 'Meera Kanwar',
    rank: 'RAS Topper (Rank 18)',
    score: 'Rajasthan Administrative Excellence',
    course: 'RAS Foundation Program',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFAVHVjtAOcW0XTBTQXVwSFZPKh7AjeQWVoCmflIHWVL1aRj3IrQsKShzGYxBRoXiqvqOL9gJ8EdxV3-AWuTFoJov2ZbkVTst0qVHEdWD11o67QhOk2Na4gAHdLSELnDbqqExkipA=s680-w680-h510-rw'
  },
  {
    name: 'Rohan Rathore',
    rank: 'Sub-Inspector (SI) Merit',
    score: 'Top Physical & Written Scorer',
    course: 'Police Exam Preparation',
    image: 'https://i.pravatar.cc/150?u=panoramaTopper1'
  }
];

export const FACULTY: Faculty[] = [
  {
    name: 'Sharma Ji',
    qualification: 'IAS Exam Qualified & Civil Mentor',
    experience: '5+ Years of Competitive Excellence',
    subject: 'IAS & Civil Services Head',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAGvBHkw3fB_U9dlnFii6jQOGbb8pwVcrWqYCsZHsd5L3rj9ed4jdf72Q5-1HRaKVG7fl_Er3S17jouWepK3sn0_kxXvqRSW6DktJTgEGuZ1vT-M3ARf_Ug9Vq_FE98iIg6waYeRyJIlg84=s680-w680-h510-rw'
  },
  {
    name: 'Mr. Devendra Singh',
    qualification: 'RAS Officer & Guest Lecturer',
    experience: '8+ Years Competitive Mentorship',
    subject: 'Rajasthan History, Polity & Geography',
    image: 'https://i.pravatar.cc/150?u=devendras'
  },
  {
    name: 'Ms. Pooja Chaudhary',
    qualification: 'M.A. Public Administration, UGC NET',
    experience: '6+ Years Teaching Government Aspirants',
    subject: 'Political Science & Teaching Methodologies',
    image: 'https://i.pravatar.cc/150?u=poojac'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Dinesh Kumar Bairwa',
    course: 'IAS Aspirant',
    text: 'Learning from Sharma Ji made my UPSC dreams logical! The detailed Mains answer-writing advice was pivotal for my daily confidence.'
  },
  {
    name: 'Savitri Kanwar',
    course: 'Parent',
    text: 'Panorama Coaching Institute provides absolute focus on government recruitment exams. Highly satisfied with their dedicated study materials.'
  }
];
