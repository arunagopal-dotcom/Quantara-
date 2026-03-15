import { Course, Tutor, Founder } from './types';

export const COURSES: Course[] = [
  {
    id: 'ds-program',
    name: 'Data Science Program',
    duration: '6 Months',
    level: 'Beginner',
    shortDescription: 'Master the fundamentals of data analysis, statistics, and predictive modeling.',
    fullDescription: 'Our comprehensive Data Science program is designed to take you from zero to industry-ready. You will learn how to extract insights from data and build predictive models that drive business value.',
    price: 1200,
    tools: ['Python', 'Pandas', 'NumPy', 'SQL', 'Tableau', 'Scikit-Learn'],
    modules: [
      'Module 1 – Python for Data Science',
      'Module 2 – Statistics & Probability',
      'Module 3 – Data Analysis & Visualization',
      'Module 4 – Database Management (SQL)',
      'Module 5 – Machine Learning Fundamentals',
      'Module 6 – Capstone Project'
    ],
    outcomes: [
      'Build end-to-end data pipelines',
      'Perform advanced statistical analysis',
      'Create interactive dashboards',
      'Deploy machine learning models'
    ],
    projects: [
      'E-commerce Customer Segmentation',
      'Stock Market Price Prediction',
      'Healthcare Fraud Detection'
    ]
  },
  {
    id: 'ml-specialization',
    name: 'Machine Learning Specialization',
    duration: '4 Months',
    level: 'Intermediate',
    shortDescription: 'Deep dive into supervised, unsupervised, and reinforcement learning algorithms.',
    fullDescription: 'This specialization focuses on the mathematical foundations and practical implementation of state-of-the-art machine learning algorithms.',
    price: 1500,
    tools: ['Python', 'Scikit-Learn', 'XGBoost', 'PyTorch', 'Keras'],
    modules: [
      'Module 1 – Advanced Linear Algebra',
      'Module 2 – Supervised Learning Algorithms',
      'Module 3 – Unsupervised Learning & Clustering',
      'Module 4 – Neural Networks & Deep Learning',
      'Module 5 – Reinforcement Learning',
      'Module 6 – ML Ops & Deployment'
    ],
    outcomes: [
      'Implement complex ML algorithms from scratch',
      'Optimize model performance using hyperparameter tuning',
      'Understand deep learning architectures',
      'Master ML deployment workflows'
    ],
    projects: [
      'Autonomous Vehicle Path Planning',
      'Natural Language Sentiment Analyzer',
      'Recommendation System for Streaming'
    ]
  },
  {
    id: 'ai-engineering',
    name: 'AI Engineering Program',
    duration: '8 Months',
    level: 'Advanced',
    shortDescription: 'Build and deploy large-scale AI systems using LLMs, Computer Vision, and NLP.',
    fullDescription: 'The ultimate program for those looking to lead AI initiatives. Learn to build production-grade AI applications using the latest technologies.',
    price: 2500,
    tools: ['Python', 'TensorFlow', 'OpenCV', 'HuggingFace', 'LangChain', 'Docker'],
    modules: [
      'Module 1 – Deep Learning Architectures',
      'Module 2 – Computer Vision & Image Processing',
      'Module 3 – Natural Language Processing (NLP)',
      'Module 4 – Generative AI & LLMs',
      'Module 5 – AI System Design & Scalability',
      'Module 6 – Industry-Scale AI Projects'
    ],
    outcomes: [
      'Build and fine-tune Large Language Models',
      'Develop real-time computer vision systems',
      'Architect scalable AI backends',
      'Master Generative AI workflows'
    ],
    projects: [
      'Custom LLM for Enterprise Knowledge',
      'Real-time Object Detection System',
      'AI-Powered Content Generation Platform'
    ]
  }
];

export const TUTORS: Tutor[] = [
  {
    id: '1',
    name: 'Dr. Ananya Sharma',
    designation: 'Senior AI Scientist',
    education: 'PhD in AI, IIT Bombay',
    previousCompanies: ['Google', 'Microsoft Research'],
    expertise: 'Deep Learning & NLP',
    image: 'https://picsum.photos/seed/tutor1/400/400'
  },
  {
    id: '2',
    name: 'Vikram Malhotra',
    designation: 'Lead Data Engineer',
    education: 'M.Tech, IIT Delhi',
    previousCompanies: ['Amazon', 'Uber'],
    expertise: 'Big Data & ML Ops',
    image: 'https://picsum.photos/seed/tutor2/400/400'
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    designation: 'Data Science Consultant',
    education: 'MBA, IIM Bangalore',
    previousCompanies: ['McKinsey', 'Deloitte'],
    expertise: 'Business Analytics',
    image: 'https://picsum.photos/seed/tutor3/400/400'
  },
  {
    id: '4',
    name: 'Rajesh Gupta',
    designation: 'Computer Vision Expert',
    education: 'MS, Stanford University',
    previousCompanies: ['Tesla', 'NVIDIA'],
    expertise: 'Computer Vision & Robotics',
    image: 'https://picsum.photos/seed/tutor4/400/400'
  }
];

export const FOUNDERS: Founder[] = [
  {
    name: 'Arjun Varma',
    role: 'Co-Founder & CEO',
    education: 'B.Tech IIT Madras, MBA IIM Ahmedabad',
    background: 'Ex-Google Product Manager with 15+ years in AI strategy.',
    image: 'https://picsum.photos/seed/founder1/400/400'
  },
  {
    name: 'Dr. Kavita Rao',
    role: 'Co-Founder & CTO',
    education: 'PhD in Machine Learning, IIT Kanpur',
    background: 'Former Lead Scientist at IBM Watson with 20+ patents in AI.',
    image: 'https://picsum.photos/seed/founder2/400/400'
  }
];

export const PARTNERS = [
  'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
  'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
  'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
  'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
  'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tesla_Motors_logo.svg'
];
