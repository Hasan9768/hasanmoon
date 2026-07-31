import Reveal from './Reveal';

const Research = () => {
  const publications = [
    {
      number: '#01',
      icon: '🔒',
      title: 'IoT Network Intrusion Detection Using Ensemble Learning',
      description: 'Applied ensemble ML algorithms (Random Forest, XGBoost, Stacking) to detect network intrusions in IoT environments with high accuracy and low false-positive rates.',
      tags: ['IoT Security', 'Ensemble Learning', 'Network Security'],
    },
    {
      number: '#02',
      icon: '💬',
      title: 'Sentiment Analysis from YouTube Using BiLSTM-GRU',
      description: 'Hybrid deep learning model combining Bidirectional LSTM and GRU networks for fine-grained sentiment classification of YouTube comments in low-resource settings.',
      tags: ['NLP', 'BiLSTM', 'GRU', 'Sentiment Analysis'],
    },
    {
      number: '#03',
      icon: '🌿',
      title: 'Plant Disease Detection Using Deep Learning',
      description: 'CNN-based pipeline for early detection and multi-class classification of plant diseases from leaf images, enabling precision agriculture interventions.',
      tags: ['Computer Vision', 'CNN', 'Agriculture', 'Deep Learning'],
    },
    {
      number: '#04',
      icon: '🧠',
      title: 'Mental Health and Depression Analysis Using ML in Bangladesh',
      description: 'Statistical and supervised ML analysis of mental health patterns and depression indicators in the Bangladeshi population using survey data.',
      tags: ['Public Health', 'Machine Learning', 'Bangladesh'],
    },
    {
      number: '#05',
      icon: '👶',
      title: 'Predictive Modeling of Child Malnutrition Using ML',
      description: 'Machine learning models (Logistic Regression, SVM, Gradient Boosting) to predict child malnutrition risk factors for early intervention and policy planning.',
      tags: ['Predictive Modeling', 'Child Health', 'ML'],
    },
    {
      number: '#06',
      icon: '📱',
      title: 'Impact of Smartphones on Student Learning and Communication',
      description: 'Survey-based empirical study analysing how smartphone usage patterns affect academic performance and social communication among university students.',
      tags: ['Education', 'Survey Study', 'ICT'],
    },
    {
      number: '#07',
      icon: '💍',
      title: 'Harmony Haven: Usability Evaluation of Matrimonial Websites',
      description: 'UX research using heuristic evaluation and user testing to assess usability, accessibility, and user satisfaction of matrimonial platforms in South Asia.',
      tags: ['UX Research', 'Usability', 'HCI'],
    },
    {
      number: '#08',
      icon: '🏥',
      title: 'Multivariate Time Series Forecasting of IMU Gait Data for Parkinson\'s Disease',
      description: 'Comparative study of VAR, LSTM, and GRU models for forecasting IMU gait signals to detect and monitor Parkinson\'s disease progression.',
      tags: ['Medical AI', 'LSTM', 'GRU', 'Time Series'],
    },
  ];

  return (
    <section id="research" className="section research-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-number">05.</span>
            <h2 className="section-title">research</h2>
            <div className="section-line"></div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h3 className="section-subtitle">Publications & Research</h3>
        </Reveal>
        <Reveal delay={150}>
          <p className="research-intro">
            8 research contributions spanning IoT security, NLP, computer vision, medical AI, and HCI.
          </p>
        </Reveal>
        <div className="research-grid">
          {publications.map((pub, index) => (
            <Reveal key={index} delay={150 + (index % 3) * 100 + Math.floor(index / 3) * 100} direction="fade-up">
              <div className="research-card">
                <div className="research-card-header">
                  <span className="research-number">{pub.number}</span>
                  <span className="research-icon">{pub.icon}</span>
                </div>
                <h4 className="research-title">{pub.title}</h4>
                <p className="research-description">{pub.description}</p>
                <div className="research-tags">
                  {pub.tags.map((tag, i) => (
                    <span key={i} className="research-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
