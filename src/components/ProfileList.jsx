import React from 'react';
import ProfileCard from './ProfileCard.jsx';
import styles from './ProfileList.module.css';

export default function ProfileList({ profiles, onContact }) {
  return (
    <section className={styles.grid} aria-label="Profile list">
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          id={profile.id}
          name={profile.name}
          role={profile.role}
          level={profile.level}
          isAvailable={profile.isAvailable}
          skills={profile.skills}
          email={profile.email}
          onContact={onContact}
        >
          {profile.id === 'p1' && <p>Mentor of the month</p>}
        </ProfileCard>
      ))}
    </section>
  );
}