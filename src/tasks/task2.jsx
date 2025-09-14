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
    backgroundColor: '#f0f8ff',
  },
  title: {
    color: '#2c3e50',
    marginBottom: '1.5rem',
  },
  counter: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#2980b9',
    margin: '1.5rem 0',
  },
  button: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.8rem 1.5rem',
    fontSize: '1.1rem',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    ':hover': {
      backgroundColor: '#2980b9',
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    },
  },
};

export const Task2 = () => {
  const [count, setCount] = useState(0);
  const [title, setTitle] = useState("");
  
  useEffect(() => {
    document.title = title || "React Counter App";
  }, [count, title]);
  
  const handleCount = () => {
    setCount(prevCount => prevCount + 1);
    setTitle(`Count: ${count + 1} | React Counter`);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🔢 Counter with Title Update</h1>
      <div style={styles.counter}>Count: {count}</div>
      <button 
        onClick={handleCount}
        style={styles.button}
        onMouseOver={e => (e.currentTarget.style.backgroundColor = '#2980b9')}
        onMouseOut={e => (e.currentTarget.style.backgroundColor = '#3498db')}
      >
        Increment Counter
      </button>
      <p style={{ marginTop: '1rem', color: '#7f8c8d' }}>
        Check the browser tab title to see it update!
      </p>
    </div>
  );
};

export default Task2;