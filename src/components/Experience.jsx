import Reveal from './Reveal';

const Experience = () => {
  const experiences = [
    {
      period: 'Nov 2022 – Present',
      role: 'Assistant Officer',
      company: 'Creative International, Daffodil International University',
      status: 'CURRENT',
      points: [
        'Manage IT infrastructure and coordinate technology resources for the department.',
        'Design and maintain responsive web portals and digital tools for campus services.',
        'Provide technical guidance to staff and students, implementing security protocols.',
      ],
      tags: ['IT Management', 'Education Tech', 'DIU'],
    },
    {
      period: 'Oct 2022 – Dec 2022',
      role: 'Lab Associate',
      company: 'Daffodil International University',
      status: '',
      points: [
        'Supported research lab software development and data analysis workflows.',
        'Facilitated undergraduate practical labs on programming fundamentals.',
      ],
      tags: ['Lab Support', 'Teaching', 'Research'],
    },
    {
      period: 'Nov 2021 – Oct 2022',
      role: 'Web Developer & IT In-Charge',
      company: 'Fashol Dotcom Limited',
      status: '',
      points: [
        'Built e-commerce front-ends with React and CSS; integrated payment gateways.',
        'Led IT infrastructure management including servers and CI/CD pipelines.',
        'Collaborated across teams to deliver product features on schedule.',
      ],
      tags: ['React', 'E-commerce', 'IT Management'],
    },
    {
      period: 'Jul 2021 – Oct 2021',
      role: 'Front-End Developer Intern',
      company: 'TEXON Software & Hardware Solution Ltd.',
      status: '',
      points: [
        'Developed responsive UI components from Figma mockups using HTML5/CSS3/JS.',
        'Worked closely with senior devs on architecture and code review.',
      ],
      tags: ['HTML/CSS', 'JavaScript', 'Responsive Design'],
    },
    {
      period: 'Sep 2018 – Aug 2020',
      role: 'Student Prefect',
      company: 'Daffodil International University',
      status: '',
      points: [
        'Led and mentored 300+ students in academic and extracurricular activities.',
        'Organised workshops on web development and career development.',
      ],
      tags: ['Leadership', 'Mentoring', 'Event Organisation'],
    },
  ];

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-number">02.</span>
            <h2 className="section-title">experience</h2>
            <div className="section-line"></div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h3 className="section-subtitle">Where I've Worked</h3>
        </Reveal>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <Reveal key={index} delay={150 + index * 120} direction="fade-left">
              <div className="timeline-item">
                <div className="timeline-marker">
                  <div className="timeline-dot"></div>
                  {index < experiences.length - 1 && <div className="timeline-line"></div>}
                </div>
                <div className="timeline-content">
                  <div className="exp-header">
                    <span className="exp-period">{exp.period}</span>
                    {exp.status && <span className="exp-status">{exp.status}</span>}
                  </div>
                  <h4 className="exp-role">{exp.role}</h4>
                  <p className="exp-company">{exp.company}</p>
                  <ul className="exp-points">
                    {exp.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                  <div className="exp-tags">
                    {exp.tags.map((tag, i) => (
                      <span key={i} className="exp-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
