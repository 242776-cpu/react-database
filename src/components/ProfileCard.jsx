import React from 'react';
import styles from './ProfileCard.module.css';
import SkillBadge from './SkillBadge.jsx';

export default function ProfileCard({
  id,
  name,
  role,
  level,
  isAvailable = true,
  skills = [],
  email,
  children,
  onContact,
}) {
  return (
    <article className={`${styles.card} ${isAvailable ? styles.available : styles.unavailable}`}>
      <div className={styles.cardHeader}>
        <h2 className={styles.name}>{name}</h2>
        <span className={styles.role}>{role}</span>
      </div>
      <p className={styles.email}>{email}</p>
      <p className={styles.levelText}>Level: {level}</p>
      <div className={styles.levelBar}>
        <div className={styles.levelFill} style={{ width: `${level}%` }} />
      </div>
      <div className={styles.skills}>
        {skills.length > 0 ? (
          skills.map((skill) => (
            <SkillBadge key={skill} skill={skill} color="#2563eb" />
          ))
        ) : (
          <p className={styles.noSkills}>No skills listed</p>
        )}
      </div>
      <button className={styles.contactBtn} onClick={() => onContact(name)}>
        Contact
      </button>
      {children}
      <p className={styles.availability}>
        {isAvailable ? 'Available' : 'Unavailable'}
      </p>
    </article>
  );
}