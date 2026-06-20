import React from 'react'
import { useState, useEffect } from 'react'



export const App = () => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api')
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(error => console.error('Error fetching message:', error));
  }, []);
  console.log(message);
  return (
    <>
      <h1>{message}</h1>
    </>
  )
}
