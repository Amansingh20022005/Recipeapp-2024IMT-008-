import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Recipe Explorer | Built with ❤️ using React</p>
    </footer>
  );
}

export default Footer;