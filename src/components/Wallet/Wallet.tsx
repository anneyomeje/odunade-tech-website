import { useState, useMemo } from "react";
import { useUser } from "../../contexts/UserContext";
import { getWithdrawEligibility } from "../../utils/withdrawalEligibility";
import WithdrawModal from "./WithdrawModal";

const Wallet = () => {
  const { user, setUser } = useUser();
  const [amount, setAmount] = useState<number>(0);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!user) return <div>No user data.</div>;

  // Withdrawal eligibility (single source of truth)
  const withdrawal = useMemo(() => getWithdrawEligibility(user), [user]);
  const eligible = withdrawal.eligible;

  const handleWithdrawClick = () => {
    if (!eligible) return;
    if (amount <= 0) {
      setError("Enter a valid amount");
      return;
    }
    setError(null);
    setShowModal(true);
  };

  
  const handleConfirmWithdraw = (pin: string) => {
    if (user.withdrawalPin && pin !== user.withdrawalPin) {
      setError("Incorrect PIN");
      return;
    }

    const balance = user.walletBalance || 0;

    if (amount > balance) {
      setError("Insufficient balance");
      return;
    }

    const newBalance = balance - amount;
    const newWithdrawn = (user.totalWithdrawn || 0) + amount;

    const updatedUser = {
      ...user,
      walletBalance: newBalance,
      totalWithdrawn: newWithdrawn,
      withdrawalCooldown: "24 hours",
    };

    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));

    setAmount(0);
    setShowModal(false);
    setError(null);
  };

  return (
    <div>
      <h3>Wallet</h3>

      <p>Balance: ₦{user.walletBalance.toLocaleString()}</p>
      <p>Total Withdrawn: ₦{user.totalWithdrawn?.toLocaleString() || 0}</p>

      {/* AMOUNT INPUT */}
      <div>
        <input
          type="number"
          placeholder="Amount to withdraw"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
      </div>

      {/* WITHDRAW BUTTON */}
      <button onClick={handleWithdrawClick} disabled={!eligible}>
        Withdraw
      </button>

      {/* BLOCKED REASONS */}
      {!eligible && (
        <div style={{ marginTop: "1rem" }}>
          <strong>Withdrawal blocked:</strong>
          <ul>
            {withdrawal.checks
              .filter((c) => !c.passed)
              .map((check, index) => (
                <li key={index}>{check.hint || check.label}</li>
              ))}
          </ul>
        </div>
      )}

      {error && <p>{error}</p>}

      {showModal && (
        <WithdrawModal
          amount={amount}
          onClose={() => setShowModal(false)}
          onConfirm={handleConfirmWithdraw}
        />
      )}
    </div>
  );
};

export default Wallet;
