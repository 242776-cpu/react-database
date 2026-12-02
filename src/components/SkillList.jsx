import React from 'react';
import styles from './SkillList.module.css';

export default function SkillList({ skills }) {
  if (!skills || skills.length === 0) {
    return <p className={styles.empty}>No skills listed.</p>;
  }

  return (
    <ul className={styles.list}>
      {skills.map((skill) => (
        <li key={skill} className={styles.item}>
          {skill}
        </li>
      ))}
    </ul>
  );
}