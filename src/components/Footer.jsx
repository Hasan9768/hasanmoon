const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo" onClick={scrollToTop}>
            <span className="logo-text">&lt;HM /&gt;</span>
          </div>
          <p className="footer-text">
            Designed & Built by Md. Hasan Moon
          </p>
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
