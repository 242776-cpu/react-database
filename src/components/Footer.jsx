import React from 'react';
import styles from './Footer.module.css';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>&copy; {currentYear} Developer Profiles. All rights reserved.</p>
    </footer>
  );
}