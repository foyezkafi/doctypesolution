export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  iconName: string;
  subservices: string[];
  techUsed: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "SaaS Dashboard" | "E-Commerce" | "Travel & Map" | "Custom Software";
  description: string;
  longDescription: string;
  stats: { label: string; value: string }[];
  tags: string[];
  mainColor: string;
  accentColor: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  feedback: string;
  stars: number;
  avatar: string;
}

export interface TechItem {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Tools / Other";
  rating: number; // 1-5 representation
  description: string;
  iconName: string;
  colorClass: string;
}

