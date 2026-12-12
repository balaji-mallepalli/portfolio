export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

// One list for the Skills section, grouped by area. No self-rated scores.
export const skillGroups: SkillGroup[] = [
  { id: 'languages', label: 'Languages', items: ['Python', 'JavaScript', 'C++', 'C', 'SQL'] },
  {
    id: 'ml',
    label: 'Machine learning',
    items: [
      'scikit-learn',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Regression',
      'Classification',
      'Clustering',
      'Feature engineering',
      'Hyperparameter tuning',
      'Model evaluation',
      'Model benchmarking',
    ],
  },
  {
    id: 'dl',
    label: 'Deep learning, NLP and vision',
    items: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'CNNs (EfficientNet, ResNet, DenseNet, MobileNet)',
      'Transformers',
      'OpenCV',
      'TF-IDF',
      'Tokenization',
      'Word embeddings',
      'Text classification',
    ],
  },
  { id: 'frontend', label: 'Frontend', items: ['React.js (React 19)', 'HTML', 'CSS', 'Recharts'] },
  {
    id: 'backend',
    label: 'Backend and databases',
    items: ['Node.js', 'Express.js', 'Flask', 'REST APIs', 'JSON', 'JWT authentication', 'MongoDB', 'MySQL'],
  },
  { id: 'cs', label: 'CS fundamentals', items: ['DSA', 'OOP', 'Operating systems', 'DBMS', 'Computer networks'] },
  {
    id: 'tools',
    label: 'Tools and practices',
    items: ['Git', 'GitHub Actions', 'CI/CD', 'Docker', 'VS Code', 'Jupyter Notebook', 'Google Colab', 'Streamlit'],
  },
];
