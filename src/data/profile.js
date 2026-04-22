export const profile = {
  name: 'Shrikhar Pilla',
  role: 'B.Tech Artificial Intelligence Student',
  location: 'Hyderabad, Telangana',
  photo: `${process.env.PUBLIC_URL}/profile-picture.jpeg`,
  phone: '+91 7093393230',
  email: {
    personal: 'shrikharp2206@gmail.com',
    college: 'se23uari092@mahindrauniversity.edu.in',
  },
  summary:
    'Artificial Intelligence student with a strong foundation in machine learning, deep learning, data analysis, and full-stack project building.',
  about:
    'I am pursuing B.Tech in Artificial Intelligence at Mahindra University, Hyderabad, with a CGPA of 9.07. My work focuses on applying machine learning and software engineering to practical problems, from predictive maintenance and legal document intelligence to game systems and self-supervised learning for astrophysical images.',
  education: {
    institution: 'Mahindra University, Hyderabad',
    degree: 'B.Tech in Artificial Intelligence',
    duration: '2023 - 2027',
    cgpa: '9.07',
  },
  researchInterests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Time-Series Analysis',
    'Natural Language Processing',
    'Self-Supervised Learning',
    'Data Visualization',
  ],
  skills: [
    'C',
    'Python',
    'Java',
    'MATLAB',
    'SQL',
    'Scikit-learn',
    'Pandas',
    'NumPy',
    'Matplotlib',
    'Seaborn',
    'TensorFlow',
    'PyTorch',
    'Hugging Face',
    'Flask',
    'React',
    'Machine Learning',
    'Deep Learning',
    'Data Analysis',
    'OOP',
    'Feature Engineering',
  ],
  leadership: [
    'Placement Coordinator for the 2027 batch, coordinating student-recruiter communication and recruitment timelines.',
    'Event Coordinator for Aether, managing logistics, schedules, budgets, and team coordination for the flagship university fest.',
    'Vice Head of Artfelt Club from 2024 to 2025, leading creative events and student teams.',
  ],
  strengths: [
    'Problem Solving',
    'Analytical Thinking',
    'Team Leadership',
    'Budgeting',
    'Project Scheduling',
    'Collaborative Delivery',
  ],
};

export const projects = [
  // Replace each placeholder GitHub URL after you create or find the project repositories.
  {
    title: 'Predictive Maintenance for Aerospace Turbofan Engines',
    initials: 'PM',
    type: 'Machine Learning',
    description:
      'Built an end-to-end ML pipeline to predict Remaining Useful Life using the NASA CMAPSS dataset, with clustering, classification, regression, and multi-sensor data fusion across FD001-FD004.',
    tech: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/your-username/predictive-maintenance-turbofan',
  },
  {
    title: 'Legal-BERT for Automated Contract Clause Classification',
    initials: 'LB',
    type: 'NLP Full-Stack App',
    description:
      'Fine-tuned Legal-BERT on the LEDGAR dataset to classify contract clauses into 8 legal categories, then built a Flask and React app for real-time PDF and image-based contract analysis.',
    tech: ['Python', 'PyTorch', 'Hugging Face', 'Flask', 'React'],
    github: 'https://github.com/your-username/legal-bert-contract-classification',
  },
  {
    title: 'Modular Java Arcade System and Brick Blast Engine',
    initials: 'BB',
    type: 'Java Game Engine',
    description:
      'Designed an extensible arcade platform using OOP principles, dynamic UI panel management, collision detection, and real-time event handling for a physics-based Brick Blast game.',
    tech: ['Java', 'Swing', 'AWT', 'OOP'],
    github: 'https://github.com/your-username/java-arcade-brick-blast',
  },
  {
    title: 'LenSiam: Self-Supervised Learning on Gravitational Lens Images',
    initials: 'LS',
    type: 'Ongoing Research Project',
    description:
      'Built a SimSiam-based Siamese network to learn representations from unlabeled astrophysical data and predict key parameters such as Einstein radius using ResNet architectures and GPU acceleration.',
    tech: ['Python', 'PyTorch', 'torchvision', 'ResNet'],
    github: 'https://github.com/your-username/lensiam-gravitational-lens',
  },
];
