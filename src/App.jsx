import React, { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import AboutMe from './components/AboutMe.jsx';
import ProfileList from './components/ProfileList.jsx';
import Footer from './components/Footer.jsx';

const handleContact = (name) => {
  alert(`Contacting ${name}`);
};

export default function App() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/profiles')
      .then((response) => {
        if (!response.ok) throw new Error('Failed to fetch profiles');
        return response.json();
      })
      .then((data) => {
        const transformed = data.map((p) => ({
          id: String(p.id),
          name: p.name,
          role: p.role,
          level: p.level,
          isAvailable: p.is_available,
          skills: p.skills || [],
          email: p.email,
        }));
        setProfiles(transformed);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <>
        <Header />
        <AboutMe />
        <main>
          <p>Loading profiles from database...</p>
        </main>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <AboutMe />
        <main>
          <p style={{ color: 'red' }}>Error: {error}</p>
          <p>Make sure the backend server is running on port 5000.</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <AboutMe />
      <main>
        <ProfileList profiles={profiles} onContact={handleContact} />
      </main>
      <Footer />
    </>
  );
}