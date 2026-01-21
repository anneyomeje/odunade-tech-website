import { useMemo } from "react";
import { useUser } from "../../contexts/UserContext";
import { weeklyEarnings } from "../../data/mockEarnings";
import { getWeeklyEarningsDelta } from "../../utils/earnings";
import { mockEarningsHistory } from "../../data/mockEarningHistory";
import { normalizeEarnings } from "../../utils/earningHistory";
import { calculateWithdrawalDiscipline } from "../../utils/withdrawalDiscipline";
import { getNextLevelRequirements } from "../../utils/levelProgression";
import { getLoanEligibilityBreakdown } from "../../utils/loanEligibility";
import badgeStyles from "../../styles/statusBadges.module.css";



import styles from "./DashboardHome.module.css";

const DashboardHome: React.FC = () => {
  const { user } = useUser();
  
  if (!user) return null;

  const loan = useMemo(() => getLoanEligibilityBreakdown(user), [user]);
  const eligible = loan.eligible;

  const earningsHistory = normalizeEarnings(mockEarningsHistory);
  const discipline = calculateWithdrawalDiscipline(user!);
  const levelRequirements = getNextLevelRequirements(user!);
  

  const earningsDelta = getWeeklyEarningsDelta(
    weeklyEarnings.thisWeek,
    weeklyEarnings.lastWeek
  );

  const disciplineClassMap: Record<string, string> = {
    excellent: styles.disciplineExcellent,
    good: styles.disciplineGood,
    risky: styles.disciplineRisky,
    poor: styles.disciplinePoor,
  };


  return (
    <div className={styles.dashboardHome}>

      {/* LEVEL CARD */}
        <section className={styles.levelCard}>
          <div className={styles.levelHeader}>
            <h2>
              Level {user.level} — {user.levelName}
            </h2>
            <span className={styles.levelProgressText}>
              {user.levelProgress}% complete
            </span>
          </div>

          <div className={styles.levelProgressBar}>
            <div
              className={styles.levelProgressFill}
              style={{ width: `${user.levelProgress}%` }}
            />
          </div>

          <ul className={styles.levelFeedback}>
            <li className={styles.positive}>Consistent earnings</li>
            <li className={styles.positive}>{user.loginStreak || 0}-day login streak</li>
            <li className={styles.warning}>
              Frequent withdrawals slowing progress
            </li>
          </ul>

          <div className={styles.levelNext}>
            <strong>Next unlocks:</strong>
            <ul>
              <li>Faster withdrawals</li>
              <li>Micro-loans</li>
              <li>Reduced fees</li>
            </ul>
          </div>
        </section>

        {/* METRICS GRID */}
        <div className={styles.dashboardMetricsGrid}>
          <div className={styles.dashboardCard}>
            <h4>Account Balance</h4>
            <p className={styles.metric}>₦{user.walletBalance.toLocaleString()}</p>
            <span className={`${styles.metricDelta} ${styles.metricDeltaPositive}`}>+₦8,500 this week</span>
          </div>

          <div className={styles.dashboardCard}>
            <h4 className={styles.dashboardCardWithdrawal}>Withdrawal Limit</h4>
            <p className={styles.metric}>
              ₦{user.availableWithdrawal?.toLocaleString()}
            </p>
            <span className={styles.hint}>Level limit applied</span>
          </div>

          <div className={styles.dashboardCard}>
            <h4>Total Earnings</h4>

            <p className={styles.metric}>
              ₦{user.totalEarnings?.toLocaleString()}
            </p>

            <span
              className={`${styles.metricDelta} ${
                earningsDelta.trend === "up" ? styles.metricDeltaPositive : styles.metricDeltaNegative
              }`}
            >
              {earningsDelta.trend === "up" ? "▲" : "▼"} ₦
              {Math.abs(earningsDelta.delta).toLocaleString()} this week
               {/* +{earningsDelta.percentage}% */}
            </span>
          </div>



          <section className={`${styles.dashboardCard} ${styles.earningsHistory}`}>
            <div className={styles.earningsHeader}>
              <h4>Earnings (Last 7 Days)</h4>
              <span className={styles.earningsTotal}>
                ₦{mockEarningsHistory.reduce((a, b) => a + b.amount, 0).toLocaleString()}
              </span>
            </div>

            <div className={styles.earningsBars}>
              {earningsHistory.map(({date, amount, percent}) => {
                const day = new Date(date).toLocaleDateString("en-US", {
                  weekday: "short"
                });

                return (
                  <div key={date} className={styles.earningsRow}>
                    <span className={styles.earningsDay}>{day}</span>

                    <div className={styles.earningsTrack}>
                      <div
                        className={styles.earningsFill}
                        style={{ width: `${percent}%` }}
                      />
                    </div>

                    <span className={styles.earningsAmount}>
                      ₦{amount.toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className={`${styles.dashboardCard} ${styles.disciplineCard}`}>
            <div className={styles.disciplineHeader}>
              <h4>Withdrawal Discipline</h4>
              <span className={`${styles.disciplineLabel} ${disciplineClassMap[discipline.label.toLowerCase()]}`}>
                {discipline.label}
              </span>
            </div>

            <div className={styles.disciplineBar}>
              <div
                className={styles.disciplineFill}
                style={{ width: `${discipline.score}%` }}
              />
            </div>

            <p className={styles.disciplineHint}>
              Keeping withdrawals controlled improves loan eligibility and reduces fees.
            </p>
          </section>


          <section className={`${styles.dashboardCard} ${styles.levelChecklist}`}>
            <h4>Next Level Requirements</h4>

            <ul className={styles.checklist}>
              {levelRequirements.map((req, index) => (
                <li
                  key={index}
                  className={`${styles.checklistItem} ${req.met ? styles.met : styles.unmet}`}
                >
                  <span className={styles.checkmark}>
                    {req.met ? "✓" : "•"}
                  </span>

                  <div className="checklist-content">
                    <span className={styles.checklistLabel}>{req.label}</span>
                    {!req.met && req.hint && (
                      <span className={styles.checklistHint}>{req.hint}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

        </div>

        {/* STATUS GRID */}
        <div className={styles.dashboardStatusGrid}>
          <div className={styles.dashboardCard}>
            <h4>Withdrawals</h4>
            <p>Limit: ₦{user.withdrawalLimit?.toLocaleString()} / week</p>
            <p>Next withdrawal: {user.withdrawalCooldown}</p>
          </div>

          <div
            className={`${styles.dashboardCard} ${styles.loanCard} ${
              eligible ? styles.loanEligible :styles.loanLocked
            }`}
          >
            <h4>Loans</h4>

            {/* STATUS BADGE */}
            {eligible ? (
              <span className={`${badgeStyles.badge} ${badgeStyles.success}`}>
                ✓ Eligible for loans
              </span>
            ) : (
              <span className={`${badgeStyles.badge} ${badgeStyles.warning}`}>
                ⏳ Not eligible
              </span>
            )}

            {/* BLOCKED REASON HELPER */}
            {!eligible && loan.blockedReason && (
              <p className={styles.loanBlockedHint}>
                {loan.blockedReason}
              </p>
            )}

            {/* LOAN ELIGIBILITY CHECKLIST */}
            <ul className={styles.loanChecklist}>
              {loan.checks.map((check, index) => (
                <li key={index} className={styles.loanItem}>
                  <span
                    className={`${styles.checkIcon} ${
                      check.passed ? styles.passedIcon : styles.failedIcon
                    }`}
                  >
                    {check.passed ? "✓" : "•"}
                  </span>

                  <div>
                    <span
                      className={`${styles.checkLabel} ${
                        !check.passed ? styles.loanLockedLabel : ""
                      }`}
                    >
                      {check.label}
                    </span>

                    {!check.passed && check.hint && (
                      <span
                        className={`${styles.checkHint} ${
                          !check.passed ? styles.loanLockedHint : ""
                        }`}
                      >
                        {check.hint}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

          </div>

        </div>


    </div>
  );
};

export default DashboardHome;
