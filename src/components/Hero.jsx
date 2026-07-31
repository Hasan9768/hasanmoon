import { scrollToSection } from '../utils/scroll';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg">
        <div className="hero-gradient"></div>
        <div className="hero-grid"></div>
      </div>
      <div className="hero-content">
        <div className="hero-layout">
          <div className="hero-text">
            <p className="hero-greeting">
              <span className="code-tag">&lt;</span>
              Hello, World! I'm
              <span className="code-tag"> /&gt;</span>
            </p>
            <h1 className="hero-name">
              <span className="hero-first">Md. Hasan</span>
              <br />
              <span className="hero-last">Moon</span>
            </h1>
            <p className="hero-description">
              <span className="hero-tagline">
                Administrative professional with <span className="highlight">4+ years</span> of experience in
                academic administration, research coordination, and educational support at
                Daffodil International University.
              </span>
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => scrollToSection('experience')}>
                <span className="btn-text">View My Work</span>
                <span className="btn-icon">→</span>
              </button>
              <a 
                href={`${import.meta.env.BASE_URL}cv.html`} 
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="btn-text">Download CV</span>
                <span className="btn-icon">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-image-frame">
              <div className="hero-image-glow"></div>
              <img 
                src={`${import.meta.env.BASE_URL}hero-img.png`} 
                alt="Md. Hasan Moon" 
                className="hero-image"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span className="scroll-text">Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
