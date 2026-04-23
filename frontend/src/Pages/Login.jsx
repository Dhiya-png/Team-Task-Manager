import { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError('');
    console.log('Trying login with:', username, password);
    try {
      const res = await API.post('/login/', { username, password });
      console.log('Login success:', res.data);
      localStorage.setItem('access', res.data.access);
      localStorage.setItem('username', res.data.username);
      navigate('/dashboard');
    } catch (err) {
      console.log('Login error:', err.response?.data);
      setError('Invalid username or password');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>🗂️ Task Manager</h2>
        <input
          placeholder="Username"
          value={username}
          style={styles.input}
          onChange={e => setUsername(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          style={styles.input}
          onChange={e => setPassword(e.target.value)}
        />
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        <button style={styles.button} onClick={handleSubmit}>Login</button>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f2f5' },
  card: { background: '#fff', padding: '2rem', borderRadius: '10px', width: '320px', display: 'flex', flexDirection: 'column', gap: '1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  input: { padding: '0.7rem', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' },
  button: { padding: '0.7rem', background: '#009688', color: '#fff', border: 'none', borderRadius: '49px', cursor: 'pointer', fontSize: '15px' },
};