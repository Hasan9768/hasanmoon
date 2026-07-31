import Reveal from './Reveal';

const Education = () => {
  const educationList = [
    {
      period: '2024 – 2026',
      degree: 'M.Sc. in CSE — Major in Data Science',
      institution: 'Daffodil International University',
      status: 'ONGOING',
      details: '2024 – 2026 (Ongoing) In Progress',
    },
    {
      period: '2017 – 2021',
      degree: 'B.Sc. in Computer Science & Engineering',
      institution: 'Daffodil International University',
      status: '',
      details: '2017 – 2021 CGPA: 3.49 / 4.00',
      year: '2021',
    },
    {
      period: '2013 – 2015',
      degree: 'Higher Secondary Certificate (HSC) — Science',
      institution: 'New Govt. Degree College, Rajshahi',
      status: '',
      details: '2013 – 2015 GPA: 5.00 / 5.00',
      year: '2015',
    },
    {
      period: '2011 – 2013',
      degree: 'Secondary School Certificate (SSC) — Science',
      institution: 'Panchlia Badrul Alam High School',
      status: '',
      details: '2011 – 2013 GPA: 5.00 / 5.00',
      year: '2013',
      icon: '🏫',
    },
  ];

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-number">03.</span>
            <h2 className="section-title">education</h2>
            <div className="section-line"></div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h3 className="section-subtitle">Academic Background</h3>
        </Reveal>
        <div className="edu-grid">
          {educationList.map((edu, index) => (
            <Reveal key={index} delay={150 + index * 100} direction="fade-up">
              <div className="edu-card">
                {edu.year && <div className="edu-year">{edu.year}</div>}
                <div className="edu-card-content">
                  <div className="edu-header">
                    <span className="edu-period">{edu.period}</span>
                    {edu.status && <span className="edu-status">{edu.status}</span>}
                  </div>
                  <h4 className="edu-degree">
                    {edu.icon && <span className="edu-icon">{edu.icon}</span>}
                    {edu.degree}
                  </h4>
                  <p className="edu-institution">{edu.institution}</p>
                  <p className="edu-details">{edu.details}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
