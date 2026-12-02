import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'react-database',
  password: 'admin123',
  port: 5432,
});

async function setupDatabase() {
  const client = await pool.connect();
  try {
    // Create profiles table
    await client.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        role VARCHAR(100) NOT NULL,
        level INTEGER DEFAULT 50,
        is_available BOOLEAN DEFAULT true,
        skills TEXT[] DEFAULT '{}',
        email VARCHAR(255)
      );
    `);
    console.log('Table "profiles" created or already exists.');

    // Check if data already exists
    const result = await client.query('SELECT COUNT(*) FROM profiles');
    const count = parseInt(result.rows[0].count);

    if (count === 0) {
      // Insert sample data
      await client.query(`
        INSERT INTO profiles (name, role, level, is_available, skills, email) VALUES
        ('Alice Developer', 'Frontend Developer', 85, true, ARRAY['React', 'JavaScript', 'CSS', 'HTML'], 'alice@example.com'),
        ('Bob Coder', 'Backend Developer', 78, true, ARRAY['Node.js', 'Python', 'SQL'], 'bob@example.com'),
        ('Charlie Dev', 'Full Stack Developer', 92, false, ARRAY['React', 'Node.js', 'TypeScript'], 'charlie@example.com'),
        ('Diana Programmer', 'Mobile Developer', 70, true, ARRAY['React Native', 'Swift', 'Kotlin'], 'diana@example.com'),
        ('Evan Engineer', 'DevOps Engineer', 65, false, ARRAY['Docker', 'Kubernetes', 'AWS'], 'evan@example.com')
      `);
      console.log('Sample profiles inserted.');
    } else {
      console.log(`Profiles table already has ${count} row(s). Skipping insert.`);
    }

    // Verify data
    const verify = await client.query('SELECT * FROM profiles');
    console.log(`Profiles in database: ${verify.rows.length}`);
    verify.rows.forEach(row => console.log(`  - ${row.name} (${row.role})`));
  } catch (err) {
    console.error('Setup error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

setupDatabase();