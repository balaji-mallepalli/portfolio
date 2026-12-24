export interface Project {
  id: string;
  title: string;
  /** One line: what it is. */
  shortDesc: string;
  /** 2–3 concrete lines on what it does and how, taken from the full description. */
  points: string[];
  longDesc: string;
  category: 'ml' | 'dl' | 'fullstack' | 'llm';
  tags: string[];
  /** A real screenshot only (see README, "Project screenshots"). Cards without one show no image. */
  thumbnail?: string;
  githubUrl: string;
  liveUrl?: string;
  /** Featured projects come first; with a screenshot they get a wide card. */
  featured: boolean;
  startDate: string;
  endDate?: string;
}

export const projects: Project[] = [
  {
    id: 'formula-hub',
    title: 'Formula Hub: F1 Fan Site with an AI Assistant',
    shortDesc: 'F1 fan site with live standings, race data and an AI assistant that answers from the FIA rulebook',
    points: [
      'Gemini function calling with RAG over the FIA 2026 regulations; answers cite the article',
      'Hybrid search (pgvector + full-text, merged with RRF), streamed to the browser over Server-Sent Events',
      'Lap-by-lap race replay, tyre strategy, telemetry head-to-heads and a race predictions game',
    ],
    longDesc: `An unofficial Formula 1 fan site: race countdown, season calendar, standings, race results and an AI assistant. The assistant uses Gemini with function calling: RAG over the FIA 2026 regulations (PyMuPDF text split by article, Gemini embeddings in Postgres + pgvector, hybrid vector and full-text search merged with RRF) and data tools over the Jolpica F1 API, streamed with article citations. Also includes race replays, tyre strategy, telemetry head-to-heads from OpenF1, AI race recaps, accounts with JWT or Google sign-in, and a predictions game. Tested in GitHub Actions CI.`,
    category: 'llm',
    tags: ['FastAPI', 'React 19', 'PostgreSQL', 'pgvector', 'Gemini', 'RAG', 'Docker', 'GitHub Actions'],
    thumbnail: '/images/projects/formula-hub.webp',
    githubUrl: 'https://github.com/balaji-mallepalli/Formula-Hub',
    liveUrl: 'https://formulahub.onrender.com',
    featured: true,
    startDate: '2026-12',
  },
  {
    id: 'medxpert',
    title: 'MedXpert: Clinic Portal for Patients and Doctors',
    shortDesc: 'Patients book visits and keep prescriptions and reports together; doctors run their day from one place',
    points: [
      'Gemini symptom checker with rule-based safety: red-flag symptoms are always marked as an emergency',
      'Open slots built from each doctor\'s hours; the database itself blocks double bookings',
      'Doctors verified by an admin, private file access, and a log of every chart a doctor opens',
    ],
    longDesc: `A clinic portal with separate patient and doctor sides. Patients book a doctor at an open time, see prescriptions as morning/afternoon/night dose grids, keep lab reports and scans in one place, and use a Gemini symptom checker and health assistant. Doctors see their schedule, keep visit notes, open patient charts, write prescriptions and set their hours. Built with Next.js 16, React 19, TypeScript, Prisma 7 and PostgreSQL, with database-backed sessions, sign-in limits, email confirmation, appointment emails and daily reminders, and Vercel Blob for files. Patients can see who opened their records, download their data and delete their account.`,
    category: 'fullstack',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Gemini', 'Zod', 'Vitest', 'Vercel'],
    thumbnail: '/images/projects/medxpert.webp',
    githubUrl: 'https://github.com/balaji-mallepalli/MedXpert',
    liveUrl: 'https://medxpert-health.vercel.app/',
    featured: true,
    startDate: '2026-12',
  },
  {
    id: 'aeroclassify',
    title: 'AeroClassify: Aerial Land-Use Classifier',
    shortDesc: 'Classifies aerial photos into 21 land-use categories, with Grad-CAM heatmaps showing why',
    points: [
      'Fine-tuned ResNet-50, EfficientNet-B0 and ViT-B/16 on UC Merced; ViT-B/16 reaches 99.37% test accuracy',
      'Grad-CAM heatmaps show which parts of the image drove each prediction',
      'Flask + Waitress API and a React 19 app, with safe image decoding and pytest tests; live on Hugging Face Spaces',
    ],
    longDesc: `An end-to-end deep learning pipeline that classifies aerial orthophotos from the UC Merced Land Use dataset (2,100 images, 21 classes) with three fine-tuned ImageNet backbones: ResNet-50 (98.10% test accuracy), EfficientNet-B0 (96.51%) and ViT-B/16 (99.37%). Training uses AdamW with warm-up and cosine annealing, label smoothing, mixed precision and early stopping. A Flask + Waitress server loads each model once with per-model locks and serves a React 19 workspace with classification, Grad-CAM explainability, a metrics dashboard and a dataset explorer.`,
    category: 'dl',
    tags: ['PyTorch', 'ViT', 'ResNet-50', 'EfficientNet', 'Grad-CAM', 'Flask', 'React 19', 'Docker', 'Hugging Face'],
    thumbnail: '/images/projects/aeroclassify.webp',
    githubUrl: 'https://github.com/balaji-mallepalli/Land-Use-Classifier-Deep-Learning',
    liveUrl: 'https://huggingface.co/spaces/balu5555/AeroClassify',
    featured: true,
    startDate: '2026-11',
  },
  {
    id: 'spendwise',
    title: 'SpendWise Personal Finance Tracker',
    shortDesc: 'MERN finance tracker with budgets per category and a live analytics dashboard',
    points: [
      'JWT sign-in, multiple accounts and recurring transactions',
      'Category budgets with alerts at 90% of the limit, plus CSV export',
      'Recharts dashboard; deployed on Vercel and Render with GitHub Actions CI/CD',
    ],
    longDesc: `Built a production-grade MERN finance tracker with JWT authentication, multi-account management, and real-time dashboard analytics using Recharts. Implemented smart budgeting with category-wise limits, 90% threshold alerts, and CSV export. Deployed frontend on Vercel and backend on Render with GitHub Actions CI/CD pipeline. Features include transaction categorization, recurring transactions, data visualization, and responsive design.`,
    category: 'fullstack',
    tags: ['React 19', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Recharts', 'Vercel', 'Render', 'GitHub Actions'],
    thumbnail: '/images/projects/spendwise.webp',
    githubUrl: 'https://github.com/balaji-mallepalli/SpendWise-Personal-Finance-Tracker-MERN',
    liveUrl: 'https://spendwise-personal-finance-tracker-mern.vercel.app/',
    featured: true,
    startDate: '2024-09',
    endDate: '2024-11',
  },
  {
    id: 'insightx',
    title: 'InsightX AI: Medical Imaging Platform',
    shortDesc: 'Full-stack AI platform for multi-modal medical imaging analysis',
    points: [
      'Brain MRI, chest X-ray, kidney CT and bone-fracture analysis',
      'EfficientNet, DenseNet121, MobileNetV2 and ResNet50 in TensorFlow and PyTorch',
      'Flask REST API with a model status endpoint, plain JavaScript front end for uploading scans',
    ],
    longDesc: `Built a full-stack AI platform for medical imaging analysis supporting Brain MRI, Chest X-ray, Kidney CT, and Bone fracture detection. Integrated multiple deep learning models (EfficientNet, DenseNet121, MobileNetV2, ResNet50) using TensorFlow and PyTorch. The platform includes a Flask REST API with a model status endpoint, and an HTML, CSS and JavaScript front end for uploading scans and reading the results.`,
    category: 'dl',
    tags: ['TensorFlow', 'PyTorch', 'Flask', 'JavaScript', 'EfficientNet', 'DenseNet121'],
    githubUrl: 'https://github.com/balaji-mallepalli/InsightX',
    featured: true,
    startDate: '2024-06',
    endDate: '2024-08',
  },
  {
    id: 'health-env',
    title: 'Health.env: Dengue Risk Prediction',
    shortDesc: 'ML model predicting dengue risk from environmental and health factors',
    points: [
      'Random Forest and Gradient Boosting, checked with cross-validation',
      'Preprocessing and feature engineering on environmental and health data',
    ],
    longDesc: `Developed a machine learning model to predict dengue risk based on environmental and health-related factors. Performed data preprocessing, feature engineering, and model evaluation to improve prediction accuracy. The model uses Random Forest and Gradient Boosting algorithms with cross-validation for robust performance estimation.`,
    category: 'ml',
    tags: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com/balaji-mallepalli/Health.env',
    featured: false,
    startDate: '2024-01',
    endDate: '2024-03',
  },
  {
    id: 'retail-pricing',
    title: 'Retail Pricing Strategy Optimization',
    shortDesc: 'Random Forest model with a Streamlit dashboard for optimal pricing',
    points: [
      'Recommends price points from sales history, competitor prices and seasonality',
      'EDA and feature engineering, served in an interactive Streamlit dashboard',
    ],
    longDesc: `Developed a Random Forest model to recommend optimal retail pricing strategies. Performed EDA and feature engineering; deployed an interactive dashboard using Streamlit. The model analyzes historical sales data, competitor pricing, seasonality, and product attributes to predict demand elasticity and recommend price points that maximize revenue.`,
    category: 'ml',
    tags: ['Python', 'scikit-learn', 'Pandas', 'Streamlit', 'Random Forest', 'EDA'],
    githubUrl: 'https://github.com/balaji-mallepalli/Retail-Pricing-Strategy-Optimization',
    featured: false,
    startDate: '2024-02',
    endDate: '2024-04',
  },
];

export const categories = [
  { id: 'all', label: 'All', count: projects.length },
  { id: 'llm', label: 'LLM and RAG', count: projects.filter((p) => p.category === 'llm').length },
  { id: 'ml', label: 'Machine learning', count: projects.filter((p) => p.category === 'ml').length },
  { id: 'dl', label: 'Deep learning', count: projects.filter((p) => p.category === 'dl').length },
  { id: 'fullstack', label: 'Full stack', count: projects.filter((p) => p.category === 'fullstack').length },
];

export function getProjectsByCategory(category: string): Project[] {
  if (category === 'all') return projects;
  return projects.filter((p) => p.category === category);
}
