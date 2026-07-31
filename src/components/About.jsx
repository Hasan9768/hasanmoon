import Reveal from './Reveal';

const About = () => {
  const skills = [
    'HTML5', 'CSS3', 'JavaScript', 'React', 'Python',
    'MySQL', 'Machine Learning', 'Deep Learning'
  ];

  const stats = [
    { icon: '💼', value: '4+', label: 'Years of Experience' },
    { icon: '📄', value: '8', label: 'Research Projects' },
    { icon: '🎓', value: 'M.Sc', label: 'Data Science — 2026' },
    { icon: '🏛️', value: 'Admin', label: 'Officer @ DIU' },
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-number">01.</span>
            <h2 className="section-title">about me</h2>
            <div className="section-line"></div>
          </div>
        </Reveal>
        <div className="about-grid">
          <div className="about-content">
            <Reveal delay={100}>
              <h3 className="about-subtitle">Who I Am</h3>
            </Reveal>
            <Reveal delay={150}>
              <p className="about-text">
                I'm <strong>Md. Hasan Moon</strong>, an administrative professional
                based in Dhaka, Bangladesh, dedicated to research coordination and academic support. I currently serve as an
                <strong> Assistant Officer at Creative International, DIU</strong>,
                overseeing administrative operations and facilitating institutional programmes.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="about-text">
                With a commitment to both operational excellence and academic development, I have coordinated
                <strong> 8 research projects</strong> across
                various disciplines, managing documentation, timelines, and stakeholder communication. I hold a B.Sc. in CSE
                (CGPA 3.49/4) and am currently pursuing my M.Sc. in CSE, Major in Data Science — both from
                Daffodil International University.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <p className="about-text">
                I thrive in environments where organisation and initiative drive results — bridging administrative
                efficiency with academic goals to support a thriving institutional community.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="about-skills">
                {skills.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="about-stats">
            {stats.map((stat, index) => (
              <Reveal key={index} delay={150 + index * 100} direction="scale-in">
                <div className="stat-card">
                  <span className="stat-icon">{stat.icon}</span>
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
