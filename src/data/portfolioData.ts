export type PhotoSlotId =
  | 'hero-portrait'
  | 'about-event'
  | 'project-01'
  | 'project-02'
  | 'project-03'
  | 'project-04';

export interface SkillItem {
  number: string;
  title: string;
  description: string;
  focusAreas: string[];
  iconName: 'compass' | 'users' | 'clipboard';
}

export interface ProjectItem {
  id: PhotoSlotId;
  number: string;
  title: string;
  year: string;
  role: string;
  organization?: string;
  layoutVariant: 'featured' | 'split-reverse' | 'spotlight' | 'compact';
  summary: string;
  description: string;
  responsibilities: string[];
  highlightNote?: string;
  /**
   * Ganti path di bawah ini dengan foto dokumentasi asli Anda di folder /public/images/
   * Contoh: '/images/kuliah-umum-mice-2026.jpg'
   * Jika file belum tersedia, tampilan placeholder editorial akan otomatis digunakan.
   */
  imageUrl: string;
  imageAlt: string;
  suggestedFilename: string;
}

export const PERSONAL_INFO = {
  name: 'Frisda Ambarningrum',
  brandMark: 'Frisda Ambarningrum',
  subtitle: 'Aspiring Event Professional | MICE Student at Politeknik Negeri Jakarta',
  introduction:
    'An enthusiastic MICE student with a strong interest in event planning, project coordination, and professional event experiences. Passionate about learning, collaborating, and creating meaningful experiences through the event industry.',
  tagline: 'Creating Experiences, Connecting People, Making Events Meaningful.',
  institution: 'Politeknik Negeri Jakarta (PNJ)',
  program: 'Meeting, Incentive, Convention, and Exhibition (MICE)',
  interests: [
    'Event Management',
    'Event Planning',
    'Event Operational Management',
    'Talent & Guest Coordination',
    'Exhibition Management',
  ],
  /**
   * Ganti path foto profil portrait Anda di sini (simpan file di /public/images/frisda-portrait.jpg).
   */
  heroPortraitUrl: '/assets/aistudio/image_07e08660.png',
  heroPortraitSuggestedFile: 'public/assets/aistudio/image_07e08660.png',
  /**
   * Ganti path foto dokumentasi aktivitas event untuk bagian About di sini.
   */
  aboutPhotoUrl: '/src/assets/images/about_event_coordination_1795883461251.jpg',
  aboutPhotoSuggestedFile: 'public/images/about-event.jpg',
  aboutParagraphs: [
    'Halo, saya Frisda Ambarningrum, mahasiswa Program Studi Meeting, Incentive, Convention, and Exhibition (MICE) di Politeknik Negeri Jakarta.',
    'Saya memiliki ketertarikan dalam dunia event management, khususnya pada perencanaan acara, koordinasi tim, serta pengelolaan operasional event. Melalui pengalaman kepanitiaan, organisasi, dan berbagai proyek akademik, saya terus mengembangkan kemampuan komunikasi, kerja sama, problem solving, dan profesionalisme.',
    'Bagi saya, setiap event bukan hanya tentang menyelenggarakan sebuah acara, tetapi juga tentang menciptakan pengalaman dan memberikan kesan yang bermakna.',
  ],
  contact: {
    headline: "Let's Create Something Meaningful.",
    subheadline:
      "Have a project, collaboration, or opportunity in mind? I'd love to connect with you.",
    email: 'ambrngrm@gmail.com',
    instagramHandle: '@ambrngrm',
    instagramUrl: 'https://www.instagram.com/ambrngrm?evlk=MXFwa2ljeWV5dGRl&utm_source=qr',
    linkedinLabel: 'Frida Ambarningrum',
    linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Frida%20Ambarningrum',
  },
  footerText: '© 2026 Frisda Ambarningrum. Designed with purpose.',
};

