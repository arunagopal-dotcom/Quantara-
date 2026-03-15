export interface Course {
  id: string;
  name: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  shortDescription: string;
  fullDescription: string;
  price: number;
  tools: string[];
  modules: string[];
  outcomes: string[];
  projects: string[];
}

export interface Lead {
  name: string;
  email: string;
  phone: string;
  profession: string;
  experience: string;
  courseInterest: string;
  preferredTime: string;
  type: 'Student' | 'Corporate';
  companyName?: string;
  projectType?: string;
  projectDescription?: string;
}

export interface Tutor {
  id: string;
  name: string;
  designation: string;
  education: string;
  previousCompanies: string[];
  expertise: string;
  image: string;
}

export interface Founder {
  name: string;
  role: string;
  education: string;
  background: string;
  image: string;
}
