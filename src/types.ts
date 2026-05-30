export interface Topper {
  name: string;
  rank: string;
  score: string;
  course: string;
  image: string;
}

export interface Course {
  id: string;
  name: string;
  duration: string;
  fees: string;
  timing: string;
  benefits: string[];
  description: string;
  image: string;
}

export interface Faculty {
  name: string;
  qualification: string;
  experience: string;
  subject: string;
  image: string;
}

export interface Testimonial {
  name: string;
  text: string;
  course: string;
  image?: string;
}
