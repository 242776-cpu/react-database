import React from 'react';
import styles from './SkillBadge.module.css';

export default function SkillBadge({ skill, color = '#6b7280' }) {
  return (
    <span className={styles.badge} style={{ backgroundColor: color }}>
      {skill}
    </span>
  );
}