import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles['social-links']}>
          <a href="https://github.com/biancalorencato" target="_blank" rel="noopener noreferrer" className={styles['social-icon']} aria-label="GitHub">
            <Github size={24} />
          </a>
          <a href="https://linkedin.com/in/biancalorencato" target="_blank" rel="noopener noreferrer" className={styles['social-icon']} aria-label="LinkedIn">
            <Linkedin size={24} />
          </a>
          <a href="mailto:biancalorencato@gmail.com" className={styles['social-icon']} aria-label="Email">
            <Mail size={24} />
          </a>
        </div>
        <div className={styles.copyright}>
          <p>&copy; {currentYear} Bianca Lorencato. All rights reserved.</p>
          <p className={styles.builtWith}>Built with React</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
