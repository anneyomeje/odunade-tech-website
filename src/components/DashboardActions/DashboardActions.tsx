import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../contexts/UserContext";
import { getLoanEligibilityBreakdown } from "../../utils/loanEligibility";
import { getWithdrawEligibility } from "../../utils/withdrawalEligibility";
import "./DashboardActions.css";

const DashboardActions = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  if (!user) return null;

  const loan = useMemo(() => getLoanEligibilityBreakdown(user), [user]);
  const withdraw = useMemo(() => getWithdrawEligibility(user), [user]);


  // First failed check
  const loanBlocked = loan.checks.find(c => !c.passed);
  const withdrawBlocked = withdraw.checks.find(c => !c.passed);

  const handleWithdraw = () =>{
    if(!withdraw.eligible) return;
    navigate("/dashboard/wallet");
  }


  return (
    <aside className="dashboard-actions">
      <h4 className="actions-title">Quick Actions</h4>

      {/* WITHDRAW — (we’ll gate this later properly) */}
      <button 
      className={`action-btn primary ${!withdraw.eligible ? "disabled": ""}`}
      disabled={!withdraw.eligible}
      onClick={handleWithdraw}
      title={!withdraw.eligible ? withdrawBlocked?.hint : undefined }
      >
        Withdraw Funds

        {!withdraw.eligible && withdrawBlocked && (
          <span className="action-hint">
            {withdrawBlocked.hint}
          </span>
        )}
      </button>

      <button className="action-btn accent">
        Upgrade Level
      </button>

      <button
        className={`action-btn loan ${loan.eligible ? "enabled" : "disabled"}`}
        disabled={!loan.eligible}
        title={!loan.eligible ? loanBlocked?.hint : undefined}
      >
        Apply for Loan

        {!loan.eligible && loanBlocked && (
          <span className="action-hint">{loanBlocked.hint}</span>
        )}
      </button>

      <button className="action-btn subtle">
        View Tasks
      </button>
    </aside>
  );
};

export default DashboardActions;
