import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';

const Subscription: React.FC = () => {
  const { user, setUser } = useUser();
  const [plan, setPlan] = useState('monthly');

  if (!user) return <div>No user data.</div>;

  const handleSubscribe = () => {
    const updatedUser = { ...user, subscriptionStatus: plan };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    alert(`Subscribed to ${plan} plan`);
  };

  return (
    <div>
      <h3>Subscription</h3>
      <p>Current Status: {user.subscriptionStatus}</p>
      <select value={plan} onChange={(e) => setPlan(e.target.value)}>
        <option value="monthly">Monthly - $10</option>
        <option value="annual">Annual - $100</option>
      </select>
      <button onClick={handleSubscribe}>Subscribe</button>
    </div>
  );
};

export default Subscription;