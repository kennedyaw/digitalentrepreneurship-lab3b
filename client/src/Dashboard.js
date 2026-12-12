import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

function Dashboard({ name, email, onLogout }) {
  // The list of messages shown on the board
  const [messages, setMessages] = useState([]);
  // What the user is typing in the text box
  const [newText, setNewText] = useState('');
  // Error or status text to show under the box
  const [boardMessage, setBoardMessage] = useState('');

  // Ask the server for the 20 newest messages
  const loadMessages = async () => {
    try {
      const response = await axios.get('/messages');
      setMessages(response.data.messages);
    } catch (error) {
      setBoardMessage('Could not load messages.');
    }
  };

  // Load the messages once, when the dashboard first appears
  useEffect(() => {
    loadMessages();
  }, []);

  // Send a new message, then reload the list
  const handlePost = async (e) => {
    e.preventDefault();
    if (!newText.trim()) {
      setBoardMessage('Type a message first.');
      return;
    }
    try {
      await axios.post('/messages', { name, text: newText });
      setNewText('');
      setBoardMessage('');
      loadMessages();
    } catch (error) {
      setBoardMessage(error.response?.data?.message || 'Could not post your message.');
    }
  };

  return (
    <div className="dashboard">
      <h2>Welcome to Your Dashboard</h2>
      <div className="user-greeting">
        <h3>Hello, {name}! </h3>
        <p>You've successfully logged in with: {email}</p>
      </div>

      <div className="message-board">
        <h3>Message Board</h3>
        <form onSubmit={handlePost} className="message-form">
          <input
            type="text"
            placeholder="Write a message..."
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            maxLength={280}
          />
          <button type="submit">Post</button>
        </form>
        {boardMessage && <p className="board-status">{boardMessage}</p>}

        <ul className="message-list">
          {messages.length === 0 && <li className="empty">No messages yet. Be the first!</li>}
          {messages.map((m) => (
            <li key={m.id}>
              <strong>{m.name}</strong>
              <span className="message-time">{new Date(m.created_at).toLocaleString()}</span>
              <p>{m.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <button className="logout-btn" onClick={onLogout}>
        Log Out
      </button>
    </div>
  );
}

export default Dashboard;
