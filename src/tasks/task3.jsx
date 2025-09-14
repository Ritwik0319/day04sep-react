import React, { useEffect, useState } from 'react';
import axios from "axios";

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '1200px',
    margin: '2rem auto',
    padding: '0 1rem',
  },
  header: {
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: '2rem',
    fontSize: '2rem',
    fontWeight: 'bold',
  },
  userList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
    padding: '0',
    listStyle: 'none',
  },
  userCard: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '1.5rem',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    ':hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)',
    },
  },
  userName: {
    color: '#2c3e50',
    margin: '0 0 1rem 0',
    paddingBottom: '0.5rem',
    borderBottom: '2px solid #f0f0f0',
  },
  userInfo: {
    margin: '0.5rem 0',
    color: '#34495e',
    fontSize: '0.95rem',
  },
  websiteLink: {
    display: 'inline-block',
    marginTop: '1rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#3498db',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    transition: 'background-color 0.3s ease',
    ':hover': {
      backgroundColor: '#2980b9',
    },
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#7f8c8d',
    margin: '2rem 0',
  },
};

const Task3 = () => {
  const [apiData, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        setData(response.data);
      } catch (err) {
        console.error("Error fetching data: ", err);
        setError("Failed to load user data. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return <div style={styles.loading}>Loading user data...</div>;
  }

  if (error) {
    return <div style={{ ...styles.loading, color: '#e74c3c' }}>{error}</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>👥 User Directory</h1>
      <ul style={styles.userList}>
        {apiData.map((user) => (
          <li key={user.id} style={styles.userCard}>
            <h2 style={styles.userName}>{user.name}</h2>
            <p style={styles.userInfo}>👤 {user.username}</p>
            <p style={styles.userInfo}>📧 {user.email}</p>
            <p style={styles.userInfo}>📞 {user.phone}</p>
            <p style={styles.userInfo}>🏢 {user.company?.name}</p>
            <a 
              href={`https://${user.website}`} 
              target='_blank' 
              rel='noopener noreferrer'
              style={styles.websiteLink}
            >
              🌐 Visit Website
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Task3;