export const SKILLS_DATA: SkillItem[] = [
  {
    number: '01',
    title: 'Event Planning & Management',
    description:
      'Kemampuan dalam menyusun konsep acara, perencanaan program, rundown, dan kebutuhan penyelenggaraan event.',
    focusAreas: ['Concept Development', 'Program & Rundown', 'Production Requirements'],
    iconName: 'compass',
  },
  {
    number: '02',
    title: 'Communication & Coordination',
    description:
      'Kemampuan berkomunikasi, berkoordinasi dengan berbagai pihak, serta membangun hubungan profesional dengan talent, peserta, dan stakeholder.',
    focusAreas: ['Talent & Guest Liaison', 'Stakeholder Relations', 'Cross-Division Alignment'],
    iconName: 'users',
  },
  {
    number: '03',
    title: 'Event Operational Management',
    description:
      'Kemampuan memahami alur operasional acara, koordinasi lapangan, pengelolaan kebutuhan event, serta penanganan kendala selama pelaksanaan.',
    focusAreas: ['On-Site Flow', 'Field Coordination', 'Real-Time Problem Solving'],
    iconName: 'clipboard',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'project-01',
    number: '01',
    title: 'Kuliah Umum MICE 2026',
    year: '2026',
    role: 'Talent Officer',
    organization: 'Politeknik Negeri Jakarta',
    layoutVariant: 'featured',
    summary:
      'Managing end-to-end talent coordination for speakers, moderators, and MCs in an academic MICE forum.',
    description:
      'Contributed to the preparation of an academic event by managing talent coordination, including speakers, moderators, and MCs. Involved in communication, talent requirements, and coordination to support the success of the event.',
    responsibilities: [
      'Coordinating speakers, moderators, and MCs.',
      'Managing talent communication and requirements.',
      'Supporting talent preparation and event coordination.',
      'Collaborating with the organizing committee to ensure smooth event execution.',
    ],
    highlightNote: 'Academic MICE Conference · Speaker & Stage Talent Protocol',
    imageUrl: '/src/assets/images/project_kuliah_umum_mice_1795883460554.jpg',
    imageAlt: 'Kuliah Umum MICE 2026 event documentation',
    suggestedFilename: 'public/images/project-01-kuliah-umum-2026.jpg',
  },
  {
    id: 'project-02',
    number: '02',
    title: 'Ethorams Cup 2024',
    year: '2024',
    role: 'Advisor & Person in Charge',
    layoutVariant: 'split-reverse',
    summary:
      'Providing strategic supervision, cross-division alignment, and operational problem-solving from planning to execution.',
    description:
      'Responsible for providing guidance, supervision, and coordination throughout the event preparation and execution process. Worked closely with the organizing committee to ensure each division performed its responsibilities effectively and the event achieved its objectives.',
    responsibilities: [
      'Providing guidance, input, and recommendations to the organizing committee.',
      'Supervising the overall event preparation and execution.',
      "Monitoring each division's responsibilities and progress.",
      'Helping resolve operational challenges and providing solutions.',
      'Coordinating with the event leader and all divisions.',
    ],
    highlightNote: 'Committee Oversight · Cross-Divisional Supervision',
    imageUrl: '/src/assets/images/project_ethorams_cup_2024_1795883462473.jpg',
    imageAlt: 'Ethorams Cup 2024 documentation',
    suggestedFilename: 'public/images/project-02-ethorams-cup-2024.jpg',
  },
  {
    id: 'project-03',
    number: '03',
    title: 'Ambision 3: School Art Performance',
    year: '2024',
    role: 'Head of Event Division & Liaison Officer Coordinator (PIC LO)',
    layoutVariant: 'spotlight',
    summary:
      'Directed full performance programming and led the LO team—serving directly as Liaison Officer for Nidji and Tulus.',
    description:
      'Led the Event Division in planning and organizing the entire performance program while also coordinating the Liaison Officer team. Served as the liaison officer for guest stars Nidji and Tulus, ensuring their needs and event arrangements were properly coordinated.',
    responsibilities: [
      'Leading and coordinating the Event Division.',
      'Developing event concepts, programs, and rundown.',
      'Managing the Liaison Officer team and task distribution.',
      'Serving as the liaison officer for guest stars Nidji and Tulus.',
      'Coordinating with relevant parties to ensure smooth performances and event execution.',
    ],
    highlightNote: 'Guest Star Liaison: Nidji & Tulus · Main Stage Rundown',
    imageUrl: '/src/assets/images/project_ambision_art_performance_1795883515876.jpg',
    imageAlt: 'Ambision 3 School Art Performance stage and coordination documentation',
    suggestedFilename: 'public/images/project-03-ambision-3.jpg',
  },
  {
    id: 'project-04',
    number: '04',
    title: 'Ethorams Cup 2023',
    year: '2023',
    role: 'Head of Event Division & Liaison Officer Coordinator (PIC LO)',
    layoutVariant: 'compact',
    summary:
      'Architected event rundown, technical flow, and guest hospitality protocols across all participating divisions.',
    description:
      'Led the Event Division in planning and preparing the event program, while coordinating the Liaison Officer team and managing guest coordination. Collaborated with other divisions to ensure the event ran smoothly according to the established plan.',
    responsibilities: [
      'Leading and coordinating Event Division members.',
      'Developing the event rundown, activity flow, and technical requirements.',
      'Coordinating and distributing responsibilities among LO members.',
      'Managing communication and coordination between the LO team and invited guests.',
      'Collaborating with other divisions to ensure successful event execution.',
    ],
    highlightNote: 'Event Rundown Architecture · Guest Hospitality',
    imageUrl: '/src/assets/images/project_ethorams_cup_2023_1795883471586.jpg',
    imageAlt: 'Ethorams Cup 2023 event documentation',
    suggestedFilename: 'public/images/project-04-ethorams-cup-2023.jpg',
  },
];
