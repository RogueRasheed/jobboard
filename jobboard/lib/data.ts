import { Job } from '@/types/job';

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'Tech Corp',
    location: 'Remote',
    salary: '$80,000 - $120,000',
    type: 'Full-time',
    description: 'We are looking for a skilled frontend developer...',
    requirements: ['React', 'TypeScript', 'Next.js'],
    postedDate: new Date('2024-01-15')
  },
  {
    id: '2',
    title: 'Backend Developer',
    company: 'DataWorks',
    location: 'New York, NY',
    salary: '$95,000 - $130,000',
    type: 'Full-time',
    description: 'Design and build scalable backend services and APIs.',
    requirements: ['Node.js', 'Express', 'PostgreSQL', 'REST APIs'],
    postedDate: new Date('2024-02-10')
  },
  {
    id: '3',
    title: 'Full Stack Engineer',
    company: 'BrightApps',
    location: 'Hybrid (San Francisco, CA)',
    salary: '$110,000 - $150,000',
    type: 'Full-time',
    description: 'Work across the stack on customer-facing features and internal tools.',
    requirements: ['React', 'Node.js', 'TypeScript', 'GraphQL'],
    postedDate: new Date('2024-03-05')
  },
  {
    id: '4',
    title: 'DevOps Engineer',
    company: 'CloudScale',
    location: 'Remote',
    salary: '$100,000 - $140,000',
    type: 'Full-time',
    description: 'Improve CI/CD pipelines, monitoring, and infrastructure automation.',
    requirements: ['Docker', 'Kubernetes', 'Terraform', 'AWS'],
    postedDate: new Date('2024-04-01')
  },
  {
    id: '5',
    title: 'UX Designer',
    company: 'Pixel & Co.',
    location: 'Austin, TX',
    salary: '$75,000 - $105,000',
    type: 'Contract',
    description: 'Create user-centered designs, prototypes, and design systems.',
    requirements: ['Figma', 'User Research', 'Prototyping', 'UI Design'],
    postedDate: new Date('2024-05-20')
  },
  {
    id: '6',
    title: 'Data Scientist',
    company: 'InsightLab',
    location: 'Boston, MA',
    salary: '$115,000 - $160,000',
    type: 'Full-time',
    description: 'Build predictive models and drive data-driven product decisions.',
    requirements: ['Python', 'pandas', 'scikit-learn', 'SQL', 'ML'],
    postedDate: new Date('2024-06-15')
  },
  {
    id: '7',
    title: 'Marketing Coordinator',
    company: 'GreenLeaf Media',
    location: 'Chicago, IL',
    salary: '$50,000 - $68,000',
    type: 'Full-time',
    description: 'Support marketing campaigns, content scheduling, and analytics.',
    requirements: ['Content creation', 'Google Analytics', 'SEO', 'Communication'],
    postedDate: new Date('2024-06-25')
  },
  {
    id: '8',
    title: 'Restaurant Manager',
    company: "Riverside Bistro",
    location: 'Portland, OR',
    salary: '$45,000 - $60,000',
    type: 'Full-time',
    description: 'Oversee daily operations, staff scheduling, and customer service.',
    requirements: ['Team leadership', 'Inventory management', 'POS systems'],
    postedDate: new Date('2024-07-03')
  },
  {
    id: '9',
    title: 'Graphic Designer (Freelance)',
    company: 'Studio Nova',
    location: 'Remote',
    salary: '$30 - $60 / hour',
    type: 'Remote',
    description: 'Produce marketing assets, branding materials, and social graphics.',
    requirements: ['Adobe Creative Suite', 'Branding', 'Illustration'],
    postedDate: new Date('2024-07-12')
  },
  {
    id: '10',
    title: 'Civil Engineer',
    company: 'MetroBuild',
    location: 'Denver, CO',
    salary: '$85,000 - $110,000',
    type: 'Full-time',
    description: 'Design and manage infrastructure and public works projects.',
    requirements: ['AutoCAD', 'Project management', 'Structural analysis'],
    postedDate: new Date('2024-07-20')
  },
  {
    id: '11',
    title: 'Customer Support Specialist',
    company: 'HappyHome',
    location: 'Remote (US)',
    salary: '$18 - $25 / hour',
    type: 'Part-time',
    description: 'Provide product support, troubleshoot, and maintain customer happiness.',
    requirements: ['CRM experience', 'Communication', 'Empathy'],
    postedDate: new Date('2024-07-28')
  },
  {
    id: '12',
    title: 'High School Math Teacher',
    company: 'Lincoln High School',
    location: 'Sacramento, CA',
    salary: '$48,000 - $72,000',
    type: 'Full-time',
    description: 'Teach Algebra, Geometry, and prepare students for standardized tests.',
    requirements: ['Teaching credential', 'Classroom management', 'Lesson planning'],
    postedDate: new Date('2024-08-05')
  },
  {
    id: '13',
    title: 'Retail Store Supervisor',
    company: 'CornerMart',
    location: 'Miami, FL',
    salary: '$35,000 - $45,000',
    type: 'Full-time',
    description: 'Manage store operations, merchandising, and a small team of associates.',
    requirements: ['Customer service', 'Merchandising', 'Cash handling'],
    postedDate: new Date('2024-08-12')
  },
  {
    id: '14',
    title: 'Physiotherapist',
    company: 'Wellness Plus Clinic',
    location: 'Seattle, WA',
    salary: '$70,000 - $95,000',
    type: 'Full-time',
    description: 'Provide rehabilitation, treatment plans, and patient education.',
    requirements: ['Licensed physiotherapist', 'Manual therapy', 'Patient assessment'],
    postedDate: new Date('2024-08-20')
  },
  {
    id: '15',
    title: 'Seasonal Event Coordinator',
    company: 'CityFest Organizers',
    location: 'Santa Monica, CA',
    salary: '$20 - $28 / hour',
    type: 'Contract',
    description: 'Plan and execute seasonal events, vendor coordination, and onsite logistics.',
    requirements: ['Event planning', 'Vendor relations', 'Onsite coordination'],
    postedDate: new Date('2024-08-25')
  }
];

export const categories = [
  { id: '1', name: 'Engineering', jobCount: 12, icon: '⚙️', color: 'primary' },
  { id: '2', name: 'Design', jobCount: 7, icon: '🎨', color: 'secondary' },
  { id: '3', name: 'Product', jobCount: 6, icon: '📊', color: 'success' },
  { id: '4', name: 'Marketing', jobCount: 2, icon: '📈', color: 'warning' },
  { id: '5', name: 'Sales', jobCount: 6, icon: '💼', color: 'info' },
  { id: '6', name: 'Finance', jobCount: 5, icon: '💰', color: 'error' },
  { id: '7', name: 'HR', jobCount: 3, icon: '👥', color: 'primary' },
  { id: '8', name: 'Operations', jobCount: 7, icon: '🚚', color: 'secondary' },
];

export const featuredCompanies = [
  { id: '1', name: 'TechCorp', jobCount: 24, industry: 'Technology' },
  { id: '2', name: 'DesignStudio', jobCount: 12, industry: 'Design' },
  { id: '3', name: 'DataSystems', jobCount: 18, industry: 'Data' },
  { id: '4', name: 'ProductLabs', jobCount: 8, industry: 'Product' },
  { id: '5', name: 'CloudTech', jobCount: 15, industry: 'Cloud' },
  { id: '6', name: 'AnalyticsPro', jobCount: 11, industry: 'Analytics' },
];