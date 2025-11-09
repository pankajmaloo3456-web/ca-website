export enum CourseCategory {
  CA = 'CA',
  CS = 'CS',
  CMA = 'CMA',
}

export interface Faculty {
  id: string;
  name: string;
  imageUrl: string;
  bio: string;
  specialization: string[];
}

export interface SyllabusModule {
  module: string;
  topics: string[];
}

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  subject: string;
  faculty: Faculty;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  imageUrl:string;
  description: string;
  demoVideoUrl?: string;
  syllabus?: SyllabusModule[];
  validity: string;
  views: string;
  language: string;
  deviceCompatibility: string[];
  courseType: 'Regular' | 'Fast-track' | 'Exam Oriented';
}

export interface Combo {
  id: string;
  title: string;
  courses: Course[];
  price: number;
  originalPrice: number;
  imageUrl: string;
}

export interface CartItem {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  quantity: number;
  type: 'course' | 'combo';
  facultyName?: string; // For courses
  includedCourses?: string[]; // For combos
}

export interface SuccessStory {
  name: string;
  achievement: string;
  quote: string;
  imageUrl: string;
}

export interface Review {
  courseId: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}