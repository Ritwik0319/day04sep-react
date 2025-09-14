import React, { useEffect, useState } from 'react';

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
    maxWidth: '600px',
    margin: '2rem auto',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    backgroundColor: '#f8f9fa',
  },
  title: {
    color: '#2c3e50',
    marginBottom: '1.5rem',
  },
  timer: {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#e74c3c',
    backgroundColor: 'white',
    padding: '1rem 2rem',
    borderRadius: '8px',
    display: 'inline-block',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  },
};

export const Task1 = () => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      console.log("timer started");
      setCount(prev => prev + 1);
    }, 1000);
    
    return () => {
      console.log("timer ended");
      clearInterval(timer);
    };
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>⏱️ Timer Component</h1>
      <div style={styles.timer}>
        {count} seconds
      </div>
    </div>
  );
};

export default Task1;