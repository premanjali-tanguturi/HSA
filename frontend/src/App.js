import React, { useState, useEffect } from 'react';
import API from './api';

function App() {
  const [habits, setHabits] = useState([]);
  const [name, setName] = useState('');

  useEffect(() => { fetchHabits(); }, []);

  async function fetchHabits() {
    const res = await API.get('/habits');
    setHabits(res.data);
  }

  async function addHabit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    const res = await API.post('/habits', { name });
    setHabits([res.data, ...habits]);
    setName('');
  }

  async function completeHabit(id) {
    const res = await API.post(`/habits/${id}/complete`);
    setHabits(habits.map(h => (h._id === id ? res.data : h)));
  }

  async function deleteHabit(id) {
    await API.delete(`/habits/${id}`);
    setHabits(habits.filter(h => h._id !== id));
  }

  return (
    <div style={{ maxWidth: 500, margin: 'auto', padding: 20 }}>
      <h1 style={{ textAlign: 'center' }}>🔥 Habit Streak</h1>
      <form onSubmit={addHabit} style={{ display: 'flex', gap: 10 }}>
        <input
          type="text"
          placeholder="Enter new habit"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <button>Add</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {habits.map((h) => (
          <li key={h._id} style={{ marginTop: 15, border: '1px solid #ccc', padding: 10, borderRadius: 8 }}>
            <strong>{h.name}</strong><br />
            Streak: <b>{h.streak}</b> 🔥
            <div style={{ marginTop: 10 }}>
              <button onClick={() => completeHabit(h._id)}>Complete</button>
              <button onClick={() => deleteHabit(h._id)} style={{ marginLeft: 10, background: 'red', color: 'white' }}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
