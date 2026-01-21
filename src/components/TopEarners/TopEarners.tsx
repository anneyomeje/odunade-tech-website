import "./TopEarners.css";
import { useUser } from "../../contexts/UserContext";
import { getDaysToNextBonus } from "../../utils/streaks";
import { getRankPercentile } from "../../utils/rank";
import { rankStats } from "../../data/mockRank";

type Earner = {
  id: number;
  name: string;
  amount: number;
};

const mockTopEarners: Earner[] = [
  { id: 1, name: "A. Musa", amount: 145200 }, 
  { id: 2, name: "Chiamaka O.", amount: 132900 }, 
  { id: 3, name: "Daniel K.", amount: 128400 }, 
  { id: 4, name: "Zainab A.", amount: 119600 }, 
  { id: 5, name: "Ibrahim S.", amount: 113250 }, 
  { id: 6, name: "Ngozi E.", amount: 108900 }, 
  { id: 7, name: "Samuel T.", amount: 102400 }, 
  { id: 8, name: "Blessing R.", amount: 98400 }, 
  { id: 9, name: "Yusuf M.", amount: 96300 }, 
  { id: 10, name: "Adaeze N.", amount: 91200 },
];

const TopEarners: React.FC = () => {
  const { user } = useUser();
  if (!user) return null;

  const daysToNextBonus = getDaysToNextBonus(user.loginStreak || 0);
  const rankPercentile = getRankPercentile(
    rankStats.usersBelowYou,
    rankStats.totalUsers
  );

  return (
    <aside className="dashboard-rail">

      {/* TOP EARNERS */}
      <section className="rail-card">
        <header className="rail-card-header">
          <h4>Top Earners</h4>
          <span>This week</span>
        </header>

        <ul className="earners-list">
          {mockTopEarners.map((earner, index) => (
            <li key={earner.id} className="earner-row">
              <span className="rank">#{index + 1}</span>
              <span className="name">{earner.name}</span>
              <span className="amount">
                ₦{earner.amount.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* RANK PERCENTILE */}
      <section className="rail-card">
        <h4>Your Standing</h4>

        <p className="metric">
          Top {100 - rankPercentile}%
        </p>

        <span className="rail-hint">
          You earn more than <strong>{rankPercentile}%</strong> of users
        </span>
      </section>

      {/* LOGIN STREAK */}
      <section className="rail-card">
        <h4>Login Streak</h4>

        <p className="metric">{user.loginStreak} days</p>

        {daysToNextBonus > 0 ? (
          <span className="rail-hint">
            {daysToNextBonus} day{daysToNextBonus > 1 ? "s" : ""} to next bonus
          </span>
        ) : (
          <span className="rail-hint positive">
            Bonus unlocked
          </span>
        )}
      </section>

      

    </aside>
  );
};

export default TopEarners;
