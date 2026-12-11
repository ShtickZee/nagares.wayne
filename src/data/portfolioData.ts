export interface Project {
  id: string
  title: string
  category: 'Mobile' | 'Web' | 'AI/ML'
  summary: string
  role: string
  tags: string[]
  metrics: { label: string; value: string }[]
  githubUrl?: string
  liveUrl?: string
}

export const PERSONAL_INFO = {
  name: 'Wayne Yzon Nagares',
  shortName: 'Wayne Nagares',
  headline: 'Building edge AI, mobile apps, and reliable web backends.',
  intro:
    'BSIT Web & Mobile student at Manuel S. Enverga University Foundation and Lead ML Engineer on NiyoSense—bringing on-device YOLOv8 inference, Flutter offline-first apps, and Django APIs into production.',
  institution: 'Manuel S. Enverga University Foundation (MSEUF)',
  degree: 'B.S. in Information Technology',
  specialization: 'Web & Mobile Application Development',
  graduation: '2022 – 2026',
  email: 't22-34844@student.mseuf.edu.ph',
  location: 'Lucena City, Philippines',
  status: 'Open for 2026 Internships & Junior Roles',
  github: 'https://github.com/Cbolea23/niyosense-capstone',
}

export const NIYOSENSE_DETAILS = {
  title: 'NiyoSense',
  subtitle: 'Non-destructive coconut maturity grading on Android and the web.',
  status: 'Live • v1.5.2',
  liveUrl: 'https://niyosense.me',
  apkUrl: 'https://github.com/Cbolea23/niyosense-capstone/releases/download/v1.5.2/niyosense.apk',
  githubUrl: 'https://github.com/Cbolea23/niyosense-capstone',
  role: 'Lead ML Engineer & Full-Stack Contributor',
  contributions: [
    'Trained dual YOLOv8-cls models for exocarp vision and 128-band Mel-spectrogram audio.',
    'Quantized both models to INT8 TFLite for sub-1s offline Android CPU inference.',
    'Built the 70/30 acoustic-dominant late fusion pipeline with 3 pre-inference guardrails.',
    'Co-developed Django 6.1 REST sync endpoints and Flutter SQLite 3 offline queuing.',
  ],
  stack: [
    'Flutter 3',
    'Dart',
    'YOLOv8',
    'INT8 TFLite',
    'Django 6.1',
    'DRF',
    'PostgreSQL 16',
    'SQLite 3',
    'Cloudflare',
    'Render',
  ],
}

export const SUPPORTING_PROJECTS: Project[] = [
  {
    id: 'agritrace-inventory',
    title: 'GeoHarvest Field Tracker',
    category: 'Mobile',
    role: 'Mobile & DB',
    summary:
      'Offline-first harvest logger with local SQLite queuing, QR batch scanning, and background GPS tagging for low-signal farms.',
    tags: ['Flutter', 'SQLite', 'Geolocator', 'QR'],
    metrics: [
      { label: 'Offline Mode', value: '100% Local' },
      { label: 'Query Speed', value: '< 25 ms' },
    ],
  },
  {
    id: 'rest-auth-suite',
    title: 'SecureGate Auth API',
    category: 'Web',
    role: 'Backend',
    summary:
      'Multi-tenant Django REST auth service with JWT refresh rotation, role-based permissions, and rate-limited endpoints.',
    tags: ['Django REST', 'PostgreSQL', 'SimpleJWT', 'Redis'],
    metrics: [
      { label: 'Protocol', value: 'OAuth 2 / JWT' },
      { label: 'Access Control', value: '3-Tier RBAC' },
    ],
  },
  {
    id: 'audio-dsp-lab',
    title: 'AcousticSpectra DSP',
    category: 'AI/ML',
    role: 'ML / DSP',
    summary:
      'Audio preprocessing pipeline transforming knuckle-knock recordings into normalized 128-band Mel-spectrograms for edge inference.',
    tags: ['Python', 'Librosa', 'SciPy', 'YOLOv8'],
    metrics: [
      { label: 'STFT Frame', value: '2048 / 512 Hop' },
      { label: 'Features', value: '128 Mel Bands' },
    ],
  },
]

export const SKILLS_CATEGORIES = [
  {
    title: 'Edge AI & ML',
    icon: 'Brain' as const,
    skills: [
      'YOLOv8 Classification & Detection',
      'TFLite INT8 Quantization',
      'STFT & Mel-Spectrogram DSP',
      'Python, NumPy, Librosa, OpenCV',
      'Multimodal Late Fusion',
    ],
  },
  {
    title: 'Mobile Engineering',
    icon: 'Smartphone' as const,
    skills: [
      'Flutter & Dart (Android / iOS)',
      'Offline-First SQLite 3 (ACID)',
      'On-Device tflite_flutter Inference',
      'Camera & Audio Stream Control',
      'Provider / Riverpod / Bloc',
    ],
  },
  {
    title: 'Web & Backend',
    icon: 'Server' as const,
    skills: [
      'Python & Django 6',
      'Django REST Framework',
      'SimpleJWT & RBAC Security',
      'PostgreSQL 16 Schema Design',
      'React, TypeScript & Tailwind CSS',
    ],
  },
  {
    title: 'Cloud & Tooling',
    icon: 'Cloud' as const,
    skills: [
      'Git & GitHub Workflows',
      'Render & Docker Deployments',
      'Cloudflare DNS, CDN & SSL',
      'Cloudinary Media Pipelines',
      'GitHub Actions CI/CD',
    ],
  },
]
