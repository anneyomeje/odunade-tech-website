import React, { useState } from 'react';

const Loan: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState(0);

  const applyForLoan = () => {
    alert(`Loan application for $${loanAmount} submitted`);
  };

  return (
    <div>
      <h3>Loan Availability</h3>
      <p>Apply for a loan to support your opportunities.</p>
      <input type="number" placeholder="Amount" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} />
      <button onClick={applyForLoan}>Apply</button>
    </div>
  );
};

export default Loan;