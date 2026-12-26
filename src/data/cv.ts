/** All text of the CV. Edit this file to change the website. */

export const person = {
  name: 'Nguyen Phuong Tai',
  role: 'Android Product Engineer',
  city: 'Ho Chi Minh City',
  email: 'tai.nguyenphuong12@gmail.com',
  linkedinName: 'Tai Nguyen',
  linkedin: 'https://www.linkedin.com/in/tai-nguyen-8305ba245/',
  github: 'https://github.com/phuongtai2003',
  /** File name inside `public/`. */
  cvFile: 'Nguyen-Phuong-Tai-CV.pdf',
  summary:
    'Four years in mobile, now focused on Android with Kotlin, Jetpack Compose and Kotlin Multiplatform.',
  about:
    'I am driven by curiosity and a strong desire to grow, with a solid foundation in Kotlin, Java and Flutter, and in data structures, algorithms and object-oriented programming.',
};

export interface SkillGroup {
  name: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    name: 'Android',
    items: ['Kotlin', 'Java', 'Kotlin Multiplatform', 'Jetpack Compose', 'Coroutines', 'Flow', 'Dagger Hilt'],
  },
  { name: 'System design', items: ['Clean Architecture', 'MVVM', 'MVI', 'Multi-module projects'] },
  {
    name: 'Platform',
    items: [
      'Firebase Cloud Messaging',
      'Crashlytics',
      'Firebase App Tester',
      'Remote Config',
      'LaunchDarkly',
      'Mixpanel',
    ],
  },
  { name: 'CI/CD', items: ['GitHub Actions', 'Jenkins', 'AWS CodeBuild', 'TeamCity'] },
  { name: 'Flutter', items: ['Dart', 'Bloc', 'Cubit', 'Provider', 'GetIt', 'Melos'] },
];

export interface Job {
  company: string;
  title: string;
  period: string;
  note?: string;
  current?: boolean;
  highlights?: string[];
  points: string[];
}

export const jobs: Job[] = [
  {
    company: 'GFT Technologies APAC',
    title: 'Android Engineer',
    period: 'April 2026 – Present',
    note: 'Contractor',
    current: true,
    points: [
      'Work on site with a banking client in Thailand, building Android features for a new virtual bank.',
      'Delivered the full lending experience: KYC, document upload, fund transfer, disbursement, repayment and debt restructuring.',
      'Propose plans to move selected features from native Android and iOS logic to KMP, decouple feature modules, reduce app size and improve the image cache.',
      'Use AI-assisted engineering workflows, such as extracting Figma components and parsing project context, in line with modern Android app architecture.',
    ],
  },
  {
    company: 'GoTymeX',
    title: 'Android Developer',
    period: 'January 2025 – April 2026',
    highlights: ['50% fewer API calls', '20% faster load time'],
    points: [
      'Developed a multi-module mobile app with Jetpack Compose for the UI and Kotlin Multiplatform for business logic.',
      'Worked with product owners, designers and backend teams on high-impact features such as the home screen, notification center and notification preferences.',
      'Took part in technical design sessions and analysed trade-offs.',
      'Used offline-first design to halve the number of API calls and improve the user experience.',
      'Aligned with other feature teams to centralize business logic and resources, which cut the load time of our features by 20%.',
    ],
  },
  {
    company: 'PCA ITS',
    title: 'Flutter Developer',
    period: 'May 2024 – December 2024',
    points: [
      'Developed and maintained a Flutter e-commerce app for Android and iOS.',
      'Architected the app structure and took part in designing features such as cart, product search and notification management.',
      'Talked directly with product owners and stakeholders from diverse backgrounds to turn business needs into a technical product.',
      'Contributed to sprint planning, stand-ups and retrospectives in an Agile team.',
    ],
  },
  {
    company: 'DI4L',
    title: 'Intern Mobile Developer',
    period: 'January 2023 – April 2024',
    points: [
      'Developed mobile apps with Flutter and native Android (Kotlin).',
      'Worked closely with backend developers and QA teams to integrate APIs and ship high-quality products.',
      'Gathered requirements from customers, gave them updates and acted on their feedback.',
      'Followed Agile Scrum, with daily stand-ups, sprint planning and retrospectives.',
    ],
  },
];

export const education = {
  degree: 'Bachelor in Software Engineering',
  school: 'Ton Duc Thang University',
  period: '2021 – 2025',
  result: 'CGPA 8.52',
};

export const certifications = [
  {
    name: 'IELTS General Training, 7.5 overall',
    detail: 'Listening 7.5, Reading 9.0, Writing 6.5, Speaking 7.5',
    date: 'December 2024',
  },
  {
    name: 'The Complete 2021 Flutter Development Bootcamp with Dart',
    detail: undefined,
    date: 'July 2022',
  },
];

export const projects = {
  motif: {
    name: 'Motif',
    url: 'https://github.com/phuongtai2003/motif-android-app',
    status: 'In development',
    text: 'An offline Android app that generates interactive UI components with an on-device Gemma model, and shows the prompt that would get each one from an AI tool.',
    tech: ['Kotlin', 'Jetpack Compose', 'LiteRT-LM', 'Hilt', 'Navigation 3', 'Multi-module'],
  },
  skills: {
    name: 'Tai Android Skills',
    url: 'https://github.com/phuongtai2003/tai-android-skills',
    text: 'Nine Claude Code skills that take an Android feature from the first idea to code that is tested and checked for security problems, and one more that runs them in one go. Each step ends in a file you can read, correct and approve.',
    steps: ['Explore', 'Requirements', 'Clarification', 'Design', 'Splitting', 'Planning', 'Implementation', 'Testing', 'Security testing'],
    tech: ['Claude Code', 'Kotlin', 'Shell'],
  },
};
