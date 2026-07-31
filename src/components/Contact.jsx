import Reveal from './Reveal';

const Contact = () => {
  const contacts = [
    {
      icon: '📞',
      label: 'Phone',
      value: '01791607779',
      href: 'tel:01791607779',
    },
    {
      icon: '✉️',
      label: 'Email',
      value: 'mhmoon.cse.9768@gmail.com',
      href: 'mailto:mhmoon.cse.9768@gmail.com',
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'DSC, Birulia, Savar, Dhaka',
      href: null,
    },
    {
      icon: '🔗',
      label: 'LinkedIn',
      value: 'hasan-moon-b1a1921b4',
      href: 'https://linkedin.com/in/hasan-moon-b1a1921b4',
    },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-number">06.</span>
            <h2 className="section-title">contact</h2>
            <div className="section-line"></div>
          </div>
        </Reveal>
        <div className="contact-content">
          <Reveal delay={100}>
            <div className="contact-text">
              <h3 className="contact-heading">Get In Touch</h3>
              <p className="contact-description">
                Have a project idea, a collaboration proposal, or just want to say hello?
                <br />
                My inbox is always open.
              </p>
            </div>
          </Reveal>
          <div className="contact-cards">
            {contacts.map((item, index) => (
              <Reveal key={index} delay={200 + index * 100} direction="fade-up">
                <div className="contact-card">
                  <div className="contact-card-icon">{item.icon}</div>
                  <div className="contact-card-info">
                    <span className="contact-card-label">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className="contact-card-value" target="_blank" rel="noopener noreferrer">
                        {item.value}
                      </a>
                    ) : (
                      <span className="contact-card-value">{item.value}</span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
