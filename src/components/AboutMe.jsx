import React from 'react';

const studentName = 'Placeholder Name';
const department = 'Computer Science';
const semester = 'Fall 2026';
const isOpenToWork = false;
const currentDate = new Date().toDateString();
const skills = ['JavaScript', 'React', 'HTML', 'CSS', 'Git'];

function calculateExperience() {
  return 2;
}

const aboutMeStyle = {
  color: '#1e3a8a',
  backgroundColor: '#f3f4f6',
  padding: '20px',
};

export default function AboutMe() {
  const greeting = new Date().getHours() < 12 ? 'Good morning' : 'Good afternoon';

  return (
    <section className="about-me" style={aboutMeStyle}>
      <h1>About Me</h1>
      <p>Name: {studentName}</p>
      <p>Department: {department}</p>
      <p>Semester: {semester}</p>
      <p>Experience: {calculateExperience()} years</p>
      <p>Date: {currentDate}</p>
      <p>{greeting}, welcome to my profile!</p>
      {isOpenToWork && <p>Open to work</p>}
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <>
        <p>This section uses a React Fragment.</p>
        {/* JSX comment: About Me section demonstrates JSX basics */}
      </>
    </section>
  );
}