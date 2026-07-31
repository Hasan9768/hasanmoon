import { useScrollReveal } from '../hooks/useScrollReveal';
import Reveal from './Reveal';

const SkillBars = ({ skills, title, icon, direction, delay }) => {
  const { ref, isRevealed } = useScrollReveal({ threshold: 0.15 });
  const delayMs = delay || 150;

  return (
    <div
      ref={ref}
      className={`reveal reveal-${direction} ${isRevealed ? 'revealed' : ''}`}
      style={{ transition: `all 600ms cubic-bezier(0.645, 0.045, 0.355, 1) ${delayMs}ms` }}
    >
      <div className="skills-category">
        <h4 className="skills-category-title">
          <span className="skills-category-icon">{icon}</span>
          {title}
        </h4>
        <div className="skills-bars">
          {skills.map((skill, index) => (
            <div key={index} className="skill-bar-item">
              <div className="skill-bar-header">
                <span className="skill-bar-name">{skill.name}</span>
                <span className="skill-bar-percent">{skill.level}%</span>
              </div>
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{ width: isRevealed ? `${skill.level}%` : '0%' }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Skills = () => {
  const programmingSkills = [
    { name: 'HTML / CSS', level: 95 },
    { name: 'JavaScript', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'Data Structures & Algorithms', level: 78 },
    { name: 'SQL', level: 75 },
    { name: 'React', level: 70 },
    { name: 'C / C++', level: 70 },
    { name: 'Java', level: 65 },
  ];

  const adminSkills = [
    { name: 'MS Office Suite', level: 95 },
    { name: 'Report Writing', level: 92 },
    { name: 'Records & Documentation', level: 90 },
    { name: 'Research Coordination', level: 88 },
    { name: 'Budget & Resource Planning', level: 82 },
    { name: 'Project Coordination', level: 80 },
    { name: 'Staff Supervision', level: 78 },
    { name: 'Data Entry & Management', level: 90 },
  ];

  const tools = ['MS Word', 'Excel', 'PowerPoint', 'MS Access', 'Outlook', 'Git', 'VS Code', 'Linux', 'Windows'];

  const softSkills = ['Problem Solving', 'Team Collaboration', 'Mentoring', 'Communication', 'Critical Thinking', 'Research'];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-number">04.</span>
            <h2 className="section-title">skills</h2>
            <div className="section-line"></div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h3 className="section-subtitle">Technical Proficiency</h3>
        </Reveal>

        <div className="skills-grid">
          <SkillBars
            skills={programmingSkills}
            title="Programming & Frameworks"
            icon="💻"
            direction="fade-left"
            delay={150}
          />
          <SkillBars
            skills={adminSkills}
            title="Administrative & Office Skills"
            icon="📋"
            direction="fade-right"
            delay={250}
          />
        </div>

        <div className="skills-other">
          <Reveal delay={200} direction="fade-up">
            <div className="skills-tools">
              <h4 className="skills-category-title">
                <span className="skills-category-icon">🛠️</span>
                Tools & Operating Systems
              </h4>
              <div className="tools-grid">
                {tools.map((tool, index) => (
                  <span key={index} className="tool-badge">{tool}</span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={300} direction="fade-up">
            <div className="skills-soft">
              <h4 className="skills-category-title">
                <span className="skills-category-icon">🤝</span>
                Soft Skills
              </h4>
              <div className="soft-skills-grid">
                {softSkills.map((skill, index) => (
                  <span key={index} className="soft-skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Skills;
