import React, { useEffect, useState } from 'react'

const Useeffect2 = () => {
  const [count, setCount] = useState(0)
  useEffect(() => {
    console.log("i am from use effect");
    const timer = setInterval(() => {
      console.log("timer running");
      setCount(prev => prev + 1);
    }, 1000)
    return () => {
      clearInterval(timer);
    }
  }, [])
  return (
    <div>Useeffect2
      <h1>timer: {count}</h1>
    </div>
  )
}

export default Useeffect2