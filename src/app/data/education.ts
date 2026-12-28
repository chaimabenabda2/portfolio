interface Degree {
  title: string;
  school: string;
  period: string;
  note?: string;
}
export const degrees: Degree[] = [
  {
    title: 'Master of Data Science & Decision Making Engineering',
    school: 'ENET’Com, Tunisia',
    period: '2021–2024',
    note: 'Master thesis conducted at HTWK Leipzig.',
  },
  {
    title: 'Pre-Engineering Studies — Mathematics and Physics',
    school: 'IPEIS Sfax, Tunisia',
    period: '2019–2021',
  },
];
export const qualifications = [
  {
    title: 'Certifications',
    items: [
      'CDOSS Machine Learning with Python',
      'Microsoft Azure AI Fundamentals',
      'Microsoft Azure Data Fundamentals',
    ],
  },
  {
    title: 'Languages',
    items: ['English · C1, IELTS', 'French · Fluent', 'German · Limited working proficiency'],
  },
];
