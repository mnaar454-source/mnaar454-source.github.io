const gh = (repo) => `https://github.com/mnaar454-source/${repo}`
const img = (file) => `${import.meta.env.BASE_URL}images/${file}`

export const featured = {
  title: 'Kidney Disease Detection Using InceptionV3',
  summary:
    'A deep learning medical image classifier, built in my B.Tech CSE (AI-ML) learning journey, that uses transfer learning with InceptionV3 to sort kidney CT images into four classes through a Streamlit app.',
  classes: ['Cyst', 'Normal', 'Stone', 'Tumor'],
  tech: ['Python', 'TensorFlow', 'Keras', 'InceptionV3', 'CNN', 'Deep Learning', 'Transfer Learning', 'Streamlit'],
  highlights: [
    'Deep learning-based image classification',
    'Pre-trained InceptionV3 architecture',
    'Image preprocessing and prediction',
    'Interactive Streamlit application',
    'Four-class kidney CT image classification',
  ],
  views: [
    { label: 'CT samples', src: img('kidney-samples.webp'), alt: 'Sample kidney CT images for each of the four classes' },
    { label: 'Class balance', src: img('kidney-classes.webp'), alt: 'Bar chart of images per class' },
    { label: 'Confusion matrix', src: img('kidney-confusion.webp'), alt: 'Confusion matrix on the test set' },
  ],
  repo: gh('kidney-disease-app'),
  demo: 'https://kidney-disease-app-wbhetyrmwmjxm6m5fjq7ni.streamlit.app/',
  disclaimer: 'Academic research and decision-support prototype only. Not intended to provide medical diagnosis.',
  credit: 'Images from the Kaggle "CT KIDNEY DATASET: Normal-Cyst-Tumor and Stone" (nazmul0087).',
}

export const projects = [
  {
    title: 'Phishing Website Detection',
    summary:
      'Classifies website URLs as legitimate or phishing using text features from the URL, to support awareness of online security threats.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
    highlights: ['URL tokenising and stemming', 'Count Vectorizer features', 'Logistic Regression and Multinomial Naive Bayes'],
    image: img('phishing-wordcloud.webp'),
    alt: 'Word cloud of tokens found in phishing URLs, from the project notebook',
    repo: gh('phishing-website-detection'),
    demo: 'https://mnaar454-source.github.io/phishing-website-detection/',
    demoLabel: 'Live website',
  },
  {
    title: 'NGO Awareness Website',
    summary:
      'A responsive awareness page for InAmigos Foundation that presents its social causes and activities and invites community participation.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    highlights: ['Responsive interface', 'Structured sections and navigation', 'Built during an internship task'],
    image: img('ngo.webp'),
    alt: 'Home screen of the InAmigos Foundation awareness website',
    repo: gh('NGO-AWARENESS-WEBPAGE'),
    demo: 'https://mnaar454-source.github.io/NGO-AWARENESS-WEBPAGE/',
    demoLabel: 'Live website',
  },
  {
    title: 'Student Marks Prediction',
    summary:
      "A regression project that predicts a student's mathematics score from demographic information and other exam scores, with a Streamlit interface.",
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Plotly', 'Streamlit'],
    highlights: ['Exploratory data analysis', 'Model comparison and evaluation', 'Saved pipeline with Joblib'],
    image: img('marks-eda.webp'),
    alt: 'Histogram of mathematics scores from the project notebook',
    repo: gh('Student_Marks_Prediction'),
    demo: 'https://studentmarksprediction-tfdrm6iwem2fcekwhk6jbr.streamlit.app/',
    demoLabel: 'Live demo',
  },
]

// Add a `link` only once the repository or file really exists.
export const dataStudies = [
  { title: 'Data Description', link: '' },
  { title: 'Tips Collected at a Restaurant', link: '' },
  { title: 'Sales of Summer Clothes – August 2020', link: '' },
  { title: 'White Wine Quality Check', link: '' },
  { title: 'Indian Premier League Data Analysis', link: '' },
  { title: 'Probability Distribution Check', link: '' },
  { title: 'Q-Q Plot', link: '' },
]
