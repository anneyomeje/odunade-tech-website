import React, { useState } from 'react';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (input) {
      setMessages([...messages, `You: ${input}`, 'Support: Thank you for your message. We will respond soon.']);
      setInput('');
    }
  };

  return (
    <div>
      <h3>Live Chat</h3>
      <div style={{ height: '200px', overflowY: 'scroll', border: '1px solid #ccc' }}>
        {messages.map((msg, i) => <p key={i}>{msg}</p>)}
      </div>
      <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your message" />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default Chat;