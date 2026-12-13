export type Experience = {
  period: string;
  role: string;
  company: string;
  summary: string;
};

export type Photo = {
  title: string;
  location: string;
  year: string;
  src: string;
  alt: string;
  className: string;
};

export const site = {
  name: 'Lokesh Vennapu',
  shortName: 'LV',
  title: 'Student at NIT Jalandhar',
  tagline: 'Undergraduate researcher building AI systems, tinkering with experiments, and writing blogs about what I learn.',
  intro: 'I am Lokesh, an undergraduate researcher pursuing a B.Tech. at NIT Jalandhar, focused on building AI systems from first principles and sharing what I learn. My work explores Reinforcement Learning, Large Language Models - driven by hands-on experiments, open-source code, and technical blogs.',
  email: 'vennapu.lokesh@gmail.com',
  location: 'India',
  availability: 'Open to interesting conversations and collaborations.',
  socials: [
    { label: 'GitHub', handle: '@lokeshvennapu', href: 'https://github.com/lokeshvennapu' },
    { label: 'LinkedIn', handle: 'Vennapu Satya Sai Lokesh', href: 'https://www.linkedin.com/in/lokesh-vennapu/' },
    { label: 'X', handle: '@lokeshvennapu_7', href: 'https://x.com/lokeshvennapu_7' },
    { label: 'Instagram', handle: '@lokeshvennapu', href: 'https://www.instagram.com/lokeshvennapu' },
    { label: 'Email', handle: 'Say hello', href: 'mailto:vennapu.lokesh@gmail.com' }
  ]
};

export const experience: Experience[] = [
  {
    period: 'Nov 2025 — now',
    role: 'Member of AI-Team',
    company: 'Google Developers Group on Campus - NIT Jalandhar',
    summary: 'Organized hands-on technical workshops for Machine Learning and Modern AI'
  }
];

export const education = [
  { period: '2025 — 2029', title: 'B.Tech in Electronics and VLSI Engineering', place: 'Dr. B.R. Ambedkar National Institute of Technology, Jalandhar' },
  ];

export const skills = [
  'Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Reinforcement Learning',
  'Large Language Models', 'Inference Optimization', 'Generative Models'
];

export const certifications = [
  { title: 'A very real certificate placeholder', issuer: 'Open Learning Institute', year: '2025' },
  { title: 'Another future credential', issuer: 'Independent Study', year: '2024' }
];

export const photos: Photo[] = [
  { title: 'Quiet geometry', location: 'New Delhi', year: '2025', src: '/media/photo-01.svg', alt: 'Abstract blue and orange geometric composition', className: 'photo-a' },
  { title: 'After the rain', location: 'Jalandhar', year: '2025', src: '/media/photo-02.svg', alt: 'Soft green landscape after rain', className: 'photo-b' },
  { title: 'A study in red', location: 'Amritsar', year: '2024', src: '/media/photo-03.svg', alt: 'Red architectural study with a circular form', className: 'photo-c' },
  { title: 'Passing through', location: 'Chandigarh', year: '2024', src: '/media/photo-04.svg', alt: 'Sunlight passing through a warm orange window', className: 'photo-d' },
  { title: 'Small worlds', location: 'Ludhiana', year: '2023', src: '/media/photo-05.svg', alt: 'Close-up abstract texture in blue and cream', className: 'photo-e' },
  { title: 'The long way home', location: 'Punjab', year: '2023', src: '/media/photo-06.svg', alt: 'A winding road through a blue landscape', className: 'photo-f' }
];
