import { useState } from 'react';

export default function App() {
  const [message, setMessage] = useState('Ready to test the backend connection');

  async function checkBackend() {
    try {
      const response = await fetch('http://localhost:5000/api/health');
      const data = await response.json();
      setMessage(data.message);
    } catch {
      setMessage('Backend is not reachable. Start the backend on port 5000.');
    }
  }

  return (
    <main className="container">
      <h1>MERN + Jenkins CI Demo</h1>
      <p>React frontend connected to an Express API, with MongoDB-ready backend.</p>
      <button onClick={checkBackend}>Check Backend</button>
      <p className="status">{message}</p>
    </main>
  );
}