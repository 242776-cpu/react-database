import React from 'react';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Developer Profiles</h1>
      <p className={styles.subtitle}>Meet our team of developers</p>
    </header>
  );
}